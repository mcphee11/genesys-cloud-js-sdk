package webmessaging_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestWebmessagingEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteWebmessagingDeploymentPushdevice",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/webmessaging/deployments/test-deploymentId/pushdevices/test-tokenId",
			PathArgs:     []any{"test-deploymentId", "test-tokenId"},
		},
		{
			FuncName:     "getWebmessagingMessages",
			Method:       "GET",
			ExpectedPath: "/api/v2/webmessaging/messages",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
			},
		},
		{
			FuncName:     "getWebmessagingMessagesAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/webmessaging/messages",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "patchWebmessagingDeploymentPushdevice",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/webmessaging/deployments/test-deploymentId/pushdevices/test-tokenId",
			PathArgs:     []any{"test-deploymentId", "test-tokenId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postWebmessagingDeploymentPushdevice",
			Method:       "POST",
			ExpectedPath: "/api/v2/webmessaging/deployments/test-deploymentId/pushdevices/test-tokenId",
			PathArgs:     []any{"test-deploymentId", "test-tokenId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "webmessaging.js", cases)
}
