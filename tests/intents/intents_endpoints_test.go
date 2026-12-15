package intents_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestIntentsEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteIntentsCategory",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/intents/categories/test-categoryId",
			PathArgs:     []any{"test-categoryId"},
		},
		{
			FuncName:     "deleteIntentsCustomerintent",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/intents/customerintents/test-customerIntentId",
			PathArgs:     []any{"test-customerIntentId"},
		},
		{
			FuncName:     "getIntentsAssignmentsExternalcontact",
			Method:       "GET",
			ExpectedPath: "/api/v2/intents/assignments/externalcontacts/test-externalContactId",
			PathArgs:     []any{"test-externalContactId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
			},
		},
		{
			FuncName:     "getIntentsAssignmentsExternalcontactAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/intents/assignments/externalcontacts/test-externalContactId",
			PathArgs:     []any{"test-externalContactId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getIntentsCategories",
			Method:       "GET",
			ExpectedPath: "/api/v2/intents/categories",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "queryValue", WireName: "queryValue", Value: "test-queryValue", Expected: []string{"test-queryValue"}},
			},
		},
		{
			FuncName:     "getIntentsCategoriesAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/intents/categories",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "queryValue", WireName: "queryValue", Value: "test-queryValue", Expected: []string{"test-queryValue"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getIntentsCategory",
			Method:       "GET",
			ExpectedPath: "/api/v2/intents/categories/test-categoryId",
			PathArgs:     []any{"test-categoryId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "includeUsage", WireName: "includeUsage", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "getIntentsCustomerintent",
			Method:       "GET",
			ExpectedPath: "/api/v2/intents/customerintents/test-customerIntentId",
			PathArgs:     []any{"test-customerIntentId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "includeUsage", WireName: "includeUsage", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "getIntentsCustomerintentSourceintents",
			Method:       "GET",
			ExpectedPath: "/api/v2/intents/customerintents/test-customerIntentId/sourceintents",
			PathArgs:     []any{"test-customerIntentId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "queryValue", WireName: "queryValue", Value: "test-queryValue", Expected: []string{"test-queryValue"}},
			},
		},
		{
			FuncName:     "getIntentsCustomerintentSourceintentsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/intents/customerintents/test-customerIntentId/sourceintents",
			PathArgs:     []any{"test-customerIntentId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "queryValue", WireName: "queryValue", Value: "test-queryValue", Expected: []string{"test-queryValue"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getIntentsCustomerintents",
			Method:       "GET",
			ExpectedPath: "/api/v2/intents/customerintents",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "queryValue", WireName: "queryValue", Value: "test-queryValue", Expected: []string{"test-queryValue"}},
				{JSName: "categoryId", WireName: "categoryId", Value: "test-categoryId", Expected: []string{"test-categoryId"}},
			},
		},
		{
			FuncName:     "getIntentsCustomerintentsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/intents/customerintents",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "queryValue", WireName: "queryValue", Value: "test-queryValue", Expected: []string{"test-queryValue"}},
				{JSName: "categoryId", WireName: "categoryId", Value: "test-categoryId", Expected: []string{"test-categoryId"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getIntentsSourceintents",
			Method:       "GET",
			ExpectedPath: "/api/v2/intents/sourceintents",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "type", WireName: "type", Value: "test-type", Expected: []string{"test-type"}},
				{JSName: "sourceId", WireName: "sourceId", Value: "test-sourceId", Expected: []string{"test-sourceId"}},
			},
		},
		{
			FuncName:     "getIntentsSourceintentsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/intents/sourceintents",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "type", WireName: "type", Value: "test-type", Expected: []string{"test-type"}},
				{JSName: "sourceId", WireName: "sourceId", Value: "test-sourceId", Expected: []string{"test-sourceId"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "patchIntentsCategory",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/intents/categories/test-categoryId",
			PathArgs:     []any{"test-categoryId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "patchIntentsCustomerintent",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/intents/customerintents/test-customerIntentId",
			PathArgs:     []any{"test-customerIntentId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postIntentsAssignmentsExternalcontactCustomerintentAssignment",
			Method:       "POST",
			ExpectedPath: "/api/v2/intents/assignments/externalcontacts/test-externalContactId/customerintents/test-customerIntentId/assignment",
			PathArgs:     []any{"test-externalContactId", "test-customerIntentId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postIntentsCategories",
			Method:       "POST",
			ExpectedPath: "/api/v2/intents/categories",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postIntentsCustomerintentSourceintentsBulkAdd",
			Method:       "POST",
			ExpectedPath: "/api/v2/intents/customerintents/test-customerIntentId/sourceintents/bulk/add",
			PathArgs:     []any{"test-customerIntentId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postIntentsCustomerintentSourceintentsBulkRemove",
			Method:       "POST",
			ExpectedPath: "/api/v2/intents/customerintents/test-customerIntentId/sourceintents/bulk/remove",
			PathArgs:     []any{"test-customerIntentId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postIntentsCustomerintents",
			Method:       "POST",
			ExpectedPath: "/api/v2/intents/customerintents",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postIntentsCustomerintentsBulkRetrieve",
			Method:       "POST",
			ExpectedPath: "/api/v2/intents/customerintents/bulk/retrieve",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "intents.js", cases)
}
