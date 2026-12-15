package sdktest

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"net/url"
	"os/exec"
	"path/filepath"
	"reflect"
	"runtime"
	"strings"
	"sync"
	"testing"
)

// QueryArg describes a required or optional query parameter passed to an SDK function.
type QueryArg struct {
	JSName   string   `json:"jsName"`
	WireName string   `json:"wireName"`
	Value    any      `json:"value"`
	Expected []string `json:"expected"`
}

// HeaderArg describes an optional header parameter passed via the options object.
type HeaderArg struct {
	JSName   string `json:"jsName"`
	WireName string `json:"wireName"`
	Value    string `json:"value"`
}

// EndpointTestCase defines the expected HTTP contract for a single generated SDK function.
type EndpointTestCase struct {
	FuncName     string      `json:"funcName"`
	Method       string      `json:"method"`
	ExpectedPath string      `json:"expectedPath"`
	PathArgs     []any       `json:"pathArgs,omitempty"`
	ReqQueryArgs []QueryArg  `json:"reqQueryArgs,omitempty"`
	HasBody      bool        `json:"hasBody,omitempty"`
	Body         any         `json:"body,omitempty"`
	OptQuery     []QueryArg  `json:"optQuery,omitempty"`
	OptHeaders   []HeaderArg `json:"optHeaders,omitempty"`
	IsPaged      bool        `json:"isPaged,omitempty"`
}

// RecordedRequest stores the details of an HTTP request received by MockServer.
type RecordedRequest struct {
	Method      string
	EscapedPath string
	RawQuery    string
	Query       url.Values
	Headers     http.Header
	Body        string
}

// MockServer is an httptest-backed mock Genesys Cloud API server for Go tests.
type MockServer struct {
	Server *httptest.Server

	mu       sync.Mutex
	requests []RecordedRequest
	handler  func(w http.ResponseWriter, r *http.Request, body string, count int)
}

// NewMockServer creates a MockServer with default JSON/paged Genesys Cloud responses.
func NewMockServer() *MockServer {
	ms := &MockServer{}
	ms.Server = httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		bodyBytes, _ := io.ReadAll(r.Body)
		_ = r.Body.Close()
		bodyStr := string(bodyBytes)

		ms.mu.Lock()
		ms.requests = append(ms.requests, RecordedRequest{
			Method:      r.Method,
			EscapedPath: r.URL.EscapedPath(),
			RawQuery:    r.URL.RawQuery,
			Query:       r.URL.Query(),
			Headers:     r.Header.Clone(),
			Body:        bodyStr,
		})
		count := len(ms.requests)
		customHandler := ms.handler
		ms.mu.Unlock()

		if customHandler != nil {
			customHandler(w, r, bodyStr, count)
			return
		}

		writeDefaultMockResponse(w, r)
	}))
	return ms
}

// NewMockServerWithHandler creates a MockServer using a custom response handler.
func NewMockServerWithHandler(handler func(w http.ResponseWriter, r *http.Request, body string, count int)) *MockServer {
	ms := NewMockServer()
	ms.mu.Lock()
	ms.handler = handler
	ms.mu.Unlock()
	return ms
}

func writeDefaultMockResponse(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	pageNum := r.URL.Query().Get("pageNumber")
	if pageNum != "" {
		var resp map[string]any
		if pageNum == "1" {
			resp = map[string]any{
				"entities":   []any{map[string]any{"id": "item-1", "page": 1}},
				"pageNumber": 1,
				"pageCount":  2,
				"total":      2,
			}
		} else {
			resp = map[string]any{
				"entities":   []any{map[string]any{"id": "item-2", "page": 2}},
				"pageNumber": 2,
				"pageCount":  2,
				"total":      2,
			}
		}
		_ = json.NewEncoder(w).Encode(resp)
		return
	}

	_ = json.NewEncoder(w).Encode(map[string]any{
		"ok":     true,
		"method": r.Method,
		"path":   r.URL.EscapedPath(),
	})
}

// Close shuts down the underlying httptest.Server.
func (ms *MockServer) Close() {
	ms.Server.Close()
}

// URL returns the base URL of the mock server.
func (ms *MockServer) URL() string {
	return ms.Server.URL
}

// Requests returns a copy of all HTTP requests received by the mock server.
func (ms *MockServer) Requests() []RecordedRequest {
	ms.mu.Lock()
	defer ms.mu.Unlock()
	out := make([]RecordedRequest, len(ms.requests))
	copy(out, ms.requests)
	return out
}

type runnerRequest struct {
	Mode       string             `json:"mode"`
	BaseURL    string             `json:"baseUrl"`
	ModulePath string             `json:"modulePath"`
	Cases      []EndpointTestCase `json:"cases"`
}

