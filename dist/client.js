export const DEFAULT_REGION = 'mypurecloud.com';

const STORAGE_PREFIX = 'gc_pkce_v1:';

export class APIError extends Error {
  /**
   * @param {number} status
   * @param {string} body
   * @param {string} url
   */
  constructor(status, body, url) {
    super('Genesys API error: status ' + status + ' on ' + url + ': ' + body);
    this.name = 'APIError';
    this.status = status;
    this.body = body;
    this.url = url;
  }
}

/**
 * @param {string} [region]
 */
export function resolveRegionURLs(region) {
  let r = (region || DEFAULT_REGION).trim();
  r = r.replace(/^https?:\/\//i, '');
  r = r.replace(/^(api|login)\./i, '');
  r = r.replace(/\/+$/, '');
  if (!r) r = DEFAULT_REGION;
  return {
    region: r,
    baseUrl: 'https://api.' + r,
    authBaseUrl: 'https://login.' + r,
    authorizeUrl: 'https://login.' + r + '/oauth/authorize',
    tokenUrl: 'https://login.' + r + '/oauth/token',
  };
}

function resolveStorage(cfg) {
  if (cfg && 'storage' in cfg) {
    return cfg.storage || null;
  }
  const mode = (cfg?.storageType || 'local').toLowerCase();
  if (mode === 'memory' || mode === 'none') {
    return null;
  }
  if (mode === 'session') {
    return typeof sessionStorage !== 'undefined' ? sessionStorage : null;
  }
  if (typeof localStorage !== 'undefined') {
    return localStorage;
  }
  if (typeof sessionStorage !== 'undefined') {
    return sessionStorage;
  }
  return null;
}

function base64UrlEncode(bytes) {
  let bin = '';
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function createPKCEPair() {
  const verifierBytes = new Uint8Array(32);
  crypto.getRandomValues(verifierBytes);
  const codeVerifier = base64UrlEncode(verifierBytes);

  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(codeVerifier));
  const codeChallenge = base64UrlEncode(new Uint8Array(digest));

  const stateBytes = new Uint8Array(16);
  crypto.getRandomValues(stateBytes);
  const state = base64UrlEncode(stateBytes);

  return { codeVerifier, codeChallenge, state };
}

function sleep(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(signal.reason || new DOMException('Aborted', 'AbortError'));
      return;
    }
    const timer = setTimeout(() => {
      cleanup();
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      cleanup();
      reject(signal.reason || new DOMException('Aborted', 'AbortError'));
    };
    const cleanup = () => {
      clearTimeout(timer);
      signal?.removeEventListener('abort', onAbort);
    };
    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

function parseRetryAfterMs(headerVal) {
  if (!headerVal) return 0;
  const trimmed = headerVal.trim();
  const secs = Number(trimmed);
  if (Number.isFinite(secs) && secs > 0) {
    return Math.round(secs * 1000);
  }
  const dateMs = Date.parse(trimmed);
  if (!Number.isNaN(dateMs)) {
    return Math.max(0, dateMs - Date.now());
  }
  return 0;
}

function computeBackoffMs(attempt, retryAfterMs) {
  if (retryAfterMs > 0) return retryAfterMs;
  const maxBackoff = 30000;
  const shift = Math.min(Math.max(attempt, 0), 10);
  const base = Math.min(200 * (1 << shift), maxBackoff);
  const jitter = Math.floor(Math.random() * 150);
  return base + jitter;
}

class Semaphore {
  /** @param {number} max */
  constructor(max) {
    this.max = Math.max(1, max);
    this.active = 0;
    this.queue = [];
  }

  /** @param {AbortSignal} [signal] */
  acquire(signal) {
    return new Promise((resolve, reject) => {
      if (signal?.aborted) {
        reject(signal.reason || new DOMException('Aborted', 'AbortError'));
        return;
      }
      const tryEnter = () => {
        if (this.active < this.max) {
          this.active++;
          resolve(() => this.release());
          return true;
        }
        return false;
      };
      if (tryEnter()) return;

      const entry = { resolve, reject, signal, onAbort: null };
      if (signal) {
        entry.onAbort = () => {
          const idx = this.queue.indexOf(entry);
          if (idx !== -1) this.queue.splice(idx, 1);
          reject(signal.reason || new DOMException('Aborted', 'AbortError'));
        };
        signal.addEventListener('abort', entry.onAbort, { once: true });
      }
      this.queue.push(entry);
    });
  }

  release() {
    this.active = Math.max(0, this.active - 1);
    while (this.queue.length > 0 && this.active < this.max) {
      const next = this.queue.shift();
      if (next.signal && next.onAbort) {
        next.signal.removeEventListener('abort', next.onAbort);
      }
      if (next.signal?.aborted) {
        next.reject(next.signal.reason || new DOMException('Aborted', 'AbortError'));
        continue;
      }
      this.active++;
      next.resolve(() => this.release());
    }
  }
}

export class GenesysPKCEClient {
  /**
   * @param {{
   *   region?: string,
   *   baseUrl?: string,
   *   authorizeUrl?: string,
   *   tokenUrl?: string,
   *   clientId: string,
   *   redirectUri?: string,
   *   scope?: string,
   *   maxRetries?: number,
   *   maxConcurrency?: number,
   *   storageType?: 'local' | 'session' | 'memory',
   *   storage?: Storage | null,
   *   onAuthRequired?: (err: Error) => void | Promise<void>,
   *   fetch?: typeof fetch,
   * }} cfg
   */
  constructor(cfg) {
    if (!cfg || !cfg.clientId) {
      throw new Error('GenesysPKCEClient requires clientId');
    }
    const urls = resolveRegionURLs(cfg.region);
    this.baseUrl = (cfg.baseUrl || urls.baseUrl).replace(/\/+$/, '');
    this.authorizeUrl = cfg.authorizeUrl || urls.authorizeUrl;
    this.tokenUrl = cfg.tokenUrl || urls.tokenUrl;
    this.clientId = cfg.clientId;
    this.redirectUri = cfg.redirectUri || (typeof window !== 'undefined' ? window.location.origin + window.location.pathname : '');
    this.scope = cfg.scope || '';
    this.maxRetries = cfg.maxRetries ?? 4;
    this.sem = new Semaphore(cfg.maxConcurrency ?? 12);
    this.storage = resolveStorage(cfg);
    this.onAuthRequired = cfg.onAuthRequired || null;
    this._fetch = cfg.fetch || (typeof fetch !== 'undefined' ? fetch.bind(globalThis) : null);

    this._token = '';
    this._refreshToken = '';
    this._expiryMs = 0;
    this._refreshPromise = null;

    this._loadPersistedSession();
  }

  _storageKey(suffix) {
    return STORAGE_PREFIX + this.clientId + ':' + suffix;
  }

  _loadPersistedSession() {
    if (!this.storage) return;
    try {
      const raw = this.storage.getItem(this._storageKey('session'));
      if (!raw) return;
      const data = JSON.parse(raw);
      if (data.accessToken) this._token = data.accessToken;
      if (data.refreshToken) this._refreshToken = data.refreshToken;
      if (typeof data.expiryMs === 'number') this._expiryMs = data.expiryMs;
    } catch {
      // Ignore storage access errors in restricted contexts.
    }
  }

  _persistSession() {
    if (!this.storage) return;
    try {
      this.storage.setItem(
        this._storageKey('session'),
        JSON.stringify({
          accessToken: this._token,
          refreshToken: this._refreshToken,
          expiryMs: this._expiryMs,
        })
      );
    } catch {
      // Ignore storage quota/access errors.
    }
  }

  hasValidSession() {
    if (!this._token) return false;
    return this._expiryMs === 0 || Date.now() + 15000 < this._expiryMs;
  }

  clearSession() {
    this._token = '';
    this._refreshToken = '';
    this._expiryMs = 0;
    if (!this.storage) return;
    try {
      this.storage.removeItem(this._storageKey('session'));
      this.storage.removeItem(this._storageKey('pkce'));
    } catch {
      // Ignore storage errors.
    }
  }

  async _prepareAuthorizeURL(opts = {}) {
    const pkce = await createPKCEPair();
    const state = opts.state || pkce.state;
    const redirectUri = opts.redirectUri || this.redirectUri;

    if (this.storage) {
      try {
        this.storage.setItem(
          this._storageKey('pkce'),
          JSON.stringify({
            codeVerifier: pkce.codeVerifier,
            state,
            redirectUri,
          })
        );
      } catch {
        // Ignore storage errors.
      }
    }

    const params = new URLSearchParams({
      response_type: 'code',
      client_id: this.clientId,
      redirect_uri: redirectUri,
      code_challenge: pkce.codeChallenge,
      code_challenge_method: 'S256',
      state,
    });
    if (this.scope) {
      params.set('scope', this.scope);
    }

    return this.authorizeUrl + '?' + params.toString();
  }

  /**
   * Starts PKCE authorization redirect in the current browser window.
   * @param {{ redirectUri?: string, state?: string }} [opts]
   */
  async startLogin(opts = {}) {
    const authURL = await this._prepareAuthorizeURL(opts);
    if (typeof window !== 'undefined' && window.location) {
      window.location.assign(authURL);
    }
    return authURL;
  }

  /**
   * Starts PKCE authorization in a popup window using the gc_auth_popup message protocol.
   * @param {{
   *   redirectUri?: string,
   *   state?: string,
   *   windowFeatures?: string,
   *   timeoutMs?: number,
   * }} [opts]
   */
  async loginPopup(opts = {}) {
    if (typeof window === 'undefined' || typeof window.open !== 'function') {
      throw new Error('Popup login requires a browser window environment');
    }

    const redirectUri = opts.redirectUri || this.redirectUri;
    const authURL = await this._prepareAuthorizeURL({ ...opts, redirectUri });
    const timeoutMs = opts.timeoutMs ?? 120000;
    const features = opts.windowFeatures || 'popup=true,width=600,height=640';

    const popup = window.open(authURL, 'gc_pkce_popup', features);
    if (!popup) {
      throw new Error('Popup blocked by browser; allow popups for this site');
    }

    return new Promise((resolve, reject) => {
      let settled = false;
      let pollTimer = null;
      let timeoutTimer = null;

      const cleanup = () => {
        window.removeEventListener('message', onMessage);
        if (pollTimer) clearInterval(pollTimer);
        if (timeoutTimer) clearTimeout(timeoutTimer);
      };

      const fail = (err) => {
        if (settled) return;
        settled = true;
        cleanup();
        try {
          if (!popup.closed) popup.close();
        } catch {
          // Ignore close errors.
        }
        reject(err instanceof Error ? err : new Error(String(err)));
      };

      const onMessage = async (event) => {
        const msg = event.data;
        if (!msg || typeof msg !== 'object') return;
        if (msg.name !== 'gc_auth_popup' || msg.type !== 'message') return;
        if (settled) return;
        settled = true;
        cleanup();

        try {
          const searchStr = typeof msg.search === 'string' ? msg.search : '';
          const hashStr = typeof msg.hash === 'string' ? msg.hash : '';
          const searchParams = new URLSearchParams(searchStr.startsWith('?') ? searchStr.slice(1) : searchStr);
          const hashParams = new URLSearchParams(hashStr.startsWith('#') ? hashStr.slice(1) : hashStr);

          const oauthError = searchParams.get('error') || hashParams.get('error');
          if (oauthError) {
            const desc = searchParams.get('error_description') || hashParams.get('error_description') || oauthError;
            throw new Error('OAuth error (' + oauthError + '): ' + desc);
          }

          const code = searchParams.get('code') || hashParams.get('code') || '';
          const returnedState = searchParams.get('state') || hashParams.get('state') || '';

          const tokenData = await this.handleCallback({ code, state: returnedState });
          resolve(tokenData);
        } catch (err) {
          reject(err);
        }
      };

      window.addEventListener('message', onMessage);

      pollTimer = setInterval(() => {
        if (popup.closed) {
          setTimeout(() => {
            if (!settled) {
              fail(new Error('Authentication popup was closed before completing login'));
            }
          }, 250);
        }
      }, 400);

      timeoutTimer = setTimeout(() => {
        fail(new Error('Authentication popup timed out'));
      }, timeoutMs);
    });
  }

  /**
   * Exchanges the OAuth authorization code for tokens using the stored PKCE verifier.
   * @param {{ code?: string, state?: string, callbackUrl?: string }} [input]
   */
  async handleCallback(input = {}) {
    if (!this._fetch) {
      throw new Error('No fetch implementation available');
    }

    let code = input.code || '';
    let state = input.state || '';

    if ((!code || !state) && input.callbackUrl) {
      const u = new URL(input.callbackUrl);
      code = code || u.searchParams.get('code') || '';
      state = state || u.searchParams.get('state') || '';
    } else if ((!code || !state) && typeof window !== 'undefined' && window.location) {
      const u = new URL(window.location.href);
      code = code || u.searchParams.get('code') || '';
      state = state || u.searchParams.get('state') || '';
    }

    if (!code) {
      throw new Error('Missing authorization code in PKCE callback');
    }

    let stored = null;
    if (this.storage) {
      try {
        const raw = this.storage.getItem(this._storageKey('pkce'));
        if (raw) stored = JSON.parse(raw);
      } catch {
        // Ignore storage errors.
      }
    }

    if (stored?.state && state && stored.state !== state) {
      throw new Error('PKCE state mismatch');
    }
    if (!stored?.codeVerifier) {
      throw new Error('Missing PKCE code_verifier in storage');
    }

    const form = new URLSearchParams({
      grant_type: 'authorization_code',
      client_id: this.clientId,
      code,
      code_verifier: stored.codeVerifier,
      redirect_uri: stored.redirectUri || this.redirectUri,
    });

    const res = await this._fetch(this.tokenUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: form.toString(),
    });

    const text = await res.text();
    if (!res.ok) {
      throw new APIError(res.status, text, this.tokenUrl);
    }

    const tokenData = JSON.parse(text);
    this._applyTokenResponse(tokenData);

    if (this.storage) {
      try {
        this.storage.removeItem(this._storageKey('pkce'));
      } catch {
        // Ignore storage errors.
      }
    }

    return tokenData;
  }

  _applyTokenResponse(tokenData) {
    if (tokenData.access_token) {
      this._token = tokenData.access_token;
    }
    if (tokenData.refresh_token) {
      this._refreshToken = tokenData.refresh_token;
    }
    if (typeof tokenData.expires_in === 'number' && tokenData.expires_in > 0) {
      this._expiryMs = Date.now() + tokenData.expires_in * 1000;
    } else {
      this._expiryMs = 0;
    }
    this._persistSession();
  }

  async _tryRefreshToken(staleToken) {
    if (this._refreshPromise) {
      return this._refreshPromise;
    }

    this._refreshPromise = (async () => {
      try {
        if (staleToken && this._token && this._token !== staleToken && this._expiryMs > Date.now() + 15000) {
          return this._token;
        }
        if (!this._refreshToken || !this._fetch) {
          return '';
        }

        const form = new URLSearchParams({
          grant_type: 'refresh_token',
          client_id: this.clientId,
          refresh_token: this._refreshToken,
        });

        const res = await this._fetch(this.tokenUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: form.toString(),
        });

        if (!res.ok) {
          this._token = '';
          this._persistSession();
          return '';
        }

        const tokenData = JSON.parse(await res.text());
        this._applyTokenResponse(tokenData);
        return this._token;
      } finally {
        this._refreshPromise = null;
      }
    })();

    return this._refreshPromise;
  }

  /**
   * Returns a valid access token or throws if unauthenticated.
   * @param {{ forceRefresh?: boolean, staleToken?: string }} [opts]
   */
  async getToken(opts = {}) {
    const force = Boolean(opts.forceRefresh);
    const hasValidExpiry = this._expiryMs === 0 || Date.now() + 15000 < this._expiryMs;

    if (!force && this._token && hasValidExpiry) {
      return this._token;
    }

    if (this._token && hasValidExpiry && opts.staleToken && this._token !== opts.staleToken) {
      return this._token;
    }

    if (this._refreshToken) {
      const refreshed = await this._tryRefreshToken(opts.staleToken || this._token);
      if (refreshed) return refreshed;
    }

    if (this._token && !force && this._expiryMs === 0) {
      return this._token;
    }

    const err = new Error('Not authenticated with Genesys Cloud PKCE session');
    if (this.onAuthRequired) {
      await this.onAuthRequired(err);
    }
    throw err;
  }

  /**
   * Executes a JSON request against Genesys Cloud with auth, 429/5xx retry, and concurrency control.
   * @param {string} method
   * @param {string} path
   * @param {{
   *   query?: Record<string, any> | URLSearchParams,
   *   headers?: Record<string, any>,
   *   body?: any,
   *   signal?: AbortSignal,
   * }} [opts]
   */
  async request(method, path, opts = {}) {
    if (!this._fetch) {
      throw new Error('No fetch implementation available');
    }

    const release = await this.sem.acquire(opts.signal);
    try {
      let url = this.baseUrl + path;
      if (opts.query instanceof URLSearchParams) {
        const qs = opts.query.toString();
        if (qs) url += '?' + qs;
      } else if (opts.query && typeof opts.query === 'object') {
        const params = new URLSearchParams();
        for (const [k, v] of Object.entries(opts.query)) {
          if (v === undefined || v === null) continue;
          if (Array.isArray(v)) {
            for (const item of v) {
              if (item !== undefined && item !== null) params.append(k, String(item));
            }
          } else {
            params.append(k, String(v));
          }
        }
        const qs = params.toString();
        if (qs) url += '?' + qs;
      }

      const serializedBody = opts.body !== undefined && opts.body !== null ? JSON.stringify(opts.body) : undefined;

      let forceRefresh = false;
      let refreshedOn401 = false;
      let lastToken = '';
      let lastRes = null;

      for (let attempt = 0; attempt <= this.maxRetries; attempt++) {
        const token = await this.getToken({ forceRefresh, staleToken: lastToken });
        lastToken = token;
        forceRefresh = false;

        const headers = new Headers();
        headers.set('Authorization', 'Bearer ' + token);
        if (serializedBody !== undefined) {
          headers.set('Content-Type', 'application/json');
        }
        if (opts.headers && typeof opts.headers === 'object') {
          for (const [k, v] of Object.entries(opts.headers)) {
            if (v !== undefined && v !== null) headers.set(k, String(v));
          }
        }

        let res;
        try {
          res = await this._fetch(url, {
            method,
            headers,
            body: serializedBody,
            signal: opts.signal,
          });
        } catch (err) {
          if (opts.signal?.aborted || err?.name === 'AbortError') {
            throw err;
          }
          if (attempt === this.maxRetries) {
            throw err;
          }
          await sleep(computeBackoffMs(attempt, 0), opts.signal);
          continue;
        }

        if (res.status === 401 && !refreshedOn401 && attempt < this.maxRetries) {
          lastRes = res;
          forceRefresh = true;
          refreshedOn401 = true;
          continue;
        }

        if (res.status === 429 || res.status >= 500) {
          if (attempt === this.maxRetries) {
            lastRes = res;
            break;
          }
          const retryAfterMs = parseRetryAfterMs(res.headers.get('Retry-After'));
          await sleep(computeBackoffMs(attempt, retryAfterMs), opts.signal);
          continue;
        }

        if (res.status === 204) {
          return undefined;
        }

        const rawText = await res.text();
        if (!res.ok) {
          throw new APIError(res.status, rawText, url);
        }

        if (!rawText) {
          return undefined;
        }

        try {
          return JSON.parse(rawText);
        } catch {
          return rawText;
        }
      }

      if (lastRes) {
        const rawText = await lastRes.text().catch(() => '');
        throw new APIError(lastRes.status, rawText, url);
      }
      throw new Error('Request failed after retries');
    } finally {
      release();
    }
  }
}
