package client_test

import (
	"encoding/json"
	"fmt"
	"net/http"
	"strings"
	"sync/atomic"
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestClientResolveRegionURLsAndConstructor(t *testing.T) {
	clientURL := sdktest.DistFileURL(t, "client.js")
	usersURL := sdktest.DistFileURL(t, "users.js")

	script := fmt.Sprintf(`
import assert from 'node:assert/strict';
import { GenesysPKCEClient, resolveRegionURLs, DEFAULT_REGION } from %q;
import { getUsers } from %q;

assert.equal(DEFAULT_REGION, 'mypurecloud.com');

const def = resolveRegionURLs();
assert.equal(def.region, 'mypurecloud.com');
assert.equal(def.baseUrl, 'https://api.mypurecloud.com');
assert.equal(def.authorizeUrl, 'https://login.mypurecloud.com/oauth/authorize');
assert.equal(def.tokenUrl, 'https://login.mypurecloud.com/oauth/token');

const au = resolveRegionURLs('https://api.mypurecloud.com.au/');
assert.equal(au.region, 'mypurecloud.com.au');
assert.equal(au.baseUrl, 'https://api.mypurecloud.com.au');
assert.equal(au.tokenUrl, 'https://login.mypurecloud.com.au/oauth/token');

const loginStripped = resolveRegionURLs('login.usw2.pure.cloud');
assert.equal(loginStripped.region, 'usw2.pure.cloud');
assert.equal(loginStripped.baseUrl, 'https://api.usw2.pure.cloud');

assert.throws(() => new GenesysPKCEClient({}), /requires clientId/);
await assert.rejects(() => getUsers(null), TypeError);
console.log('ok');
`, clientURL, usersURL)

	out := strings.TrimSpace(sdktest.RunNodeScript(t, script))
	if out != "ok" {
		t.Fatalf("unexpected output: %q", out)
	}
}

func TestClientPKCEFlowAndSessionLifecycle(t *testing.T) {
	var tokenCallCount atomic.Int32
	ms := sdktest.NewMockServerWithHandler(func(w http.ResponseWriter, r *http.Request, body string, count int) {
		if r.URL.Path == "/oauth/token" && r.Method == http.MethodPost {
			tokenCallCount.Add(1)
			w.Header().Set("Content-Type", "application/json")
			_ = json.NewEncoder(w).Encode(map[string]any{
				"access_token":  "pkce-access-token",
				"refresh_token": "pkce-refresh-token",
				"token_type":    "bearer",
				"expires_in":    3600,
			})
			return
		}
		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(map[string]any{"ok": true})
	})
	defer ms.Close()

	clientURL := sdktest.DistFileURL(t, "client.js")
	script := fmt.Sprintf(`
import assert from 'node:assert/strict';
import { GenesysPKCEClient } from %q;

const map = new Map();
const storage = {
  getItem: (k) => (map.has(k) ? map.get(k) : null),
  setItem: (k, v) => map.set(k, String(v)),
  removeItem: (k) => map.delete(k),
};

const client = new GenesysPKCEClient({
  clientId: 'cid-123',
  baseUrl: %q,
  authorizeUrl: %q + '/oauth/authorize',
  tokenUrl: %q + '/oauth/token',
  redirectUri: 'https://app.example.com/cb',
  scope: 'users:readonly',
  storage,
});

assert.equal(client.hasValidSession(), false);
const authUrl = await client.startLogin({ state: 'state-abc' });
const parsed = new URL(authUrl);
assert.equal(parsed.searchParams.get('response_type'), 'code');
assert.equal(parsed.searchParams.get('client_id'), 'cid-123');
assert.equal(parsed.searchParams.get('state'), 'state-abc');
assert.equal(parsed.searchParams.get('code_challenge_method'), 'S256');
assert.equal(parsed.searchParams.get('scope'), 'users:readonly');

await assert.rejects(() => client.handleCallback({ code: 'auth-code-1', state: 'wrong-state' }), /state mismatch/);
const tok = await client.handleCallback({ callbackUrl: 'https://app.example.com/cb?code=auth-code-1&state=state-abc' });
assert.equal(tok.access_token, 'pkce-access-token');
assert.equal(client.hasValidSession(), true);

const res = await client.request('GET', '/api/v2/users/me');
assert.equal(res.ok, true);

client.clearSession();
assert.equal(client.hasValidSession(), false);
console.log('ok');
`, clientURL, ms.URL(), ms.URL(), ms.URL())

	out := strings.TrimSpace(sdktest.RunNodeScript(t, script))
	if out != "ok" {
		t.Fatalf("unexpected output: %q", out)
	}
	if tokenCallCount.Load() != 1 {
		t.Fatalf("expected 1 token exchange request, got %d", tokenCallCount.Load())
	}

	reqs := ms.Requests()
	if len(reqs) != 2 {
		t.Fatalf("expected 2 requests (token + api), got %d", len(reqs))
	}
	if !strings.Contains(reqs[0].Body, "grant_type=authorization_code") || !strings.Contains(reqs[0].Body, "code_verifier=") {
		t.Errorf("unexpected token request body: %q", reqs[0].Body)
	}
	if got := reqs[1].Headers.Get("Authorization"); got != "Bearer pkce-access-token" {
		t.Errorf("API request Authorization = %q, want %q", got, "Bearer pkce-access-token")
	}
}

func TestClientRetry429And401RefreshAndErrors(t *testing.T) {
	ms := sdktest.NewMockServerWithHandler(func(w http.ResponseWriter, r *http.Request, body string, count int) {
		switch r.URL.Path {
		case "/oauth/token":
			w.Header().Set("Content-Type", "application/json")
			_ = json.NewEncoder(w).Encode(map[string]any{
				"access_token":  "refreshed-token",
				"refresh_token": "refresh-2",
				"expires_in":    3600,
			})
		case "/api/v2/test/401-refresh":
			if r.Header.Get("Authorization") == "Bearer expired-token" {
				w.WriteHeader(http.StatusUnauthorized)
				_, _ = w.Write([]byte("unauthorized"))
				return
			}
			w.Header().Set("Content-Type", "application/json")
			_ = json.NewEncoder(w).Encode(map[string]any{"refreshed": true})
		case "/api/v2/test/429":
			if count <= 3 {
				w.Header().Set("Retry-After", "0.01")
				w.WriteHeader(http.StatusTooManyRequests)
				_, _ = w.Write([]byte("rate limited"))
				return
			}
			w.Header().Set("Content-Type", "application/json")
			_ = json.NewEncoder(w).Encode(map[string]any{"recovered": true})
		case "/api/v2/test/204":
			w.WriteHeader(http.StatusNoContent)
		case "/api/v2/test/500":
			w.WriteHeader(http.StatusInternalServerError)
			_, _ = w.Write([]byte("boom"))
		default:
			w.Header().Set("Content-Type", "application/json")
			_ = json.NewEncoder(w).Encode(map[string]any{"ok": true})
		}
	})
	defer ms.Close()

	clientURL := sdktest.DistFileURL(t, "client.js")
	script := fmt.Sprintf(`
import assert from 'node:assert/strict';
import { GenesysPKCEClient, APIError } from %q;

const clientId = 'cid-retry';
const key = 'gc_pkce_v1:' + clientId + ':session';
const map = new Map([[key, JSON.stringify({
  accessToken: 'expired-token',
  refreshToken: 'refresh-1',
  expiryMs: Date.now() + 3600000,
})]]);

const client = new GenesysPKCEClient({
  clientId,
  baseUrl: %q,
  tokenUrl: %q + '/oauth/token',
  maxRetries: 2,
  storage: {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k),
  },
});

// 401 triggers refresh and succeeds
const r1 = await client.request('GET', '/api/v2/test/401-refresh');
assert.equal(r1.refreshed, true);

// 204 returns undefined
const r2 = await client.request('DELETE', '/api/v2/test/204');
assert.equal(r2, undefined);

// 429 retries and recovers
const r3 = await client.request('GET', '/api/v2/test/429');
assert.equal(r3.recovered, true);

// 500 exhausts retries and throws APIError
await assert.rejects(
  () => client.request('GET', '/api/v2/test/500'),
  (err) => err instanceof APIError && err.status === 500 && err.body === 'boom'
);

// AbortSignal cancels before request
const ac = new AbortController();
ac.abort(new Error('cancelled'));
await assert.rejects(() => client.request('GET', '/api/v2/test/ok', { signal: ac.signal }), /cancelled/);

console.log('ok');
`, clientURL, ms.URL(), ms.URL())

	out := strings.TrimSpace(sdktest.RunNodeScript(t, script))
	if out != "ok" {
		t.Fatalf("unexpected output: %q", out)
	}
}
