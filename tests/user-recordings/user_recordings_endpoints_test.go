package user_recordings_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestUserRecordingsEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteUserrecording",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/userrecordings/test-recordingId",
			PathArgs:     []any{"test-recordingId"},
		},
		{
			FuncName:     "getUserrecording",
			Method:       "GET",
			ExpectedPath: "/api/v2/userrecordings/test-recordingId",
			PathArgs:     []any{"test-recordingId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
			},
		},
		{
			FuncName:     "getUserrecordingTranscoding",
			Method:       "GET",
			ExpectedPath: "/api/v2/userrecordings/test-recordingId/transcoding",
			PathArgs:     []any{"test-recordingId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "formatId", WireName: "formatId", Value: "test-formatId", Expected: []string{"test-formatId"}},
			},
		},
		{
			FuncName:     "getUserrecordings",
			Method:       "GET",
			ExpectedPath: "/api/v2/userrecordings",
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
			},
		},
		{
			FuncName:     "getUserrecordingsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/userrecordings",
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getUserrecordingsSummary",
			Method:       "GET",
			ExpectedPath: "/api/v2/userrecordings/summary",
		},
		{
			FuncName:     "putUserrecording",
			Method:       "PUT",
			ExpectedPath: "/api/v2/userrecordings/test-recordingId",
			PathArgs:     []any{"test-recordingId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
			},
		},
	}
	sdktest.RunModuleTests(t, "user-recordings.js", cases)
}
