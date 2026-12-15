package messaging_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestMessagingEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteMessagingSetting",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/messaging/settings/test-messageSettingId",
			PathArgs:     []any{"test-messageSettingId"},
		},
		{
			FuncName:     "deleteMessagingSettingsDefault",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/messaging/settings/default",
		},
		{
			FuncName:     "deleteMessagingSupportedcontentSupportedContentId",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/messaging/supportedcontent/test-supportedContentId",
			PathArgs:     []any{"test-supportedContentId"},
		},
		{
			FuncName:     "getMessagingSetting",
			Method:       "GET",
			ExpectedPath: "/api/v2/messaging/settings/test-messageSettingId",
			PathArgs:     []any{"test-messageSettingId"},
		},
		{
			FuncName:     "getMessagingSettings",
			Method:       "GET",
			ExpectedPath: "/api/v2/messaging/settings",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
			},
		},
		{
			FuncName:     "getMessagingSettingsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/messaging/settings",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getMessagingSettingsDefault",
			Method:       "GET",
			ExpectedPath: "/api/v2/messaging/settings/default",
		},
		{
			FuncName:     "getMessagingSupportedcontent",
			Method:       "GET",
			ExpectedPath: "/api/v2/messaging/supportedcontent",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
			},
		},
		{
			FuncName:     "getMessagingSupportedcontentAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/messaging/supportedcontent",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getMessagingSupportedcontentSupportedContentId",
			Method:       "GET",
			ExpectedPath: "/api/v2/messaging/supportedcontent/test-supportedContentId",
			PathArgs:     []any{"test-supportedContentId"},
		},
		{
			FuncName:     "patchMessagingSetting",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/messaging/settings/test-messageSettingId",
			PathArgs:     []any{"test-messageSettingId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "patchMessagingSupportedcontentSupportedContentId",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/messaging/supportedcontent/test-supportedContentId",
			PathArgs:     []any{"test-supportedContentId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postMessagingSettings",
			Method:       "POST",
			ExpectedPath: "/api/v2/messaging/settings",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postMessagingSupportedcontent",
			Method:       "POST",
			ExpectedPath: "/api/v2/messaging/supportedcontent",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putMessagingSettingsDefault",
			Method:       "PUT",
			ExpectedPath: "/api/v2/messaging/settings/default",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "messaging.js", cases)
}
