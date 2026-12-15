package chat_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestChatEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteChatsRoomMessage",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/chats/rooms/test-roomJid/messages/test-messageId",
			PathArgs:     []any{"test-roomJid", "test-messageId"},
		},
		{
			FuncName:     "deleteChatsRoomMessagesPin",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/chats/rooms/test-roomJid/messages/pins/test-pinnedMessageId",
			PathArgs:     []any{"test-roomJid", "test-pinnedMessageId"},
		},
		{
			FuncName:     "deleteChatsRoomParticipant",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/chats/rooms/test-roomJid/participants/test-userId",
			PathArgs:     []any{"test-roomJid", "test-userId"},
		},
		{
			FuncName:     "deleteChatsUserMessage",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/chats/users/test-userId/messages/test-messageId",
			PathArgs:     []any{"test-userId", "test-messageId"},
		},
		{
			FuncName:     "deleteChatsUserMessagesPin",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/chats/users/test-userId/messages/pins/test-pinnedMessageId",
			PathArgs:     []any{"test-userId", "test-pinnedMessageId"},
		},
		{
			FuncName:     "deleteChatsUsersMeSettings",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/chats/users/me/settings",
		},
		{
			FuncName:     "getChatsMessage",
			Method:       "GET",
			ExpectedPath: "/api/v2/chats/messages/test-messageId",
			PathArgs:     []any{"test-messageId"},
		},
		{
			FuncName:     "getChatsRoom",
			Method:       "GET",
			ExpectedPath: "/api/v2/chats/rooms/test-roomJid",
			PathArgs:     []any{"test-roomJid"},
		},
		{
			FuncName:     "getChatsRoomMessage",
			Method:       "GET",
			ExpectedPath: "/api/v2/chats/rooms/test-roomJid/messages/test-messageIds",
			PathArgs:     []any{"test-roomJid", "test-messageIds"},
		},
		{
			FuncName:     "getChatsRoomMessages",
			Method:       "GET",
			ExpectedPath: "/api/v2/chats/rooms/test-roomJid/messages",
			PathArgs:     []any{"test-roomJid"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "limit", WireName: "limit", Value: "test-limit", Expected: []string{"test-limit"}},
				{JSName: "before", WireName: "before", Value: "test-before", Expected: []string{"test-before"}},
				{JSName: "after", WireName: "after", Value: "test-after", Expected: []string{"test-after"}},
				{JSName: "excludeMetadata", WireName: "excludeMetadata", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "getChatsRoomParticipant",
			Method:       "GET",
			ExpectedPath: "/api/v2/chats/rooms/test-roomJid/participants/test-participantJid",
			PathArgs:     []any{"test-roomJid", "test-participantJid"},
		},
		{
			FuncName:     "getChatsRoomParticipants",
			Method:       "GET",
			ExpectedPath: "/api/v2/chats/rooms/test-roomJid/participants",
			PathArgs:     []any{"test-roomJid"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "notify", WireName: "notify", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "getChatsSettings",
			Method:       "GET",
			ExpectedPath: "/api/v2/chats/settings",
		},
		{
			FuncName:     "getChatsThreadMessages",
			Method:       "GET",
			ExpectedPath: "/api/v2/chats/threads/test-threadId/messages",
			PathArgs:     []any{"test-threadId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "limit", WireName: "limit", Value: "test-limit", Expected: []string{"test-limit"}},
				{JSName: "before", WireName: "before", Value: "test-before", Expected: []string{"test-before"}},
				{JSName: "after", WireName: "after", Value: "test-after", Expected: []string{"test-after"}},
				{JSName: "excludeMetadata", WireName: "excludeMetadata", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "getChatsUser",
			Method:       "GET",
			ExpectedPath: "/api/v2/chats/users/test-userId",
			PathArgs:     []any{"test-userId"},
		},
		{
			FuncName:     "getChatsUserMessage",
			Method:       "GET",
			ExpectedPath: "/api/v2/chats/users/test-userId/messages/test-messageIds",
			PathArgs:     []any{"test-userId", "test-messageIds"},
		},
		{
			FuncName:     "getChatsUserMessages",
			Method:       "GET",
			ExpectedPath: "/api/v2/chats/users/test-userId/messages",
			PathArgs:     []any{"test-userId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "limit", WireName: "limit", Value: "test-limit", Expected: []string{"test-limit"}},
				{JSName: "before", WireName: "before", Value: "test-before", Expected: []string{"test-before"}},
				{JSName: "after", WireName: "after", Value: "test-after", Expected: []string{"test-after"}},
				{JSName: "excludeMetadata", WireName: "excludeMetadata", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "getChatsUserSettings",
			Method:       "GET",
			ExpectedPath: "/api/v2/chats/users/test-userId/settings",
			PathArgs:     []any{"test-userId"},
		},
		{
			FuncName:     "getChatsUsersMeSettings",
			Method:       "GET",
			ExpectedPath: "/api/v2/chats/users/me/settings",
		},
		{
			FuncName:     "patchChatsRoom",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/chats/rooms/test-roomJid",
			PathArgs:     []any{"test-roomJid"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "patchChatsRoomMessage",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/chats/rooms/test-roomJid/messages/test-messageId",
			PathArgs:     []any{"test-roomJid", "test-messageId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "patchChatsSettings",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/chats/settings",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "patchChatsUserMessage",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/chats/users/test-userId/messages/test-messageId",
			PathArgs:     []any{"test-userId", "test-messageId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "patchChatsUserSettings",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/chats/users/test-userId/settings",
			PathArgs:     []any{"test-userId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "patchChatsUsersMeSettings",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/chats/users/me/settings",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postChatsRoomMessages",
			Method:       "POST",
			ExpectedPath: "/api/v2/chats/rooms/test-roomJid/messages",
			PathArgs:     []any{"test-roomJid"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postChatsRoomMessagesPins",
			Method:       "POST",
			ExpectedPath: "/api/v2/chats/rooms/test-roomJid/messages/pins",
			PathArgs:     []any{"test-roomJid"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postChatsRoomParticipant",
			Method:       "POST",
			ExpectedPath: "/api/v2/chats/rooms/test-roomJid/participants/test-userId",
			PathArgs:     []any{"test-roomJid", "test-userId"},
		},
		{
			FuncName:     "postChatsRooms",
			Method:       "POST",
			ExpectedPath: "/api/v2/chats/rooms",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postChatsUserMessages",
			Method:       "POST",
			ExpectedPath: "/api/v2/chats/users/test-userId/messages",
			PathArgs:     []any{"test-userId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postChatsUserMessagesPins",
			Method:       "POST",
			ExpectedPath: "/api/v2/chats/users/test-userId/messages/pins",
			PathArgs:     []any{"test-userId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postChatsUsersMeSettings",
			Method:       "POST",
			ExpectedPath: "/api/v2/chats/users/me/settings",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putChatsMessageReactions",
			Method:       "PUT",
			ExpectedPath: "/api/v2/chats/messages/test-messageId/reactions",
			PathArgs:     []any{"test-messageId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putChatsSettings",
			Method:       "PUT",
			ExpectedPath: "/api/v2/chats/settings",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "chat.js", cases)
}
