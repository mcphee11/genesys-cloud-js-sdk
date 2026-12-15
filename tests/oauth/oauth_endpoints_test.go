package oauth_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestOauthEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteOauthClient",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/oauth/clients/test-clientId",
			PathArgs:     []any{"test-clientId"},
		},
		{
			FuncName:     "getOauthAuthorization",
			Method:       "GET",
			ExpectedPath: "/api/v2/oauth/authorizations/test-clientId",
			PathArgs:     []any{"test-clientId"},
			OptHeaders: []sdktest.HeaderArg{
				{JSName: "acceptLanguage", WireName: "Accept-Language", Value: "test-acceptLanguage"},
			},
		},
		{
			FuncName:     "getOauthAuthorizations",
			Method:       "GET",
			ExpectedPath: "/api/v2/oauth/authorizations",
			OptHeaders: []sdktest.HeaderArg{
				{JSName: "acceptLanguage", WireName: "Accept-Language", Value: "test-acceptLanguage"},
			},
		},
		{
			FuncName:     "getOauthClient",
			Method:       "GET",
			ExpectedPath: "/api/v2/oauth/clients/test-clientId",
			PathArgs:     []any{"test-clientId"},
		},
		{
			FuncName:     "getOauthClientUsageQueryResult",
			Method:       "GET",
			ExpectedPath: "/api/v2/oauth/clients/test-clientId/usage/query/results/test-executionId",
			PathArgs:     []any{"test-executionId", "test-clientId"},
		},
		{
			FuncName:     "getOauthClientUsageSummary",
			Method:       "GET",
			ExpectedPath: "/api/v2/oauth/clients/test-clientId/usage/summary",
			PathArgs:     []any{"test-clientId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "days", WireName: "days", Value: "test-days", Expected: []string{"test-days"}},
			},
		},
		{
			FuncName:     "getOauthClients",
			Method:       "GET",
			ExpectedPath: "/api/v2/oauth/clients",
		},
		{
			FuncName:     "getOauthScope",
			Method:       "GET",
			ExpectedPath: "/api/v2/oauth/scopes/test-scopeId",
			PathArgs:     []any{"test-scopeId"},
			OptHeaders: []sdktest.HeaderArg{
				{JSName: "acceptLanguage", WireName: "Accept-Language", Value: "test-acceptLanguage"},
			},
		},
		{
			FuncName:     "getOauthScopes",
			Method:       "GET",
			ExpectedPath: "/api/v2/oauth/scopes",
			OptHeaders: []sdktest.HeaderArg{
				{JSName: "acceptLanguage", WireName: "Accept-Language", Value: "test-acceptLanguage"},
			},
		},
		{
			FuncName:     "postOauthClientSecret",
			Method:       "POST",
			ExpectedPath: "/api/v2/oauth/clients/test-clientId/secret",
			PathArgs:     []any{"test-clientId"},
		},
		{
			FuncName:     "postOauthClientUsageQuery",
			Method:       "POST",
			ExpectedPath: "/api/v2/oauth/clients/test-clientId/usage/query",
			PathArgs:     []any{"test-clientId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postOauthClients",
			Method:       "POST",
			ExpectedPath: "/api/v2/oauth/clients",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putOauthClient",
			Method:       "PUT",
			ExpectedPath: "/api/v2/oauth/clients/test-clientId",
			PathArgs:     []any{"test-clientId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "oauth.js", cases)
}
