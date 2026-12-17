import { GenesysPKCEClient } from './client.js';

/**
 * Delete a edge.
 * @param {GenesysPKCEClient} client
 * @param {*} edgeId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteTelephonyProvidersEdge(client, edgeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/{edgeId}';
  _path = _path.replace('{' + 'edgeId' + '}', encodeURIComponent(String(edgeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete an edge logical interface
 * @param {GenesysPKCEClient} client
 * @param {*} edgeId
 * @param {*} interfaceId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteTelephonyProvidersEdgeLogicalinterface(client, edgeId, interfaceId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/{edgeId}/logicalinterfaces/{interfaceId}';
  _path = _path.replace('{' + 'edgeId' + '}', encodeURIComponent(String(edgeId)));
  _path = _path.replace('{' + 'interfaceId' + '}', encodeURIComponent(String(interfaceId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Cancels any in-progress update for this edge.
 * @param {GenesysPKCEClient} client
 * @param {*} edgeId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteTelephonyProvidersEdgeSoftwareupdate(client, edgeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/{edgeId}/softwareupdate';
  _path = _path.replace('{' + 'edgeId' + '}', encodeURIComponent(String(edgeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Deletes alertable presences overrides.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteTelephonyProvidersEdgesAlertablepresences(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/alertablepresences';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a certificate authority.
 * @param {GenesysPKCEClient} client
 * @param {*} certificateId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteTelephonyProvidersEdgesCertificateauthority(client, certificateId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/certificateauthorities/{certificateId}';
  _path = _path.replace('{' + 'certificateId' + '}', encodeURIComponent(String(certificateId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a DID Pool by ID.
 * @param {GenesysPKCEClient} client
 * @param {*} didPoolId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteTelephonyProvidersEdgesDidpool(client, didPoolId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/didpools/{didPoolId}';
  _path = _path.replace('{' + 'didPoolId' + '}', encodeURIComponent(String(didPoolId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete an edge group.
 * @param {GenesysPKCEClient} client
 * @param {*} edgeGroupId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteTelephonyProvidersEdgesEdgegroup(client, edgeGroupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/edgegroups/{edgeGroupId}';
  _path = _path.replace('{' + 'edgeGroupId' + '}', encodeURIComponent(String(edgeGroupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete an extension pool by ID
 * @param {GenesysPKCEClient} client
 * @param {*} extensionPoolId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteTelephonyProvidersEdgesExtensionpool(client, extensionPoolId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/extensionpools/{extensionPoolId}';
  _path = _path.replace('{' + 'extensionPoolId' + '}', encodeURIComponent(String(extensionPoolId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a Phone by ID
 * @param {GenesysPKCEClient} client
 * @param {*} phoneId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteTelephonyProvidersEdgesPhone(client, phoneId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/phones/{phoneId}';
  _path = _path.replace('{' + 'phoneId' + '}', encodeURIComponent(String(phoneId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a Phone Base Settings by ID
 * @param {GenesysPKCEClient} client
 * @param {*} phoneBaseId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteTelephonyProvidersEdgesPhonebasesetting(client, phoneBaseId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/phonebasesettings/{phoneBaseId}';
  _path = _path.replace('{' + 'phoneBaseId' + '}', encodeURIComponent(String(phoneBaseId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a Site by ID
 * @param {GenesysPKCEClient} client
 * @param {*} siteId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteTelephonyProvidersEdgesSite(client, siteId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/sites/{siteId}';
  _path = _path.replace('{' + 'siteId' + '}', encodeURIComponent(String(siteId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete Outbound Route
 * @param {GenesysPKCEClient} client
 * @param {*} siteId
 * @param {*} outboundRouteId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteTelephonyProvidersEdgesSiteOutboundroute(client, siteId, outboundRouteId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/sites/{siteId}/outboundroutes/{outboundRouteId}';
  _path = _path.replace('{' + 'siteId' + '}', encodeURIComponent(String(siteId)));
  _path = _path.replace('{' + 'outboundRouteId' + '}', encodeURIComponent(String(outboundRouteId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a Trunk Base Settings object by ID
 * @param {GenesysPKCEClient} client
 * @param {*} trunkBaseSettingsId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteTelephonyProvidersEdgesTrunkbasesetting(client, trunkBaseSettingsId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/trunkbasesettings/{trunkBaseSettingsId}';
  _path = _path.replace('{' + 'trunkBaseSettingsId' + '}', encodeURIComponent(String(trunkBaseSettingsId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get edge.
 * @param {GenesysPKCEClient} client
 * @param {*} edgeId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdge(client, edgeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/{edgeId}';
  _path = _path.replace('{' + 'edgeId' + '}', encodeURIComponent(String(edgeId)));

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
 * Get networking-related information from an Edge for a target IP or host.
 * @param {GenesysPKCEClient} client
 * @param {*} edgeId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgeDiagnosticNslookup(client, edgeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/{edgeId}/diagnostic/nslookup';
  _path = _path.replace('{' + 'edgeId' + '}', encodeURIComponent(String(edgeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get networking-related information from an Edge for a target IP or host.
 * @param {GenesysPKCEClient} client
 * @param {*} edgeId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgeDiagnosticPing(client, edgeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/{edgeId}/diagnostic/ping';
  _path = _path.replace('{' + 'edgeId' + '}', encodeURIComponent(String(edgeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get networking-related information from an Edge for a target IP or host.
 * @param {GenesysPKCEClient} client
 * @param {*} edgeId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgeDiagnosticRoute(client, edgeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/{edgeId}/diagnostic/route';
  _path = _path.replace('{' + 'edgeId' + '}', encodeURIComponent(String(edgeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get networking-related information from an Edge for a target IP or host.
 * @param {GenesysPKCEClient} client
 * @param {*} edgeId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgeDiagnosticTracepath(client, edgeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/{edgeId}/diagnostic/tracepath';
  _path = _path.replace('{' + 'edgeId' + '}', encodeURIComponent(String(edgeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get an edge logical interface
 * @param {GenesysPKCEClient} client
 * @param {*} edgeId
 * @param {*} interfaceId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgeLogicalinterface(client, edgeId, interfaceId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/{edgeId}/logicalinterfaces/{interfaceId}';
  _path = _path.replace('{' + 'edgeId' + '}', encodeURIComponent(String(edgeId)));
  _path = _path.replace('{' + 'interfaceId' + '}', encodeURIComponent(String(interfaceId)));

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
 * Get edge logical interfaces.
 * 
 * Retrieve a list of all configured logical interfaces from a specific edge.
 * @param {GenesysPKCEClient} client
 * @param {*} edgeId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgeLogicalinterfaces(client, edgeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/{edgeId}/logicalinterfaces';
  _path = _path.replace('{' + 'edgeId' + '}', encodeURIComponent(String(edgeId)));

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
 * Get an Edge logs job.
 * @param {GenesysPKCEClient} client
 * @param {*} edgeId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgeLogsJob(client, edgeId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/{edgeId}/logs/jobs/{jobId}';
  _path = _path.replace('{' + 'edgeId' + '}', encodeURIComponent(String(edgeId)));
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
 * Get the edge metrics.
 * @param {GenesysPKCEClient} client
 * @param {*} edgeId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgeMetrics(client, edgeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/{edgeId}/metrics';
  _path = _path.replace('{' + 'edgeId' + '}', encodeURIComponent(String(edgeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get edge physical interface.
 * 
 * Retrieve a physical interface from a specific edge.
 * @param {GenesysPKCEClient} client
 * @param {*} edgeId
 * @param {*} interfaceId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgePhysicalinterface(client, edgeId, interfaceId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/{edgeId}/physicalinterfaces/{interfaceId}';
  _path = _path.replace('{' + 'edgeId' + '}', encodeURIComponent(String(edgeId)));
  _path = _path.replace('{' + 'interfaceId' + '}', encodeURIComponent(String(interfaceId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieve a list of all configured physical interfaces from a specific edge.
 * @param {GenesysPKCEClient} client
 * @param {*} edgeId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgePhysicalinterfaces(client, edgeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/{edgeId}/physicalinterfaces';
  _path = _path.replace('{' + 'edgeId' + '}', encodeURIComponent(String(edgeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the setup package for a locally deployed edge device. This is needed to complete the setup process for the virtual edge.
 * @param {GenesysPKCEClient} client
 * @param {*} edgeId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgeSetuppackage(client, edgeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/{edgeId}/setuppackage';
  _path = _path.replace('{' + 'edgeId' + '}', encodeURIComponent(String(edgeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets software update status information about any edge.
 * @param {GenesysPKCEClient} client
 * @param {*} edgeId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgeSoftwareupdate(client, edgeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/{edgeId}/softwareupdate';
  _path = _path.replace('{' + 'edgeId' + '}', encodeURIComponent(String(edgeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets all the available software versions for this edge.
 * @param {GenesysPKCEClient} client
 * @param {*} edgeId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgeSoftwareversions(client, edgeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/{edgeId}/softwareversions';
  _path = _path.replace('{' + 'edgeId' + '}', encodeURIComponent(String(edgeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the list of available trunks for the given Edge.
 * 
 * Trunks are created by assigning trunk base settings to an Edge or Edge Group.
 * @param {GenesysPKCEClient} client
 * @param {*} edgeId
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, trunkBaseId?: *, trunkType?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgeTrunks(client, edgeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, sortBy, sortOrder, trunkBaseId, trunkType, signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/{edgeId}/trunks';
  _path = _path.replace('{' + 'edgeId' + '}', encodeURIComponent(String(edgeId)));

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (trunkBaseId !== undefined && trunkBaseId !== null) {
    _query.set('trunkBase.id', String(trunkBaseId));
  }
  if (trunkType !== undefined && trunkType !== null) {
    _query.set('trunkType', String(trunkType));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getTelephonyProvidersEdgeTrunks and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} edgeId
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, trunkBaseId?: *, trunkType?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgeTrunksAllPages(client, edgeId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getTelephonyProvidersEdgeTrunks(client, edgeId, nextOpts);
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
 * Get the list of edges.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, name?: *, siteId?: *, edgeGroupId?: *, sortBy?: *, managed?: *, showCloudMedia?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdges(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, name, siteId, edgeGroupId, sortBy, managed, showCloudMedia, signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges';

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
  if (siteId !== undefined && siteId !== null) {
    _query.set('site.id', String(siteId));
  }
  if (edgeGroupId !== undefined && edgeGroupId !== null) {
    _query.set('edgeGroup.id', String(edgeGroupId));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (managed !== undefined && managed !== null) {
    _query.set('managed', String(managed));
  }
  if (showCloudMedia !== undefined && showCloudMedia !== null) {
    _query.set('showCloudMedia', String(showCloudMedia));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getTelephonyProvidersEdges and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, name?: *, siteId?: *, edgeGroupId?: *, sortBy?: *, managed?: *, showCloudMedia?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getTelephonyProvidersEdges(client, nextOpts);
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
 * Get the list alertable presences. The 'type' query parameter can be used to If there are any overrides, this is the list of overrides; if there are no overrides, it is the default list.
 * @param {GenesysPKCEClient} client
 * @param { type?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesAlertablepresences(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { type, signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/alertablepresences';

  const _query = new URLSearchParams();
  if (type !== undefined && type !== null) {
    _query.set('type', String(type));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the list of certificate authorities.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesCertificateauthorities(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/certificateauthorities';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a certificate authority.
 * @param {GenesysPKCEClient} client
 * @param {*} certificateId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesCertificateauthority(client, certificateId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/certificateauthorities/{certificateId}';
  _path = _path.replace('{' + 'certificateId' + '}', encodeURIComponent(String(certificateId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a DID by ID.
 * @param {GenesysPKCEClient} client
 * @param {*} didId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesDid(client, didId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/dids/{didId}';
  _path = _path.replace('{' + 'didId' + '}', encodeURIComponent(String(didId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a DID Pool by ID.
 * @param {GenesysPKCEClient} client
 * @param {*} didPoolId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesDidpool(client, didPoolId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/didpools/{didPoolId}';
  _path = _path.replace('{' + 'didPoolId' + '}', encodeURIComponent(String(didPoolId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a listing of DID Pools
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, id?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesDidpools(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, id, signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/didpools';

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
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) _query.append('id', String(item));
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
 * Fetches all pages for getTelephonyProvidersEdgesDidpools and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, id?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesDidpoolsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getTelephonyProvidersEdgesDidpools(client, nextOpts);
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
 * Get a listing of unassigned and/or assigned numbers in a set of DID Pools.
 * @param {GenesysPKCEClient} client
 * @param {*} type
 * @param { id?: *, numberMatch?: *, pageSize?: *, pageNumber?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesDidpoolsDids(client, type, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { id, numberMatch, pageSize, pageNumber, sortOrder, signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/didpools/dids';

  const _query = new URLSearchParams();
  if (type !== undefined && type !== null) {
    _query.set('type', String(type));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) _query.append('id', String(item));
    }
  }
  if (numberMatch !== undefined && numberMatch !== null) {
    _query.set('numberMatch', String(numberMatch));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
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
 * Fetches all pages for getTelephonyProvidersEdgesDidpoolsDids and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} type
 * @param { id?: *, numberMatch?: *, pageSize?: *, pageNumber?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesDidpoolsDidsAllPages(client, type, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getTelephonyProvidersEdgesDidpoolsDids(client, type, nextOpts);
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
 * Get a listing of DIDs
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, sortOrder?: *, phoneNumber?: *, ownerId?: *, didPoolId?: *, id?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesDids(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, sortOrder, phoneNumber, ownerId, didPoolId, id, signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/dids';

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
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (phoneNumber !== undefined && phoneNumber !== null) {
    _query.set('phoneNumber', String(phoneNumber));
  }
  if (ownerId !== undefined && ownerId !== null) {
    _query.set('owner.id', String(ownerId));
  }
  if (didPoolId !== undefined && didPoolId !== null) {
    _query.set('didPool.id', String(didPoolId));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) _query.append('id', String(item));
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
 * Fetches all pages for getTelephonyProvidersEdgesDids and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, sortOrder?: *, phoneNumber?: *, ownerId?: *, didPoolId?: *, id?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesDidsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getTelephonyProvidersEdgesDids(client, nextOpts);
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
 * Get edge group.
 * @param {GenesysPKCEClient} client
 * @param {*} edgeGroupId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesEdgegroup(client, edgeGroupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/edgegroups/{edgeGroupId}';
  _path = _path.replace('{' + 'edgeGroupId' + '}', encodeURIComponent(String(edgeGroupId)));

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
 * Gets the edge trunk base associated with the edge group
 * @param {GenesysPKCEClient} client
 * @param {*} edgegroupId
 * @param {*} edgetrunkbaseId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesEdgegroupEdgetrunkbase(client, edgegroupId, edgetrunkbaseId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/edgegroups/{edgegroupId}/edgetrunkbases/{edgetrunkbaseId}';
  _path = _path.replace('{' + 'edgegroupId' + '}', encodeURIComponent(String(edgegroupId)));
  _path = _path.replace('{' + 'edgetrunkbaseId' + '}', encodeURIComponent(String(edgetrunkbaseId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the list of edge groups.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, name?: *, sortBy?: *, managed?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesEdgegroups(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, name, sortBy, managed, signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/edgegroups';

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
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (managed !== undefined && managed !== null) {
    _query.set('managed', String(managed));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getTelephonyProvidersEdgesEdgegroups and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, name?: *, sortBy?: *, managed?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesEdgegroupsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getTelephonyProvidersEdgesEdgegroups(client, nextOpts);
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
 * Get the edge version report.
 * 
 * The report will not have consistent data about the edge version(s) until all edges have been reset.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesEdgeversionreport(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/edgeversionreport';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * List of edges more than 4 edge versions behind the latest software.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesExpired(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/expired';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get an extension by ID.
 * @param {GenesysPKCEClient} client
 * @param {*} extensionId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesExtension(client, extensionId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/extensions/{extensionId}';
  _path = _path.replace('{' + 'extensionId' + '}', encodeURIComponent(String(extensionId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get an extension pool by ID
 * @param {GenesysPKCEClient} client
 * @param {*} extensionPoolId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesExtensionpool(client, extensionPoolId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/extensionpools/{extensionPoolId}';
  _path = _path.replace('{' + 'extensionPoolId' + '}', encodeURIComponent(String(extensionPoolId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a listing of extension pools
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, number?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesExtensionpools(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, number, divisionId, signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/extensionpools';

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
  if (number !== undefined && number !== null) {
    _query.set('number', String(number));
  }
  if (Array.isArray(divisionId)) {
    for (const item of divisionId) {
      if (item !== undefined && item !== null) _query.append('divisionId', String(item));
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
 * Fetches all pages for getTelephonyProvidersEdgesExtensionpools and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, number?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesExtensionpoolsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getTelephonyProvidersEdgesExtensionpools(client, nextOpts);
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
 * Get a pageable list of basic extension pool objects filterable by query parameters.
 * 
 * This returns extension pools consisting of name and division. If one or more IDs are specified, the search will fetch extension pools that match the given ID(s) and not use any additional supplied query parameters in the search.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, id?: *, name?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesExtensionpoolsDivisionviews(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, sortBy, sortOrder, id, name, divisionId, signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/extensionpools/divisionviews';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (Array.isArray(id)) {
    for (const item of id) {
      if (item !== undefined && item !== null) _query.append('id', String(item));
    }
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (Array.isArray(divisionId)) {
    for (const item of divisionId) {
      if (item !== undefined && item !== null) _query.append('divisionId', String(item));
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
 * Fetches all pages for getTelephonyProvidersEdgesExtensionpoolsDivisionviews and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, id?: *, name?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesExtensionpoolsDivisionviewsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getTelephonyProvidersEdgesExtensionpoolsDivisionviews(client, nextOpts);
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
 * Get a listing of extensions
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, sortOrder?: *, number?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesExtensions(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, sortOrder, number, signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/extensions';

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
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (number !== undefined && number !== null) {
    _query.set('number', String(number));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getTelephonyProvidersEdgesExtensions and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, sortOrder?: *, number?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesExtensionsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getTelephonyProvidersEdgesExtensions(client, nextOpts);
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
 * Get a Line by ID
 * @param {GenesysPKCEClient} client
 * @param {*} lineId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesLine(client, lineId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/lines/{lineId}';
  _path = _path.replace('{' + 'lineId' + '}', encodeURIComponent(String(lineId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a line base settings object by ID
 * @param {GenesysPKCEClient} client
 * @param {*} lineBaseId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesLinebasesetting(client, lineBaseId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/linebasesettings/{lineBaseId}';
  _path = _path.replace('{' + 'lineBaseId' + '}', encodeURIComponent(String(lineBaseId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a listing of line base settings objects
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesLinebasesettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, sortBy, sortOrder, expand, signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/linebasesettings';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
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
 * Fetches all pages for getTelephonyProvidersEdgesLinebasesettings and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesLinebasesettingsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getTelephonyProvidersEdgesLinebasesettings(client, nextOpts);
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
 * Get a list of Lines
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, name?: *, sortBy?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesLines(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, name, sortBy, expand, signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/lines';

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
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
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
 * Fetches all pages for getTelephonyProvidersEdgesLines and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, name?: *, sortBy?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesLinesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getTelephonyProvidersEdgesLines(client, nextOpts);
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
 * Get a Line instance template based on a Line Base Settings object. This object can then be modified and saved as a new Line instance
 * @param {GenesysPKCEClient} client
 * @param {*} lineBaseSettingsId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesLinesTemplate(client, lineBaseSettingsId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/lines/template';

  const _query = new URLSearchParams();
  if (lineBaseSettingsId !== undefined && lineBaseSettingsId !== null) {
    _query.set('lineBaseSettingsId', String(lineBaseSettingsId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get edge logical interfaces.
 * 
 * Retrieve the configured logical interfaces for a list edges. Only 100 edges can be requested at a time.
 * @param {GenesysPKCEClient} client
 * @param {*} edgeIds
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesLogicalinterfaces(client, edgeIds, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/logicalinterfaces';

  const _query = new URLSearchParams();
  if (edgeIds !== undefined && edgeIds !== null) {
    _query.set('edgeIds', String(edgeIds));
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
 * Get the metrics for a list of edges.
 * @param {GenesysPKCEClient} client
 * @param {*} edgeIds
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesMetrics(client, edgeIds, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/metrics';

  const _query = new URLSearchParams();
  if (edgeIds !== undefined && edgeIds !== null) {
    _query.set('edgeIds', String(edgeIds));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get outbound routes
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, name?: *, siteId?: *, externalTrunkBasesIds?: *, sortBy?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesOutboundroutes(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, name, siteId, externalTrunkBasesIds, sortBy, signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/outboundroutes';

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
  if (siteId !== undefined && siteId !== null) {
    _query.set('site.id', String(siteId));
  }
  if (externalTrunkBasesIds !== undefined && externalTrunkBasesIds !== null) {
    _query.set('externalTrunkBases.ids', String(externalTrunkBasesIds));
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
 * Fetches all pages for getTelephonyProvidersEdgesOutboundroutes and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, name?: *, siteId?: *, externalTrunkBasesIds?: *, sortBy?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesOutboundroutesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getTelephonyProvidersEdgesOutboundroutes(client, nextOpts);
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
 * Get a Phone by ID
 * @param {GenesysPKCEClient} client
 * @param {*} phoneId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesPhone(client, phoneId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/phones/{phoneId}';
  _path = _path.replace('{' + 'phoneId' + '}', encodeURIComponent(String(phoneId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a Phone Base Settings object by ID
 * @param {GenesysPKCEClient} client
 * @param {*} phoneBaseId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesPhonebasesetting(client, phoneBaseId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/phonebasesettings/{phoneBaseId}';
  _path = _path.replace('{' + 'phoneBaseId' + '}', encodeURIComponent(String(phoneBaseId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of Phone Base Settings objects
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, sortOrder?: *, expand?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesPhonebasesettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, sortOrder, expand, name, signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/phonebasesettings';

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
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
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
 * Fetches all pages for getTelephonyProvidersEdgesPhonebasesettings and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, sortOrder?: *, expand?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesPhonebasesettingsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getTelephonyProvidersEdgesPhonebasesettings(client, nextOpts);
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
 * Get a list of available makes and models to create a new Phone Base Settings
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesPhonebasesettingsAvailablemetabases(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/phonebasesettings/availablemetabases';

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
 * Fetches all pages for getTelephonyProvidersEdgesPhonebasesettingsAvailablemetabases and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesPhonebasesettingsAvailablemetabasesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getTelephonyProvidersEdgesPhonebasesettingsAvailablemetabases(client, nextOpts);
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
 * Get a Phone Base Settings instance template from a given make and model. This object can then be modified and saved as a new Phone Base Settings instance
 * @param {GenesysPKCEClient} client
 * @param {*} phoneMetabaseId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesPhonebasesettingsTemplate(client, phoneMetabaseId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/phonebasesettings/template';

  const _query = new URLSearchParams();
  if (phoneMetabaseId !== undefined && phoneMetabaseId !== null) {
    _query.set('phoneMetabaseId', String(phoneMetabaseId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of Phone Instances. A maximum of 10,000 results is returned when filtering the results or sorting by a field other than the ID. Sorting by only the ID has no result limit. Each filter supports a wildcard, *, as a value to search for partial values.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, siteId?: *, webRtcUserId?: *, phoneBaseSettingsId?: *, linesLoggedInUserId?: *, linesDefaultForUserId?: *, phoneHardwareId?: *, linesId?: *, linesName?: *, name?: *, statusOperationalStatus?: *, secondaryStatusOperationalStatus?: *, expand?: *, fields?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesPhones(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, sortBy, sortOrder, siteId, webRtcUserId, phoneBaseSettingsId, linesLoggedInUserId, linesDefaultForUserId, phoneHardwareId, linesId, linesName, name, statusOperationalStatus, secondaryStatusOperationalStatus, expand, fields, signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/phones';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (siteId !== undefined && siteId !== null) {
    _query.set('site.id', String(siteId));
  }
  if (webRtcUserId !== undefined && webRtcUserId !== null) {
    _query.set('webRtcUser.id', String(webRtcUserId));
  }
  if (phoneBaseSettingsId !== undefined && phoneBaseSettingsId !== null) {
    _query.set('phoneBaseSettings.id', String(phoneBaseSettingsId));
  }
  if (linesLoggedInUserId !== undefined && linesLoggedInUserId !== null) {
    _query.set('lines.loggedInUser.id', String(linesLoggedInUserId));
  }
  if (linesDefaultForUserId !== undefined && linesDefaultForUserId !== null) {
    _query.set('lines.defaultForUser.id', String(linesDefaultForUserId));
  }
  if (phoneHardwareId !== undefined && phoneHardwareId !== null) {
    _query.set('phone_hardwareId', String(phoneHardwareId));
  }
  if (linesId !== undefined && linesId !== null) {
    _query.set('lines.id', String(linesId));
  }
  if (linesName !== undefined && linesName !== null) {
    _query.set('lines.name', String(linesName));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (statusOperationalStatus !== undefined && statusOperationalStatus !== null) {
    _query.set('status.operationalStatus', String(statusOperationalStatus));
  }
  if (secondaryStatusOperationalStatus !== undefined && secondaryStatusOperationalStatus !== null) {
    _query.set('secondaryStatus.operationalStatus', String(secondaryStatusOperationalStatus));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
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
 * Fetches all pages for getTelephonyProvidersEdgesPhones and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, siteId?: *, webRtcUserId?: *, phoneBaseSettingsId?: *, linesLoggedInUserId?: *, linesDefaultForUserId?: *, phoneHardwareId?: *, linesId?: *, linesName?: *, name?: *, statusOperationalStatus?: *, secondaryStatusOperationalStatus?: *, expand?: *, fields?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesPhonesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getTelephonyProvidersEdgesPhones(client, nextOpts);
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
 * Get a Phone instance template based on a Phone Base Settings object. This object can then be modified and saved as a new Phone instance
 * @param {GenesysPKCEClient} client
 * @param {*} phoneBaseSettingsId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesPhonesTemplate(client, phoneBaseSettingsId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/phones/template';

  const _query = new URLSearchParams();
  if (phoneBaseSettingsId !== undefined && phoneBaseSettingsId !== null) {
    _query.set('phoneBaseSettingsId', String(phoneBaseSettingsId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get physical interfaces for edges.
 * 
 * Retrieves a list of all configured physical interfaces for a list of edges. Only 100 edges can be requested at a time.
 * @param {GenesysPKCEClient} client
 * @param {*} edgeIds
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesPhysicalinterfaces(client, edgeIds, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/physicalinterfaces';

  const _query = new URLSearchParams();
  if (edgeIds !== undefined && edgeIds !== null) {
    _query.set('edgeIds', String(edgeIds));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a Site by ID.
 * @param {GenesysPKCEClient} client
 * @param {*} siteId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesSite(client, siteId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/sites/{siteId}';
  _path = _path.replace('{' + 'siteId' + '}', encodeURIComponent(String(siteId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a Number Plan by ID.
 * @param {GenesysPKCEClient} client
 * @param {*} siteId
 * @param {*} numberPlanId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesSiteNumberplan(client, siteId, numberPlanId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/sites/{siteId}/numberplans/{numberPlanId}';
  _path = _path.replace('{' + 'siteId' + '}', encodeURIComponent(String(siteId)));
  _path = _path.replace('{' + 'numberPlanId' + '}', encodeURIComponent(String(numberPlanId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the list of Number Plans for this Site. Only fetches the first 200 records.
 * @param {GenesysPKCEClient} client
 * @param {*} siteId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesSiteNumberplans(client, siteId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/sites/{siteId}/numberplans';
  _path = _path.replace('{' + 'siteId' + '}', encodeURIComponent(String(siteId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of Classifications for this Site
 * @param {GenesysPKCEClient} client
 * @param {*} siteId
 * @param { classification?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesSiteNumberplansClassifications(client, siteId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { classification, signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/sites/{siteId}/numberplans/classifications';
  _path = _path.replace('{' + 'siteId' + '}', encodeURIComponent(String(siteId)));

  const _query = new URLSearchParams();
  if (classification !== undefined && classification !== null) {
    _query.set('classification', String(classification));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get an outbound route
 * @param {GenesysPKCEClient} client
 * @param {*} siteId
 * @param {*} outboundRouteId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesSiteOutboundroute(client, siteId, outboundRouteId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/sites/{siteId}/outboundroutes/{outboundRouteId}';
  _path = _path.replace('{' + 'siteId' + '}', encodeURIComponent(String(siteId)));
  _path = _path.replace('{' + 'outboundRouteId' + '}', encodeURIComponent(String(outboundRouteId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get outbound routes
 * @param {GenesysPKCEClient} client
 * @param {*} siteId
 * @param { pageSize?: *, pageNumber?: *, name?: *, externalTrunkBasesIds?: *, sortBy?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesSiteOutboundroutes(client, siteId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, name, externalTrunkBasesIds, sortBy, signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/sites/{siteId}/outboundroutes';
  _path = _path.replace('{' + 'siteId' + '}', encodeURIComponent(String(siteId)));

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
  if (externalTrunkBasesIds !== undefined && externalTrunkBasesIds !== null) {
    _query.set('externalTrunkBases.ids', String(externalTrunkBasesIds));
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
 * Fetches all pages for getTelephonyProvidersEdgesSiteOutboundroutes and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} siteId
 * @param { pageSize?: *, pageNumber?: *, name?: *, externalTrunkBasesIds?: *, sortBy?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesSiteOutboundroutesAllPages(client, siteId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getTelephonyProvidersEdgesSiteOutboundroutes(client, siteId, nextOpts);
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
 * Get site connections for a site.
 * @param {GenesysPKCEClient} client
 * @param {*} siteId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesSiteSiteconnections(client, siteId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/sites/{siteId}/siteconnections';
  _path = _path.replace('{' + 'siteId' + '}', encodeURIComponent(String(siteId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the list of Sites.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, sortOrder?: *, name?: *, locationId?: *, managed?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesSites(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, sortBy, sortOrder, name, locationId, managed, expand, signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/sites';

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
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (name !== undefined && name !== null) {
    _query.set('name', String(name));
  }
  if (locationId !== undefined && locationId !== null) {
    _query.set('location.id', String(locationId));
  }
  if (managed !== undefined && managed !== null) {
    _query.set('managed', String(managed));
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
 * Fetches all pages for getTelephonyProvidersEdgesSites and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, sortBy?: *, sortOrder?: *, name?: *, locationId?: *, managed?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesSitesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getTelephonyProvidersEdgesSites(client, nextOpts);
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
 * Search sites using the q64 value returned from a previous search
 * @param {GenesysPKCEClient} client
 * @param {*} q64
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesSitesSearch(client, q64, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/sites/search';

  const _query = new URLSearchParams();
  if (q64 !== undefined && q64 !== null) {
    _query.set('q64', String(q64));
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
 * Get a list of Edge-compatible time zones
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesTimezones(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/timezones';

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
 * Fetches all pages for getTelephonyProvidersEdgesTimezones and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesTimezonesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getTelephonyProvidersEdgesTimezones(client, nextOpts);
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
 * Get a Trunk by ID
 * @param {GenesysPKCEClient} client
 * @param {*} trunkId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesTrunk(client, trunkId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/trunks/{trunkId}';
  _path = _path.replace('{' + 'trunkId' + '}', encodeURIComponent(String(trunkId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the trunk metrics.
 * @param {GenesysPKCEClient} client
 * @param {*} trunkId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesTrunkMetrics(client, trunkId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/trunks/{trunkId}/metrics';
  _path = _path.replace('{' + 'trunkId' + '}', encodeURIComponent(String(trunkId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a Trunk Base Settings object by ID
 * 
 * Managed properties will not be returned unless the user is assigned the internal:trunk:edit permission.
 * @param {GenesysPKCEClient} client
 * @param {*} trunkBaseSettingsId
 * @param { ignoreHidden?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesTrunkbasesetting(client, trunkBaseSettingsId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { ignoreHidden, signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/trunkbasesettings/{trunkBaseSettingsId}';
  _path = _path.replace('{' + 'trunkBaseSettingsId' + '}', encodeURIComponent(String(trunkBaseSettingsId)));

  const _query = new URLSearchParams();
  if (ignoreHidden !== undefined && ignoreHidden !== null) {
    _query.set('ignoreHidden', String(ignoreHidden));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get Trunk Base Settings listing
 * 
 * Managed properties will not be returned unless the user is assigned the internal:trunk:edit permission.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, recordingEnabled?: *, ignoreHidden?: *, managed?: *, expand?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesTrunkbasesettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, sortBy, sortOrder, recordingEnabled, ignoreHidden, managed, expand, name, signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/trunkbasesettings';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (recordingEnabled !== undefined && recordingEnabled !== null) {
    _query.set('recordingEnabled', String(recordingEnabled));
  }
  if (ignoreHidden !== undefined && ignoreHidden !== null) {
    _query.set('ignoreHidden', String(ignoreHidden));
  }
  if (managed !== undefined && managed !== null) {
    _query.set('managed', String(managed));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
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
 * Fetches all pages for getTelephonyProvidersEdgesTrunkbasesettings and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, recordingEnabled?: *, ignoreHidden?: *, managed?: *, expand?: *, name?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesTrunkbasesettingsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getTelephonyProvidersEdgesTrunkbasesettings(client, nextOpts);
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
 * Get a list of available makes and models to create a new Trunk Base Settings
 * @param {GenesysPKCEClient} client
 * @param { type?: *, pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesTrunkbasesettingsAvailablemetabases(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { type, pageSize, pageNumber, signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/trunkbasesettings/availablemetabases';

  const _query = new URLSearchParams();
  if (type !== undefined && type !== null) {
    _query.set('type', String(type));
  }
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
 * Fetches all pages for getTelephonyProvidersEdgesTrunkbasesettingsAvailablemetabases and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { type?: *, pageSize?: *, pageNumber?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesTrunkbasesettingsAvailablemetabasesAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getTelephonyProvidersEdgesTrunkbasesettingsAvailablemetabases(client, nextOpts);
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
 * Get Trunk Base Settings listing for site
 * 
 * Managed properties will not be returned unless the user is assigned the internal:trunk:edit permission.
 * @param {GenesysPKCEClient} client
 * @param {*} siteId
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesTrunkbasesettingsSiteSiteId(client, siteId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, sortBy, sortOrder, signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/trunkbasesettings/site/{siteId}';
  _path = _path.replace('{' + 'siteId' + '}', encodeURIComponent(String(siteId)));

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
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
 * Fetches all pages for getTelephonyProvidersEdgesTrunkbasesettingsSiteSiteId and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param {*} siteId
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesTrunkbasesettingsSiteSiteIdAllPages(client, siteId, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getTelephonyProvidersEdgesTrunkbasesettingsSiteSiteId(client, siteId, nextOpts);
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
 * Get a Trunk Base Settings instance template from a given make and model. This object can then be modified and saved as a new Trunk Base Settings instance
 * @param {GenesysPKCEClient} client
 * @param {*} trunkMetabaseId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesTrunkbasesettingsTemplate(client, trunkMetabaseId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/trunkbasesettings/template';

  const _query = new URLSearchParams();
  if (trunkMetabaseId !== undefined && trunkMetabaseId !== null) {
    _query.set('trunkMetabaseId', String(trunkMetabaseId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the list of available trunks.
 * 
 * Trunks are created by assigning trunk base settings to an Edge or Edge Group.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, edgeId?: *, trunkBaseId?: *, trunkType?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesTrunks(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageNumber, pageSize, sortBy, sortOrder, edgeId, trunkBaseId, trunkType, signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/trunks';

  const _query = new URLSearchParams();
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (sortBy !== undefined && sortBy !== null) {
    _query.set('sortBy', String(sortBy));
  }
  if (sortOrder !== undefined && sortOrder !== null) {
    _query.set('sortOrder', String(sortOrder));
  }
  if (edgeId !== undefined && edgeId !== null) {
    _query.set('edge.id', String(edgeId));
  }
  if (trunkBaseId !== undefined && trunkBaseId !== null) {
    _query.set('trunkBase.id', String(trunkBaseId));
  }
  if (trunkType !== undefined && trunkType !== null) {
    _query.set('trunkType', String(trunkType));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getTelephonyProvidersEdgesTrunks and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageNumber?: *, pageSize?: *, sortBy?: *, sortOrder?: *, edgeId?: *, trunkBaseId?: *, trunkType?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesTrunksAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getTelephonyProvidersEdgesTrunks(client, nextOpts);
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
 * Get the metrics for a list of trunks.
 * @param {GenesysPKCEClient} client
 * @param {*} trunkIds
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesTrunksMetrics(client, trunkIds, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/trunks/metrics';

  const _query = new URLSearchParams();
  if (trunkIds !== undefined && trunkIds !== null) {
    _query.set('trunkIds', String(trunkIds));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get Counts of trunks that have recording disabled or enabled
 * @param {GenesysPKCEClient} client
 * @param { trunkType?: *, signal?: AbortSignal } [options]
 */
