import { GenesysPKCEClient } from './client.js';

/**
 * Delete all versions of a configuration
 * @param {GenesysPKCEClient} client
 * @param {*} configurationId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteWebdeploymentsConfiguration(client, configurationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/webdeployments/configurations/{configurationId}';
  path = path.replace('{' + 'configurationId' + '}', encodeURIComponent(String(configurationId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Delete a deployment
 * @param {GenesysPKCEClient} client
 * @param {*} deploymentId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteWebdeploymentsDeployment(client, deploymentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/webdeployments/deployments/{deploymentId}';
  path = path.replace('{' + 'deploymentId' + '}', encodeURIComponent(String(deploymentId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Deletes a cobrowse session
 * @param {GenesysPKCEClient} client
 * @param {*} deploymentId
 * @param {*} sessionId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteWebdeploymentsDeploymentCobrowseSessionId(client, deploymentId, sessionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/webdeployments/deployments/{deploymentId}/cobrowse/{sessionId}';
  path = path.replace('{' + 'deploymentId' + '}', encodeURIComponent(String(deploymentId)));
  path = path.replace('{' + 'sessionId' + '}', encodeURIComponent(String(sessionId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Invalidate JWT
 * @param {GenesysPKCEClient} client
 * @param { xJourneySessionId?: *, xJourneySessionType?: *, signal?: AbortSignal } [options]
 */
