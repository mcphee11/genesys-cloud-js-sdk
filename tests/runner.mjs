import { GenesysPKCEClient } from '../dist/client.js';
import { pathToFileURL } from 'node:url';
import { readFileSync } from 'node:fs';

function createMemoryStorage(initialEntries = {}) {
  const store = new Map(Object.entries(initialEntries));
  return {
    getItem(k) {
      return store.has(k) ? store.get(k) : null;
    },
    setItem(k, v) {
      store.set(k, String(v));
    },
    removeItem(k) {
      store.delete(k);
    },
  };
}

async function runEndpointsMode(payload) {
  const mod = await import(pathToFileURL(payload.modulePath).href);
  const clientId = 'test-client-id';
  const sessionKey = `gc_pkce_v1:${clientId}:session`;
  const storage = createMemoryStorage({
    [sessionKey]: JSON.stringify({
      accessToken: 'test-access-token',
      refreshToken: 'test-refresh-token',
      expiryMs: Date.now() + 3600 * 1000,
    }),
  });

  const client = new GenesysPKCEClient({
    clientId,
    baseUrl: payload.baseUrl,
    tokenUrl: `${payload.baseUrl}/oauth/token`,
    authorizeUrl: `${payload.baseUrl}/oauth/authorize`,
    redirectUri: 'https://localhost/callback',
    storage,
    maxRetries: 2,
  });

  const results = [];
  for (const tc of payload.cases) {
    const fn = mod[tc.funcName];
    if (typeof fn !== 'function') {
      results.push({
        funcName: tc.funcName,
        error: `missing exported function ${tc.funcName} in ${payload.modulePath}`,
      });
      continue;
    }

    const args = [client];
    if (Array.isArray(tc.pathArgs)) {
      args.push(...tc.pathArgs);
    }
    if (Array.isArray(tc.reqQueryArgs)) {
      for (const q of tc.reqQueryArgs) {
        args.push(q.value);
      }
    }
    if (tc.hasBody) {
      args.push(tc.body);
    }

    const options = {};
    if (Array.isArray(tc.optQuery)) {
      for (const q of tc.optQuery) {
        options[q.jsName] = q.value;
      }
    }
    if (Array.isArray(tc.optHeaders)) {
      for (const h of tc.optHeaders) {
        options[h.jsName] = h.value;
      }
    }
    if (Object.keys(options).length > 0) {
      args.push(options);
    }

    try {
      const result = await fn(...args);
      results.push({
        funcName: tc.funcName,
        result: result === undefined ? null : result,
      });
    } catch (err) {
      results.push({
        funcName: tc.funcName,
        error: err && err.stack ? err.stack : String(err),
      });
    }
  }

  return results;
}

const rawInput = readFileSync(0, 'utf8');
const payload = JSON.parse(rawInput);

if (payload.mode === 'endpoints') {
  const results = await runEndpointsMode(payload);
  process.stdout.write(JSON.stringify({ results }));
} else {
  throw new Error(`Unsupported runner mode: ${payload.mode}`);
}
