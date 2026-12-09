import { GenesysPKCEClient } from './client.js';

/**
 * Delete attempt limits
 * @param {GenesysPKCEClient} client
 * @param {*} attemptLimitsId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOutboundAttemptlimit(client, attemptLimitsId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/attemptlimits/{attemptLimitsId}';
  path = path.replace('{' + 'attemptLimitsId' + '}', encodeURIComponent(String(attemptLimitsId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete callable time set
 * @param {GenesysPKCEClient} client
 * @param {*} callableTimeSetId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOutboundCallabletimeset(client, callableTimeSetId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/callabletimesets/{callableTimeSetId}';
  path = path.replace('{' + 'callableTimeSetId' + '}', encodeURIComponent(String(callableTimeSetId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete a dialer call analysis response set.
 * @param {GenesysPKCEClient} client
 * @param {*} callAnalysisSetId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOutboundCallanalysisresponseset(client, callAnalysisSetId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/callanalysisresponsesets/{callAnalysisSetId}';
  path = path.replace('{' + 'callAnalysisSetId' + '}', encodeURIComponent(String(callAnalysisSetId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete a campaign.
 * @param {GenesysPKCEClient} client
 * @param {*} campaignId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOutboundCampaign(client, campaignId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/campaigns/{campaignId}';
  path = path.replace('{' + 'campaignId' + '}', encodeURIComponent(String(campaignId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Reset campaign progress and recycle the campaign
 * @param {GenesysPKCEClient} client
 * @param {*} campaignId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOutboundCampaignProgress(client, campaignId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/campaigns/{campaignId}/progress';
  path = path.replace('{' + 'campaignId' + '}', encodeURIComponent(String(campaignId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete Campaign Rule
 * @param {GenesysPKCEClient} client
 * @param {*} campaignRuleId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOutboundCampaignrule(client, campaignRuleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/campaignrules/{campaignRuleId}';
  path = path.replace('{' + 'campaignRuleId' + '}', encodeURIComponent(String(campaignRuleId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete a contact list.
 * @param {GenesysPKCEClient} client
 * @param {*} contactListId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOutboundContactlist(client, contactListId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/contactlists/{contactListId}';
  path = path.replace('{' + 'contactListId' + '}', encodeURIComponent(String(contactListId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete a contact.
 * @param {GenesysPKCEClient} client
 * @param {*} contactListId
 * @param {*} contactId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOutboundContactlistContact(client, contactListId, contactId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/contactlists/{contactListId}/contacts/{contactId}';
  path = path.replace('{' + 'contactListId' + '}', encodeURIComponent(String(contactListId)));
  path = path.replace('{' + 'contactId' + '}', encodeURIComponent(String(contactId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete contacts from a contact list. Only contacts that are not in use by any campaign will be deleted
 * @param {GenesysPKCEClient} client
 * @param {*} contactListId
 * @param {*} contactIds
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOutboundContactlistContacts(client, contactListId, contactIds, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/contactlists/{contactListId}/contacts';
  path = path.replace('{' + 'contactListId' + '}', encodeURIComponent(String(contactListId)));

  const query = new URLSearchParams();
  if (Array.isArray(contactIds)) {
    for (const item of contactIds) {
      if (item !== undefined && item !== null) query.append('contactIds', String(item));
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
 * Delete Contact List Filter
 * @param {GenesysPKCEClient} client
 * @param {*} contactListFilterId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOutboundContactlistfilter(client, contactListFilterId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/contactlistfilters/{contactListFilterId}';
  path = path.replace('{' + 'contactListFilterId' + '}', encodeURIComponent(String(contactListFilterId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete multiple contact lists.
 * @param {GenesysPKCEClient} client
 * @param {*} id
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOutboundContactlists(client, id, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/contactlists';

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
 * Delete Contact List Template
 * @param {GenesysPKCEClient} client
 * @param {*} contactListTemplateId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOutboundContactlisttemplate(client, contactListTemplateId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/contactlisttemplates/{contactListTemplateId}';
  path = path.replace('{' + 'contactListTemplateId' + '}', encodeURIComponent(String(contactListTemplateId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete multiple contact list templates.
 * @param {GenesysPKCEClient} client
 * @param {*} id
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOutboundContactlisttemplates(client, id, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/contactlisttemplates';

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
 * Delete an Outbound Digital Rule Set
 * @param {GenesysPKCEClient} client
 * @param {*} digitalRuleSetId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOutboundDigitalruleset(client, digitalRuleSetId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/digitalrulesets/{digitalRuleSetId}';
  path = path.replace('{' + 'digitalRuleSetId' + '}', encodeURIComponent(String(digitalRuleSetId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete dialer DNC list
 * @param {GenesysPKCEClient} client
 * @param {*} dncListId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOutboundDnclist(client, dncListId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/dnclists/{dncListId}';
  path = path.replace('{' + 'dncListId' + '}', encodeURIComponent(String(dncListId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Deletes all or expired custom exclusion column entries from a DNC list.
 * 
 * This operation is only for Internal DNC lists of custom exclusion column entries
 * @param {GenesysPKCEClient} client
 * @param {*} dncListId
 * @param { expiredOnly?: *, signal?: AbortSignal } [options]
 */
export async function deleteOutboundDnclistCustomexclusioncolumns(client, dncListId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expiredOnly, signal } = options || {};
  let path = '/api/v2/outbound/dnclists/{dncListId}/customexclusioncolumns';
  path = path.replace('{' + 'dncListId' + '}', encodeURIComponent(String(dncListId)));

  const query = new URLSearchParams();
  if (expiredOnly !== undefined && expiredOnly !== null) {
    query.set('expiredOnly', String(expiredOnly));
  }

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Deletes all or expired email addresses from a DNC list.
 * 
 * This operation is Only for Internal DNC lists of email addresses
 * @param {GenesysPKCEClient} client
 * @param {*} dncListId
 * @param { expiredOnly?: *, signal?: AbortSignal } [options]
 */
export async function deleteOutboundDnclistEmailaddresses(client, dncListId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expiredOnly, signal } = options || {};
  let path = '/api/v2/outbound/dnclists/{dncListId}/emailaddresses';
  path = path.replace('{' + 'dncListId' + '}', encodeURIComponent(String(dncListId)));

  const query = new URLSearchParams();
  if (expiredOnly !== undefined && expiredOnly !== null) {
    query.set('expiredOnly', String(expiredOnly));
  }

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Deletes all or expired phone numbers from a DNC list.
 * 
 * This operation is Only for Internal DNC lists of phone numbers
 * @param {GenesysPKCEClient} client
 * @param {*} dncListId
 * @param { expiredOnly?: *, signal?: AbortSignal } [options]
 */
export async function deleteOutboundDnclistPhonenumbers(client, dncListId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expiredOnly, signal } = options || {};
  let path = '/api/v2/outbound/dnclists/{dncListId}/phonenumbers';
  path = path.replace('{' + 'dncListId' + '}', encodeURIComponent(String(dncListId)));

  const query = new URLSearchParams();
  if (expiredOnly !== undefined && expiredOnly !== null) {
    query.set('expiredOnly', String(expiredOnly));
  }

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Deletes all or expired whatsApp numbers from a DNC list.
 * 
 * This operation is only for Internal DNC lists of whatsApp numbers
 * @param {GenesysPKCEClient} client
 * @param {*} dncListId
 * @param { expiredOnly?: *, signal?: AbortSignal } [options]
 */
