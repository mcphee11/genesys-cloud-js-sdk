package data_privacy_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestDataPrivacyEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteDataprivacyMaskingrule",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/dataprivacy/maskingrules/test-ruleId",
			PathArgs:     []any{"test-ruleId"},
		},
		{
			FuncName:     "getDataprivacyMaskingrule",
			Method:       "GET",
			ExpectedPath: "/api/v2/dataprivacy/maskingrules/test-ruleId",
			PathArgs:     []any{"test-ruleId"},
		},
		{
			FuncName:     "getDataprivacyMaskingrules",
			Method:       "GET",
			ExpectedPath: "/api/v2/dataprivacy/maskingrules",
		},
		{
			FuncName:     "patchDataprivacyMaskingrule",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/dataprivacy/maskingrules/test-ruleId",
			PathArgs:     []any{"test-ruleId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postDataprivacyMaskingrules",
			Method:       "POST",
			ExpectedPath: "/api/v2/dataprivacy/maskingrules",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postDataprivacyMaskingrulesValidate",
			Method:       "POST",
			ExpectedPath: "/api/v2/dataprivacy/maskingrules/validate",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "data-privacy.js", cases)
}
