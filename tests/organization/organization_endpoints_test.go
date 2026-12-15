package organization_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestOrganizationEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "getOrganizationsAuthenticationSettings",
			Method:       "GET",
			ExpectedPath: "/api/v2/organizations/authentication/settings",
		},
		{
			FuncName:     "getOrganizationsEmbeddedintegration",
			Method:       "GET",
			ExpectedPath: "/api/v2/organizations/embeddedintegration",
		},
		{
			FuncName:     "getOrganizationsIpaddressauthentication",
			Method:       "GET",
			ExpectedPath: "/api/v2/organizations/ipaddressauthentication",
		},
		{
			FuncName:     "getOrganizationsLimitsChangerequest",
			Method:       "GET",
			ExpectedPath: "/api/v2/organizations/limits/changerequests/test-requestId",
			PathArgs:     []any{"test-requestId"},
		},
		{
			FuncName:     "getOrganizationsLimitsChangerequests",
			Method:       "GET",
			ExpectedPath: "/api/v2/organizations/limits/changerequests",
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
				{JSName: "after", WireName: "after", Value: 42, Expected: []string{"42"}},
				{JSName: "before", WireName: "before", Value: 42, Expected: []string{"42"}},
				{JSName: "status", WireName: "status", Value: "test-status", Expected: []string{"test-status"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
		},
		{
			FuncName:     "getOrganizationsLimitsDocs",
			Method:       "GET",
			ExpectedPath: "/api/v2/organizations/limits/docs",
		},
		{
			FuncName:     "getOrganizationsLimitsDocsFreetrial",
			Method:       "GET",
			ExpectedPath: "/api/v2/organizations/limits/docs/freetrial",
		},
		{
			FuncName:     "getOrganizationsLimitsNamespace",
			Method:       "GET",
			ExpectedPath: "/api/v2/organizations/limits/namespaces/test-namespaceName",
			PathArgs:     []any{"test-namespaceName"},
		},
		{
			FuncName:     "getOrganizationsLimitsNamespaceDefaults",
			Method:       "GET",
			ExpectedPath: "/api/v2/organizations/limits/namespaces/test-namespaceName/defaults",
			PathArgs:     []any{"test-namespaceName"},
		},
		{
			FuncName:     "getOrganizationsLimitsNamespaces",
			Method:       "GET",
			ExpectedPath: "/api/v2/organizations/limits/namespaces",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
			},
		},
		{
			FuncName:     "getOrganizationsMe",
			Method:       "GET",
			ExpectedPath: "/api/v2/organizations/me",
		},
		{
			FuncName:     "getOrganizationsWhitelist",
			Method:       "GET",
			ExpectedPath: "/api/v2/organizations/whitelist",
		},
		{
			FuncName:     "patchOrganizationsAuthenticationSettings",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/organizations/authentication/settings",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "patchOrganizationsFeature",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/organizations/features/test-featureName",
			PathArgs:     []any{"test-featureName"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putOrganizationsEmbeddedintegration",
			Method:       "PUT",
			ExpectedPath: "/api/v2/organizations/embeddedintegration",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putOrganizationsIpaddressauthentication",
			Method:       "PUT",
			ExpectedPath: "/api/v2/organizations/ipaddressauthentication",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putOrganizationsMe",
			Method:       "PUT",
			ExpectedPath: "/api/v2/organizations/me",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putOrganizationsWhitelist",
			Method:       "PUT",
			ExpectedPath: "/api/v2/organizations/whitelist",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "organization.js", cases)
}
