package emails_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestEmailsEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteEmailsSettingsThreading",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/emails/settings/threading",
		},
		{
			FuncName:     "getEmailsSettings",
			Method:       "GET",
			ExpectedPath: "/api/v2/emails/settings",
		},
		{
			FuncName:     "getEmailsSettingsThreading",
			Method:       "GET",
			ExpectedPath: "/api/v2/emails/settings/threading",
		},
		{
			FuncName:     "patchEmailsSettings",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/emails/settings",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "patchEmailsSettingsThreading",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/emails/settings/threading",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "emails.js", cases)
}
