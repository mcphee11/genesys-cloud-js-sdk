package response_management_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestResponseManagementEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteResponsemanagementLibrary",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/responsemanagement/libraries/test-libraryId",
			PathArgs:     []any{"test-libraryId"},
		},
		{
			FuncName:     "deleteResponsemanagementResponse",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/responsemanagement/responses/test-responseId",
			PathArgs:     []any{"test-responseId"},
		},
		{
			FuncName:     "deleteResponsemanagementResponseasset",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/responsemanagement/responseassets/test-responseAssetId",
			PathArgs:     []any{"test-responseAssetId"},
		},
		{
			FuncName:     "getResponsemanagementLibraries",
			Method:       "GET",
			ExpectedPath: "/api/v2/responsemanagement/libraries",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "messagingTemplateFilter", WireName: "messagingTemplateFilter", Value: "test-messagingTemplateFilter", Expected: []string{"test-messagingTemplateFilter"}},
				{JSName: "libraryPrefix", WireName: "libraryPrefix", Value: "test-libraryPrefix", Expected: []string{"test-libraryPrefix"}},
			},
		},
		{
			FuncName:     "getResponsemanagementLibrariesAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/responsemanagement/libraries",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "messagingTemplateFilter", WireName: "messagingTemplateFilter", Value: "test-messagingTemplateFilter", Expected: []string{"test-messagingTemplateFilter"}},
				{JSName: "libraryPrefix", WireName: "libraryPrefix", Value: "test-libraryPrefix", Expected: []string{"test-libraryPrefix"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getResponsemanagementLibrariesDivisionview",
			Method:       "GET",
			ExpectedPath: "/api/v2/responsemanagement/libraries/divisionviews/test-libraryId",
			PathArgs:     []any{"test-libraryId"},
		},
		{
			FuncName:     "getResponsemanagementLibrariesDivisionviews",
			Method:       "GET",
			ExpectedPath: "/api/v2/responsemanagement/libraries/divisionviews",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "messagingTemplateFilter", WireName: "messagingTemplateFilter", Value: "test-messagingTemplateFilter", Expected: []string{"test-messagingTemplateFilter"}},
				{JSName: "libraryPrefix", WireName: "libraryPrefix", Value: "test-libraryPrefix", Expected: []string{"test-libraryPrefix"}},
			},
		},
		{
			FuncName:     "getResponsemanagementLibrariesDivisionviewsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/responsemanagement/libraries/divisionviews",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "messagingTemplateFilter", WireName: "messagingTemplateFilter", Value: "test-messagingTemplateFilter", Expected: []string{"test-messagingTemplateFilter"}},
				{JSName: "libraryPrefix", WireName: "libraryPrefix", Value: "test-libraryPrefix", Expected: []string{"test-libraryPrefix"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getResponsemanagementLibrary",
			Method:       "GET",
			ExpectedPath: "/api/v2/responsemanagement/libraries/test-libraryId",
			PathArgs:     []any{"test-libraryId"},
		},
		{
			FuncName:     "getResponsemanagementResponse",
			Method:       "GET",
			ExpectedPath: "/api/v2/responsemanagement/responses/test-responseId",
			PathArgs:     []any{"test-responseId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: "test-expand", Expected: []string{"test-expand"}},
			},
		},
		{
			FuncName:     "getResponsemanagementResponseasset",
			Method:       "GET",
			ExpectedPath: "/api/v2/responsemanagement/responseassets/test-responseAssetId",
			PathArgs:     []any{"test-responseAssetId"},
		},
		{
			FuncName:     "getResponsemanagementResponseassetsStatusStatusId",
			Method:       "GET",
			ExpectedPath: "/api/v2/responsemanagement/responseassets/status/test-statusId",
			PathArgs:     []any{"test-statusId"},
		},
		{
			FuncName:     "getResponsemanagementResponses",
			Method:       "GET",
			ExpectedPath: "/api/v2/responsemanagement/responses",
			ReqQueryArgs: []sdktest.QueryArg{
				{JSName: "libraryId", WireName: "libraryId", Value: "test-libraryId", Expected: []string{"test-libraryId"}},
			},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "expand", WireName: "expand", Value: "test-expand", Expected: []string{"test-expand"}},
			},
		},
		{
			FuncName:     "getResponsemanagementResponsesAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/responsemanagement/responses",
			ReqQueryArgs: []sdktest.QueryArg{
				{JSName: "libraryId", WireName: "libraryId", Value: "test-libraryId", Expected: []string{"test-libraryId"}},
			},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "expand", WireName: "expand", Value: "test-expand", Expected: []string{"test-expand"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getResponsemanagementResponsesDivisionview",
			Method:       "GET",
			ExpectedPath: "/api/v2/responsemanagement/responses/divisionviews/test-responseId",
			PathArgs:     []any{"test-responseId"},
		},
		{
			FuncName:     "postResponsemanagementLibraries",
			Method:       "POST",
			ExpectedPath: "/api/v2/responsemanagement/libraries",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postResponsemanagementLibrariesBulk",
			Method:       "POST",
			ExpectedPath: "/api/v2/responsemanagement/libraries/bulk",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postResponsemanagementLibrariesDivisionviewsQuery",
			Method:       "POST",
			ExpectedPath: "/api/v2/responsemanagement/libraries/divisionviews/query",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
		},
		{
			FuncName:     "postResponsemanagementLibrariesQuery",
			Method:       "POST",
			ExpectedPath: "/api/v2/responsemanagement/libraries/query",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
		},
		{
			FuncName:     "postResponsemanagementResponseassetsBulk",
			Method:       "POST",
			ExpectedPath: "/api/v2/responsemanagement/responseassets/bulk",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postResponsemanagementResponseassetsSearch",
			Method:       "POST",
			ExpectedPath: "/api/v2/responsemanagement/responseassets/search",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
			},
		},
		{
			FuncName:     "postResponsemanagementResponseassetsUploads",
			Method:       "POST",
			ExpectedPath: "/api/v2/responsemanagement/responseassets/uploads",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postResponsemanagementResponses",
			Method:       "POST",
			ExpectedPath: "/api/v2/responsemanagement/responses",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: "test-expand", Expected: []string{"test-expand"}},
			},
		},
		{
			FuncName:     "postResponsemanagementResponsesDivisionviewsQuery",
			Method:       "POST",
			ExpectedPath: "/api/v2/responsemanagement/responses/divisionviews/query",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postResponsemanagementResponsesQuery",
			Method:       "POST",
			ExpectedPath: "/api/v2/responsemanagement/responses/query",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putResponsemanagementLibrary",
			Method:       "PUT",
			ExpectedPath: "/api/v2/responsemanagement/libraries/test-libraryId",
			PathArgs:     []any{"test-libraryId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putResponsemanagementResponse",
			Method:       "PUT",
			ExpectedPath: "/api/v2/responsemanagement/responses/test-responseId",
			PathArgs:     []any{"test-responseId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: "test-expand", Expected: []string{"test-expand"}},
			},
		},
		{
			FuncName:     "putResponsemanagementResponseasset",
			Method:       "PUT",
			ExpectedPath: "/api/v2/responsemanagement/responseassets/test-responseAssetId",
			PathArgs:     []any{"test-responseAssetId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "response-management.js", cases)
}
