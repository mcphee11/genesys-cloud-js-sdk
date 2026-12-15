package license_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestLicenseEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "getLicenseDefinition",
			Method:       "GET",
			ExpectedPath: "/api/v2/license/definitions/test-licenseId",
			PathArgs:     []any{"test-licenseId"},
		},
		{
			FuncName:     "getLicenseDefinitions",
			Method:       "GET",
			ExpectedPath: "/api/v2/license/definitions",
		},
		{
			FuncName:     "getLicenseToggle",
			Method:       "GET",
			ExpectedPath: "/api/v2/license/toggles/test-featureName",
			PathArgs:     []any{"test-featureName"},
		},
		{
			FuncName:     "getLicenseUser",
			Method:       "GET",
			ExpectedPath: "/api/v2/license/users/test-userId",
			PathArgs:     []any{"test-userId"},
		},
		{
			FuncName:     "getLicenseUsers",
			Method:       "GET",
			ExpectedPath: "/api/v2/license/users",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
			},
		},
		{
			FuncName:     "getLicenseUsersAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/license/users",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "postLicenseInfer",
			Method:       "POST",
			ExpectedPath: "/api/v2/license/infer",
			HasBody:      true,
			Body:         []string{"item-1", "item-2"},
		},
		{
			FuncName:     "postLicenseOrganization",
			Method:       "POST",
			ExpectedPath: "/api/v2/license/organization",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postLicenseToggle",
			Method:       "POST",
			ExpectedPath: "/api/v2/license/toggles/test-featureName",
			PathArgs:     []any{"test-featureName"},
		},
		{
			FuncName:     "postLicenseUsers",
			Method:       "POST",
			ExpectedPath: "/api/v2/license/users",
			HasBody:      true,
			Body:         []string{"item-1", "item-2"},
		},
	}
	sdktest.RunModuleTests(t, "license.js", cases)
}
