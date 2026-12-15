package fax_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestFaxEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteFaxDocument",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/fax/documents/test-documentId",
			PathArgs:     []any{"test-documentId"},
		},
		{
			FuncName:     "getFaxDocument",
			Method:       "GET",
			ExpectedPath: "/api/v2/fax/documents/test-documentId",
			PathArgs:     []any{"test-documentId"},
		},
		{
			FuncName:     "getFaxDocumentContent",
			Method:       "GET",
			ExpectedPath: "/api/v2/fax/documents/test-documentId/content",
			PathArgs:     []any{"test-documentId"},
		},
		{
			FuncName:     "getFaxDocuments",
			Method:       "GET",
			ExpectedPath: "/api/v2/fax/documents",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
			},
		},
		{
			FuncName:     "getFaxDocumentsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/fax/documents",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getFaxFaxIdStatus",
			Method:       "GET",
			ExpectedPath: "/api/v2/fax/test-faxId/status",
			PathArgs:     []any{"test-faxId"},
		},
		{
			FuncName:     "getFaxSettings",
			Method:       "GET",
			ExpectedPath: "/api/v2/fax/settings",
		},
		{
			FuncName:     "getFaxSummary",
			Method:       "GET",
			ExpectedPath: "/api/v2/fax/summary",
		},
		{
			FuncName:     "putFaxDocument",
			Method:       "PUT",
			ExpectedPath: "/api/v2/fax/documents/test-documentId",
			PathArgs:     []any{"test-documentId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putFaxSettings",
			Method:       "PUT",
			ExpectedPath: "/api/v2/fax/settings",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "fax.js", cases)
}
