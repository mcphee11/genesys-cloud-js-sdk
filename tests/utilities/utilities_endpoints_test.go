package utilities_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestUtilitiesEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "getDate",
			Method:       "GET",
			ExpectedPath: "/api/v2/date",
		},
		{
			FuncName:     "getIpranges",
			Method:       "GET",
			ExpectedPath: "/api/v2/ipranges",
		},
		{
			FuncName:     "getTimezones",
			Method:       "GET",
			ExpectedPath: "/api/v2/timezones",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
			},
		},
		{
			FuncName:     "getTimezonesAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/timezones",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "postCertificateDetails",
			Method:       "POST",
			ExpectedPath: "/api/v2/certificate/details",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "utilities.js", cases)
}
