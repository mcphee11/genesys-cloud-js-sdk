package tokens_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestTokensEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteToken",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/tokens/test-userId",
			PathArgs:     []any{"test-userId"},
		},
		{
			FuncName:     "deleteTokensMe",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/tokens/me",
		},
		{
			FuncName:     "getTokensMe",
			Method:       "GET",
			ExpectedPath: "/api/v2/tokens/me",
			OptQuery: []sdktest.QueryArg{
				{JSName: "preserveIdleTTL", WireName: "preserveIdleTTL", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "getTokensTimeout",
			Method:       "GET",
			ExpectedPath: "/api/v2/tokens/timeout",
		},
		{
			FuncName:     "putTokensTimeout",
			Method:       "PUT",
			ExpectedPath: "/api/v2/tokens/timeout",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "tokens.js", cases)
}