export async function deleteOutboundDnclistWhatsappnumbers(client, dncListId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expiredOnly, signal } = options || {};
  let path = '/api/v2/outbound/dnclists/{dncListId}/whatsappnumbers';
  path = path.replace('{' + 'dncListId' + '}', encodeURIComponent(String(dncListId)));

  const query = new URLSearchParams();
  if (expiredOnly !== undefined && expiredOnly !== null) {
    query.set('expiredOnly', String(expiredOnly));
  }

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete File Specification Template
 * @param {GenesysPKCEClient} client
 * @param {*} fileSpecificationTemplateId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOutboundFilespecificationtemplate(client, fileSpecificationTemplateId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/filespecificationtemplates/{fileSpecificationTemplateId}';
  path = path.replace('{' + 'fileSpecificationTemplateId' + '}', encodeURIComponent(String(fileSpecificationTemplateId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete multiple file specification templates.
 * @param {GenesysPKCEClient} client
 * @param {*} id
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOutboundFilespecificationtemplatesBulk(client, id, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/filespecificationtemplates/bulk';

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
 * Delete Import Template
 * @param {GenesysPKCEClient} client
 * @param {*} importTemplateId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOutboundImporttemplate(client, importTemplateId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/importtemplates/{importTemplateId}';
  path = path.replace('{' + 'importTemplateId' + '}', encodeURIComponent(String(importTemplateId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete multiple import templates.
 * @param {GenesysPKCEClient} client
 * @param {*} id
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOutboundImporttemplates(client, id, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/importtemplates';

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
 * Delete an Outbound Messaging Campaign
 * @param {GenesysPKCEClient} client
 * @param {*} messagingCampaignId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOutboundMessagingcampaign(client, messagingCampaignId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/messagingcampaigns/{messagingCampaignId}';
  path = path.replace('{' + 'messagingCampaignId' + '}', encodeURIComponent(String(messagingCampaignId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Reset messaging campaign progress and recycle the messaging campaign
 * 
 * Documented permissions are applicable based on campaign type.
 * @param {GenesysPKCEClient} client
 * @param {*} messagingCampaignId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOutboundMessagingcampaignProgress(client, messagingCampaignId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/messagingcampaigns/{messagingCampaignId}/progress';
  path = path.replace('{' + 'messagingCampaignId' + '}', encodeURIComponent(String(messagingCampaignId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete a Rule Set.
 * @param {GenesysPKCEClient} client
 * @param {*} ruleSetId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOutboundRuleset(client, ruleSetId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/rulesets/{ruleSetId}';
  path = path.replace('{' + 'ruleSetId' + '}', encodeURIComponent(String(ruleSetId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete a dialer campaign schedule.
 * @param {GenesysPKCEClient} client
 * @param {*} campaignId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOutboundSchedulesCampaign(client, campaignId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/schedules/campaigns/{campaignId}';
  path = path.replace('{' + 'campaignId' + '}', encodeURIComponent(String(campaignId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete an email campaign schedule.
 * @param {GenesysPKCEClient} client
 * @param {*} emailCampaignId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOutboundSchedulesEmailcampaign(client, emailCampaignId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/schedules/emailcampaigns/{emailCampaignId}';
  path = path.replace('{' + 'emailCampaignId' + '}', encodeURIComponent(String(emailCampaignId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete a messaging campaign schedule.
 * @param {GenesysPKCEClient} client
 * @param {*} messagingCampaignId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOutboundSchedulesMessagingcampaign(client, messagingCampaignId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/schedules/messagingcampaigns/{messagingCampaignId}';
  path = path.replace('{' + 'messagingCampaignId' + '}', encodeURIComponent(String(messagingCampaignId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete a dialer sequence schedule.
 * @param {GenesysPKCEClient} client
 * @param {*} sequenceId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOutboundSchedulesSequence(client, sequenceId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/schedules/sequences/{sequenceId}';
  path = path.replace('{' + 'sequenceId' + '}', encodeURIComponent(String(sequenceId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete a WhatsApp campaign schedule.
 * @param {GenesysPKCEClient} client
 * @param {*} whatsAppCampaignId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOutboundSchedulesWhatsappcampaign(client, whatsAppCampaignId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/schedules/whatsappcampaigns/{whatsAppCampaignId}';
  path = path.replace('{' + 'whatsAppCampaignId' + '}', encodeURIComponent(String(whatsAppCampaignId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete a dialer campaign sequence.
 * @param {GenesysPKCEClient} client
 * @param {*} sequenceId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteOutboundSequence(client, sequenceId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/sequences/{sequenceId}';
  path = path.replace('{' + 'sequenceId' + '}', encodeURIComponent(String(sequenceId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get attempt limits
 * @param {GenesysPKCEClient} client
 * @param {*} attemptLimitsId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundAttemptlimit(client, attemptLimitsId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/attemptlimits/{attemptLimitsId}';
  path = path.replace('{' + 'attemptLimitsId' + '}', encodeURIComponent(String(attemptLimitsId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Query attempt limits list
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, allowEmptyResult?: *, filterType?: *, name?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundAttemptlimits(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, allowEmptyResult, filterType, name, sortBy, sortOrder, signal } = options || {};
  const path = '/api/v2/outbound/attemptlimits';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (allowEmptyResult !== undefined && allowEmptyResult !== null) {
    query.set('allowEmptyResult', String(allowEmptyResult));
  }
  if (filterType !== undefined && filterType !== null) {
    query.set('filterType', String(filterType));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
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
 * Fetches all pages for getOutboundAttemptlimits and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, allowEmptyResult?: *, filterType?: *, name?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundAttemptlimitsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getOutboundAttemptlimits(client, nextOpts);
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
 * Get callable time set
 * @param {GenesysPKCEClient} client
 * @param {*} callableTimeSetId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundCallabletimeset(client, callableTimeSetId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/callabletimesets/{callableTimeSetId}';
  path = path.replace('{' + 'callableTimeSetId' + '}', encodeURIComponent(String(callableTimeSetId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Query callable time set list
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, allowEmptyResult?: *, filterType?: *, name?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundCallabletimesets(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, allowEmptyResult, filterType, name, sortBy, sortOrder, signal } = options || {};
  const path = '/api/v2/outbound/callabletimesets';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (allowEmptyResult !== undefined && allowEmptyResult !== null) {
    query.set('allowEmptyResult', String(allowEmptyResult));
  }
  if (filterType !== undefined && filterType !== null) {
    query.set('filterType', String(filterType));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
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
 * Fetches all pages for getOutboundCallabletimesets and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, allowEmptyResult?: *, filterType?: *, name?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundCallabletimesetsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getOutboundCallabletimesets(client, nextOpts);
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
 * Get a dialer call analysis response set.
 * @param {GenesysPKCEClient} client
 * @param {*} callAnalysisSetId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundCallanalysisresponseset(client, callAnalysisSetId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/callanalysisresponsesets/{callAnalysisSetId}';
  path = path.replace('{' + 'callAnalysisSetId' + '}', encodeURIComponent(String(callAnalysisSetId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Query a list of dialer call analysis response sets.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, allowEmptyResult?: *, filterType?: *, name?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundCallanalysisresponsesets(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, allowEmptyResult, filterType, name, sortBy, sortOrder, signal } = options || {};
  const path = '/api/v2/outbound/callanalysisresponsesets';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (allowEmptyResult !== undefined && allowEmptyResult !== null) {
    query.set('allowEmptyResult', String(allowEmptyResult));
  }
  if (filterType !== undefined && filterType !== null) {
    query.set('filterType', String(filterType));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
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
 * Fetches all pages for getOutboundCallanalysisresponsesets and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, allowEmptyResult?: *, filterType?: *, name?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundCallanalysisresponsesetsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getOutboundCallanalysisresponsesets(client, nextOpts);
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
 * Get dialer campaign.
 * @param {GenesysPKCEClient} client
 * @param {*} campaignId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundCampaign(client, campaignId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/campaigns/{campaignId}';
  path = path.replace('{' + 'campaignId' + '}', encodeURIComponent(String(campaignId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get a preview of how agents will be mapped to this campaign's contact list.
 * @param {GenesysPKCEClient} client
 * @param {*} campaignId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundCampaignAgentownedmappingpreviewResults(client, campaignId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/campaigns/{campaignId}/agentownedmappingpreview/results';
  path = path.replace('{' + 'campaignId' + '}', encodeURIComponent(String(campaignId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get campaign diagnostics
 * @param {GenesysPKCEClient} client
 * @param {*} campaignId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundCampaignDiagnostics(client, campaignId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/campaigns/{campaignId}/diagnostics';
  path = path.replace('{' + 'campaignId' + '}', encodeURIComponent(String(campaignId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get dialer campaign interactions.
 * @param {GenesysPKCEClient} client
 * @param {*} campaignId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundCampaignInteractions(client, campaignId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/campaigns/{campaignId}/interactions';
  path = path.replace('{' + 'campaignId' + '}', encodeURIComponent(String(campaignId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get line distribution information for campaigns using same Edge Group or Site as given campaign
 * @param {GenesysPKCEClient} client
 * @param {*} campaignId
 * @param { includeOnlyActiveCampaigns?: *, edgeGroupId?: *, siteId?: *, useWeight?: *, relativeWeight?: *, outboundLineCount?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundCampaignLinedistribution(client, campaignId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeOnlyActiveCampaigns, edgeGroupId, siteId, useWeight, relativeWeight, outboundLineCount, signal } = options || {};
  let path = '/api/v2/outbound/campaigns/{campaignId}/linedistribution';
  path = path.replace('{' + 'campaignId' + '}', encodeURIComponent(String(campaignId)));

  const query = new URLSearchParams();
  if (includeOnlyActiveCampaigns !== undefined && includeOnlyActiveCampaigns !== null) {
    query.set('includeOnlyActiveCampaigns', String(includeOnlyActiveCampaigns));
  }
  if (edgeGroupId !== undefined && edgeGroupId !== null) {
    query.set('edgeGroupId', String(edgeGroupId));
  }
  if (siteId !== undefined && siteId !== null) {
    query.set('siteId', String(siteId));
  }
  if (useWeight !== undefined && useWeight !== null) {
    query.set('useWeight', String(useWeight));
  }
  if (relativeWeight !== undefined && relativeWeight !== null) {
    query.set('relativeWeight', String(relativeWeight));
  }
  if (outboundLineCount !== undefined && outboundLineCount !== null) {
    query.set('outboundLineCount', String(outboundLineCount));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get campaign progress
 * @param {GenesysPKCEClient} client
 * @param {*} campaignId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundCampaignProgress(client, campaignId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/campaigns/{campaignId}/progress';
  path = path.replace('{' + 'campaignId' + '}', encodeURIComponent(String(campaignId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get the remaining and total contact count for each skill combination in a skills campaign
 * @param {GenesysPKCEClient} client
 * @param {*} campaignId
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundCampaignSkillcombinations(client, campaignId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, signal } = options || {};
  let path = '/api/v2/outbound/campaigns/{campaignId}/skillcombinations';
  path = path.replace('{' + 'campaignId' + '}', encodeURIComponent(String(campaignId)));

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
 * Fetches all pages for getOutboundCampaignSkillcombinations and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} campaignId
 * @param { pageNumber?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundCampaignSkillcombinationsAllPages(client, campaignId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getOutboundCampaignSkillcombinations(client, campaignId, nextOpts);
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
 * Get statistics about a Dialer Campaign
 * @param {GenesysPKCEClient} client
 * @param {*} campaignId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundCampaignStats(client, campaignId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/campaigns/{campaignId}/stats';
  path = path.replace('{' + 'campaignId' + '}', encodeURIComponent(String(campaignId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get Campaign Rule
 * @param {GenesysPKCEClient} client
 * @param {*} campaignRuleId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundCampaignrule(client, campaignRuleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/campaignrules/{campaignRuleId}';
  path = path.replace('{' + 'campaignRuleId' + '}', encodeURIComponent(String(campaignRuleId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Query Campaign Rule list
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, allowEmptyResult?: *, filterType?: *, name?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundCampaignrules(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, allowEmptyResult, filterType, name, sortBy, sortOrder, signal } = options || {};
  const path = '/api/v2/outbound/campaignrules';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (allowEmptyResult !== undefined && allowEmptyResult !== null) {
    query.set('allowEmptyResult', String(allowEmptyResult));
  }
  if (filterType !== undefined && filterType !== null) {
    query.set('filterType', String(filterType));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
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
 * Fetches all pages for getOutboundCampaignrules and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, allowEmptyResult?: *, filterType?: *, name?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundCampaignrulesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getOutboundCampaignrules(client, nextOpts);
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
 * Query a list of dialer campaigns.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, filterType?: *, name?: *, id?: *, contactListId?: *, dncListIds?: *, distributionQueueId?: *, edgeGroupId?: *, callAnalysisResponseSetId?: *, divisionId?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundCampaigns(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, filterType, name, id, contactListId, dncListIds, distributionQueueId, edgeGroupId, callAnalysisResponseSetId, divisionId, sortBy, sortOrder, signal } = options || {};
  const path = '/api/v2/outbound/campaigns';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (filterType !== undefined && filterType !== null) {
    query.set('filterType', String(filterType));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) query.append('id', String(item));
    }
  }
  if (contactListId !== undefined && contactListId !== null) {
    query.set('contactListId', String(contactListId));
  }
  if (dncListIds !== undefined && dncListIds !== null) {
    query.set('dncListIds', String(dncListIds));
  }
  if (distributionQueueId !== undefined && distributionQueueId !== null) {
    query.set('distributionQueueId', String(distributionQueueId));
  }
  if (edgeGroupId !== undefined && edgeGroupId !== null) {
    query.set('edgeGroupId', String(edgeGroupId));
  }
  if (callAnalysisResponseSetId !== undefined && callAnalysisResponseSetId !== null) {
    query.set('callAnalysisResponseSetId', String(callAnalysisResponseSetId));
  }
  if (Array.isArray(divisionId)) {
    for (const item of divisionId) {
      if (item !== undefined && item !== null) query.append('divisionId', String(item));
    }
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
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
 * Fetches all pages for getOutboundCampaigns and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, filterType?: *, name?: *, id?: *, contactListId?: *, dncListIds?: *, distributionQueueId?: *, edgeGroupId?: *, callAnalysisResponseSetId?: *, divisionId?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundCampaignsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getOutboundCampaigns(client, nextOpts);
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
 * Query across all types of campaigns by division
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, id?: *, name?: *, divisionId?: *, mediaType?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundCampaignsAll(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, id, name, divisionId, mediaType, sortOrder, signal } = options || {};
  const path = '/api/v2/outbound/campaigns/all';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) query.append('id', String(item));
    }
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (Array.isArray(divisionId)) {
    for (const item of divisionId) {
      if (item !== undefined && item !== null) query.append('divisionId', String(item));
    }
  }
  if (Array.isArray(mediaType)) {
    for (const item of mediaType) {
      if (item !== undefined && item !== null) query.append('mediaType', String(item));
    }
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
 * Fetches all pages for getOutboundCampaignsAll and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, id?: *, name?: *, divisionId?: *, mediaType?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundCampaignsAllAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getOutboundCampaignsAll(client, nextOpts);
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
 * Query across all types of campaigns
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, id?: *, name?: *, divisionId?: *, mediaType?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundCampaignsAllDivisionviews(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, id, name, divisionId, mediaType, sortOrder, signal } = options || {};
  const path = '/api/v2/outbound/campaigns/all/divisionviews';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) query.append('id', String(item));
    }
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (Array.isArray(divisionId)) {
    for (const item of divisionId) {
      if (item !== undefined && item !== null) query.append('divisionId', String(item));
    }
  }
  if (Array.isArray(mediaType)) {
    for (const item of mediaType) {
      if (item !== undefined && item !== null) query.append('mediaType', String(item));
    }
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
 * Fetches all pages for getOutboundCampaignsAllDivisionviews and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, id?: *, name?: *, divisionId?: *, mediaType?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundCampaignsAllDivisionviewsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getOutboundCampaignsAllDivisionviews(client, nextOpts);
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
 * Get a basic Campaign information object
 * 
 * This returns a simplified version of a Campaign, consisting of name and division.
 * @param {GenesysPKCEClient} client
 * @param {*} campaignId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundCampaignsDivisionview(client, campaignId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/campaigns/divisionviews/{campaignId}';
  path = path.replace('{' + 'campaignId' + '}', encodeURIComponent(String(campaignId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Query a list of basic Campaign information objects
 * 
 * This returns a simplified version of a Campaign, consisting of name and division.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, filterType?: *, name?: *, id?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundCampaignsDivisionviews(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, filterType, name, id, sortBy, sortOrder, signal } = options || {};
  const path = '/api/v2/outbound/campaigns/divisionviews';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (filterType !== undefined && filterType !== null) {
    query.set('filterType', String(filterType));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) query.append('id', String(item));
    }
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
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
 * Fetches all pages for getOutboundCampaignsDivisionviews and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, filterType?: *, name?: *, id?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundCampaignsDivisionviewsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getOutboundCampaignsDivisionviews(client, nextOpts);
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
 * Get a dialer contact list.
 * @param {GenesysPKCEClient} client
 * @param {*} contactListId
 * @param { includeImportStatus?: *, includeSize?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundContactlist(client, contactListId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeImportStatus, includeSize, signal } = options || {};
  let path = '/api/v2/outbound/contactlists/{contactListId}';
  path = path.replace('{' + 'contactListId' + '}', encodeURIComponent(String(contactListId)));

  const query = new URLSearchParams();
  if (includeImportStatus !== undefined && includeImportStatus !== null) {
    query.set('includeImportStatus', String(includeImportStatus));
  }
  if (includeSize !== undefined && includeSize !== null) {
    query.set('includeSize', String(includeSize));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get a contact.
 * @param {GenesysPKCEClient} client
 * @param {*} contactListId
 * @param {*} contactId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundContactlistContact(client, contactListId, contactId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/contactlists/{contactListId}/contacts/{contactId}';
  path = path.replace('{' + 'contactListId' + '}', encodeURIComponent(String(contactListId)));
  path = path.replace('{' + 'contactId' + '}', encodeURIComponent(String(contactId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get bulk operation job.
 * @param {GenesysPKCEClient} client
 * @param {*} contactListId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundContactlistContactsBulkJob(client, contactListId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/contactlists/{contactListId}/contacts/bulk/jobs/{jobId}';
  path = path.replace('{' + 'contactListId' + '}', encodeURIComponent(String(contactListId)));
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
 * Get 10 most recent bulk operation jobs associated with contact list.
 * @param {GenesysPKCEClient} client
 * @param {*} contactListId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundContactlistContactsBulkJobs(client, contactListId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/contactlists/{contactListId}/contacts/bulk/jobs';
  path = path.replace('{' + 'contactListId' + '}', encodeURIComponent(String(contactListId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get the URI of a contact list export.
 * @param {GenesysPKCEClient} client
 * @param {*} contactListId
 * @param { download?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundContactlistExport(client, contactListId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { download, signal } = options || {};
  let path = '/api/v2/outbound/contactlists/{contactListId}/export';
  path = path.replace('{' + 'contactListId' + '}', encodeURIComponent(String(contactListId)));

  const query = new URLSearchParams();
  if (download !== undefined && download !== null) {
    query.set('download', String(download));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get dialer contactList import status.
 * @param {GenesysPKCEClient} client
 * @param {*} contactListId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundContactlistImportstatus(client, contactListId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/contactlists/{contactListId}/importstatus';
  path = path.replace('{' + 'contactListId' + '}', encodeURIComponent(String(contactListId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Preview the result of applying Automatic Time Zone Mapping to a contact list
 * @param {GenesysPKCEClient} client
 * @param {*} contactListId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundContactlistTimezonemappingpreview(client, contactListId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/contactlists/{contactListId}/timezonemappingpreview';
  path = path.replace('{' + 'contactListId' + '}', encodeURIComponent(String(contactListId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get Contact list filter
 * @param {GenesysPKCEClient} client
 * @param {*} contactListFilterId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundContactlistfilter(client, contactListFilterId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/contactlistfilters/{contactListFilterId}';
  path = path.replace('{' + 'contactListFilterId' + '}', encodeURIComponent(String(contactListFilterId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Query Contact list filters
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, allowEmptyResult?: *, filterType?: *, name?: *, sortBy?: *, sortOrder?: *, contactListId?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundContactlistfilters(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, allowEmptyResult, filterType, name, sortBy, sortOrder, contactListId, signal } = options || {};
  const path = '/api/v2/outbound/contactlistfilters';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (allowEmptyResult !== undefined && allowEmptyResult !== null) {
    query.set('allowEmptyResult', String(allowEmptyResult));
  }
  if (filterType !== undefined && filterType !== null) {
    query.set('filterType', String(filterType));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    query.set('sortOrder', String(sortOrder));
  }
  if (contactListId !== undefined && contactListId !== null) {
    query.set('contactListId', String(contactListId));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetches all pages for getOutboundContactlistfilters and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, allowEmptyResult?: *, filterType?: *, name?: *, sortBy?: *, sortOrder?: *, contactListId?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundContactlistfiltersAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getOutboundContactlistfilters(client, nextOpts);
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
 * Query a list of contact lists.
 * 
 * Any ContactList field can be used as a query parameter to filter results. Multiple values can be specified for a field, and filter type prefixes can be used inline. Example: dateCreated=greaterthan:2025-01-01T00:00:00.000Z&dateCreated=lessthan:2027-01-01T00:00:00.000Z. See https://developer.genesys.cloud/routing/outbound/filter-type for available filter types.
 * @param {GenesysPKCEClient} client
 * @param { includeImportStatus?: *, includeSize?: *, pageSize?: *, pageNumber?: *, allowEmptyResult?: *, filterType?: *, name?: *, id?: *, divisionId?: *, timeZone?: *, dateExpiration?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundContactlists(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeImportStatus, includeSize, pageSize, pageNumber, allowEmptyResult, filterType, name, id, divisionId, timeZone, dateExpiration, sortBy, sortOrder, signal } = options || {};
  const path = '/api/v2/outbound/contactlists';

  const query = new URLSearchParams();
  if (includeImportStatus !== undefined && includeImportStatus !== null) {
    query.set('includeImportStatus', String(includeImportStatus));
  }
  if (includeSize !== undefined && includeSize !== null) {
    query.set('includeSize', String(includeSize));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (allowEmptyResult !== undefined && allowEmptyResult !== null) {
    query.set('allowEmptyResult', String(allowEmptyResult));
  }
  if (filterType !== undefined && filterType !== null) {
    query.set('filterType', String(filterType));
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
  if (timeZone !== undefined && timeZone !== null) {
    query.set('timeZone', String(timeZone));
  }
  if (Array.isArray(dateExpiration)) {
    for (const item of dateExpiration) {
      if (item !== undefined && item !== null) query.append('dateExpiration', String(item));
    }
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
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
 * Fetches all pages for getOutboundContactlists and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { includeImportStatus?: *, includeSize?: *, pageSize?: *, pageNumber?: *, allowEmptyResult?: *, filterType?: *, name?: *, id?: *, divisionId?: *, timeZone?: *, dateExpiration?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundContactlistsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getOutboundContactlists(client, nextOpts);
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
 * Get a basic ContactList information object
 * 
 * This returns a simplified version of a ContactList, consisting of the name, division, column names, phone columns, import status, and size.
 * @param {GenesysPKCEClient} client
 * @param {*} contactListId
 * @param { includeImportStatus?: *, includeSize?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundContactlistsDivisionview(client, contactListId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeImportStatus, includeSize, signal } = options || {};
  let path = '/api/v2/outbound/contactlists/divisionviews/{contactListId}';
  path = path.replace('{' + 'contactListId' + '}', encodeURIComponent(String(contactListId)));

  const query = new URLSearchParams();
  if (includeImportStatus !== undefined && includeImportStatus !== null) {
    query.set('includeImportStatus', String(includeImportStatus));
  }
  if (includeSize !== undefined && includeSize !== null) {
    query.set('includeSize', String(includeSize));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Query a list of simplified contact list objects.
 * 
 * This return a simplified version of contact lists, consisting of the name, division, column names, phone columns, import status, and size.
 * @param {GenesysPKCEClient} client
 * @param { includeImportStatus?: *, includeSize?: *, pageSize?: *, pageNumber?: *, filterType?: *, name?: *, id?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundContactlistsDivisionviews(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeImportStatus, includeSize, pageSize, pageNumber, filterType, name, id, sortBy, sortOrder, signal } = options || {};
  const path = '/api/v2/outbound/contactlists/divisionviews';

  const query = new URLSearchParams();
  if (includeImportStatus !== undefined && includeImportStatus !== null) {
    query.set('includeImportStatus', String(includeImportStatus));
  }
  if (includeSize !== undefined && includeSize !== null) {
    query.set('includeSize', String(includeSize));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (filterType !== undefined && filterType !== null) {
    query.set('filterType', String(filterType));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) query.append('id', String(item));
    }
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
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
 * Fetches all pages for getOutboundContactlistsDivisionviews and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { includeImportStatus?: *, includeSize?: *, pageSize?: *, pageNumber?: *, filterType?: *, name?: *, id?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundContactlistsDivisionviewsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getOutboundContactlistsDivisionviews(client, nextOpts);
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
 * Get Contact List Template
 * @param {GenesysPKCEClient} client
 * @param {*} contactListTemplateId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundContactlisttemplate(client, contactListTemplateId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/contactlisttemplates/{contactListTemplateId}';
  path = path.replace('{' + 'contactListTemplateId' + '}', encodeURIComponent(String(contactListTemplateId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Query a list of contact list templates
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, allowEmptyResult?: *, filterType?: *, name?: *, timeZone?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundContactlisttemplates(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, allowEmptyResult, filterType, name, timeZone, sortBy, sortOrder, signal } = options || {};
  const path = '/api/v2/outbound/contactlisttemplates';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (allowEmptyResult !== undefined && allowEmptyResult !== null) {
    query.set('allowEmptyResult', String(allowEmptyResult));
  }
  if (filterType !== undefined && filterType !== null) {
    query.set('filterType', String(filterType));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (timeZone !== undefined && timeZone !== null) {
    query.set('timeZone', String(timeZone));
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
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
 * Fetches all pages for getOutboundContactlisttemplates and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, allowEmptyResult?: *, filterType?: *, name?: *, timeZone?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundContactlisttemplatesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getOutboundContactlisttemplates(client, nextOpts);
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
 * Get current state for a campaign
 * @param {GenesysPKCEClient} client
 * @param {*} campaignId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundDiagnosticsCampaignCurrentstate(client, campaignId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/diagnostics/campaigns/{campaignId}/currentstate';
  path = path.replace('{' + 'campaignId' + '}', encodeURIComponent(String(campaignId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get diagnostic summary for a single campaign
 * @param {GenesysPKCEClient} client
 * @param {*} campaignId
 * @param {*} start
 * @param {*} end
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundDiagnosticsCampaignSummary(client, campaignId, start, end, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/diagnostics/campaigns/{campaignId}/summary';
  path = path.replace('{' + 'campaignId' + '}', encodeURIComponent(String(campaignId)));

  const query = new URLSearchParams();
  if (start !== undefined && start !== null) {
    query.set('start', String(start));
  }
  if (end !== undefined && end !== null) {
    query.set('end', String(end));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get an Outbound Digital Rule Set
 * @param {GenesysPKCEClient} client
 * @param {*} digitalRuleSetId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundDigitalruleset(client, digitalRuleSetId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/digitalrulesets/{digitalRuleSetId}';
  path = path.replace('{' + 'digitalRuleSetId' + '}', encodeURIComponent(String(digitalRuleSetId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Query a list of Outbound Digital Rule Sets
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, sortOrder?: *, name?: *, id?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundDigitalrulesets(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, sortOrder, name, id, signal } = options || {};
  const path = '/api/v2/outbound/digitalrulesets';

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

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetches all pages for getOutboundDigitalrulesets and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, sortOrder?: *, name?: *, id?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundDigitalrulesetsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getOutboundDigitalrulesets(client, nextOpts);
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
 * Get dialer DNC list
 * @param {GenesysPKCEClient} client
 * @param {*} dncListId
 * @param { includeImportStatus?: *, includeSize?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundDnclist(client, dncListId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeImportStatus, includeSize, signal } = options || {};
  let path = '/api/v2/outbound/dnclists/{dncListId}';
  path = path.replace('{' + 'dncListId' + '}', encodeURIComponent(String(dncListId)));

  const query = new URLSearchParams();
  if (includeImportStatus !== undefined && includeImportStatus !== null) {
    query.set('includeImportStatus', String(includeImportStatus));
  }
  if (includeSize !== undefined && includeSize !== null) {
    query.set('includeSize', String(includeSize));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get the URI of a DNC list export.
 * @param {GenesysPKCEClient} client
 * @param {*} dncListId
 * @param { download?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundDnclistExport(client, dncListId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { download, signal } = options || {};
  let path = '/api/v2/outbound/dnclists/{dncListId}/export';
  path = path.replace('{' + 'dncListId' + '}', encodeURIComponent(String(dncListId)));

  const query = new URLSearchParams();
  if (download !== undefined && download !== null) {
    query.set('download', String(download));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get dialer dncList import status.
 * @param {GenesysPKCEClient} client
 * @param {*} dncListId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundDnclistImportstatus(client, dncListId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/dnclists/{dncListId}/importstatus';
  path = path.replace('{' + 'dncListId' + '}', encodeURIComponent(String(dncListId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Query dialer DNC lists
 * @param {GenesysPKCEClient} client
 * @param { includeImportStatus?: *, includeSize?: *, pageSize?: *, pageNumber?: *, allowEmptyResult?: *, filterType?: *, name?: *, dncSourceType?: *, divisionId?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundDnclists(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeImportStatus, includeSize, pageSize, pageNumber, allowEmptyResult, filterType, name, dncSourceType, divisionId, sortBy, sortOrder, signal } = options || {};
  const path = '/api/v2/outbound/dnclists';

  const query = new URLSearchParams();
  if (includeImportStatus !== undefined && includeImportStatus !== null) {
    query.set('includeImportStatus', String(includeImportStatus));
  }
  if (includeSize !== undefined && includeSize !== null) {
    query.set('includeSize', String(includeSize));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (allowEmptyResult !== undefined && allowEmptyResult !== null) {
    query.set('allowEmptyResult', String(allowEmptyResult));
  }
  if (filterType !== undefined && filterType !== null) {
    query.set('filterType', String(filterType));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (dncSourceType !== undefined && dncSourceType !== null) {
    query.set('dncSourceType', String(dncSourceType));
  }
  if (Array.isArray(divisionId)) {
    for (const item of divisionId) {
      if (item !== undefined && item !== null) query.append('divisionId', String(item));
    }
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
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
 * Fetches all pages for getOutboundDnclists and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { includeImportStatus?: *, includeSize?: *, pageSize?: *, pageNumber?: *, allowEmptyResult?: *, filterType?: *, name?: *, dncSourceType?: *, divisionId?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundDnclistsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getOutboundDnclists(client, nextOpts);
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
 * Get a basic DncList information object
 * 
 * This returns a simplified version of a DncList, consisting of the name, division, import status, and size.
 * @param {GenesysPKCEClient} client
 * @param {*} dncListId
 * @param { includeImportStatus?: *, includeSize?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundDnclistsDivisionview(client, dncListId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeImportStatus, includeSize, signal } = options || {};
  let path = '/api/v2/outbound/dnclists/divisionviews/{dncListId}';
  path = path.replace('{' + 'dncListId' + '}', encodeURIComponent(String(dncListId)));

  const query = new URLSearchParams();
  if (includeImportStatus !== undefined && includeImportStatus !== null) {
    query.set('includeImportStatus', String(includeImportStatus));
  }
  if (includeSize !== undefined && includeSize !== null) {
    query.set('includeSize', String(includeSize));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Query a list of simplified dnc list objects.
 * 
 * This return a simplified version of dnc lists, consisting of the name, division, import status, and size.
 * @param {GenesysPKCEClient} client
 * @param { includeImportStatus?: *, includeSize?: *, pageSize?: *, pageNumber?: *, filterType?: *, name?: *, dncSourceType?: *, id?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundDnclistsDivisionviews(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeImportStatus, includeSize, pageSize, pageNumber, filterType, name, dncSourceType, id, sortBy, sortOrder, signal } = options || {};
  const path = '/api/v2/outbound/dnclists/divisionviews';

  const query = new URLSearchParams();
  if (includeImportStatus !== undefined && includeImportStatus !== null) {
    query.set('includeImportStatus', String(includeImportStatus));
  }
  if (includeSize !== undefined && includeSize !== null) {
    query.set('includeSize', String(includeSize));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (filterType !== undefined && filterType !== null) {
    query.set('filterType', String(filterType));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (dncSourceType !== undefined && dncSourceType !== null) {
    query.set('dncSourceType', String(dncSourceType));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) query.append('id', String(item));
    }
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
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
 * Fetches all pages for getOutboundDnclistsDivisionviews and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { includeImportStatus?: *, includeSize?: *, pageSize?: *, pageNumber?: *, filterType?: *, name?: *, dncSourceType?: *, id?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundDnclistsDivisionviewsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getOutboundDnclistsDivisionviews(client, nextOpts);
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
 * Get Dialer Event
 * @param {GenesysPKCEClient} client
 * @param {*} eventId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundEvent(client, eventId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/events/{eventId}';
  path = path.replace('{' + 'eventId' + '}', encodeURIComponent(String(eventId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Query Event Logs
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, filterType?: *, category?: *, level?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundEvents(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, filterType, category, level, sortBy, sortOrder, signal } = options || {};
  const path = '/api/v2/outbound/events';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (filterType !== undefined && filterType !== null) {
    query.set('filterType', String(filterType));
  }
  if (category !== undefined && category !== null) {
    query.set('category', String(category));
  }
  if (level !== undefined && level !== null) {
    query.set('level', String(level));
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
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
 * Fetches all pages for getOutboundEvents and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, filterType?: *, category?: *, level?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundEventsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getOutboundEvents(client, nextOpts);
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
 * Get File Specification Template
 * @param {GenesysPKCEClient} client
 * @param {*} fileSpecificationTemplateId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundFilespecificationtemplate(client, fileSpecificationTemplateId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/filespecificationtemplates/{fileSpecificationTemplateId}';
  path = path.replace('{' + 'fileSpecificationTemplateId' + '}', encodeURIComponent(String(fileSpecificationTemplateId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Query File Specification Templates
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, allowEmptyResult?: *, filterType?: *, name?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundFilespecificationtemplates(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, allowEmptyResult, filterType, name, sortBy, sortOrder, signal } = options || {};
  const path = '/api/v2/outbound/filespecificationtemplates';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (allowEmptyResult !== undefined && allowEmptyResult !== null) {
    query.set('allowEmptyResult', String(allowEmptyResult));
  }
  if (filterType !== undefined && filterType !== null) {
    query.set('filterType', String(filterType));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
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
 * Fetches all pages for getOutboundFilespecificationtemplates and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, allowEmptyResult?: *, filterType?: *, name?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundFilespecificationtemplatesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getOutboundFilespecificationtemplates(client, nextOpts);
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
 * Get Import Template
 * @param {GenesysPKCEClient} client
 * @param {*} importTemplateId
 * @param { includeImportStatus?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundImporttemplate(client, importTemplateId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeImportStatus, signal } = options || {};
  let path = '/api/v2/outbound/importtemplates/{importTemplateId}';
  path = path.replace('{' + 'importTemplateId' + '}', encodeURIComponent(String(importTemplateId)));

  const query = new URLSearchParams();
  if (includeImportStatus !== undefined && includeImportStatus !== null) {
    query.set('includeImportStatus', String(includeImportStatus));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get the import status for an import template.
 * @param {GenesysPKCEClient} client
 * @param {*} importTemplateId
 * @param { listNamePrefix?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundImporttemplateImportstatus(client, importTemplateId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { listNamePrefix, signal } = options || {};
  let path = '/api/v2/outbound/importtemplates/{importTemplateId}/importstatus';
  path = path.replace('{' + 'importTemplateId' + '}', encodeURIComponent(String(importTemplateId)));

  const query = new URLSearchParams();
  if (listNamePrefix !== undefined && listNamePrefix !== null) {
    query.set('listNamePrefix', String(listNamePrefix));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Query Import Templates
 * @param {GenesysPKCEClient} client
 * @param { includeImportStatus?: *, pageSize?: *, pageNumber?: *, allowEmptyResult?: *, filterType?: *, name?: *, sortBy?: *, sortOrder?: *, contactListTemplateId?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundImporttemplates(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeImportStatus, pageSize, pageNumber, allowEmptyResult, filterType, name, sortBy, sortOrder, contactListTemplateId, signal } = options || {};
  const path = '/api/v2/outbound/importtemplates';

  const query = new URLSearchParams();
  if (includeImportStatus !== undefined && includeImportStatus !== null) {
    query.set('includeImportStatus', String(includeImportStatus));
  }
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (allowEmptyResult !== undefined && allowEmptyResult !== null) {
    query.set('allowEmptyResult', String(allowEmptyResult));
  }
  if (filterType !== undefined && filterType !== null) {
    query.set('filterType', String(filterType));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    query.set('sortOrder', String(sortOrder));
  }
  if (contactListTemplateId !== undefined && contactListTemplateId !== null) {
    query.set('contactListTemplateId', String(contactListTemplateId));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetches all pages for getOutboundImporttemplates and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { includeImportStatus?: *, pageSize?: *, pageNumber?: *, allowEmptyResult?: *, filterType?: *, name?: *, sortBy?: *, sortOrder?: *, contactListTemplateId?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundImporttemplatesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getOutboundImporttemplates(client, nextOpts);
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
 * Get an Outbound Messaging Campaign
 * @param {GenesysPKCEClient} client
 * @param {*} messagingCampaignId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundMessagingcampaign(client, messagingCampaignId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/messagingcampaigns/{messagingCampaignId}';
  path = path.replace('{' + 'messagingCampaignId' + '}', encodeURIComponent(String(messagingCampaignId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get messaging campaign diagnostics
 * @param {GenesysPKCEClient} client
 * @param {*} messagingCampaignId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundMessagingcampaignDiagnostics(client, messagingCampaignId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/messagingcampaigns/{messagingCampaignId}/diagnostics';
  path = path.replace('{' + 'messagingCampaignId' + '}', encodeURIComponent(String(messagingCampaignId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get messaging campaign's progress
 * @param {GenesysPKCEClient} client
 * @param {*} messagingCampaignId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundMessagingcampaignProgress(client, messagingCampaignId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/messagingcampaigns/{messagingCampaignId}/progress';
  path = path.replace('{' + 'messagingCampaignId' + '}', encodeURIComponent(String(messagingCampaignId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Query a list of Messaging Campaigns
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, sortOrder?: *, name?: *, contactListId?: *, divisionId?: *, type?: *, senderSmsPhoneNumber?: *, id?: *, contentTemplateId?: *, campaignStatus?: *, ruleSetIds?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundMessagingcampaigns(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, sortOrder, name, contactListId, divisionId, type, senderSmsPhoneNumber, id, contentTemplateId, campaignStatus, ruleSetIds, signal } = options || {};
  const path = '/api/v2/outbound/messagingcampaigns';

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
  if (contactListId !== undefined && contactListId !== null) {
    query.set('contactListId', String(contactListId));
  }
  if (Array.isArray(divisionId)) {
    for (const item of divisionId) {
      if (item !== undefined && item !== null) query.append('divisionId', String(item));
    }
  }
  if (type !== undefined && type !== null) {
    query.set('type', String(type));
  }
  if (senderSmsPhoneNumber !== undefined && senderSmsPhoneNumber !== null) {
    query.set('senderSmsPhoneNumber', String(senderSmsPhoneNumber));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) query.append('id', String(item));
    }
  }
  if (contentTemplateId !== undefined && contentTemplateId !== null) {
    query.set('contentTemplateId', String(contentTemplateId));
  }
  if (campaignStatus !== undefined && campaignStatus !== null) {
    query.set('campaignStatus', String(campaignStatus));
  }
  if (Array.isArray(ruleSetIds)) {
    for (const item of ruleSetIds) {
      if (item !== undefined && item !== null) query.append('ruleSetIds', String(item));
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
 * Fetches all pages for getOutboundMessagingcampaigns and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, sortOrder?: *, name?: *, contactListId?: *, divisionId?: *, type?: *, senderSmsPhoneNumber?: *, id?: *, contentTemplateId?: *, campaignStatus?: *, ruleSetIds?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundMessagingcampaignsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getOutboundMessagingcampaigns(client, nextOpts);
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
 * Get a basic Messaging Campaign information object
 * 
 * This returns a simplified version of a Messaging Campaign, consisting of id, name, and division.
 * @param {GenesysPKCEClient} client
 * @param {*} messagingCampaignId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundMessagingcampaignsDivisionview(client, messagingCampaignId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/messagingcampaigns/divisionviews/{messagingCampaignId}';
  path = path.replace('{' + 'messagingCampaignId' + '}', encodeURIComponent(String(messagingCampaignId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Query a list of basic Messaging Campaign information objects
 * 
 * This returns a listing of simplified Messaging Campaigns, each consisting of id, name, and division.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortOrder?: *, name?: *, type?: *, id?: *, senderSmsPhoneNumber?: *, contentTemplateId?: *, campaignStatus?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundMessagingcampaignsDivisionviews(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortOrder, name, type, id, senderSmsPhoneNumber, contentTemplateId, campaignStatus, signal } = options || {};
  const path = '/api/v2/outbound/messagingcampaigns/divisionviews';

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
  if (type !== undefined && type !== null) {
    query.set('type', String(type));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) query.append('id', String(item));
    }
  }
  if (senderSmsPhoneNumber !== undefined && senderSmsPhoneNumber !== null) {
    query.set('senderSmsPhoneNumber', String(senderSmsPhoneNumber));
  }
  if (contentTemplateId !== undefined && contentTemplateId !== null) {
    query.set('contentTemplateId', String(contentTemplateId));
  }
  if (campaignStatus !== undefined && campaignStatus !== null) {
    query.set('campaignStatus', String(campaignStatus));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Fetches all pages for getOutboundMessagingcampaignsDivisionviews and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortOrder?: *, name?: *, type?: *, id?: *, senderSmsPhoneNumber?: *, contentTemplateId?: *, campaignStatus?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundMessagingcampaignsDivisionviewsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getOutboundMessagingcampaignsDivisionviews(client, nextOpts);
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
 * Get a Rule Set by ID.
 * @param {GenesysPKCEClient} client
 * @param {*} ruleSetId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundRuleset(client, ruleSetId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/rulesets/{ruleSetId}';
  path = path.replace('{' + 'ruleSetId' + '}', encodeURIComponent(String(ruleSetId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Query a list of Rule Sets.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, allowEmptyResult?: *, filterType?: *, name?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundRulesets(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, allowEmptyResult, filterType, name, sortBy, sortOrder, signal } = options || {};
  const path = '/api/v2/outbound/rulesets';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (allowEmptyResult !== undefined && allowEmptyResult !== null) {
    query.set('allowEmptyResult', String(allowEmptyResult));
  }
  if (filterType !== undefined && filterType !== null) {
    query.set('filterType', String(filterType));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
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
 * Fetches all pages for getOutboundRulesets and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, allowEmptyResult?: *, filterType?: *, name?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundRulesetsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getOutboundRulesets(client, nextOpts);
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
 * Get a dialer campaign schedule.
 * @param {GenesysPKCEClient} client
 * @param {*} campaignId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundSchedulesCampaign(client, campaignId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/schedules/campaigns/{campaignId}';
  path = path.replace('{' + 'campaignId' + '}', encodeURIComponent(String(campaignId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Query for a list of dialer campaign schedules.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundSchedulesCampaigns(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/schedules/campaigns';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get an email campaign schedule.
 * @param {GenesysPKCEClient} client
 * @param {*} emailCampaignId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundSchedulesEmailcampaign(client, emailCampaignId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/schedules/emailcampaigns/{emailCampaignId}';
  path = path.replace('{' + 'emailCampaignId' + '}', encodeURIComponent(String(emailCampaignId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Query for a list of email campaign schedules.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundSchedulesEmailcampaigns(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/schedules/emailcampaigns';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get a messaging campaign schedule.
 * @param {GenesysPKCEClient} client
 * @param {*} messagingCampaignId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundSchedulesMessagingcampaign(client, messagingCampaignId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/schedules/messagingcampaigns/{messagingCampaignId}';
  path = path.replace('{' + 'messagingCampaignId' + '}', encodeURIComponent(String(messagingCampaignId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Query for a list of messaging campaign schedules.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundSchedulesMessagingcampaigns(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/schedules/messagingcampaigns';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get a dialer sequence schedule.
 * @param {GenesysPKCEClient} client
 * @param {*} sequenceId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundSchedulesSequence(client, sequenceId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/schedules/sequences/{sequenceId}';
  path = path.replace('{' + 'sequenceId' + '}', encodeURIComponent(String(sequenceId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Query for a list of dialer sequence schedules.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundSchedulesSequences(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/schedules/sequences';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get a WhatsApp campaign schedule.
 * @param {GenesysPKCEClient} client
 * @param {*} whatsAppCampaignId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundSchedulesWhatsappcampaign(client, whatsAppCampaignId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/schedules/whatsappcampaigns/{whatsAppCampaignId}';
  path = path.replace('{' + 'whatsAppCampaignId' + '}', encodeURIComponent(String(whatsAppCampaignId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Query for a list of WhatsApp campaign schedules.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundSchedulesWhatsappcampaigns(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/schedules/whatsappcampaigns';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get a dialer campaign sequence.
 * @param {GenesysPKCEClient} client
 * @param {*} sequenceId
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundSequence(client, sequenceId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/sequences/{sequenceId}';
  path = path.replace('{' + 'sequenceId' + '}', encodeURIComponent(String(sequenceId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Query a list of dialer campaign sequences.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, allowEmptyResult?: *, filterType?: *, name?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundSequences(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, allowEmptyResult, filterType, name, sortBy, sortOrder, signal } = options || {};
  const path = '/api/v2/outbound/sequences';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    query.set('pageNumber', String(pageNumber));
  }
  if (allowEmptyResult !== undefined && allowEmptyResult !== null) {
    query.set('allowEmptyResult', String(allowEmptyResult));
  }
  if (filterType !== undefined && filterType !== null) {
    query.set('filterType', String(filterType));
  }
  if (name !== undefined && name !== null) {
    query.set('name', String(name));
  }
  if (sortBy !== undefined && sortBy !== null) {
    query.set('sortBy', String(sortBy));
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
 * Fetches all pages for getOutboundSequences and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, allowEmptyResult?: *, filterType?: *, name?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getOutboundSequencesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getOutboundSequences(client, nextOpts);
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
 * Get the outbound settings for this organization
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundSettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/settings';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get the Dialer wrap up code mapping.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getOutboundWrapupcodemappings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/wrapupcodemappings';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Update a campaign.
 * @param {GenesysPKCEClient} client
 * @param {*} campaignId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchOutboundCampaign(client, campaignId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/campaigns/{campaignId}';
  path = path.replace('{' + 'campaignId' + '}', encodeURIComponent(String(campaignId)));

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
 * Add entries to or delete entries from a DNC list.
 * 
 * Only Internal DNC lists may be deleted from
 * @param {GenesysPKCEClient} client
 * @param {*} dncListId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchOutboundDnclistCustomexclusioncolumns(client, dncListId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/dnclists/{dncListId}/customexclusioncolumns';
  path = path.replace('{' + 'dncListId' + '}', encodeURIComponent(String(dncListId)));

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
 * Add emails to or Delete emails from a DNC list.
 * 
 * Only Internal DNC lists may be added to or deleted from
 * @param {GenesysPKCEClient} client
 * @param {*} dncListId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchOutboundDnclistEmailaddresses(client, dncListId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/dnclists/{dncListId}/emailaddresses';
  path = path.replace('{' + 'dncListId' + '}', encodeURIComponent(String(dncListId)));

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
 * Add numbers to or delete numbers from a DNC list.
 * 
 * Only Internal DNC lists may be added to deleted from
 * @param {GenesysPKCEClient} client
 * @param {*} dncListId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchOutboundDnclistPhonenumbers(client, dncListId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/dnclists/{dncListId}/phonenumbers';
  path = path.replace('{' + 'dncListId' + '}', encodeURIComponent(String(dncListId)));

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
 * Add entries to or delete entries from a DNC list.
 * 
 * Only Internal DNC lists may be deleted from
 * @param {GenesysPKCEClient} client
 * @param {*} dncListId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchOutboundDnclistWhatsappnumbers(client, dncListId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/dnclists/{dncListId}/whatsappnumbers';
  path = path.replace('{' + 'dncListId' + '}', encodeURIComponent(String(dncListId)));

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
 * Update the outbound settings for this organization
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { useMaxCallsPerAgentDecimal?: *, signal?: AbortSignal } [options]
 */
export async function patchOutboundSettings(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { useMaxCallsPerAgentDecimal, signal } = options || {};
  const path = '/api/v2/outbound/settings';

  const query = new URLSearchParams();
  if (useMaxCallsPerAgentDecimal !== undefined && useMaxCallsPerAgentDecimal !== null) {
    query.set('useMaxCallsPerAgentDecimal', String(useMaxCallsPerAgentDecimal));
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
 * Create attempt limits
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundAttemptlimits(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/attemptlimits';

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
 * Create callable time set
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundCallabletimesets(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/callabletimesets';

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
 * Create a dialer call analysis response set.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundCallanalysisresponsesets(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/callanalysisresponsesets';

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
 * Initiate request for a preview of how agents will be mapped to this campaign's contact list.
 * @param {GenesysPKCEClient} client
 * @param {*} campaignId
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundCampaignAgentownedmappingpreview(client, campaignId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/campaigns/{campaignId}/agentownedmappingpreview';
  path = path.replace('{' + 'campaignId' + '}', encodeURIComponent(String(campaignId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Schedule a Callback for a Dialer Campaign (Deprecated)
 * 
 * This endpoint is deprecated and may have unexpected results. Please use "/conversations/{conversationId}/participants/{participantId}/callbacks instead."
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} campaignId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundCampaignCallbackSchedule(client, campaignId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/campaigns/{campaignId}/callback/schedule';
  path = path.replace('{' + 'campaignId' + '}', encodeURIComponent(String(campaignId)));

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
 * Start the campaign
 * @param {GenesysPKCEClient} client
 * @param {*} campaignId
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundCampaignStart(client, campaignId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/campaigns/{campaignId}/start';
  path = path.replace('{' + 'campaignId' + '}', encodeURIComponent(String(campaignId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Stop the campaign
 * @param {GenesysPKCEClient} client
 * @param {*} campaignId
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundCampaignStop(client, campaignId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/campaigns/{campaignId}/stop';
  path = path.replace('{' + 'campaignId' + '}', encodeURIComponent(String(campaignId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Create Campaign Rule
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundCampaignrules(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/campaignrules';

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
 * Create a campaign.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { useMaxCallsPerAgentDecimal?: *, signal?: AbortSignal } [options]
 */
export async function postOutboundCampaigns(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { useMaxCallsPerAgentDecimal, signal } = options || {};
  const path = '/api/v2/outbound/campaigns';

  const query = new URLSearchParams();
  if (useMaxCallsPerAgentDecimal !== undefined && useMaxCallsPerAgentDecimal !== null) {
    query.set('useMaxCallsPerAgentDecimal', String(useMaxCallsPerAgentDecimal));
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
 * Get performance data for a list of campaigns
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundCampaignsPerformanceQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/campaigns/performance/query';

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
 * Get progress for a list of campaigns
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundCampaignsProgress(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/campaigns/progress';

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
 * Deletes all contacts out of a list. All outstanding recalls or rule-scheduled callbacks for non-preview campaigns configured with the contactlist will be cancelled.
 * @param {GenesysPKCEClient} client
 * @param {*} contactListId
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundContactlistClear(client, contactListId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/contactlists/{contactListId}/clear';
  path = path.replace('{' + 'contactListId' + '}', encodeURIComponent(String(contactListId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Add contacts to a contact list.
 * @param {GenesysPKCEClient} client
 * @param {*} contactListId
 * @param {*} body
 * @param { priority?: *, clearSystemData?: *, doNotQueue?: *, signal?: AbortSignal } [options]
 */
export async function postOutboundContactlistContacts(client, contactListId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { priority, clearSystemData, doNotQueue, signal } = options || {};
  let path = '/api/v2/outbound/contactlists/{contactListId}/contacts';
  path = path.replace('{' + 'contactListId' + '}', encodeURIComponent(String(contactListId)));

  const query = new URLSearchParams();
  if (priority !== undefined && priority !== null) {
    query.set('priority', String(priority));
  }
  if (clearSystemData !== undefined && clearSystemData !== null) {
    query.set('clearSystemData', String(clearSystemData));
  }
  if (doNotQueue !== undefined && doNotQueue !== null) {
    query.set('doNotQueue', String(doNotQueue));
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
 * Get contacts from a contact list.
 * @param {GenesysPKCEClient} client
 * @param {*} contactListId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundContactlistContactsBulk(client, contactListId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/contactlists/{contactListId}/contacts/bulk';
  path = path.replace('{' + 'contactListId' + '}', encodeURIComponent(String(contactListId)));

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
 * Start an async job to delete contacts using a filter.
 * @param {GenesysPKCEClient} client
 * @param {*} contactListId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundContactlistContactsBulkRemove(client, contactListId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/contactlists/{contactListId}/contacts/bulk/remove';
  path = path.replace('{' + 'contactListId' + '}', encodeURIComponent(String(contactListId)));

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
 * Start an async job to bulk edit contacts.
 * @param {GenesysPKCEClient} client
 * @param {*} contactListId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundContactlistContactsBulkUpdate(client, contactListId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/contactlists/{contactListId}/contacts/bulk/update';
  path = path.replace('{' + 'contactListId' + '}', encodeURIComponent(String(contactListId)));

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
 * Query contacts from a contact list.
 * @param {GenesysPKCEClient} client
 * @param {*} contactListId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundContactlistContactsSearch(client, contactListId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/contactlists/{contactListId}/contacts/search';
  path = path.replace('{' + 'contactListId' + '}', encodeURIComponent(String(contactListId)));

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
 * Count contacts from a contact list matching filter criteria.
 * @param {GenesysPKCEClient} client
 * @param {*} contactListId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundContactlistContactsSearchCounts(client, contactListId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/contactlists/{contactListId}/contacts/search/counts';
  path = path.replace('{' + 'contactListId' + '}', encodeURIComponent(String(contactListId)));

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
 * Initiate the export of a contact list.
 * 
 * Returns 200 if received OK.
 * @param {GenesysPKCEClient} client
 * @param {*} contactListId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundContactlistExport(client, contactListId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/contactlists/{contactListId}/export';
  path = path.replace('{' + 'contactListId' + '}', encodeURIComponent(String(contactListId)));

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
 * Create Contact List Filter
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundContactlistfilters(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/contactlistfilters';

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
 * Retrieve multiple contact list filters
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundContactlistfiltersBulkRetrieve(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/contactlistfilters/bulk/retrieve';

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
 * Get a preview of the output of a contact list filter
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundContactlistfiltersPreview(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/contactlistfilters/preview';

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
 * Create a contact List.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundContactlists(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/contactlists';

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
 * Bulk update contact lists.
 * 
 * A maximum of 100 contact lists can be updated per request.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundContactlistsBulkUpdate(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/contactlists/bulk/update';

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
 * Generate presigned upload URL for contact list.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundContactlistsUploads(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/contactlists/uploads';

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
 * Create Contact List Template
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundContactlisttemplates(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/contactlisttemplates';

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
 * Add multiple contact list templates
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundContactlisttemplatesBulkAdd(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/contactlisttemplates/bulk/add';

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
 * Get multiple contact list templates
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundContactlisttemplatesBulkRetrieve(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/contactlisttemplates/bulk/retrieve';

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
 * Add phone numbers to a Dialer DNC list.
 * @param {GenesysPKCEClient} client
 * @param {*} conversationId
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundConversationDnc(client, conversationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/conversations/{conversationId}/dnc';
  path = path.replace('{' + 'conversationId' + '}', encodeURIComponent(String(conversationId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get current state for multiple campaigns
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundDiagnosticsCampaignsCurrentstateBulk(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/diagnostics/campaigns/currentstate/bulk';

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
 * Create an Outbound Digital Rule Set
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundDigitalrulesets(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/digitalrulesets';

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
 * Add email addresses to a DNC list.
 * 
 * Only Internal DNC lists may be appended to
 * @param {GenesysPKCEClient} client
 * @param {*} dncListId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundDnclistEmailaddresses(client, dncListId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/dnclists/{dncListId}/emailaddresses';
  path = path.replace('{' + 'dncListId' + '}', encodeURIComponent(String(dncListId)));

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
 * Initiate the export of a dnc list.
 * 
 * Returns 200 if received OK.
 * @param {GenesysPKCEClient} client
 * @param {*} dncListId
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundDnclistExport(client, dncListId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/dnclists/{dncListId}/export';
  path = path.replace('{' + 'dncListId' + '}', encodeURIComponent(String(dncListId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Add phone numbers to a DNC list.
 * 
 * Only Internal DNC lists may be appended to
 * @param {GenesysPKCEClient} client
 * @param {*} dncListId
 * @param {*} body
 * @param { expirationDateTime?: *, signal?: AbortSignal } [options]
 */
export async function postOutboundDnclistPhonenumbers(client, dncListId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expirationDateTime, signal } = options || {};
  let path = '/api/v2/outbound/dnclists/{dncListId}/phonenumbers';
  path = path.replace('{' + 'dncListId' + '}', encodeURIComponent(String(dncListId)));

  const query = new URLSearchParams();
  if (expirationDateTime !== undefined && expirationDateTime !== null) {
    query.set('expirationDateTime', String(expirationDateTime));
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
 * Create dialer DNC list
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundDnclists(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/dnclists';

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
 * Generate presigned upload URL for dnc list.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundDnclistsUploads(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/dnclists/uploads';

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
 * Create File Specification Template
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundFilespecificationtemplates(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/filespecificationtemplates';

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
 * Create Import Template
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundImporttemplates(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/importtemplates';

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
 * Add multiple import templates
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundImporttemplatesBulkAdd(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/importtemplates/bulk/add';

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
 * Start the campaign
 * 
 * Documented permissions are applicable based on campaign type.
 * @param {GenesysPKCEClient} client
 * @param {*} messagingCampaignId
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundMessagingcampaignStart(client, messagingCampaignId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/messagingcampaigns/{messagingCampaignId}/start';
  path = path.replace('{' + 'messagingCampaignId' + '}', encodeURIComponent(String(messagingCampaignId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Stop the campaign
 * 
 * Documented permissions are applicable based on campaign type.
 * @param {GenesysPKCEClient} client
 * @param {*} messagingCampaignId
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundMessagingcampaignStop(client, messagingCampaignId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/messagingcampaigns/{messagingCampaignId}/stop';
  path = path.replace('{' + 'messagingCampaignId' + '}', encodeURIComponent(String(messagingCampaignId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Create a Messaging Campaign
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundMessagingcampaigns(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/messagingcampaigns';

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
 * Get progress for a list of messaging campaigns
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundMessagingcampaignsProgress(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/messagingcampaigns/progress';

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
 * Create a Rule Set.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundRulesets(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/rulesets';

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
 * Create a new campaign sequence.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postOutboundSequences(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/sequences';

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
 * Update attempt limits
 * @param {GenesysPKCEClient} client
 * @param {*} attemptLimitsId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putOutboundAttemptlimit(client, attemptLimitsId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/attemptlimits/{attemptLimitsId}';
  path = path.replace('{' + 'attemptLimitsId' + '}', encodeURIComponent(String(attemptLimitsId)));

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
 * Update callable time set
 * @param {GenesysPKCEClient} client
 * @param {*} callableTimeSetId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putOutboundCallabletimeset(client, callableTimeSetId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/callabletimesets/{callableTimeSetId}';
  path = path.replace('{' + 'callableTimeSetId' + '}', encodeURIComponent(String(callableTimeSetId)));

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
 * Update a dialer call analysis response set.
 * @param {GenesysPKCEClient} client
 * @param {*} callAnalysisSetId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putOutboundCallanalysisresponseset(client, callAnalysisSetId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/callanalysisresponsesets/{callAnalysisSetId}';
  path = path.replace('{' + 'callAnalysisSetId' + '}', encodeURIComponent(String(callAnalysisSetId)));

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
 * Update a campaign.
 * @param {GenesysPKCEClient} client
 * @param {*} campaignId
 * @param {*} body
 * @param { useMaxCallsPerAgentDecimal?: *, signal?: AbortSignal } [options]
 */
export async function putOutboundCampaign(client, campaignId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { useMaxCallsPerAgentDecimal, signal } = options || {};
  let path = '/api/v2/outbound/campaigns/{campaignId}';
  path = path.replace('{' + 'campaignId' + '}', encodeURIComponent(String(campaignId)));

  const query = new URLSearchParams();
  if (useMaxCallsPerAgentDecimal !== undefined && useMaxCallsPerAgentDecimal !== null) {
    query.set('useMaxCallsPerAgentDecimal', String(useMaxCallsPerAgentDecimal));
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
 * Send notification that an agent's state changed
 * 
 * New agent state.
 * @param {GenesysPKCEClient} client
 * @param {*} campaignId
 * @param {*} userId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putOutboundCampaignAgent(client, campaignId, userId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/campaigns/{campaignId}/agents/{userId}';
  path = path.replace('{' + 'campaignId' + '}', encodeURIComponent(String(campaignId)));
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
 * Update Campaign Rule
 * @param {GenesysPKCEClient} client
 * @param {*} campaignRuleId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putOutboundCampaignrule(client, campaignRuleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/campaignrules/{campaignRuleId}';
  path = path.replace('{' + 'campaignRuleId' + '}', encodeURIComponent(String(campaignRuleId)));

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
 * Update a contact list.
 * @param {GenesysPKCEClient} client
 * @param {*} contactListId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putOutboundContactlist(client, contactListId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/contactlists/{contactListId}';
  path = path.replace('{' + 'contactListId' + '}', encodeURIComponent(String(contactListId)));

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
 * Update a contact.
 * @param {GenesysPKCEClient} client
 * @param {*} contactListId
 * @param {*} contactId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putOutboundContactlistContact(client, contactListId, contactId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/contactlists/{contactListId}/contacts/{contactId}';
  path = path.replace('{' + 'contactListId' + '}', encodeURIComponent(String(contactListId)));
  path = path.replace('{' + 'contactId' + '}', encodeURIComponent(String(contactId)));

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
 * Update Contact List Filter
 * @param {GenesysPKCEClient} client
 * @param {*} contactListFilterId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putOutboundContactlistfilter(client, contactListFilterId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/contactlistfilters/{contactListFilterId}';
  path = path.replace('{' + 'contactListFilterId' + '}', encodeURIComponent(String(contactListFilterId)));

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
 * Update a contact list template.
 * @param {GenesysPKCEClient} client
 * @param {*} contactListTemplateId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putOutboundContactlisttemplate(client, contactListTemplateId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/contactlisttemplates/{contactListTemplateId}';
  path = path.replace('{' + 'contactListTemplateId' + '}', encodeURIComponent(String(contactListTemplateId)));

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
 * Update an Outbound Digital Rule Set
 * @param {GenesysPKCEClient} client
 * @param {*} digitalRuleSetId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putOutboundDigitalruleset(client, digitalRuleSetId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/digitalrulesets/{digitalRuleSetId}';
  path = path.replace('{' + 'digitalRuleSetId' + '}', encodeURIComponent(String(digitalRuleSetId)));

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
 * Update dialer DNC list
 * @param {GenesysPKCEClient} client
 * @param {*} dncListId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putOutboundDnclist(client, dncListId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/dnclists/{dncListId}';
  path = path.replace('{' + 'dncListId' + '}', encodeURIComponent(String(dncListId)));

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
 * Update File Specification Template
 * @param {GenesysPKCEClient} client
 * @param {*} fileSpecificationTemplateId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putOutboundFilespecificationtemplate(client, fileSpecificationTemplateId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/filespecificationtemplates/{fileSpecificationTemplateId}';
  path = path.replace('{' + 'fileSpecificationTemplateId' + '}', encodeURIComponent(String(fileSpecificationTemplateId)));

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
 * Update Import Template
 * @param {GenesysPKCEClient} client
 * @param {*} importTemplateId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putOutboundImporttemplate(client, importTemplateId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/importtemplates/{importTemplateId}';
  path = path.replace('{' + 'importTemplateId' + '}', encodeURIComponent(String(importTemplateId)));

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
 * Update an Outbound Messaging Campaign
 * @param {GenesysPKCEClient} client
 * @param {*} messagingCampaignId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putOutboundMessagingcampaign(client, messagingCampaignId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/messagingcampaigns/{messagingCampaignId}';
  path = path.replace('{' + 'messagingCampaignId' + '}', encodeURIComponent(String(messagingCampaignId)));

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
 * Update a Rule Set.
 * @param {GenesysPKCEClient} client
 * @param {*} ruleSetId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putOutboundRuleset(client, ruleSetId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/rulesets/{ruleSetId}';
  path = path.replace('{' + 'ruleSetId' + '}', encodeURIComponent(String(ruleSetId)));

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
 * Update a new campaign schedule.
 * @param {GenesysPKCEClient} client
 * @param {*} campaignId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putOutboundSchedulesCampaign(client, campaignId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/schedules/campaigns/{campaignId}';
  path = path.replace('{' + 'campaignId' + '}', encodeURIComponent(String(campaignId)));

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
 * Update an email campaign schedule.
 * @param {GenesysPKCEClient} client
 * @param {*} emailCampaignId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putOutboundSchedulesEmailcampaign(client, emailCampaignId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/schedules/emailcampaigns/{emailCampaignId}';
  path = path.replace('{' + 'emailCampaignId' + '}', encodeURIComponent(String(emailCampaignId)));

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
 * Update a new messaging campaign schedule.
 * @param {GenesysPKCEClient} client
 * @param {*} messagingCampaignId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putOutboundSchedulesMessagingcampaign(client, messagingCampaignId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/schedules/messagingcampaigns/{messagingCampaignId}';
  path = path.replace('{' + 'messagingCampaignId' + '}', encodeURIComponent(String(messagingCampaignId)));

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
 * Update a new sequence schedule.
 * @param {GenesysPKCEClient} client
 * @param {*} sequenceId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putOutboundSchedulesSequence(client, sequenceId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/schedules/sequences/{sequenceId}';
  path = path.replace('{' + 'sequenceId' + '}', encodeURIComponent(String(sequenceId)));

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
 * Update a WhatsApp campaign schedule.
 * @param {GenesysPKCEClient} client
 * @param {*} whatsAppCampaignId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putOutboundSchedulesWhatsappcampaign(client, whatsAppCampaignId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/schedules/whatsappcampaigns/{whatsAppCampaignId}';
  path = path.replace('{' + 'whatsAppCampaignId' + '}', encodeURIComponent(String(whatsAppCampaignId)));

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
 * Update a new campaign sequence.
 * @param {GenesysPKCEClient} client
 * @param {*} sequenceId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putOutboundSequence(client, sequenceId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/outbound/sequences/{sequenceId}';
  path = path.replace('{' + 'sequenceId' + '}', encodeURIComponent(String(sequenceId)));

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
 * Update the Dialer wrap up code mapping.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putOutboundWrapupcodemappings(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/outbound/wrapupcodemappings';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PUT', path, {
    query,
    headers,
    body,
    signal,
  });
}

