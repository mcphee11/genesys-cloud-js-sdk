package scripts_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestScriptsEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "getScript",
			Method:       "GET",
			ExpectedPath: "/api/v2/scripts/test-scriptId",
			PathArgs:     []any{"test-scriptId"},
		},
		{
			FuncName:     "getScriptPage",
			Method:       "GET",
			ExpectedPath: "/api/v2/scripts/test-scriptId/pages/test-pageId",
			PathArgs:     []any{"test-scriptId", "test-pageId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "scriptDataVersion", WireName: "scriptDataVersion", Value: "test-scriptDataVersion", Expected: []string{"test-scriptDataVersion"}},
			},
		},
		{
			FuncName:     "getScriptPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/scripts/test-scriptId/pages",
			PathArgs:     []any{"test-scriptId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "scriptDataVersion", WireName: "scriptDataVersion", Value: "test-scriptDataVersion", Expected: []string{"test-scriptDataVersion"}},
			},
		},
		{
			FuncName:     "getScripts",
			Method:       "GET",
			ExpectedPath: "/api/v2/scripts",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "expand", WireName: "expand", Value: "test-expand", Expected: []string{"test-expand"}},
				{JSName: "name", WireName: "name", Value: "test-name", Expected: []string{"test-name"}},
				{JSName: "feature", WireName: "feature", Value: "test-feature", Expected: []string{"test-feature"}},
				{JSName: "flowId", WireName: "flowId", Value: "test-flowId", Expected: []string{"test-flowId"}},
				{JSName: "sortBy", WireName: "sortBy", Value: "test-sortBy", Expected: []string{"test-sortBy"}},
				{JSName: "sortOrder", WireName: "sortOrder", Value: "test-sortOrder", Expected: []string{"test-sortOrder"}},
				{JSName: "scriptDataVersion", WireName: "scriptDataVersion", Value: "test-scriptDataVersion", Expected: []string{"test-scriptDataVersion"}},
				{JSName: "divisionIds", WireName: "divisionIds", Value: "test-divisionIds", Expected: []string{"test-divisionIds"}},
			},
		},
		{
			FuncName:     "getScriptsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/scripts",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "expand", WireName: "expand", Value: "test-expand", Expected: []string{"test-expand"}},
				{JSName: "name", WireName: "name", Value: "test-name", Expected: []string{"test-name"}},
				{JSName: "feature", WireName: "feature", Value: "test-feature", Expected: []string{"test-feature"}},
				{JSName: "flowId", WireName: "flowId", Value: "test-flowId", Expected: []string{"test-flowId"}},
				{JSName: "sortBy", WireName: "sortBy", Value: "test-sortBy", Expected: []string{"test-sortBy"}},
				{JSName: "sortOrder", WireName: "sortOrder", Value: "test-sortOrder", Expected: []string{"test-sortOrder"}},
				{JSName: "scriptDataVersion", WireName: "scriptDataVersion", Value: "test-scriptDataVersion", Expected: []string{"test-scriptDataVersion"}},
				{JSName: "divisionIds", WireName: "divisionIds", Value: "test-divisionIds", Expected: []string{"test-divisionIds"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getScriptsDivisionviews",
			Method:       "GET",
			ExpectedPath: "/api/v2/scripts/divisionviews",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "expand", WireName: "expand", Value: "test-expand", Expected: []string{"test-expand"}},
				{JSName: "name", WireName: "name", Value: "test-name", Expected: []string{"test-name"}},
				{JSName: "feature", WireName: "feature", Value: "test-feature", Expected: []string{"test-feature"}},
				{JSName: "flowId", WireName: "flowId", Value: "test-flowId", Expected: []string{"test-flowId"}},
				{JSName: "sortBy", WireName: "sortBy", Value: "test-sortBy", Expected: []string{"test-sortBy"}},
				{JSName: "sortOrder", WireName: "sortOrder", Value: "test-sortOrder", Expected: []string{"test-sortOrder"}},
				{JSName: "scriptDataVersion", WireName: "scriptDataVersion", Value: "test-scriptDataVersion", Expected: []string{"test-scriptDataVersion"}},
				{JSName: "divisionIds", WireName: "divisionIds", Value: "test-divisionIds", Expected: []string{"test-divisionIds"}},
			},
		},
		{
			FuncName:     "getScriptsDivisionviewsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/scripts/divisionviews",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "expand", WireName: "expand", Value: "test-expand", Expected: []string{"test-expand"}},
				{JSName: "name", WireName: "name", Value: "test-name", Expected: []string{"test-name"}},
				{JSName: "feature", WireName: "feature", Value: "test-feature", Expected: []string{"test-feature"}},
				{JSName: "flowId", WireName: "flowId", Value: "test-flowId", Expected: []string{"test-flowId"}},
				{JSName: "sortBy", WireName: "sortBy", Value: "test-sortBy", Expected: []string{"test-sortBy"}},
				{JSName: "sortOrder", WireName: "sortOrder", Value: "test-sortOrder", Expected: []string{"test-sortOrder"}},
				{JSName: "scriptDataVersion", WireName: "scriptDataVersion", Value: "test-scriptDataVersion", Expected: []string{"test-scriptDataVersion"}},
				{JSName: "divisionIds", WireName: "divisionIds", Value: "test-divisionIds", Expected: []string{"test-divisionIds"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getScriptsPublished",
			Method:       "GET",
			ExpectedPath: "/api/v2/scripts/published",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "expand", WireName: "expand", Value: "test-expand", Expected: []string{"test-expand"}},
				{JSName: "name", WireName: "name", Value: "test-name", Expected: []string{"test-name"}},
				{JSName: "feature", WireName: "feature", Value: "test-feature", Expected: []string{"test-feature"}},
				{JSName: "flowId", WireName: "flowId", Value: "test-flowId", Expected: []string{"test-flowId"}},
				{JSName: "scriptDataVersion", WireName: "scriptDataVersion", Value: "test-scriptDataVersion", Expected: []string{"test-scriptDataVersion"}},
				{JSName: "divisionIds", WireName: "divisionIds", Value: "test-divisionIds", Expected: []string{"test-divisionIds"}},
			},
		},
		{
			FuncName:     "getScriptsPublishedAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/scripts/published",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "expand", WireName: "expand", Value: "test-expand", Expected: []string{"test-expand"}},
				{JSName: "name", WireName: "name", Value: "test-name", Expected: []string{"test-name"}},
				{JSName: "feature", WireName: "feature", Value: "test-feature", Expected: []string{"test-feature"}},
				{JSName: "flowId", WireName: "flowId", Value: "test-flowId", Expected: []string{"test-flowId"}},
				{JSName: "scriptDataVersion", WireName: "scriptDataVersion", Value: "test-scriptDataVersion", Expected: []string{"test-scriptDataVersion"}},
				{JSName: "divisionIds", WireName: "divisionIds", Value: "test-divisionIds", Expected: []string{"test-divisionIds"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getScriptsPublishedDivisionviewVariables",
			Method:       "GET",
			ExpectedPath: "/api/v2/scripts/published/divisionviews/test-scriptId/variables",
			PathArgs:     []any{"test-scriptId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "input", WireName: "input", Value: "test-input", Expected: []string{"test-input"}},
				{JSName: "output", WireName: "output", Value: "test-output", Expected: []string{"test-output"}},
				{JSName: "type", WireName: "type", Value: "test-type", Expected: []string{"test-type"}},
				{JSName: "scriptDataVersion", WireName: "scriptDataVersion", Value: "test-scriptDataVersion", Expected: []string{"test-scriptDataVersion"}},
			},
		},
		{
			FuncName:     "getScriptsPublishedDivisionviews",
			Method:       "GET",
			ExpectedPath: "/api/v2/scripts/published/divisionviews",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "expand", WireName: "expand", Value: "test-expand", Expected: []string{"test-expand"}},
				{JSName: "name", WireName: "name", Value: "test-name", Expected: []string{"test-name"}},
				{JSName: "feature", WireName: "feature", Value: "test-feature", Expected: []string{"test-feature"}},
				{JSName: "flowId", WireName: "flowId", Value: "test-flowId", Expected: []string{"test-flowId"}},
				{JSName: "scriptDataVersion", WireName: "scriptDataVersion", Value: "test-scriptDataVersion", Expected: []string{"test-scriptDataVersion"}},
				{JSName: "divisionIds", WireName: "divisionIds", Value: "test-divisionIds", Expected: []string{"test-divisionIds"}},
			},
		},
		{
			FuncName:     "getScriptsPublishedDivisionviewsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/scripts/published/divisionviews",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "expand", WireName: "expand", Value: "test-expand", Expected: []string{"test-expand"}},
				{JSName: "name", WireName: "name", Value: "test-name", Expected: []string{"test-name"}},
				{JSName: "feature", WireName: "feature", Value: "test-feature", Expected: []string{"test-feature"}},
				{JSName: "flowId", WireName: "flowId", Value: "test-flowId", Expected: []string{"test-flowId"}},
				{JSName: "scriptDataVersion", WireName: "scriptDataVersion", Value: "test-scriptDataVersion", Expected: []string{"test-scriptDataVersion"}},
				{JSName: "divisionIds", WireName: "divisionIds", Value: "test-divisionIds", Expected: []string{"test-divisionIds"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getScriptsPublishedScriptId",
			Method:       "GET",
			ExpectedPath: "/api/v2/scripts/published/test-scriptId",
			PathArgs:     []any{"test-scriptId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "scriptDataVersion", WireName: "scriptDataVersion", Value: "test-scriptDataVersion", Expected: []string{"test-scriptDataVersion"}},
			},
		},
		{
			FuncName:     "getScriptsPublishedScriptIdPage",
			Method:       "GET",
			ExpectedPath: "/api/v2/scripts/published/test-scriptId/pages/test-pageId",
			PathArgs:     []any{"test-scriptId", "test-pageId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "scriptDataVersion", WireName: "scriptDataVersion", Value: "test-scriptDataVersion", Expected: []string{"test-scriptDataVersion"}},
			},
		},
		{
			FuncName:     "getScriptsPublishedScriptIdPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/scripts/published/test-scriptId/pages",
			PathArgs:     []any{"test-scriptId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "scriptDataVersion", WireName: "scriptDataVersion", Value: "test-scriptDataVersion", Expected: []string{"test-scriptDataVersion"}},
			},
		},
		{
			FuncName:     "getScriptsPublishedScriptIdVariables",
			Method:       "GET",
			ExpectedPath: "/api/v2/scripts/published/test-scriptId/variables",
			PathArgs:     []any{"test-scriptId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "input", WireName: "input", Value: "test-input", Expected: []string{"test-input"}},
				{JSName: "output", WireName: "output", Value: "test-output", Expected: []string{"test-output"}},
				{JSName: "type", WireName: "type", Value: "test-type", Expected: []string{"test-type"}},
				{JSName: "scriptDataVersion", WireName: "scriptDataVersion", Value: "test-scriptDataVersion", Expected: []string{"test-scriptDataVersion"}},
			},
		},
		{
			FuncName:     "getScriptsUploadStatus",
			Method:       "GET",
			ExpectedPath: "/api/v2/scripts/uploads/test-uploadId/status",
			PathArgs:     []any{"test-uploadId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "longPoll", WireName: "longPoll", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "postScriptExport",
			Method:       "POST",
			ExpectedPath: "/api/v2/scripts/test-scriptId/export",
			PathArgs:     []any{"test-scriptId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postScriptsPublished",
			Method:       "POST",
			ExpectedPath: "/api/v2/scripts/published",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "scriptDataVersion", WireName: "scriptDataVersion", Value: "test-scriptDataVersion", Expected: []string{"test-scriptDataVersion"}},
			},
		},
	}
	sdktest.RunModuleTests(t, "scripts.js", cases)
}
