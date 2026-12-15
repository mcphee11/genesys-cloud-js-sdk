package settings_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestSettingsEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteExternalcontactsSettings",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/externalcontacts/settings",
		},
		{
			FuncName:     "getExternalcontactsSettings",
			Method:       "GET",
			ExpectedPath: "/api/v2/externalcontacts/settings",
		},
		{
			FuncName:     "getSettingsExecutiondata",
			Method:       "GET",
			ExpectedPath: "/api/v2/settings/executiondata",
		},
		{
			FuncName:     "patchSettingsExecutiondata",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/settings/executiondata",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putExternalcontactsSettings",
			Method:       "PUT",
			ExpectedPath: "/api/v2/externalcontacts/settings",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "settings.js", cases)
}
