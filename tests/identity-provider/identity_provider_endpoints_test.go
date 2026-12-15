package identity_provider_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestIdentityProviderEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteIdentityprovider",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/identityproviders/test-providerId",
			PathArgs:     []any{"test-providerId"},
		},
		{
			FuncName:     "deleteIdentityprovidersAdfs",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/identityproviders/adfs",
		},
		{
			FuncName:     "deleteIdentityprovidersCic",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/identityproviders/cic",
		},
		{
			FuncName:     "deleteIdentityprovidersGeneric",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/identityproviders/generic",
		},
		{
			FuncName:     "deleteIdentityprovidersGsuite",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/identityproviders/gsuite",
		},
		{
			FuncName:     "deleteIdentityprovidersIdentitynow",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/identityproviders/identitynow",
		},
		{
			FuncName:     "deleteIdentityprovidersOkta",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/identityproviders/okta",
		},
		{
			FuncName:     "deleteIdentityprovidersOnelogin",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/identityproviders/onelogin",
		},
		{
			FuncName:     "deleteIdentityprovidersPing",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/identityproviders/ping",
		},
		{
			FuncName:     "deleteIdentityprovidersPurecloud",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/identityproviders/purecloud",
		},
		{
			FuncName:     "deleteIdentityprovidersPureengage",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/identityproviders/pureengage",
		},
		{
			FuncName:     "deleteIdentityprovidersSalesforce",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/identityproviders/salesforce",
		},
		{
			FuncName:     "getIdentityprovider",
			Method:       "GET",
			ExpectedPath: "/api/v2/identityproviders/test-providerId",
			PathArgs:     []any{"test-providerId"},
		},
		{
			FuncName:     "getIdentityproviders",
			Method:       "GET",
			ExpectedPath: "/api/v2/identityproviders",
		},
		{
			FuncName:     "getIdentityprovidersAdfs",
			Method:       "GET",
			ExpectedPath: "/api/v2/identityproviders/adfs",
		},
		{
			FuncName:     "getIdentityprovidersCic",
			Method:       "GET",
			ExpectedPath: "/api/v2/identityproviders/cic",
		},
		{
			FuncName:     "getIdentityprovidersGeneric",
			Method:       "GET",
			ExpectedPath: "/api/v2/identityproviders/generic",
		},
		{
			FuncName:     "getIdentityprovidersGsuite",
			Method:       "GET",
			ExpectedPath: "/api/v2/identityproviders/gsuite",
		},
		{
			FuncName:     "getIdentityprovidersIdentitynow",
			Method:       "GET",
			ExpectedPath: "/api/v2/identityproviders/identitynow",
		},
		{
			FuncName:     "getIdentityprovidersOkta",
			Method:       "GET",
			ExpectedPath: "/api/v2/identityproviders/okta",
		},
		{
			FuncName:     "getIdentityprovidersOnelogin",
			Method:       "GET",
			ExpectedPath: "/api/v2/identityproviders/onelogin",
		},
		{
			FuncName:     "getIdentityprovidersPing",
			Method:       "GET",
			ExpectedPath: "/api/v2/identityproviders/ping",
		},
		{
			FuncName:     "getIdentityprovidersPurecloud",
			Method:       "GET",
			ExpectedPath: "/api/v2/identityproviders/purecloud",
		},
		{
			FuncName:     "getIdentityprovidersPureengage",
			Method:       "GET",
			ExpectedPath: "/api/v2/identityproviders/pureengage",
		},
		{
			FuncName:     "getIdentityprovidersSalesforce",
			Method:       "GET",
			ExpectedPath: "/api/v2/identityproviders/salesforce",
		},
		{
			FuncName:     "postIdentityproviders",
			Method:       "POST",
			ExpectedPath: "/api/v2/identityproviders",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putIdentityprovider",
			Method:       "PUT",
			ExpectedPath: "/api/v2/identityproviders/test-providerId",
			PathArgs:     []any{"test-providerId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putIdentityprovidersAdfs",
			Method:       "PUT",
			ExpectedPath: "/api/v2/identityproviders/adfs",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putIdentityprovidersCic",
			Method:       "PUT",
			ExpectedPath: "/api/v2/identityproviders/cic",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putIdentityprovidersGeneric",
			Method:       "PUT",
			ExpectedPath: "/api/v2/identityproviders/generic",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putIdentityprovidersGsuite",
			Method:       "PUT",
			ExpectedPath: "/api/v2/identityproviders/gsuite",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putIdentityprovidersIdentitynow",
			Method:       "PUT",
			ExpectedPath: "/api/v2/identityproviders/identitynow",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putIdentityprovidersOkta",
			Method:       "PUT",
			ExpectedPath: "/api/v2/identityproviders/okta",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putIdentityprovidersOnelogin",
			Method:       "PUT",
			ExpectedPath: "/api/v2/identityproviders/onelogin",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putIdentityprovidersPing",
			Method:       "PUT",
			ExpectedPath: "/api/v2/identityproviders/ping",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putIdentityprovidersPurecloud",
			Method:       "PUT",
			ExpectedPath: "/api/v2/identityproviders/purecloud",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putIdentityprovidersPureengage",
			Method:       "PUT",
			ExpectedPath: "/api/v2/identityproviders/pureengage",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putIdentityprovidersSalesforce",
			Method:       "PUT",
			ExpectedPath: "/api/v2/identityproviders/salesforce",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "identity-provider.js", cases)
}
