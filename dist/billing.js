import { GenesysPKCEClient } from './client.js';

/**
 * Get a report of the billable license usages
 * 
 * Report is of the billable usages (e.g. licenses and devices utilized) for a given period. If response's status is InProgress, wait a few seconds, then try the same request again.
 * @param {GenesysPKCEClient} client
 * @param {*} startDate
 * @param {*} endDate
 * @param { signal?: AbortSignal } [options]
 */
export async function getBillingReportsBillableusage(client, startDate, endDate, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/billing/reports/billableusage';

  const query = new URLSearchParams();
  if (startDate !== undefined && startDate !== null) {
    query.set('startDate', String(startDate));
  }
  if (endDate !== undefined && endDate !== null) {
    query.set('endDate', String(endDate));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get the billing overview for an organization that is managed by a partner.
 * 
 * Tax Disclaimer: Prices returned by this API do not include applicable taxes. It is the responsibility of the customer to pay all taxes that are appropriate in their jurisdiction. See the PureCloud API Documentation in the Developer Center for more information about this API: https://developer.mypurecloud.com/api/rest/v2/
 * @param {GenesysPKCEClient} client
 * @param {*} trustorOrgId
 * @param { billingPeriodIndex?: *, signal?: AbortSignal } [options]
 */
export async function getBillingTrusteebillingoverviewTrustorOrgId(client, trustorOrgId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { billingPeriodIndex, signal } = options || {};
  let path = '/api/v2/billing/trusteebillingoverview/{trustorOrgId}';
  path = path.replace('{' + 'trustorOrgId' + '}', encodeURIComponent(String(trustorOrgId)));

  const query = new URLSearchParams();
  if (billingPeriodIndex !== undefined && billingPeriodIndex !== null) {
    query.set('billingPeriodIndex', String(billingPeriodIndex));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Submit metered app usage data.
 * @param {GenesysPKCEClient} client
 * @param {*} organizationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postBillingVendorusageOrganization(client, organizationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/billing/vendorusage/organizations/{organizationId}';
  path = path.replace('{' + 'organizationId' + '}', encodeURIComponent(String(organizationId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
    body,
    signal,
  });
}

