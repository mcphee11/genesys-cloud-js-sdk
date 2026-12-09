import { GenesysPKCEClient } from './client.js';

/**
 * Find bots using the currently configured friendly name or ID.
 * 
 * The name does allow case-insensitive partial string matches or by IDs (up to 50), but not both at the same time. Optionally you can limit the scope of the search by providing one or more bot types.  You can specify the maximum results to return, up to a limit of 100
 * @param {GenesysPKCEClient} client
 * @param { botType?: *, botName?: *, botId?: *, virtualAgentEnabled?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function getTextbotsBotsSearch(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { botType, botName, botId, virtualAgentEnabled, pageSize, signal } = options || {};
  const path = '/api/v2/textbots/bots/search';

  const query = new URLSearchParams();
  if (Array.isArray(botType)) {
    for (const item of botType) {
      if (item !== undefined && item !== null) query.append('botType', String(item));
    }
  }
  if (botName !== undefined && botName !== null) {
    query.set('botName', String(botName));
  }
  if (Array.isArray(botId)) {
    for (const item of botId) {
      if (item !== undefined && item !== null) query.append('botId', String(item));
    }
  }
  if (virtualAgentEnabled !== undefined && virtualAgentEnabled !== null) {
    query.set('virtualAgentEnabled', String(virtualAgentEnabled));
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
 * Issue a bot flow turn event
 * 
 * Send a turn event to an executing bot flow and produce the next action to take.
 * @param {GenesysPKCEClient} client
 * @param {*} sessionId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTextbotsBotflowsSessionTurns(client, sessionId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let path = '/api/v2/textbots/botflows/sessions/{sessionId}/turns';
  path = path.replace('{' + 'sessionId' + '}', encodeURIComponent(String(sessionId)));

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
 * Create an execution instance of a bot flow definition.
 * 
 * The launch is asynchronous; use the returned instance ID to post turns to it using 'POST /api/v2/textbots/botflows/sessions/{sessionId}/turns'.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTextbotsBotflowsSessions(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/textbots/botflows/sessions';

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
 * Send an intent to a bot to start a dialog/interact with it via text
 * 
 * This will either start a bot with the given id or relay a communication to an existing bot session.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postTextbotsBotsExecute(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const path = '/api/v2/textbots/bots/execute';

  const query = new URLSearchParams();

  const headers = {};

  return client.request('POST', path, {
    query,
    headers,
    body,
    signal,
  });
}