type runnerResult struct {
	FuncName string `json:"funcName"`
	Result   any    `json:"result"`
	Error    string `json:"error"`
}

type runnerResponse struct {
	Results []runnerResult `json:"results"`
}

func testsDir() (string, error) {
	_, thisFile, _, ok := runtime.Caller(0)
	if !ok {
		return "", fmt.Errorf("failed to locate mockserver.go via runtime.Caller")
	}
	return filepath.Dir(thisFile), nil
}

// DistFileURL returns the file:// URL for a generated file in ../dist.
func DistFileURL(t *testing.T, filename string) string {
	t.Helper()
	dir, err := testsDir()
	if err != nil {
		t.Fatalf("resolve tests dir: %v", err)
	}
	abs, err := filepath.Abs(filepath.Join(dir, "..", "dist", filename))
	if err != nil {
		t.Fatalf("resolve dist file %s: %v", filename, err)
	}
	return "file://" + filepath.ToSlash(abs)
}

// RunModuleTests executes all EndpointTestCases for a JS module in Node against MockServer
// and registers a native Go subtest for each endpoint.
func RunModuleTests(t *testing.T, moduleFile string, cases []EndpointTestCase) {
	t.Helper()

	if _, err := exec.LookPath("node"); err != nil {
		t.Fatalf("node binary not found in PATH: %v", err)
	}

	dir, err := testsDir()
	if err != nil {
		t.Fatalf("resolve tests dir: %v", err)
	}

	ms := NewMockServer()
	defer ms.Close()

	absModulePath, err := filepath.Abs(filepath.Join(dir, "..", "dist", moduleFile))
	if err != nil {
		t.Fatalf("resolve module path for %s: %v", moduleFile, err)
	}
	absRunnerPath, err := filepath.Abs(filepath.Join(dir, "runner.mjs"))
	if err != nil {
		t.Fatalf("resolve runner.mjs path: %v", err)
	}

	reqPayload := runnerRequest{
		Mode:       "endpoints",
		BaseURL:    ms.URL(),
		ModulePath: absModulePath,
		Cases:      cases,
	}
	stdinBytes, err := json.Marshal(reqPayload)
	if err != nil {
		t.Fatalf("marshal runner payload: %v", err)
	}

	cmd := exec.Command("node", absRunnerPath)
	cmd.Stdin = bytes.NewReader(stdinBytes)
	var stdout, stderr bytes.Buffer
	cmd.Stdout = &stdout
	cmd.Stderr = &stderr

	if err := cmd.Run(); err != nil {
		t.Fatalf("node runner failed for %s: %v\nstderr: %s\nstdout: %s", moduleFile, err, stderr.String(), stdout.String())
	}

	var resp runnerResponse
	if err := json.Unmarshal(stdout.Bytes(), &resp); err != nil {
		t.Fatalf("unmarshal runner output for %s: %v\nraw: %s", moduleFile, err, stdout.String())
	}
	if len(resp.Results) != len(cases) {
		t.Fatalf("result count mismatch for %s: got %d, want %d", moduleFile, len(resp.Results), len(cases))
	}

	reqs := ms.Requests()
	reqIdx := 0

	for i, tc := range cases {
		res := resp.Results[i]
		expectedReqs := 1
		if tc.IsPaged {
			expectedReqs = 2
		}

		if reqIdx+expectedReqs > len(reqs) {
			t.Fatalf("not enough HTTP requests recorded for %s.%s (at index %d): have %d total, need %d more; js error: %s",
				moduleFile, tc.FuncName, i, len(reqs), expectedReqs, res.Error)
		}

		caseReqs := reqs[reqIdx : reqIdx+expectedReqs]
		reqIdx += expectedReqs

		t.Run(tc.FuncName, func(t *testing.T) {
			if res.Error != "" {
				t.Fatalf("JS execution error: %s", res.Error)
			}
			if res.FuncName != tc.FuncName {
				t.Fatalf("result funcName mismatch: got %q, want %q", res.FuncName, tc.FuncName)
			}

			if tc.IsPaged {
				assertPagedRequestAndResult(t, tc, caseReqs, res.Result)
			} else {
				assertSingleRequestAndResult(t, tc, caseReqs[0], res.Result)
			}
		})
	}

	if reqIdx != len(reqs) {
		t.Fatalf("unexpected extra HTTP requests for %s: consumed %d, recorded %d", moduleFile, reqIdx, len(reqs))
	}
}

