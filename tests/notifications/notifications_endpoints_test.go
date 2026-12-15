package notifications_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestNotificationsEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteNotificationsChannelSubscriptions",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/notifications/channels/test-channelId/subscriptions",
			PathArgs:     []any{"test-channelId"},
		},
		{
			FuncName:     "getNotificationsAvailabletopics",
			Method:       "GET",
			ExpectedPath: "/api/v2/notifications/availabletopics",
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
				{JSName: "includePreview", WireName: "includePreview", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "getNotificationsChannelSubscriptions",
			Method:       "GET",
			ExpectedPath: "/api/v2/notifications/channels/test-channelId/subscriptions",
			PathArgs:     []any{"test-channelId"},
		},
		{
			FuncName:     "getNotificationsChannels",
			Method:       "GET",
			ExpectedPath: "/api/v2/notifications/channels",
			OptQuery: []sdktest.QueryArg{
				{JSName: "includechannels", WireName: "includechannels", Value: "test-includechannels", Expected: []string{"test-includechannels"}},
			},
		},
		{
			FuncName:     "postNotificationsChannelSubscriptions",
			Method:       "POST",
			ExpectedPath: "/api/v2/notifications/channels/test-channelId/subscriptions",
			PathArgs:     []any{"test-channelId"},
			HasBody:      true,
			Body:         []any{map[string]any{"id": "item-1"}},
			OptQuery: []sdktest.QueryArg{
				{JSName: "ignoreErrors", WireName: "ignoreErrors", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "postNotificationsChannels",
			Method:       "POST",
			ExpectedPath: "/api/v2/notifications/channels",
		},
		{
			FuncName:     "putNotificationsChannelSubscriptions",
			Method:       "PUT",
			ExpectedPath: "/api/v2/notifications/channels/test-channelId/subscriptions",
			PathArgs:     []any{"test-channelId"},
			HasBody:      true,
			Body:         []any{map[string]any{"id": "item-1"}},
			OptQuery: []sdktest.QueryArg{
				{JSName: "ignoreErrors", WireName: "ignoreErrors", Value: true, Expected: []string{"true"}},
			},
		},
	}
	sdktest.RunModuleTests(t, "notifications.js", cases)
}