export async function deleteWebdeploymentsTokenRevoke(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { xJourneySessionId, xJourneySessionType, signal } = options || {};
  const path = '/api/v2/webdeployments/token/revoke';

  const query = new URLSearchParams();

  const headers = {};
  if (xJourneySessionId !== undefined && xJourneySessionId !== null) {
    headers['X-Journey-Session-Id'] = String(xJourneySessionId);
  }
  if (xJourneySessionType !== undefined && xJourneySessionType !== null) {
    headers['X-Journey-Session-Type'] = String(xJourneySessionType);
  }

  return client.request('DELETE', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get a configuration version
 * @param {GenesysPKCEClient} client
 * @param {*} configurationId
 * @param {*} versionId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWebdeploymentsConfigurationVersion(client, configurationId, versionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/webdeployments/configurations/{configurationId}/versions/{versionId}';
  path = path.replace('{' + 'configurationId' + '}', encodeURIComponent(String(configurationId)));
  path = path.replace('{' + 'versionId' + '}', encodeURIComponent(String(versionId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get the versions of a configuration
 * @param {GenesysPKCEClient} client
 * @param {*} configurationId
 * @param { pageSize?: *, before?: *, after?: *, signal?: AbortSignal } [options]
 */
export async function getWebdeploymentsConfigurationVersions(client, configurationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, before, after, signal } = options || {};
  let path = '/api/v2/webdeployments/configurations/{configurationId}/versions';
  path = path.replace('{' + 'configurationId' + '}', encodeURIComponent(String(configurationId)));

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (before !== undefined && before !== null) {
    query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get the configuration draft
 * @param {GenesysPKCEClient} client
 * @param {*} configurationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWebdeploymentsConfigurationVersionsDraft(client, configurationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/webdeployments/configurations/{configurationId}/versions/draft';
  path = path.replace('{' + 'configurationId' + '}', encodeURIComponent(String(configurationId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * View configuration drafts
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, before?: *, after?: *, showOnlyPublished?: *, signal?: AbortSignal } [options]
 */
export async function getWebdeploymentsConfigurations(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, before, after, showOnlyPublished, signal } = options || {};
  const path = '/api/v2/webdeployments/configurations';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (before !== undefined && before !== null) {
    query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
  }
  if (showOnlyPublished !== undefined && showOnlyPublished !== null) {
    query.set('showOnlyPublished', String(showOnlyPublished));
  }

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get a deployment
 * @param {GenesysPKCEClient} client
 * @param {*} deploymentId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getWebdeploymentsDeployment(client, deploymentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let path = '/api/v2/webdeployments/deployments/{deploymentId}';
  path = path.replace('{' + 'deploymentId' + '}', encodeURIComponent(String(deploymentId)));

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
 * Retrieves a cobrowse session
 * @param {GenesysPKCEClient} client
 * @param {*} deploymentId
 * @param {*} sessionId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWebdeploymentsDeploymentCobrowseSessionId(client, deploymentId, sessionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/webdeployments/deployments/{deploymentId}/cobrowse/{sessionId}';
  path = path.replace('{' + 'deploymentId' + '}', encodeURIComponent(String(deploymentId)));
  path = path.replace('{' + 'sessionId' + '}', encodeURIComponent(String(sessionId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get active configuration for a given deployment
 * @param {GenesysPKCEClient} client
 * @param {*} deploymentId
 * @param { type?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getWebdeploymentsDeploymentConfigurations(client, deploymentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { type, expand, signal } = options || {};
  let path = '/api/v2/webdeployments/deployments/{deploymentId}/configurations';
  path = path.replace('{' + 'deploymentId' + '}', encodeURIComponent(String(deploymentId)));

  const query = new URLSearchParams();
  if (type !== undefined && type !== null) {
    query.set('type', String(type));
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
 * Get a deployment identity resolution setting.
 * @param {GenesysPKCEClient} client
 * @param {*} deploymentId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWebdeploymentsDeploymentIdentityresolution(client, deploymentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/webdeployments/deployments/{deploymentId}/identityresolution';
  path = path.replace('{' + 'deploymentId' + '}', encodeURIComponent(String(deploymentId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('GET', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Get deployments
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, before?: *, after?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getWebdeploymentsDeployments(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, before, after, expand, signal } = options || {};
  const path = '/api/v2/webdeployments/deployments';

  const query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    query.set('pageSize', String(pageSize));
  }
  if (before !== undefined && before !== null) {
    query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    query.set('after', String(after));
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
 * Publish the configuration draft and create a new version
 * @param {GenesysPKCEClient} client
 * @param {*} configurationId
 * @param { signal?: AbortSignal } [options]
 */
export async function postWebdeploymentsConfigurationVersionsDraftPublish(client, configurationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/webdeployments/configurations/{configurationId}/versions/draft/publish';
  path = path.replace('{' + 'configurationId' + '}', encodeURIComponent(String(configurationId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
    signal,
  });
}

/**
 * Create a configuration draft
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWebdeploymentsConfigurations(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/webdeployments/configurations';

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
 * Create a deployment
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWebdeploymentsDeployments(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/webdeployments/deployments';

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
 * Exchange an oAuth code (obtained using the Authorization Code Flow or Implicit flow) for a JWT that can be used by webdeployments.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWebdeploymentsTokenOauthcodegrantjwtexchange(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/webdeployments/token/oauthcodegrantjwtexchange';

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
 * Refresh a JWT.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWebdeploymentsTokenRefresh(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/webdeployments/token/refresh';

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
 * Update the configuration draft
 * @param {GenesysPKCEClient} client
 * @param {*} configurationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putWebdeploymentsConfigurationVersionsDraft(client, configurationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/webdeployments/configurations/{configurationId}/versions/draft';
  path = path.replace('{' + 'configurationId' + '}', encodeURIComponent(String(configurationId)));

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
 * Update a deployment
 * @param {GenesysPKCEClient} client
 * @param {*} deploymentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putWebdeploymentsDeployment(client, deploymentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/webdeployments/deployments/{deploymentId}';
  path = path.replace('{' + 'deploymentId' + '}', encodeURIComponent(String(deploymentId)));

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
 * Update identity resolution settings for a deployment.
 * @param {GenesysPKCEClient} client
 * @param {*} deploymentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putWebdeploymentsDeploymentIdentityresolution(client, deploymentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/webdeployments/deployments/{deploymentId}/identityresolution';
  path = path.replace('{' + 'deploymentId' + '}', encodeURIComponent(String(deploymentId)));

  const query = new URLSearchParams();

  const headers = {};

  return client.request('PUT', path, {
    query,
    headers,
    body,
    signal,
  });
}