export async function getTelephonyProvidersEdgesTrunkswithrecording(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { trunkType, signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/trunkswithrecording';

  const _query = new URLSearchParams();
  if (trunkType !== undefined && trunkType !== null) {
    _query.set('trunkType', String(trunkType));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the trunkbase metrics.
 * @param {GenesysPKCEClient} client
 * @param {*} trunkBaseId
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyTrunkbasesettingMetrics(client, trunkBaseId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/trunkbasesettings/{trunkBaseId}/metrics';
  _path = _path.replace('{' + 'trunkBaseId' + '}', encodeURIComponent(String(trunkBaseId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the trunkbase metrics for the specified ids.
 * @param {GenesysPKCEClient} client
 * @param {*} ids
 * @param { signal?: AbortSignal } [options]
 */
export async function getTelephonyTrunkbasesettingsMetrics(client, ids, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/trunkbasesettings/metrics';

  const _query = new URLSearchParams();
  if (ids !== undefined && ids !== null) {
    _query.set('ids', String(ids));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Disable site connections for a site.
 * @param {GenesysPKCEClient} client
 * @param {*} siteId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchTelephonyProvidersEdgesSiteSiteconnections(client, siteId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/sites/{siteId}/siteconnections';
  _path = _path.replace('{' + 'siteId' + '}', encodeURIComponent(String(siteId)));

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
 * Nslookup request command to collect networking-related information from an Edge for a target IP or host.
 * @param {GenesysPKCEClient} client
 * @param {*} edgeId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyProvidersEdgeDiagnosticNslookup(client, edgeId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/{edgeId}/diagnostic/nslookup';
  _path = _path.replace('{' + 'edgeId' + '}', encodeURIComponent(String(edgeId)));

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
 * Ping Request command to collect networking-related information from an Edge for a target IP or host.
 * @param {GenesysPKCEClient} client
 * @param {*} edgeId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyProvidersEdgeDiagnosticPing(client, edgeId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/{edgeId}/diagnostic/ping';
  _path = _path.replace('{' + 'edgeId' + '}', encodeURIComponent(String(edgeId)));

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
 * Route request command to collect networking-related information from an Edge for a target IP or host.
 * @param {GenesysPKCEClient} client
 * @param {*} edgeId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyProvidersEdgeDiagnosticRoute(client, edgeId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/{edgeId}/diagnostic/route';
  _path = _path.replace('{' + 'edgeId' + '}', encodeURIComponent(String(edgeId)));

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
 * Tracepath request command to collect networking-related information from an Edge for a target IP or host.
 * @param {GenesysPKCEClient} client
 * @param {*} edgeId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyProvidersEdgeDiagnosticTracepath(client, edgeId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/{edgeId}/diagnostic/tracepath';
  _path = _path.replace('{' + 'edgeId' + '}', encodeURIComponent(String(edgeId)));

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
 * Create an edge logical interface.
 * 
 * Create
 * @param {GenesysPKCEClient} client
 * @param {*} edgeId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyProvidersEdgeLogicalinterfaces(client, edgeId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/{edgeId}/logicalinterfaces';
  _path = _path.replace('{' + 'edgeId' + '}', encodeURIComponent(String(edgeId)));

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
 * Request that the specified fileIds be uploaded from the Edge.
 * @param {GenesysPKCEClient} client
 * @param {*} edgeId
 * @param {*} jobId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyProvidersEdgeLogsJobUpload(client, edgeId, jobId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/{edgeId}/logs/jobs/{jobId}/upload';
  _path = _path.replace('{' + 'edgeId' + '}', encodeURIComponent(String(edgeId)));
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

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
 * Create a job to upload a list of Edge logs.
 * @param {GenesysPKCEClient} client
 * @param {*} edgeId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyProvidersEdgeLogsJobs(client, edgeId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/{edgeId}/logs/jobs';
  _path = _path.replace('{' + 'edgeId' + '}', encodeURIComponent(String(edgeId)));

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
 * Create a file that can be used to configure a hardware Edge's settings.
 * @param {GenesysPKCEClient} client
 * @param {*} edgeId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyProvidersEdgeOfflineconfiguration(client, edgeId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/{edgeId}/offlineconfiguration';
  _path = _path.replace('{' + 'edgeId' + '}', encodeURIComponent(String(edgeId)));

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
 * Reboot an Edge
 * @param {GenesysPKCEClient} client
 * @param {*} edgeId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyProvidersEdgeReboot(client, edgeId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/{edgeId}/reboot';
  _path = _path.replace('{' + 'edgeId' + '}', encodeURIComponent(String(edgeId)));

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
 * Starts a software update for this edge.
 * @param {GenesysPKCEClient} client
 * @param {*} edgeId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyProvidersEdgeSoftwareupdate(client, edgeId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/{edgeId}/softwareupdate';
  _path = _path.replace('{' + 'edgeId' + '}', encodeURIComponent(String(edgeId)));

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
 * Take an Edge in or out of service
 * @param {GenesysPKCEClient} client
 * @param {*} edgeId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyProvidersEdgeStatuscode(client, edgeId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/{edgeId}/statuscode';
  _path = _path.replace('{' + 'edgeId' + '}', encodeURIComponent(String(edgeId)));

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
 * Unpair an Edge
 * @param {GenesysPKCEClient} client
 * @param {*} edgeId
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyProvidersEdgeUnpair(client, edgeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/{edgeId}/unpair';
  _path = _path.replace('{' + 'edgeId' + '}', encodeURIComponent(String(edgeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Create an edge.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyProvidersEdges(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges';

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
 * Validates a street address
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyProvidersEdgesAddressvalidation(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/addressvalidation';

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
 * Create a certificate authority.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyProvidersEdgesCertificateauthorities(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/certificateauthorities';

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
 * Create a new DID pool
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyProvidersEdgesDidpools(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/didpools';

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
 * Create an edge group.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyProvidersEdgesEdgegroups(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/edgegroups';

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
 * Create a new extension pool
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyProvidersEdgesExtensionpools(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/extensionpools';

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
 * Reboot a Phone
 * @param {GenesysPKCEClient} client
 * @param {*} phoneId
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyProvidersEdgesPhoneReboot(client, phoneId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/phones/{phoneId}/reboot';
  _path = _path.replace('{' + 'phoneId' + '}', encodeURIComponent(String(phoneId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Create a new Phone Base Settings object
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyProvidersEdgesPhonebasesettings(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/phonebasesettings';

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
 * Create a new Phone
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyProvidersEdgesPhones(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/phones';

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
 * Reboot Multiple Phones
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyProvidersEdgesPhonesReboot(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/phones/reboot';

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
 * Create outbound route
 * @param {GenesysPKCEClient} client
 * @param {*} siteId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyProvidersEdgesSiteOutboundroutes(client, siteId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/sites/{siteId}/outboundroutes';
  _path = _path.replace('{' + 'siteId' + '}', encodeURIComponent(String(siteId)));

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
 * Create a Site.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyProvidersEdgesSites(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/sites';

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
 * Search sites
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyProvidersEdgesSitesSearch(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/sites/search';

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
 * Create a Trunk Base Settings object
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyProvidersEdgesTrunkbasesettings(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/trunkbasesettings';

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
 * Search Trunk Base Settings
 * 
 * Managed properties will not be returned unless the user is assigned the internal:trunk:edit permission.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyProvidersEdgesTrunkbasesettingsSearch(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/trunkbasesettings/search';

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
 * Search for trunks
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTelephonyProvidersEdgesTrunksSearch(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/trunks/search';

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
 * Update a edge.
 * @param {GenesysPKCEClient} client
 * @param {*} edgeId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putTelephonyProvidersEdge(client, edgeId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/{edgeId}';
  _path = _path.replace('{' + 'edgeId' + '}', encodeURIComponent(String(edgeId)));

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
 * Update an edge logical interface.
 * @param {GenesysPKCEClient} client
 * @param {*} edgeId
 * @param {*} interfaceId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putTelephonyProvidersEdgeLogicalinterface(client, edgeId, interfaceId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/{edgeId}/logicalinterfaces/{interfaceId}';
  _path = _path.replace('{' + 'edgeId' + '}', encodeURIComponent(String(edgeId)));
  _path = _path.replace('{' + 'interfaceId' + '}', encodeURIComponent(String(interfaceId)));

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
 * Creates or updates alertable presences overrides.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putTelephonyProvidersEdgesAlertablepresences(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/telephony/providers/edges/alertablepresences';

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
 * Update a certificate authority.
 * @param {GenesysPKCEClient} client
 * @param {*} certificateId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putTelephonyProvidersEdgesCertificateauthority(client, certificateId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/certificateauthorities/{certificateId}';
  _path = _path.replace('{' + 'certificateId' + '}', encodeURIComponent(String(certificateId)));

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
 * Update a DID Pool by ID.
 * @param {GenesysPKCEClient} client
 * @param {*} didPoolId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putTelephonyProvidersEdgesDidpool(client, didPoolId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/didpools/{didPoolId}';
  _path = _path.replace('{' + 'didPoolId' + '}', encodeURIComponent(String(didPoolId)));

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
 * Update an edge group.
 * @param {GenesysPKCEClient} client
 * @param {*} edgeGroupId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putTelephonyProvidersEdgesEdgegroup(client, edgeGroupId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/edgegroups/{edgeGroupId}';
  _path = _path.replace('{' + 'edgeGroupId' + '}', encodeURIComponent(String(edgeGroupId)));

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
 * Update the edge trunk base associated with the edge group
 * @param {GenesysPKCEClient} client
 * @param {*} edgegroupId
 * @param {*} edgetrunkbaseId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putTelephonyProvidersEdgesEdgegroupEdgetrunkbase(client, edgegroupId, edgetrunkbaseId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/edgegroups/{edgegroupId}/edgetrunkbases/{edgetrunkbaseId}';
  _path = _path.replace('{' + 'edgegroupId' + '}', encodeURIComponent(String(edgegroupId)));
  _path = _path.replace('{' + 'edgetrunkbaseId' + '}', encodeURIComponent(String(edgetrunkbaseId)));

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
 * Update an extension pool by ID
 * @param {GenesysPKCEClient} client
 * @param {*} extensionPoolId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putTelephonyProvidersEdgesExtensionpool(client, extensionPoolId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/extensionpools/{extensionPoolId}';
  _path = _path.replace('{' + 'extensionPoolId' + '}', encodeURIComponent(String(extensionPoolId)));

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
 * Update a Phone by ID
 * @param {GenesysPKCEClient} client
 * @param {*} phoneId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putTelephonyProvidersEdgesPhone(client, phoneId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/phones/{phoneId}';
  _path = _path.replace('{' + 'phoneId' + '}', encodeURIComponent(String(phoneId)));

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
 * Update a Phone Base Settings by ID
 * @param {GenesysPKCEClient} client
 * @param {*} phoneBaseId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putTelephonyProvidersEdgesPhonebasesetting(client, phoneBaseId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/phonebasesettings/{phoneBaseId}';
  _path = _path.replace('{' + 'phoneBaseId' + '}', encodeURIComponent(String(phoneBaseId)));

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
 * Update a Site by ID.
 * @param {GenesysPKCEClient} client
 * @param {*} siteId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putTelephonyProvidersEdgesSite(client, siteId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/sites/{siteId}';
  _path = _path.replace('{' + 'siteId' + '}', encodeURIComponent(String(siteId)));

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
 * Update the list of Number Plans. A user can update maximum 200 number plans at a time.
 * @param {GenesysPKCEClient} client
 * @param {*} siteId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putTelephonyProvidersEdgesSiteNumberplans(client, siteId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/sites/{siteId}/numberplans';
  _path = _path.replace('{' + 'siteId' + '}', encodeURIComponent(String(siteId)));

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
 * Update outbound route
 * @param {GenesysPKCEClient} client
 * @param {*} siteId
 * @param {*} outboundRouteId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putTelephonyProvidersEdgesSiteOutboundroute(client, siteId, outboundRouteId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/sites/{siteId}/outboundroutes/{outboundRouteId}';
  _path = _path.replace('{' + 'siteId' + '}', encodeURIComponent(String(siteId)));
  _path = _path.replace('{' + 'outboundRouteId' + '}', encodeURIComponent(String(outboundRouteId)));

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
 * Update site connections for a site.
 * @param {GenesysPKCEClient} client
 * @param {*} siteId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putTelephonyProvidersEdgesSiteSiteconnections(client, siteId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/sites/{siteId}/siteconnections';
  _path = _path.replace('{' + 'siteId' + '}', encodeURIComponent(String(siteId)));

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
 * Update a Trunk Base Settings object by ID
 * @param {GenesysPKCEClient} client
 * @param {*} trunkBaseSettingsId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putTelephonyProvidersEdgesTrunkbasesetting(client, trunkBaseSettingsId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/telephony/providers/edges/trunkbasesettings/{trunkBaseSettingsId}';
  _path = _path.replace('{' + 'trunkBaseSettingsId' + '}', encodeURIComponent(String(trunkBaseSettingsId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