func assertCommonRequest(t *testing.T, tc EndpointTestCase, req RecordedRequest) {
	t.Helper()

	if req.Method != tc.Method {
		t.Errorf("HTTP method = %q, want %q", req.Method, tc.Method)
	}
	if req.EscapedPath != tc.ExpectedPath {
		t.Errorf("HTTP path = %q, want %q", req.EscapedPath, tc.ExpectedPath)
	}
	if gotAuth := req.Headers.Get("Authorization"); gotAuth != "Bearer test-access-token" {
		t.Errorf("Authorization header = %q, want %q", gotAuth, "Bearer test-access-token")
	}

	for _, q := range tc.ReqQueryArgs {
		got := req.Query[q.WireName]
		if !reflect.DeepEqual(got, q.Expected) {
			t.Errorf("required query param %q = %v, want %v", q.WireName, got, q.Expected)
		}
	}

	for _, q := range tc.OptQuery {
		if tc.IsPaged && q.WireName == "pageNumber" {
			continue
		}
		got := req.Query[q.WireName]
		if !reflect.DeepEqual(got, q.Expected) {
			t.Errorf("optional query param %q = %v, want %v", q.WireName, got, q.Expected)
		}
	}

	for _, h := range tc.OptHeaders {
		if got := req.Headers.Get(h.WireName); got != h.Value {
			t.Errorf("header %q = %q, want %q", h.WireName, got, h.Value)
		}
	}

	if tc.HasBody {
		if ct := req.Headers.Get("Content-Type"); ct != "application/json" {
			t.Errorf("Content-Type = %q, want %q", ct, "application/json")
		}
		var gotBody, wantBody any
		if err := json.Unmarshal([]byte(req.Body), &gotBody); err != nil {
			t.Errorf("unmarshal recorded request body %q: %v", req.Body, err)
		} else {
			wantBytes, _ := json.Marshal(tc.Body)
			_ = json.Unmarshal(wantBytes, &wantBody)
			if !reflect.DeepEqual(gotBody, wantBody) {
				t.Errorf("request body = %#v, want %#v", gotBody, wantBody)
			}
		}
	} else if req.Body != "" {
		t.Errorf("unexpected non-empty request body: %q", req.Body)
	}
}

func assertSingleRequestAndResult(t *testing.T, tc EndpointTestCase, req RecordedRequest, result any) {
	t.Helper()
	assertCommonRequest(t, tc, req)

	obj, ok := result.(map[string]any)
	if !ok {
		t.Fatalf("expected JSON object response, got %T (%v)", result, result)
	}

	if req.Query.Get("pageNumber") != "" {
		if _, hasEntities := obj["entities"]; !hasEntities {
			t.Errorf("expected paged mock response with entities, got %v", obj)
		}
		return
	}

	if okVal, _ := obj["ok"].(bool); !okVal {
		t.Errorf("expected ok=true in mock response, got %v", obj)
	}
	if gotPath, _ := obj["path"].(string); gotPath != tc.ExpectedPath {
		t.Errorf("mock response path = %q, want %q", gotPath, tc.ExpectedPath)
	}
}

func assertPagedRequestAndResult(t *testing.T, tc EndpointTestCase, reqs []RecordedRequest, result any) {
	t.Helper()

	if len(reqs) != 2 {
		t.Fatalf("expected 2 page requests, got %d", len(reqs))
	}

	for idx, expectedPage := range []string{"1", "2"} {
		assertCommonRequest(t, tc, reqs[idx])
		if got := reqs[idx].Query.Get("pageNumber"); got != expectedPage {
			t.Errorf("page request %d pageNumber = %q, want %q", idx+1, got, expectedPage)
		}
	}

	entities, ok := result.([]any)
	if !ok {
		t.Fatalf("expected combined entities array from AllPages, got %T (%v)", result, result)
	}
	if len(entities) != 2 {
		t.Fatalf("expected 2 combined entities, got %d (%v)", len(entities), entities)
	}

	for idx, wantID := range []string{"item-1", "item-2"} {
		item, ok := entities[idx].(map[string]any)
		if !ok {
			t.Fatalf("entity[%d] has unexpected type %T", idx, entities[idx])
		}
		if gotID, _ := item["id"].(string); gotID != wantID {
			t.Errorf("entity[%d].id = %q, want %q", idx, gotID, wantID)
		}
	}
}

// RunNodeScript runs an arbitrary ESM JavaScript snippet in Node with access to ../dist/client.js.
func RunNodeScript(t *testing.T, script string) string {
	t.Helper()
	if _, err := exec.LookPath("node"); err != nil {
		t.Fatalf("node binary not found in PATH: %v", err)
	}
	cmd := exec.Command("node", "--input-type=module", "-")
	cmd.Stdin = strings.NewReader(script)
	var stdout, stderr bytes.Buffer
	cmd.Stdout = &stdout
	cmd.Stderr = &stderr
	if err := cmd.Run(); err != nil {
		t.Fatalf("node script failed: %v\nstderr:\n%s\nstdout:\n%s", err, stderr.String(), stdout.String())
	}
	return fmt.Sprintf("%s", stdout.String())
}
