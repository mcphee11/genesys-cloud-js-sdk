package general_data_protection_regulation_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestGeneralDataProtectionRegulationEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "getGdprRequest",
			Method:       "GET",
			ExpectedPath: "/api/v2/gdpr/requests/test-requestId",
			PathArgs:     []any{"test-requestId"},
		},
		{
			FuncName:     "getGdprRequests",
			Method:       "GET",
			ExpectedPath: "/api/v2/gdpr/requests",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
			},
		},
		{
			FuncName:     "getGdprRequestsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/gdpr/requests",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getGdprSubjects",
			Method:       "GET",
			ExpectedPath: "/api/v2/gdpr/subjects",
			ReqQueryArgs: []sdktest.QueryArg{
				{JSName: "searchType", WireName: "searchType", Value: "test-searchType", Expected: []string{"test-searchType"}},
				{JSName: "searchValue", WireName: "searchValue", Value: "test-searchValue", Expected: []string{"test-searchValue"}},
			},
		},
		{
			FuncName:     "postGdprRequests",
			Method:       "POST",
			ExpectedPath: "/api/v2/gdpr/requests",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "deleteConfirmed", WireName: "deleteConfirmed", Value: true, Expected: []string{"true"}},
			},
		},
	}
	sdktest.RunModuleTests(t, "general-data-protection-regulation.js", cases)
}
