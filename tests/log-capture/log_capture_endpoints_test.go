package log_capture_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestLogCaptureEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteDiagnosticsLogcaptureBrowserUser",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/diagnostics/logcapture/browser/users/test-userId",
			PathArgs:     []any{"test-userId"},
		},
		{
			FuncName:     "getDiagnosticsLogcaptureBrowserEntriesDownloadJob",
			Method:       "GET",
			ExpectedPath: "/api/v2/diagnostics/logcapture/browser/entries/download/jobs/test-jobId",
			PathArgs:     []any{"test-jobId"},
		},
		{
			FuncName:     "getDiagnosticsLogcaptureBrowserUser",
			Method:       "GET",
			ExpectedPath: "/api/v2/diagnostics/logcapture/browser/users/test-userId",
			PathArgs:     []any{"test-userId"},
		},
		{
			FuncName:     "getDiagnosticsLogcaptureBrowserUsers",
			Method:       "GET",
			ExpectedPath: "/api/v2/diagnostics/logcapture/browser/users",
			OptQuery: []sdktest.QueryArg{
				{JSName: "includeExpired", WireName: "includeExpired", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "postDiagnosticsLogcaptureBrowserEntriesDownloadJobs",
			Method:       "POST",
			ExpectedPath: "/api/v2/diagnostics/logcapture/browser/entries/download/jobs",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postDiagnosticsLogcaptureBrowserEntriesQuery",
			Method:       "POST",
			ExpectedPath: "/api/v2/diagnostics/logcapture/browser/entries/query",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "after", WireName: "after", Value: "test-after", Expected: []string{"test-after"}},
				{JSName: "pageSize", WireName: "pageSize", Value: "test-pageSize", Expected: []string{"test-pageSize"}},
			},
		},
		{
			FuncName:     "postDiagnosticsLogcaptureBrowserUser",
			Method:       "POST",
			ExpectedPath: "/api/v2/diagnostics/logcapture/browser/users/test-userId",
			PathArgs:     []any{"test-userId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "log-capture.js", cases)
}
