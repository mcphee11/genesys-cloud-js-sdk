import { GenesysPKCEClient } from './client.js';

/**
 * Update a conversation by disconnecting all of the participants
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteConversation(client, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a custom attributes record.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} attributesId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteConversationCustomattribute(client, conversationId, attributesId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/customattributes/{attributesId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'attributesId' + '}', encodeURIComponent(String(attributesId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a code used to add a communication to this participant
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} addCommunicationCode
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteConversationParticipantCode(client, conversationId, participantId, addCommunicationCode, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/participants/{participantId}/codes/{addCommunicationCode}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));
  _path = _path.replace('{' + 'addCommunicationCode' + '}', encodeURIComponent(String(addCommunicationCode)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Remove flagged reason from conversation participant.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteConversationParticipantFlaggedreason(client, conversationId, participantId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/participants/{participantId}/flaggedreason';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Remove mandatory post call actions.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} communicationId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteConversationsCallParticipantCommunicationPostflowaction(client, conversationId, participantId, communicationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/calls/{conversationId}/participants/{participantId}/communications/{communicationId}/postflowaction';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Cancel the transfer
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteConversationsCallParticipantConsult(client, conversationId, participantId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/calls/{conversationId}/participants/{participantId}/consult';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Discard an email draft and reset to initial state
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteConversationsEmailDraft(client, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/emails/{conversationId}/draft';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete attachment from draft
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} attachmentId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteConversationsEmailMessagesDraftAttachment(client, conversationId, attachmentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/emails/{conversationId}/messages/draft/attachments/{attachmentId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'attachmentId' + '}', encodeURIComponent(String(attachmentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Remove a cached media item asychronously
 * @param {GenesysPKCEClient} client
 * @param {*} cachedMediaItemId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteConversationsMessagesCachedmediaCachedMediaItemId(client, cachedMediaItemId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messages/cachedmedia/{cachedMediaItemId}';
  _path = _path.replace('{' + 'cachedMediaItemId' + '}', encodeURIComponent(String(cachedMediaItemId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete an Apple messaging integration
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteConversationsMessagingIntegrationsAppleIntegrationId(client, integrationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messaging/integrations/apple/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a Facebook messaging integration
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteConversationsMessagingIntegrationsFacebookIntegrationId(client, integrationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messaging/integrations/facebook/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete Instagram messaging integration
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteConversationsMessagingIntegrationsInstagramIntegrationId(client, integrationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messaging/integrations/instagram/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete an Open messaging integration
 * 
 * See https://developer.genesys.cloud/api/digital/openmessaging/ for more information.
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteConversationsMessagingIntegrationsOpenIntegrationId(client, integrationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messaging/integrations/open/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete Twitter messaging integration
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteConversationsMessagingIntegrationsTwitterIntegrationId(client, integrationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messaging/integrations/twitter/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a WhatsApp messaging integration
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteConversationsMessagingIntegrationsWhatsappIntegrationId(client, integrationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messaging/integrations/whatsapp/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a messaging setting
 * @param {GenesysPKCEClient} client
 * @param {*} messageSettingId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteConversationsMessagingSetting(client, messageSettingId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messaging/settings/{messageSettingId}';
  _path = _path.replace('{' + 'messageSettingId' + '}', encodeURIComponent(String(messageSettingId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete the organization's default setting, a global default will be applied to integrations without settings
 * 
 * When an integration is created a settings ID may be assigned to it. If the settings ID is not supplied, the default settings will be assigned to it.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteConversationsMessagingSettingsDefault(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/messaging/settings/default';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a supported content profile
 * @param {GenesysPKCEClient} client
 * @param {*} supportedContentId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteConversationsMessagingSupportedcontentSupportedContentId(client, supportedContentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messaging/supportedcontent/{supportedContentId}';
  _path = _path.replace('{' + 'supportedContentId' + '}', encodeURIComponent(String(supportedContentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get conversation
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversation(client, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}';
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
 * Get the access attributes on a conversation.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationAccessattributes(client, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/accessattributes';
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
 * Get checklist info for a single checklist.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} communicationId
 * @param {*} agentChecklistId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationCommunicationAgentchecklist(client, conversationId, communicationId, agentChecklistId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/communications/{communicationId}/agentchecklists/{agentChecklistId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));
  _path = _path.replace('{' + 'agentChecklistId' + '}', encodeURIComponent(String(agentChecklistId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get inference job status
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} communicationId
 * @param {*} agentChecklistId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationCommunicationAgentchecklistJob(client, conversationId, communicationId, agentChecklistId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/communications/{communicationId}/agentchecklists/{agentChecklistId}/jobs/{jobId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));
  _path = _path.replace('{' + 'agentChecklistId' + '}', encodeURIComponent(String(agentChecklistId)));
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
 * Get information of all checklists associated with a conversation.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} communicationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationCommunicationAgentchecklists(client, conversationId, communicationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/communications/{communicationId}/agentchecklists';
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
 * Get message
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} communicationId
 * @param {*} messageId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationCommunicationInternalmessage(client, conversationId, communicationId, messageId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/communications/{communicationId}/internalmessages/{messageId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));
  _path = _path.replace('{' + 'messageId' + '}', encodeURIComponent(String(messageId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get messages for communication
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} communicationId
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getConversationCommunicationInternalmessages(client, conversationId, communicationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/communications/{communicationId}/internalmessages';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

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
 * Fetches all pages for getConversationCommunicationInternalmessages and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} communicationId
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getConversationCommunicationInternalmessagesAllPages(client, conversationId, communicationId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getConversationCommunicationInternalmessages(client, conversationId, communicationId, nextOpts);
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
 * Get custom attributes by id
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} attributesId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationCustomattribute(client, conversationId, attributesId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/customattributes/{attributesId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'attributesId' + '}', encodeURIComponent(String(attributesId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of custom attributes for a conversation.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationCustomattributes(client, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/customattributes';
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
 * Fetch info on a secure session
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} secureSessionId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationParticipantSecureivrsession(client, conversationId, participantId, secureSessionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/participants/{participantId}/secureivrsessions/{secureSessionId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));
  _path = _path.replace('{' + 'secureSessionId' + '}', encodeURIComponent(String(secureSessionId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of secure sessions for this participant.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationParticipantSecureivrsessions(client, conversationId, participantId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/participants/{participantId}/secureivrsessions';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the wrap-up for this conversation participant.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param { provisional?: *, signal?: AbortSignal } [options]
 */
export async function getConversationParticipantWrapup(client, conversationId, participantId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { provisional, signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/participants/{participantId}/wrapup';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

  const _query = new URLSearchParams();
  if (provisional !== undefined && provisional !== null) {
    _query.set('provisional', String(provisional));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get list of wrapup codes for this conversation participant
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationParticipantWrapupcodes(client, conversationId, participantId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/participants/{participantId}/wrapupcodes';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the secure attributes on a conversation.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationSecureattributes(client, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/secureattributes';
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
 * Get Suggestion.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} suggestionId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationSuggestion(client, conversationId, suggestionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/suggestions/{suggestionId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'suggestionId' + '}', encodeURIComponent(String(suggestionId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get all suggestions for a conversation.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { before?: *, after?: *, pageSize?: *, type?: *, state?: *, signal?: AbortSignal } [options]
 */
export async function getConversationSuggestions(client, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, pageSize, type, state, signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/suggestions';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

  const _query = new URLSearchParams();
  if (before !== undefined && before !== null) {
    _query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (type !== undefined && type !== null) {
    _query.set('type', String(type));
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
 * Get the summaries of the conversation.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationSummaries(client, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/summaries';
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
 * Get a single conversation summary by ID.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} summaryId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationSummary(client, conversationId, summaryId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/summaries/{summaryId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'summaryId' + '}', encodeURIComponent(String(summaryId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get active conversations for the logged in user
 * @param {GenesysPKCEClient} client
 * @param { communicationType?: *, signal?: AbortSignal } [options]
 */
export async function getConversations(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { communicationType, signal } = options || {};
  const _path = '/api/v2/conversations';

  const _query = new URLSearchParams();
  if (communicationType !== undefined && communicationType !== null) {
    _query.set('communicationType', String(communicationType));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get call conversation
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsCall(client, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/calls/{conversationId}';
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
 * Get the wrap-up for this conversation communication.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} communicationId
 * @param { provisional?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsCallParticipantCommunicationWrapup(client, conversationId, participantId, communicationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { provisional, signal } = options || {};
  let _path = '/api/v2/conversations/calls/{conversationId}/participants/{participantId}/communications/{communicationId}/wrapup';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

  const _query = new URLSearchParams();
  if (provisional !== undefined && provisional !== null) {
    _query.set('provisional', String(provisional));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the wrap-up for this conversation participant.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param { provisional?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsCallParticipantWrapup(client, conversationId, participantId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { provisional, signal } = options || {};
  let _path = '/api/v2/conversations/calls/{conversationId}/participants/{participantId}/wrapup';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

  const _query = new URLSearchParams();
  if (provisional !== undefined && provisional !== null) {
    _query.set('provisional', String(provisional));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get list of wrapup codes for this conversation participant
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsCallParticipantWrapupcodes(client, conversationId, participantId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/calls/{conversationId}/participants/{participantId}/wrapupcodes';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get callback conversation
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsCallback(client, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/callbacks/{conversationId}';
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
 * Get the wrap-up for this conversation communication.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} communicationId
 * @param { provisional?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsCallbackParticipantCommunicationWrapup(client, conversationId, participantId, communicationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { provisional, signal } = options || {};
  let _path = '/api/v2/conversations/callbacks/{conversationId}/participants/{participantId}/communications/{communicationId}/wrapup';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

  const _query = new URLSearchParams();
  if (provisional !== undefined && provisional !== null) {
    _query.set('provisional', String(provisional));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the wrap-up for this conversation participant.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param { provisional?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsCallbackParticipantWrapup(client, conversationId, participantId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { provisional, signal } = options || {};
  let _path = '/api/v2/conversations/callbacks/{conversationId}/participants/{participantId}/wrapup';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

  const _query = new URLSearchParams();
  if (provisional !== undefined && provisional !== null) {
    _query.set('provisional', String(provisional));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get list of wrapup codes for this conversation participant
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsCallbackParticipantWrapupcodes(client, conversationId, participantId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/callbacks/{conversationId}/participants/{participantId}/wrapupcodes';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the logged-in user's active conversations and their Callback participants state.
 * 
 * This endpoint answers three questions:- Is the user involved in any active conversation? - Does that active conversation include Callbacks?  - Is the user directly participating in a Callback within that conversation?
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsCallbacks(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/callbacks';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the logged-in user's active conversations and their Call participants state.
 * 
 * This endpoint answers three questions:- Is the user involved in any active conversation? - Does that active conversation include Calls?  - Is the user directly participating in a Call within that conversation?
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsCalls(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/calls';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get call history
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, interval?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsCallsHistory(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, interval, expand, signal } = options || {};
  const _path = '/api/v2/conversations/calls/history';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (interval !== undefined && interval !== null) {
    _query.set('interval', String(interval));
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
 * Fetches all pages for getConversationsCallsHistory and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, interval?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsCallsHistoryAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getConversationsCallsHistory(client, nextOpts);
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
 * Get the maximum number of participants that this user can have on a conference
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsCallsMaximumconferenceparties(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/calls/maximumconferenceparties';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get cobrowse conversation
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsCobrowsesession(client, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/cobrowsesessions/{conversationId}';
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
 * Get the wrap-up for this conversation communication.
 * 
 * This endpoint is deprecated. Please see the article https://help.genesys.cloud/articles/deprecation-legacy-co-browse-and-screenshare/
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} communicationId
 * @param { provisional?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsCobrowsesessionParticipantCommunicationWrapup(client, conversationId, participantId, communicationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { provisional, signal } = options || {};
  let _path = '/api/v2/conversations/cobrowsesessions/{conversationId}/participants/{participantId}/communications/{communicationId}/wrapup';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

  const _query = new URLSearchParams();
  if (provisional !== undefined && provisional !== null) {
    _query.set('provisional', String(provisional));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the wrap-up for this conversation participant.
 * 
 * This endpoint is deprecated. Please see the article https://help.genesys.cloud/articles/deprecation-legacy-co-browse-and-screenshare/
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param { provisional?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsCobrowsesessionParticipantWrapup(client, conversationId, participantId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { provisional, signal } = options || {};
  let _path = '/api/v2/conversations/cobrowsesessions/{conversationId}/participants/{participantId}/wrapup';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

  const _query = new URLSearchParams();
  if (provisional !== undefined && provisional !== null) {
    _query.set('provisional', String(provisional));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get list of wrapup codes for this conversation participant
 * 
 * This endpoint is deprecated. Please see the article https://help.genesys.cloud/articles/deprecation-legacy-co-browse-and-screenshare/
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsCobrowsesessionParticipantWrapupcodes(client, conversationId, participantId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/cobrowsesessions/{conversationId}/participants/{participantId}/wrapupcodes';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get active cobrowse conversations for the logged in user
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsCobrowsesessions(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/cobrowsesessions';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a schema
 * @param {GenesysPKCEClient} client
 * @param {*} schemaId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsCustomattributesSchema(client, schemaId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/customattributes/schemas/{schemaId}';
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
export async function getConversationsCustomattributesSchemaVersion(client, schemaId, versionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/customattributes/schemas/{schemaId}/versions/{versionId}';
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
 * Get all versions of a CCA schema
 * @param {GenesysPKCEClient} client
 * @param {*} schemaId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsCustomattributesSchemaVersions(client, schemaId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/customattributes/schemas/{schemaId}/versions';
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
export async function getConversationsCustomattributesSchemas(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/customattributes/schemas';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the core types from which all schemas are built.
 * @param {GenesysPKCEClient} client
 * @param {*} coreTypeName
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsCustomattributesSchemasCoretype(client, coreTypeName, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/customattributes/schemas/coretypes/{coreTypeName}';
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
export async function getConversationsCustomattributesSchemasCoretypes(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/customattributes/schemas/coretypes';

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
export async function getConversationsCustomattributesSchemasLimits(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/customattributes/schemas/limits';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get email conversation
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsEmail(client, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/emails/{conversationId}';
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
 * Get conversation message
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} messageId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsEmailMessage(client, conversationId, messageId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/emails/{conversationId}/messages/{messageId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'messageId' + '}', encodeURIComponent(String(messageId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get conversation messages
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { includeAgentlessStitchedMessages?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsEmailMessages(client, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeAgentlessStitchedMessages, signal } = options || {};
  let _path = '/api/v2/conversations/emails/{conversationId}/messages';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

  const _query = new URLSearchParams();
  if (includeAgentlessStitchedMessages !== undefined && includeAgentlessStitchedMessages !== null) {
    _query.set('includeAgentlessStitchedMessages', String(includeAgentlessStitchedMessages));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get conversation draft reply
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsEmailMessagesDraft(client, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/emails/{conversationId}/messages/draft';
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
 * Get the wrap-up for this conversation communication.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} communicationId
 * @param { provisional?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsEmailParticipantCommunicationWrapup(client, conversationId, participantId, communicationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { provisional, signal } = options || {};
  let _path = '/api/v2/conversations/emails/{conversationId}/participants/{participantId}/communications/{communicationId}/wrapup';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

  const _query = new URLSearchParams();
  if (provisional !== undefined && provisional !== null) {
    _query.set('provisional', String(provisional));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the wrap-up for this conversation participant.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param { provisional?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsEmailParticipantWrapup(client, conversationId, participantId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { provisional, signal } = options || {};
  let _path = '/api/v2/conversations/emails/{conversationId}/participants/{participantId}/wrapup';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

  const _query = new URLSearchParams();
  if (provisional !== undefined && provisional !== null) {
    _query.set('provisional', String(provisional));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get list of wrapup codes for this conversation participant
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsEmailParticipantWrapupcodes(client, conversationId, participantId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/emails/{conversationId}/participants/{participantId}/wrapupcodes';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get emails settings for a given conversation
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsEmailSettings(client, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/emails/{conversationId}/settings';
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
 * Get the logged-in user's active conversations and their Email participants state.
 * 
 * This endpoint answers three questions:- Is the user involved in any active conversation? - Does that active conversation include Emails?  - Is the user directly participating in an Email within that conversation?
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsEmails(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/emails';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get internal message conversation
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsInternalmessage(client, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/internalmessages/{conversationId}';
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
 * Get the logged-in user's active conversations and their InternalMessage participants state.
 * 
 * This endpoint answers three questions:- Is the user involved in any active conversation? - Does that active conversation include InternalMessages?  - Is the user directly participating in an InternalMessage within that conversation?
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsInternalmessages(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/internalmessages';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the encryption key configurations
 * @param {GenesysPKCEClient} client
 * @param {*} keyconfigurationsId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsKeyconfiguration(client, keyconfigurationsId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/keyconfigurations/{keyconfigurationsId}';
  _path = _path.replace('{' + 'keyconfigurationsId' + '}', encodeURIComponent(String(keyconfigurationsId)));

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
export async function getConversationsKeyconfigurations(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/keyconfigurations';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get message conversation
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsMessage(client, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messages/{conversationId}';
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
 * Get message media list by status
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} communicationId
 * @param { status?: *, pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsMessageCommunicationMessagesMedia(client, conversationId, communicationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { status, pageNumber, pageSize, signal } = options || {};
  let _path = '/api/v2/conversations/messages/{conversationId}/communications/{communicationId}/messages/media';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

  const _query = new URLSearchParams();
  if (status !== undefined && status !== null) {
    _query.set('status', String(status));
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
 * Fetches all pages for getConversationsMessageCommunicationMessagesMedia and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} communicationId
 * @param { status?: *, pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsMessageCommunicationMessagesMediaAllPages(client, conversationId, communicationId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getConversationsMessageCommunicationMessagesMedia(client, conversationId, communicationId, nextOpts);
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
 * Get media
 * 
 * See https://developer.genesys.cloud/commdigital/digital/messagemediaupload/ for example usage.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} communicationId
 * @param {*} mediaId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsMessageCommunicationMessagesMediaMediaId(client, conversationId, communicationId, mediaId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messages/{conversationId}/communications/{communicationId}/messages/media/{mediaId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));
  _path = _path.replace('{' + 'mediaId' + '}', encodeURIComponent(String(mediaId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get message
 * @param {GenesysPKCEClient} client
 * @param {*} messageId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsMessageDetails(client, messageId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messages/{messageId}/details';
  _path = _path.replace('{' + 'messageId' + '}', encodeURIComponent(String(messageId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get conversation message
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} messageId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsMessageMessage(client, conversationId, messageId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messages/{conversationId}/messages/{messageId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'messageId' + '}', encodeURIComponent(String(messageId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the wrap-up for this conversation communication.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} communicationId
 * @param { provisional?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsMessageParticipantCommunicationWrapup(client, conversationId, participantId, communicationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { provisional, signal } = options || {};
  let _path = '/api/v2/conversations/messages/{conversationId}/participants/{participantId}/communications/{communicationId}/wrapup';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

  const _query = new URLSearchParams();
  if (provisional !== undefined && provisional !== null) {
    _query.set('provisional', String(provisional));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the wrap-up for this conversation participant.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param { provisional?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsMessageParticipantWrapup(client, conversationId, participantId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { provisional, signal } = options || {};
  let _path = '/api/v2/conversations/messages/{conversationId}/participants/{participantId}/wrapup';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

  const _query = new URLSearchParams();
  if (provisional !== undefined && provisional !== null) {
    _query.set('provisional', String(provisional));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get list of wrapup codes for this conversation participant
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsMessageParticipantWrapupcodes(client, conversationId, participantId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messages/{conversationId}/participants/{participantId}/wrapupcodes';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the logged-in user's active conversations and their Message participants state.
 * 
 * This endpoint answers three questions:- Is the user involved in any active conversation? - Does that active conversation include Messages?  - Is the user directly participating in a Message within that conversation?
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsMessages(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/messages';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of cached media items
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, url?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsMessagesCachedmedia(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, url, signal } = options || {};
  const _path = '/api/v2/conversations/messages/cachedmedia';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (url !== undefined && url !== null) {
    _query.set('url', String(url));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getConversationsMessagesCachedmedia and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, url?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsMessagesCachedmediaAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getConversationsMessagesCachedmedia(client, nextOpts);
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
 * Get a cached media item
 * @param {GenesysPKCEClient} client
 * @param {*} cachedMediaItemId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsMessagesCachedmediaCachedMediaItemId(client, cachedMediaItemId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messages/cachedmedia/{cachedMediaItemId}';
  _path = _path.replace('{' + 'cachedMediaItemId' + '}', encodeURIComponent(String(cachedMediaItemId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get Genesys Facebook App Id
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingFacebookApp(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/messaging/facebook/app';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of Facebook Permissions
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingFacebookPermissions(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/messaging/facebook/permissions';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get Apple messaging integration identity resolution settings
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingIdentityresolutionIntegrationsAppleIntegrationId(client, integrationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messaging/identityresolution/integrations/apple/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get Facebook messaging integration identity resolution settings
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingIdentityresolutionIntegrationsFacebookIntegrationId(client, integrationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messaging/identityresolution/integrations/facebook/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get an Instagram integration identity resolution settings
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingIdentityresolutionIntegrationsInstagramIntegrationId(client, integrationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messaging/identityresolution/integrations/instagram/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get an open messaging integration Identity Resolution settings
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingIdentityresolutionIntegrationsOpenIntegrationId(client, integrationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messaging/identityresolution/integrations/open/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get X (Formally Twitter) messaging integration identity resolution settings
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingIdentityresolutionIntegrationsTwitterIntegrationId(client, integrationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messaging/identityresolution/integrations/twitter/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a whatsApp integration Identity Resolution settings
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingIdentityresolutionIntegrationsWhatsappIntegrationId(client, integrationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messaging/identityresolution/integrations/whatsapp/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get twitter oauth settings to patch an integration
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingIntegrationTwitterOauthSettings(client, integrationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messaging/integrations/{integrationId}/twitter/oauth/settings';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of Integrations
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, expand?: *, supportedContentId?: *, messagingSettingId?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingIntegrations(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, expand, supportedContentId, messagingSettingId, signal } = options || {};
  const _path = '/api/v2/conversations/messaging/integrations';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (supportedContentId !== undefined && supportedContentId !== null) {
    _query.set('supportedContent.id', String(supportedContentId));
  }
  if (messagingSettingId !== undefined && messagingSettingId !== null) {
    _query.set('messagingSetting.id', String(messagingSettingId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getConversationsMessagingIntegrations and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, expand?: *, supportedContentId?: *, messagingSettingId?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingIntegrationsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getConversationsMessagingIntegrations(client, nextOpts);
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
 * Get a list of Apple Integrations
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, expand?: *, supportedContentId?: *, messagingSettingId?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingIntegrationsApple(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, expand, supportedContentId, messagingSettingId, signal } = options || {};
  const _path = '/api/v2/conversations/messaging/integrations/apple';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
  }
  if (supportedContentId !== undefined && supportedContentId !== null) {
    _query.set('supportedContent.id', String(supportedContentId));
  }
  if (messagingSettingId !== undefined && messagingSettingId !== null) {
    _query.set('messagingSetting.id', String(messagingSettingId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getConversationsMessagingIntegrationsApple and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, expand?: *, supportedContentId?: *, messagingSettingId?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingIntegrationsAppleAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getConversationsMessagingIntegrationsApple(client, nextOpts);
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
 * Get an Apple messaging integration
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingIntegrationsAppleIntegrationId(client, integrationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/conversations/messaging/integrations/apple/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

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
 * Get a list of Facebook Integrations
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, expand?: *, supportedContentId?: *, messagingSettingId?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingIntegrationsFacebook(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, expand, supportedContentId, messagingSettingId, signal } = options || {};
  const _path = '/api/v2/conversations/messaging/integrations/facebook';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
  }
  if (supportedContentId !== undefined && supportedContentId !== null) {
    _query.set('supportedContent.id', String(supportedContentId));
  }
  if (messagingSettingId !== undefined && messagingSettingId !== null) {
    _query.set('messagingSetting.id', String(messagingSettingId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getConversationsMessagingIntegrationsFacebook and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, expand?: *, supportedContentId?: *, messagingSettingId?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingIntegrationsFacebookAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getConversationsMessagingIntegrationsFacebook(client, nextOpts);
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
 * Get a Facebook messaging integration
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingIntegrationsFacebookIntegrationId(client, integrationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/conversations/messaging/integrations/facebook/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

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
 * Get a list of Instagram Integrations
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, expand?: *, supportedContentId?: *, messagingSettingId?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingIntegrationsInstagram(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, expand, supportedContentId, messagingSettingId, signal } = options || {};
  const _path = '/api/v2/conversations/messaging/integrations/instagram';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
  }
  if (supportedContentId !== undefined && supportedContentId !== null) {
    _query.set('supportedContent.id', String(supportedContentId));
  }
  if (messagingSettingId !== undefined && messagingSettingId !== null) {
    _query.set('messagingSetting.id', String(messagingSettingId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getConversationsMessagingIntegrationsInstagram and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, expand?: *, supportedContentId?: *, messagingSettingId?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingIntegrationsInstagramAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getConversationsMessagingIntegrationsInstagram(client, nextOpts);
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
 * Get Instagram messaging integration
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingIntegrationsInstagramIntegrationId(client, integrationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/conversations/messaging/integrations/instagram/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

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
 * Get a list of Open messaging integrations
 * 
 * See https://developer.genesys.cloud/api/digital/openmessaging/ for more information.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, expand?: *, supportedContentId?: *, messagingSettingId?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingIntegrationsOpen(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, expand, supportedContentId, messagingSettingId, signal } = options || {};
  const _path = '/api/v2/conversations/messaging/integrations/open';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
  }
  if (supportedContentId !== undefined && supportedContentId !== null) {
    _query.set('supportedContent.id', String(supportedContentId));
  }
  if (messagingSettingId !== undefined && messagingSettingId !== null) {
    _query.set('messagingSetting.id', String(messagingSettingId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getConversationsMessagingIntegrationsOpen and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, expand?: *, supportedContentId?: *, messagingSettingId?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingIntegrationsOpenAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getConversationsMessagingIntegrationsOpen(client, nextOpts);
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
 * Get an Open messaging integration
 * 
 * See https://developer.genesys.cloud/api/digital/openmessaging/ for more information.
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingIntegrationsOpenIntegrationId(client, integrationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/conversations/messaging/integrations/open/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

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
 * Get a list of Twitter Integrations
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, expand?: *, supportedContentId?: *, messagingSettingId?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingIntegrationsTwitter(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, expand, supportedContentId, messagingSettingId, signal } = options || {};
  const _path = '/api/v2/conversations/messaging/integrations/twitter';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
  }
  if (supportedContentId !== undefined && supportedContentId !== null) {
    _query.set('supportedContent.id', String(supportedContentId));
  }
  if (messagingSettingId !== undefined && messagingSettingId !== null) {
    _query.set('messagingSetting.id', String(messagingSettingId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getConversationsMessagingIntegrationsTwitter and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, expand?: *, supportedContentId?: *, messagingSettingId?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingIntegrationsTwitterAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getConversationsMessagingIntegrationsTwitter(client, nextOpts);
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
 * Get Twitter messaging integration
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingIntegrationsTwitterIntegrationId(client, integrationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/conversations/messaging/integrations/twitter/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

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
 * Get twitter oauth settings
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingIntegrationsTwitterOauthSettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/messaging/integrations/twitter/oauth/settings';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of WhatsApp Integrations
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, expand?: *, supportedContentId?: *, messagingSettingId?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingIntegrationsWhatsapp(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, expand, supportedContentId, messagingSettingId, signal } = options || {};
  const _path = '/api/v2/conversations/messaging/integrations/whatsapp';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
  }
  if (supportedContentId !== undefined && supportedContentId !== null) {
    _query.set('supportedContent.id', String(supportedContentId));
  }
  if (messagingSettingId !== undefined && messagingSettingId !== null) {
    _query.set('messagingSetting.id', String(messagingSettingId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getConversationsMessagingIntegrationsWhatsapp and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, expand?: *, supportedContentId?: *, messagingSettingId?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingIntegrationsWhatsappAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getConversationsMessagingIntegrationsWhatsapp(client, nextOpts);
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
 * Get a WhatsApp messaging integration
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingIntegrationsWhatsappIntegrationId(client, integrationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/conversations/messaging/integrations/whatsapp/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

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
 * Call Authentication provider callback to validate state and code
 * @param {GenesysPKCEClient} client
 * @param {*} code
 * @param {*} state
 * @param { error?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingOauthAppleCallback(client, code, state, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { error, signal } = options || {};
  const _path = '/api/v2/conversations/messaging/oauth/apple/callback';

  const _query = new URLSearchParams();
  if (code !== undefined && code !== null) {
    _query.set('code', String(code));
  }
  if (state !== undefined && state !== null) {
    _query.set('state', String(state));
  }
  if (error !== undefined && error !== null) {
    _query.set('error', String(error));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a messaging setting
 * @param {GenesysPKCEClient} client
 * @param {*} messageSettingId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingSetting(client, messageSettingId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messaging/settings/{messageSettingId}';
  _path = _path.replace('{' + 'messageSettingId' + '}', encodeURIComponent(String(messageSettingId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of messaging settings
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingSettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, signal } = options || {};
  const _path = '/api/v2/conversations/messaging/settings';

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
 * Fetches all pages for getConversationsMessagingSettings and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingSettingsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getConversationsMessagingSettings(client, nextOpts);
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
 * Get the organization's default settings that will be used as the default when creating an integration.
 * 
 * When an integration is created a settings ID may be assigned to it. If the settings ID is not supplied, the default settings will be assigned to it.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingSettingsDefault(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/messaging/settings/default';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of Supported Content profiles
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingSupportedcontent(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, signal } = options || {};
  const _path = '/api/v2/conversations/messaging/supportedcontent';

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
 * Fetches all pages for getConversationsMessagingSupportedcontent and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingSupportedcontentAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getConversationsMessagingSupportedcontent(client, nextOpts);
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
 * Get the organization's default supported content profile that will be used as the default when creating an integration.
 * 
 * When an integration is created a supported content ID may be assigned to it. If the supported content ID is not supplied, the default supported content profile will be assigned to it.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingSupportedcontentDefault(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/messaging/supportedcontent/default';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a supported content profile
 * @param {GenesysPKCEClient} client
 * @param {*} supportedContentId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingSupportedcontentSupportedContentId(client, supportedContentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messaging/supportedcontent/{supportedContentId}';
  _path = _path.replace('{' + 'supportedContentId' + '}', encodeURIComponent(String(supportedContentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get conversation threading window timeline for each messaging type
 * 
 * Conversation messaging threading timeline is a setting defined for each messenger type in your organization. This setting will dictate whether a new message is added to the most recent existing conversation, or creates a new Conversation. If the existing Conversation is still in a connected state the threading timeline setting will never play a role. After the conversation is disconnected, if an inbound message is received or an outbound message is sent after the setting for threading timeline expires, a new conversation is created.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsMessagingThreadingtimeline(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/messaging/threadingtimeline';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get screen monitoring conversation
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsScreenmonitor(client, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/screenmonitors/{conversationId}';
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
 * Get active screen monitoring conversations for the logged in user
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsScreenmonitors(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/screenmonitors';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the wrap-up for this conversation communication.
 * 
 * This endpoint is deprecated. Please see the article https://help.genesys.cloud/articles/deprecation-legacy-co-browse-and-screenshare/
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} communicationId
 * @param { provisional?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsScreenshareParticipantCommunicationWrapup(client, conversationId, participantId, communicationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { provisional, signal } = options || {};
  let _path = '/api/v2/conversations/screenshares/{conversationId}/participants/{participantId}/communications/{communicationId}/wrapup';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

  const _query = new URLSearchParams();
  if (provisional !== undefined && provisional !== null) {
    _query.set('provisional', String(provisional));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get Settings
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsSettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/settings';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the wrap-up for this conversation communication.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} communicationId
 * @param { provisional?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsSocialParticipantCommunicationWrapup(client, conversationId, participantId, communicationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { provisional, signal } = options || {};
  let _path = '/api/v2/conversations/socials/{conversationId}/participants/{participantId}/communications/{communicationId}/wrapup';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

  const _query = new URLSearchParams();
  if (provisional !== undefined && provisional !== null) {
    _query.set('provisional', String(provisional));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the wrap-up for this conversation communication.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} communicationId
 * @param { provisional?: *, signal?: AbortSignal } [options]
 */
export async function getConversationsVideoParticipantCommunicationWrapup(client, conversationId, participantId, communicationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { provisional, signal } = options || {};
  let _path = '/api/v2/conversations/videos/{conversationId}/participants/{participantId}/communications/{communicationId}/wrapup';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

  const _query = new URLSearchParams();
  if (provisional !== undefined && provisional !== null) {
    _query.set('provisional', String(provisional));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets a record for a given meetingId
 * @param {GenesysPKCEClient} client
 * @param {*} meetingId
 * @param { signal?: AbortSignal } [options]
 */
export async function getConversationsVideosMeeting(client, meetingId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/videos/meetings/{meetingId}';
  _path = _path.replace('{' + 'meetingId' + '}', encodeURIComponent(String(meetingId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Update a single custom attributes record by amending the data with only the provided fields.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationCustomattributes(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/customattributes';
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
 * Update a list of custom attributes record by amending the data with only the provided fields.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationCustomattributesBulk(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/customattributes/bulk';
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
 * Update a participant.
 * 
 * Update conversation participant.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationParticipant(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/participants/{participantId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Update the attributes on a conversation participant.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationParticipantAttributes(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/participants/{participantId}/attributes';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Update a conversation by setting its recording state
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationRecordingstate(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/recordingstate';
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
 * Update the secure attributes on a conversation.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationSecureattributes(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/secureattributes';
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
 * Update a suggestion.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} suggestionId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationSuggestion(client, conversationId, suggestionId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/suggestions/{suggestionId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'suggestionId' + '}', encodeURIComponent(String(suggestionId)));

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
 * Update agent's engagement for the summary.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} summaryId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationSummaryEngagements(client, conversationId, summaryId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/summaries/{summaryId}/engagements';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'summaryId' + '}', encodeURIComponent(String(summaryId)));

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
 * Update the feedback for the summary.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} summaryId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationSummaryFeedback(client, conversationId, summaryId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/summaries/{summaryId}/feedback';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'summaryId' + '}', encodeURIComponent(String(summaryId)));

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
 * Update the utilization label on a conversation. When there is no value provided, the system default label is applied
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationUtilizationlabel(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/utilizationlabel';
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
 * Update after-call work for this conversation communication.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} communicationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsAftercallworkConversationIdParticipantCommunication(client, conversationId, participantId, communicationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/aftercallwork/{conversationId}/participants/{participantId}/communications/{communicationId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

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
 * Update a conversation by setting its recording state, merging in other conversations to create a conference, or disconnecting all of the participants
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsCall(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/calls/{conversationId}';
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
 * Update a conversation by merging in other conversations to create a conference
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsCallConference(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/calls/{conversationId}/conference';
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
 * Update conversation participant
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsCallParticipant(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/calls/{conversationId}/participants/{participantId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Update the attributes on a conversation participant.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsCallParticipantAttributes(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/calls/{conversationId}/participants/{participantId}/attributes';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Update conversation participant's communication by disconnecting it. This endpoint does not update wrapup.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} communicationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsCallParticipantCommunication(client, conversationId, participantId, communicationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/calls/{conversationId}/participants/{participantId}/communications/{communicationId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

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
 * Set mandatory post call actions.  If both values are null or blank error will occur.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} communicationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsCallParticipantCommunicationPostflowaction(client, conversationId, participantId, communicationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/calls/{conversationId}/participants/{participantId}/communications/{communicationId}/postflowaction';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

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
 * Change who can speak
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsCallParticipantConsult(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/calls/{conversationId}/participants/{participantId}/consult';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Update conversation participant on behalf of a user
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} userId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsCallParticipantUserUserId(client, conversationId, participantId, userId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/calls/{conversationId}/participants/{participantId}/user/{userId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));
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
 * Update a conversation by disconnecting all of the participants
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsCallback(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/callbacks/{conversationId}';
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
 * Update conversation participant
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsCallbackParticipant(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/callbacks/{conversationId}/participants/{participantId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Update the attributes on a conversation participant.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsCallbackParticipantAttributes(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/callbacks/{conversationId}/participants/{participantId}/attributes';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Update conversation participant's communication by disconnecting it.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} communicationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsCallbackParticipantCommunication(client, conversationId, participantId, communicationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/callbacks/{conversationId}/participants/{participantId}/communications/{communicationId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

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
 * Update a scheduled callback
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsCallbacks(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/callbacks';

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
 * Update a conversation by disconnecting all of the participants
 * 
 * This endpoint is deprecated. Please see the article https://help.genesys.cloud/articles/deprecation-legacy-co-browse-and-screenshare/
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsCobrowsesession(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/cobrowsesessions/{conversationId}';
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
 * Update conversation participant
 * 
 * This endpoint is deprecated. Please see the article https://help.genesys.cloud/articles/deprecation-legacy-co-browse-and-screenshare/
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsCobrowsesessionParticipant(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/cobrowsesessions/{conversationId}/participants/{participantId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Update the attributes on a conversation participant.
 * 
 * This endpoint is deprecated. Please see the article https://help.genesys.cloud/articles/deprecation-legacy-co-browse-and-screenshare/
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsCobrowsesessionParticipantAttributes(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/cobrowsesessions/{conversationId}/participants/{participantId}/attributes';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Update conversation participant's communication by disconnecting it.
 * 
 * This endpoint is deprecated. Please see the article https://help.genesys.cloud/articles/deprecation-legacy-co-browse-and-screenshare/
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} communicationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsCobrowsesessionParticipantCommunication(client, conversationId, participantId, communicationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/cobrowsesessions/{conversationId}/participants/{participantId}/communications/{communicationId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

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
 * Update a conversation by disconnecting all of the participants
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsEmail(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/emails/{conversationId}';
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
 * Update email draft headers or include message history
 * 
 * Update email draft recipients (To, CC, BCC), subject, or custom override headers and include message history in the draft. Supports both user context and non-user context (OAuth client credentials). With user context: all operations are supported and the user must be an active participant on the conversation. Without user context: historyIncluded cannot be used.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsEmailDraft(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/emails/{conversationId}/draft';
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
 * Reset conversation draft to its initial state and/or auto-fill draft content
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { autoFill?: *, discard?: *, signal?: AbortSignal } [options]
 */
export async function patchConversationsEmailMessagesDraft(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { autoFill, discard, signal } = options || {};
  let _path = '/api/v2/conversations/emails/{conversationId}/messages/draft';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

  const _query = new URLSearchParams();
  if (autoFill !== undefined && autoFill !== null) {
    _query.set('autoFill', String(autoFill));
  }
  if (discard !== undefined && discard !== null) {
    _query.set('discard', String(discard));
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
 * Update conversation participant
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsEmailParticipant(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/emails/{conversationId}/participants/{participantId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Update the attributes on a conversation participant.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsEmailParticipantAttributes(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/emails/{conversationId}/participants/{participantId}/attributes';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Update conversation participant's communication by disconnecting it. This endpoint does not update wrapup.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} communicationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsEmailParticipantCommunication(client, conversationId, participantId, communicationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/emails/{conversationId}/participants/{participantId}/communications/{communicationId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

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
 * Update conversation by setting its parking state
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsEmailParticipantParkingstate(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/emails/{conversationId}/participants/{participantId}/parkingstate';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Update a conversation by disconnecting all of the participants
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsMessage(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messages/{conversationId}';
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
 * Update conversation participant
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsMessageParticipant(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messages/{conversationId}/participants/{participantId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Update the attributes on a conversation participant.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsMessageParticipantAttributes(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messages/{conversationId}/participants/{participantId}/attributes';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Update conversation participant's communication by disconnecting it. This endpoint does not update wrapup.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} communicationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsMessageParticipantCommunication(client, conversationId, participantId, communicationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messages/{conversationId}/participants/{participantId}/communications/{communicationId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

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
 * Update conversation by setting its parking state
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsMessageParticipantParkingstate(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messages/{conversationId}/participants/{participantId}/parkingstate';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Update an Apple messaging integration
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsMessagingIntegrationsAppleIntegrationId(client, integrationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messaging/integrations/apple/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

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
 * Update Facebook messaging integration
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsMessagingIntegrationsFacebookIntegrationId(client, integrationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messaging/integrations/facebook/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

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
 * Update Instagram messaging integration
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsMessagingIntegrationsInstagramIntegrationId(client, integrationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messaging/integrations/instagram/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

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
 * Update an Open messaging integration
 * 
 * See https://developer.genesys.cloud/api/digital/openmessaging/ for more information.
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsMessagingIntegrationsOpenIntegrationId(client, integrationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messaging/integrations/open/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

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
 * Update a Twitter messaging integration
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsMessagingIntegrationsTwitterIntegrationId(client, integrationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messaging/integrations/twitter/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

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
 * Activate a WhatsApp messaging integration created using the WhatsApp embedded signup flow
 * 
 * Supply the two-step verification PIN. Embedded Signup v2: phoneNumber (E.164 from availablePhoneNumbers) and pin. Embedded Signup v4: pin and name are required; the name replaces the temporary name the backend assigned at creation with the desired integration name. Poll GET until status is Active.
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsMessagingIntegrationsWhatsappEmbeddedsignupIntegrationId(client, integrationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messaging/integrations/whatsapp/embeddedsignup/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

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
 * Update a WhatsApp messaging integration
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsMessagingIntegrationsWhatsappIntegrationId(client, integrationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messaging/integrations/whatsapp/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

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
 * Update a messaging setting
 * @param {GenesysPKCEClient} client
 * @param {*} messageSettingId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsMessagingSetting(client, messageSettingId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messaging/settings/{messageSettingId}';
  _path = _path.replace('{' + 'messageSettingId' + '}', encodeURIComponent(String(messageSettingId)));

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
 * Update a supported content profile
 * @param {GenesysPKCEClient} client
 * @param {*} supportedContentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsMessagingSupportedcontentSupportedContentId(client, supportedContentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messaging/supportedcontent/{supportedContentId}';
  _path = _path.replace('{' + 'supportedContentId' + '}', encodeURIComponent(String(supportedContentId)));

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
 * Update Settings
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchConversationsSettings(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/settings';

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
 * Attempts to manually assign a specified conversation to a specified user.  Ignores bullseye ring, PAR score, skills, and languages.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationAssign(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/assign';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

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
 * Barge a conversation creating a barged in conference of connected participants.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationBarge(client, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/barge';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Creates a cobrowse session. Requires "conversation:cobrowse:add" (for web messaging) or "conversation:cobrowsevoice:add" permission.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationCobrowse(client, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/cobrowse';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Agent Checklist activation API
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} communicationId
 * @param {*} agentChecklistId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationCommunicationAgentchecklist(client, conversationId, communicationId, agentChecklistId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/communications/{communicationId}/agentchecklists/{agentChecklistId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));
  _path = _path.replace('{' + 'agentChecklistId' + '}', encodeURIComponent(String(agentChecklistId)));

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
 * API invoked to capture an agent action.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} communicationId
 * @param {*} agentChecklistId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationCommunicationAgentchecklistAgentaction(client, conversationId, communicationId, agentChecklistId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/communications/{communicationId}/agentchecklists/{agentChecklistId}/agentaction';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));
  _path = _path.replace('{' + 'agentChecklistId' + '}', encodeURIComponent(String(agentChecklistId)));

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
 * Create inference job
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} communicationId
 * @param {*} agentChecklistId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationCommunicationAgentchecklistJobs(client, conversationId, communicationId, agentChecklistId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/communications/{communicationId}/agentchecklists/{agentChecklistId}/jobs';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));
  _path = _path.replace('{' + 'agentChecklistId' + '}', encodeURIComponent(String(agentChecklistId)));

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
 * API invoked to finalize agent checklist evaluation.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} communicationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationCommunicationAgentchecklistsFinalize(client, conversationId, communicationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/communications/{communicationId}/agentchecklists/finalize';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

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
 * Send internal message
 * 
 * Send a new internal message for an existing communication.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} communicationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationCommunicationInternalmessages(client, conversationId, communicationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/communications/{communicationId}/internalmessages';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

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
 * Performs a full conversation teardown. Issues disconnect requests for any connected media. Applies a system wrap-up code to any participants that are pending wrap-up. This is not intended to be the normal way of ending interactions but is available in the event of problems with the application to allow a resynchronization of state across all components. It is recommended that users submit a support case if they are relying on this endpoint systematically as there is likely something that needs investigation.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationDisconnect(client, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/disconnect';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Create a new callback for the specified participant on the conversation.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationParticipantCallbacks(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/participants/{participantId}/callbacks';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Sends DTMF to the participant
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationParticipantDigits(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/participants/{participantId}/digits';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Setup internal message communication with user
 * 
 * The target user of the digital consultation must have the `conversation:internalMessaging:accept` permission.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationParticipantInternalmessagesUsersCommunications(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/participants/{participantId}/internalmessages/users/communications';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Replace this participant (Deprecated)
 * 
 * This endpoint is deprecated. Use one of the following endpoints instead: /transfer, /replace/agent, /replace/queue, or /replace/contact/external.
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationParticipantReplace(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/participants/{participantId}/replace';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Replace this participant with the specified agent
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationParticipantReplaceAgent(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/participants/{participantId}/replace/agent';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Replace this participant with the an external contact
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationParticipantReplaceContactExternal(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/participants/{participantId}/replace/contact/external';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Replace this participant with the an external contact (Deprecated)
 * 
 * This endpoint is deprecated. Use /replace/contact/external endpoint instead.
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationParticipantReplaceExternal(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/participants/{participantId}/replace/external';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Replace this participant with the specified queue
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationParticipantReplaceQueue(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/participants/{participantId}/replace/queue';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Create secure IVR session. Only a participant in the conversation can invoke a secure IVR.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationParticipantSecureivrsessions(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/participants/{participantId}/secureivrsessions';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Replace this participant by another one using the address of the destination.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationParticipantTransfer(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/participants/{participantId}/transfer';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Save an engagement on the suggestion.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} suggestionId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationSuggestionEngagement(client, conversationId, suggestionId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/suggestions/{suggestionId}/engagement';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'suggestionId' + '}', encodeURIComponent(String(suggestionId)));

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
 * Suggestion feedback.
 * 
 * Google Agent Assist offering within Genesys will no longer be supported
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationSuggestionsFeedback(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/suggestions/feedback';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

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
 * Submit feedback for the summary.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} summaryId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationSummaryFeedback(client, conversationId, summaryId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/summaries/{summaryId}/feedback';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'summaryId' + '}', encodeURIComponent(String(summaryId)));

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
 * Place a new call as part of a callback conversation.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsCall(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/calls/{conversationId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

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
 * Barge a given participant's call creating a barged in conference of connected participants.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsCallParticipantBarge(client, conversationId, participantId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/calls/{conversationId}/participants/{participantId}/barge';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Listen in on the conversation from the point of view of a given participant while speaking to just the given participant.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsCallParticipantCoach(client, conversationId, participantId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/calls/{conversationId}/participants/{participantId}/coach';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Request an on-demand summary for a call communication.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} communicationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsCallParticipantCommunicationSummaries(client, conversationId, participantId, communicationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/calls/{conversationId}/participants/{participantId}/communications/{communicationId}/summaries';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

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
 * Apply wrap-up for this conversation communication
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} communicationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsCallParticipantCommunicationWrapup(client, conversationId, participantId, communicationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/calls/{conversationId}/participants/{participantId}/communications/{communicationId}/wrapup';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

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
 * Initiate and update consult transfer (Deprecated)
 * 
 * This endpoint is deprecated. Use one of the following endpoints instead: /voice/consult, /consult/agent, /consult/queue, or /consult/contact/external.
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsCallParticipantConsult(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/calls/{conversationId}/participants/{participantId}/consult';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Initiate a consult transfer to an agent
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsCallParticipantConsultAgent(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/calls/{conversationId}/participants/{participantId}/consult/agent';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Initiate a consult transfer to an external contact
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsCallParticipantConsultContactExternal(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/calls/{conversationId}/participants/{participantId}/consult/contact/external';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Initiate a consult transfer to an external contact (Deprecated)
 * 
 * This endpoint is deprecated. Use /consult/contact/external endpoints instead.
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsCallParticipantConsultExternal(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/calls/{conversationId}/participants/{participantId}/consult/external';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Initiate a consult transfer to a queue
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsCallParticipantConsultQueue(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/calls/{conversationId}/participants/{participantId}/consult/queue';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Listen in on the conversation from the point of view of a given participant.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsCallParticipantMonitor(client, conversationId, participantId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/calls/{conversationId}/participants/{participantId}/monitor';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Replace this participant with the specified user and/or address
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsCallParticipantReplace(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/calls/{conversationId}/participants/{participantId}/replace';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Start/stop the snippet recording for a participant
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsCallParticipantSnippetRecord(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/calls/{conversationId}/participants/{participantId}/snippet/record';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Initiate voice consult transfer
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsCallParticipantVoiceConsult(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/calls/{conversationId}/participants/{participantId}/voice/consult';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Add participants to a conversation
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsCallParticipants(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/calls/{conversationId}/participants';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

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
 * Add participants to a conversation on behalf of a user
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} userId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsCallParticipantsUserUserId(client, conversationId, userId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/calls/{conversationId}/participants/user/{userId}';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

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
 * Apply wrap-up for this conversation communication
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} communicationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsCallbackParticipantCommunicationWrapup(client, conversationId, participantId, communicationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/callbacks/{conversationId}/participants/{participantId}/communications/{communicationId}/wrapup';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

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
 * Replace this participant with the specified user and/or address
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsCallbackParticipantReplace(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/callbacks/{conversationId}/participants/{participantId}/replace';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Create a Callback
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsCallbacks(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/callbacks';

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
 * Disconnect multiple scheduled callbacks
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsCallbacksBulkDisconnect(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/callbacks/bulk/disconnect';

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
 * Update multiple scheduled callbacks
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsCallbacksBulkUpdate(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/callbacks/bulk/update';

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
 * Create a call conversation
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsCalls(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/calls';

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
 * Create a call conversation on behalf of a user
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsCallsUserUserId(client, userId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/calls/user/{userId}';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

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
 * Apply wrap-up for this conversation communication
 * 
 * This endpoint is deprecated. Please see the article https://help.genesys.cloud/articles/deprecation-legacy-co-browse-and-screenshare/
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} communicationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsCobrowsesessionParticipantCommunicationWrapup(client, conversationId, participantId, communicationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/cobrowsesessions/{conversationId}/participants/{participantId}/communications/{communicationId}/wrapup';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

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
 * Replace this participant with the specified user and/or address
 * 
 * This endpoint is deprecated. Please see the article https://help.genesys.cloud/articles/deprecation-legacy-co-browse-and-screenshare/
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsCobrowsesessionParticipantReplace(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/cobrowsesessions/{conversationId}/participants/{participantId}/replace';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
export async function postConversationsCustomattributesSchemas(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/customattributes/schemas';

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
 * Search resources.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsCustomattributesSearch(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/customattributes/search';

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
 * Create and initialize an email draft
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsEmailDraft(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/emails/{conversationId}/draft';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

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
 * Send an email to an external conversation. An external conversation is one where the provider is not PureCloud based. This endpoint allows the sender of the external email to reply or send a new message to the existing conversation. The new message will be treated as part of the existing conversation and chained to it.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsEmailInboundmessages(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/emails/{conversationId}/inboundmessages';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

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
 * Send an email reply
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsEmailMessages(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/emails/{conversationId}/messages';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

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
 * Copy attachments from an email message to the current draft.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsEmailMessagesDraftAttachmentsCopy(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/emails/{conversationId}/messages/draft/attachments/copy';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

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
 * Create a URL to upload a message attachment file
 * 
 * See https://developer.genesys.cloud/analyticsdatamanagement/uploads/upload-email-attachment-files for example usage.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsEmailMessagesDraftAttachmentsUploads(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/emails/{conversationId}/messages/draft/attachments/uploads';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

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
 * Apply wrap-up for this conversation communication
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} communicationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsEmailParticipantCommunicationWrapup(client, conversationId, participantId, communicationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/emails/{conversationId}/participants/{participantId}/communications/{communicationId}/wrapup';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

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
 * Replace this participant with the specified user and/or address
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsEmailParticipantReplace(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/emails/{conversationId}/participants/{participantId}/replace';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * Reconnect the user to the most recently disconnected customer on a fully disconnected email conversation
 * 
 * This request is not valid when using the Client Credentials OAuth grant.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsEmailReconnect(client, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/emails/{conversationId}/reconnect';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Request an on-demand summary for an email conversation.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsEmailSummaries(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/emails/{conversationId}/summaries';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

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
 * Create an email conversation
 * 
 * If the direction of the request is INBOUND, this will create an external conversation with a third party provider. If the direction of the the request is OUTBOUND, this will create a conversation to send outbound emails on behalf of a queue.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsEmails(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/emails';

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
 * Create an email conversation, per API
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsEmailsAgentless(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/emails/agentless';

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
 * Create Fax Conversation
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsFaxes(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/faxes';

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
export async function postConversationsKeyconfigurations(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/keyconfigurations';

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
export async function postConversationsKeyconfigurationsValidate(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/keyconfigurations/validate';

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
 * Send message on existing conversation/communication. Only one message body field can be accepted, per request. Example: 1 textBody, 1 mediaId, or 1 messageTemplate.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} communicationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsMessageCommunicationMessages(client, conversationId, communicationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messages/{conversationId}/communications/{communicationId}/messages';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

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
 * Create a URL to upload a message media file
 * 
 * See https://developer.genesys.cloud/commdigital/digital/messagemediaupload/ for example usage.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} communicationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsMessageCommunicationMessagesMediaUploads(client, conversationId, communicationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messages/{conversationId}/communications/{communicationId}/messages/media/uploads';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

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
 * Send a social media message on existing conversation/communication.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} communicationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsMessageCommunicationSocialmediaMessages(client, conversationId, communicationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messages/{conversationId}/communications/{communicationId}/socialmedia/messages';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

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
 * Send message typing event for existing conversation/communication.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} communicationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsMessageCommunicationTyping(client, conversationId, communicationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messages/{conversationId}/communications/{communicationId}/typing';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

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
 * Send an inbound Open Event Message
 * 
 * Send an inbound event message to an Open Messaging integration. In order to call this endpoint you will need OAuth token generated using OAuth client credentials authorized with at least messaging scope. This will either generate a new Conversation, or be a part of an existing conversation. See https://developer.genesys.cloud/api/digital/openmessaging/ for example usage.
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsMessageInboundOpenEvent(client, integrationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messages/{integrationId}/inbound/open/event';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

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
 * Send inbound Open Message
 * 
 * Send an inbound message to an Open Messaging integration. In order to call this endpoint you will need OAuth token generated using OAuth client credentials authorized with at least messaging scope. This will either generate a new Conversation, or be a part of an existing conversation. See https://developer.genesys.cloud/api/digital/openmessaging/ for example usage.
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param {*} body
 * @param { prefetchConversationId?: *, signal?: AbortSignal } [options]
 */
export async function postConversationsMessageInboundOpenMessage(client, integrationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { prefetchConversationId, signal } = options || {};
  let _path = '/api/v2/conversations/messages/{integrationId}/inbound/open/message';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

  const _query = new URLSearchParams();
  if (prefetchConversationId !== undefined && prefetchConversationId !== null) {
    _query.set('prefetchConversationId', String(prefetchConversationId));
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
 * Send an inbound Open Receipt Message
 * 
 * Send an inbound open Receipt to an Open Messaging integration. In order to call this endpoint you will need OAuth token generated using OAuth client credentials authorized with at least messaging scope. This will either generate a new Conversation, or be a part of an existing conversation. See https://developer.genesys.cloud/api/digital/openmessaging/ for example usage.
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsMessageInboundOpenReceipt(client, integrationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messages/{integrationId}/inbound/open/receipt';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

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
 * Send inbound Open Response
 * 
 * Send an inbound response for a structured message to an Open Messaging integration. In order to call this endpoint you will need OAuth token generated using OAuth client credentials authorized with at least messaging scope. This will be a part of an existing conversation. See https://developer.genesys.cloud/api/digital/openmessaging/ for example usage.
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsMessageInboundOpenStructuredResponse(client, integrationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messages/{integrationId}/inbound/open/structured/response';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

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
 * Get messages in batch
 * 
 * The path parameter [conversationId] should contain the conversationId of the conversation being filtered. The body should contain the messageId(s) of messages being requested. For example: ["a3069a33b-bbb1-4703-9d68-061d9e9db96e", "55bc6be3-078c-4a49-a4e6-1e05776ed7e8"]. The max messages you can request in the body is 1,000. Best practice is to limit to only the messages you need in each request, rather than request large batches by default.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsMessageMessagesBulk(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messages/{conversationId}/messages/bulk';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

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
 * Request an on-demand summary for a message communication.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} communicationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsMessageParticipantCommunicationSummaries(client, conversationId, participantId, communicationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messages/{conversationId}/participants/{participantId}/communications/{communicationId}/summaries';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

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
 * Apply wrap-up for this conversation communication
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} communicationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsMessageParticipantCommunicationWrapup(client, conversationId, participantId, communicationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messages/{conversationId}/participants/{participantId}/communications/{communicationId}/wrapup';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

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
 * Listen in on the conversation from the point of view of a given participant.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsMessageParticipantMonitor(client, conversationId, participantId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messages/{conversationId}/participants/{participantId}/monitor';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Replace this participant with the specified user and/or address
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsMessageParticipantReplace(client, conversationId, participantId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messages/{conversationId}/participants/{participantId}/replace';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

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
 * The User performing this action will takeover the conversation from the participant specified.
 * 
 * This operation allows a user performing the action to take over a conversation from the participant specified. The user must be monitoring the participant and must have the necessary permissions to perform the takeover action.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsMessageParticipantTakeover(client, conversationId, participantId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messages/{conversationId}/participants/{participantId}/takeover';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Create an outbound messaging conversation.
 * 
 * If there is an existing conversation between the remote address and the address associated with the queue specified in createOutboundRequest then the result of this request depends on the state of that conversation and the useExistingConversation field of createOutboundRequest. If the existing conversation is in alerting or connected state, then the request will fail. If the existing conversation is disconnected but still within the conversation window then the request will fail unless useExistingConversation is set to true.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsMessages(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/messages';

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
 * Send an agentless outbound message
 * 
 * Send an agentless (api participant) outbound message using a client credential grant. In order to call this endpoint you will need OAuth token generated using OAuth client credentials authorized with at least messaging scope. If there is already a connected conversation between the 'fromAddress' and recipient specified, the 'useExistingActiveConversation' param can be used to barge in to the ongoing conversation.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsMessagesAgentless(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/messages/agentless';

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
 * Send an inbound Open Message
 * 
 * [This API is deprecated. Instead, use 1. POST /api/v2/conversations/messages/{integrationId}/inbound/open/event, if you want to send an inbound Open Event Message 2. POST /api/v2/conversations/messages/{integrationId}/inbound/open/message, if you want to send an inbound Open Message 3. POST /api/v2/conversations/messages/{integrationId}/inbound/open/receipt, to send an inbound Open Receipt Message]  In order to call this endpoint you will need OAuth token generated using OAuth client credentials authorized with at least messaging scope. This will either generate a new Conversation, or be a part of an existing conversation. See https://developer.genesys.cloud/api/digital/openmessaging/ for example usage.
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsMessagesInboundOpen(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/messages/inbound/open';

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
 * Create Apple Integration
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsMessagingIntegrationsApple(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/messaging/integrations/apple';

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
 * Create a Facebook Integration
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsMessagingIntegrationsFacebook(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/messaging/integrations/facebook';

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
 * Create Instagram Integration
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsMessagingIntegrationsInstagram(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/messaging/integrations/instagram';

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
 * Create an Open messaging integration
 * 
 * See https://developer.genesys.cloud/api/digital/openmessaging/ for more information.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsMessagingIntegrationsOpen(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/messaging/integrations/open';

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
 * Create Twitter Integration
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsMessagingIntegrationsTwitter(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/messaging/integrations/twitter';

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
 * [This API is deprecated. Use POST /api/v2/conversations/messaging/integrations/whatsapp/embeddedsignup instead] Create a WhatsApp Integration
 * 
 * [This API is deprecated. Use POST /api/v2/conversations/messaging/integrations/whatsapp/embeddedsignup instead] You must be approved by WhatsApp to use this feature. Your approved e164-formatted phone number and valid WhatsApp certificate for your number are required. Your WhatsApp certificate must have valid base64 encoding. Please paste carefully and do not add any leading or trailing spaces. Do not alter any characters. An integration must be activated within 7 days of certificate generation. If you cannot complete the addition and activation of the number within 7 days, please obtain a new certificate before creating the integration. Integrations created with an invalid number or certificate may immediately incur additional integration fees. Please carefully enter your number and certificate as described.
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsMessagingIntegrationsWhatsapp(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/messaging/integrations/whatsapp';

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
 * Create a WhatsApp Integration using the WhatsApp embedded signup flow
 * 
 * Use the access token (Embedded Signup v2) or the OAuth code and session_info IDs (Embedded Signup v4) from the embedded signup flow. Creation is asynchronous; poll GET until createStatus is Completed. Embedded Signup v2: name is required; select an E.164 number from availablePhoneNumbers and pass it to PATCH. Embedded Signup v4: name is optional; activate with pin only.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsMessagingIntegrationsWhatsappEmbeddedsignup(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/messaging/integrations/whatsapp/embeddedsignup';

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
 * Create a messaging setting
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsMessagingSettings(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/messaging/settings';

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
 * Create a Supported Content profile
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsMessagingSupportedcontent(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/messaging/supportedcontent';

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
 * Search conversations
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsParticipantsAttributesSearch(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/participants/attributes/search';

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
 * Apply wrap-up for this conversation communication
 * 
 * This endpoint is deprecated. Please see the article https://help.genesys.cloud/articles/deprecation-legacy-co-browse-and-screenshare/
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} communicationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsScreenshareParticipantCommunicationWrapup(client, conversationId, participantId, communicationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/screenshares/{conversationId}/participants/{participantId}/communications/{communicationId}/wrapup';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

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
 * Apply wrap-up for this conversation communication
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} communicationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsSocialParticipantCommunicationWrapup(client, conversationId, participantId, communicationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/socials/{conversationId}/participants/{participantId}/communications/{communicationId}/wrapup';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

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
 * Apply wrap-up for this conversation communication
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} communicationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsVideoParticipantCommunicationWrapup(client, conversationId, participantId, communicationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/videos/{conversationId}/participants/{participantId}/communications/{communicationId}/wrapup';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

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
 * Generate a meetingId for a given conferenceId
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postConversationsVideosMeetings(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/videos/meetings';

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
 * Set the access attributes on a conversation.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putConversationAccessattributes(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/accessattributes';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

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
 * Create or update a single custom attributes record. Updating replaces all data with the provided fields.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putConversationCustomattributes(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/customattributes';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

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
 * Create or update a list of custom attributes records. Updating replaces all data with the provided fields.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putConversationCustomattributesBulk(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/customattributes/bulk';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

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
 * Set flagged reason on conversation participant to indicate bad conversation quality.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param { signal?: AbortSignal } [options]
 */
export async function putConversationParticipantFlaggedreason(client, conversationId, participantId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/participants/{participantId}/flaggedreason';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Set the secure attributes on a conversation.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putConversationSecureattributes(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/secureattributes';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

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
 * Update the tags on a conversation.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putConversationTags(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/{conversationId}/tags';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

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
 * Set uuiData to be sent on future commands.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} participantId
 * @param {*} communicationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putConversationsCallParticipantCommunicationUuidata(client, conversationId, participantId, communicationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/calls/{conversationId}/participants/{participantId}/communications/{communicationId}/uuidata';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));
  _path = _path.replace('{' + 'participantId' + '}', encodeURIComponent(String(participantId)));
  _path = _path.replace('{' + 'communicationId' + '}', encodeURIComponent(String(communicationId)));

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
 * Update a conversation by setting its recording state
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putConversationsCallRecordingstate(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/calls/{conversationId}/recordingstate';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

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
 * Update a conversation by setting its recording state
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putConversationsCallbackRecordingstate(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/callbacks/{conversationId}/recordingstate';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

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
 * Update a conversation by setting its recording state
 * 
 * This endpoint is deprecated. Please see the article https://help.genesys.cloud/articles/deprecation-legacy-co-browse-and-screenshare/
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putConversationsCobrowsesessionRecordingstate(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/cobrowsesessions/{conversationId}/recordingstate';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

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
 * Update a schema
 * @param {GenesysPKCEClient} client
 * @param {*} schemaId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putConversationsCustomattributesSchema(client, schemaId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/customattributes/schemas/{schemaId}';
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
 * Update conversation draft reply
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putConversationsEmailMessagesDraft(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/emails/{conversationId}/messages/draft';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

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
 * Update a conversation by setting its recording state
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putConversationsEmailRecordingstate(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/emails/{conversationId}/recordingstate';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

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
 * @param {*} keyconfigurationsId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putConversationsKeyconfiguration(client, keyconfigurationsId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/keyconfigurations/{keyconfigurationsId}';
  _path = _path.replace('{' + 'keyconfigurationsId' + '}', encodeURIComponent(String(keyconfigurationsId)));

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
 * Update a conversation by setting its recording state
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putConversationsMessageRecordingstate(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messages/{conversationId}/recordingstate';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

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
 * Create an identity resolution settings for a Apple messaging integration
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putConversationsMessagingIdentityresolutionIntegrationsAppleIntegrationId(client, integrationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messaging/identityresolution/integrations/apple/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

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
 * Create an identity resolution settings for a Facebook messaging integration
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putConversationsMessagingIdentityresolutionIntegrationsFacebookIntegrationId(client, integrationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messaging/identityresolution/integrations/facebook/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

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
 * Create identity resolution settings for an Instagram messaging integration
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putConversationsMessagingIdentityresolutionIntegrationsInstagramIntegrationId(client, integrationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messaging/identityresolution/integrations/instagram/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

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
 * Update an open messaging integration Identity Resolution settings
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putConversationsMessagingIdentityresolutionIntegrationsOpenIntegrationId(client, integrationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messaging/identityresolution/integrations/open/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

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
 * Create an identity resolution settings for an X (Formally Twitter) messaging integration
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putConversationsMessagingIdentityresolutionIntegrationsTwitterIntegrationId(client, integrationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messaging/identityresolution/integrations/twitter/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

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
 * Update a whatsApp integration Identity Resolution settings
 * @param {GenesysPKCEClient} client
 * @param {*} integrationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putConversationsMessagingIdentityresolutionIntegrationsWhatsappIntegrationId(client, integrationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/messaging/identityresolution/integrations/whatsapp/{integrationId}';
  _path = _path.replace('{' + 'integrationId' + '}', encodeURIComponent(String(integrationId)));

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
 * Set the organization's default setting that may be applied to to integrations without settings
 * 
 * When an integration is created a settings ID may be assigned to it. If the settings ID is not supplied, the default settings will be assigned to it.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putConversationsMessagingSettingsDefault(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/messaging/settings/default';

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
 * Set the organization's default supported content profile that may be assigned to an integration when it is created.
 * 
 * When an integration is created a supported content ID may be assigned to it. If the supported content ID is not supplied, the default supported content profile will be assigned to it.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putConversationsMessagingSupportedcontentDefault(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/messaging/supportedcontent/default';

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
 * Update conversation threading window timeline for each messaging type
 * 
 * PUT Conversation messaging threading timeline is intended to set the conversation threading settings for ALL messengerTypes. If you omit a messengerType in the request body then the setting for that messengerType will use the platform default value. The PUT replaces the existing setting(s) that were previously set for each messengerType.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putConversationsMessagingThreadingtimeline(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/conversations/messaging/threadingtimeline';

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
 * Update a conversation by setting its recording state
 * 
 * This endpoint is deprecated. Please see the article https://help.genesys.cloud/articles/deprecation-legacy-co-browse-and-screenshare/
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putConversationsScreenshareRecordingstate(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/screenshares/{conversationId}/recordingstate';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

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
 * Update a conversation by setting its recording state
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putConversationsSocialRecordingstate(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/socials/{conversationId}/recordingstate';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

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
 * Update a conversation by setting its recording state
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putConversationsVideoRecordingstate(client, conversationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/conversations/videos/{conversationId}/recordingstate';
  _path = _path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

