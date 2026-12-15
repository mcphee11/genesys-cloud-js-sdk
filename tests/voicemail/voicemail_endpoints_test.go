package voicemail_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestVoicemailEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteVoicemailMessage",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/voicemail/messages/test-messageId",
			PathArgs:     []any{"test-messageId"},
		},
		{
			FuncName:     "deleteVoicemailMessages",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/voicemail/messages",
		},
		{
			FuncName:     "getVoicemailGroupMailbox",
			Method:       "GET",
			ExpectedPath: "/api/v2/voicemail/groups/test-groupId/mailbox",
			PathArgs:     []any{"test-groupId"},
		},
		{
			FuncName:     "getVoicemailGroupMessages",
			Method:       "GET",
			ExpectedPath: "/api/v2/voicemail/groups/test-groupId/messages",
			PathArgs:     []any{"test-groupId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
			},
		},
		{
			FuncName:     "getVoicemailGroupMessagesAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/voicemail/groups/test-groupId/messages",
			PathArgs:     []any{"test-groupId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getVoicemailGroupPolicy",
			Method:       "GET",
			ExpectedPath: "/api/v2/voicemail/groups/test-groupId/policy",
			PathArgs:     []any{"test-groupId"},
		},
		{
			FuncName:     "getVoicemailMailbox",
			Method:       "GET",
			ExpectedPath: "/api/v2/voicemail/mailbox",
		},
		{
			FuncName:     "getVoicemailMeMailbox",
			Method:       "GET",
			ExpectedPath: "/api/v2/voicemail/me/mailbox",
		},
		{
			FuncName:     "getVoicemailMeMessages",
			Method:       "GET",
			ExpectedPath: "/api/v2/voicemail/me/messages",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
			},
		},
		{
			FuncName:     "getVoicemailMeMessagesAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/voicemail/me/messages",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getVoicemailMePolicy",
			Method:       "GET",
			ExpectedPath: "/api/v2/voicemail/me/policy",
		},
		{
			FuncName:     "getVoicemailMessage",
			Method:       "GET",
			ExpectedPath: "/api/v2/voicemail/messages/test-messageId",
			PathArgs:     []any{"test-messageId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
			},
		},
		{
			FuncName:     "getVoicemailMessageMedia",
			Method:       "GET",
			ExpectedPath: "/api/v2/voicemail/messages/test-messageId/media",
			PathArgs:     []any{"test-messageId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "formatId", WireName: "formatId", Value: "test-formatId", Expected: []string{"test-formatId"}},
			},
		},
		{
			FuncName:     "getVoicemailMessages",
			Method:       "GET",
			ExpectedPath: "/api/v2/voicemail/messages",
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
				{JSName: "ids", WireName: "ids", Value: "test-ids", Expected: []string{"test-ids"}},
			},
		},
		{
			FuncName:     "getVoicemailPolicy",
			Method:       "GET",
			ExpectedPath: "/api/v2/voicemail/policy",
		},
		{
			FuncName:     "getVoicemailQueueMessages",
			Method:       "GET",
			ExpectedPath: "/api/v2/voicemail/queues/test-queueId/messages",
			PathArgs:     []any{"test-queueId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
			},
		},
		{
			FuncName:     "getVoicemailQueueMessagesAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/voicemail/queues/test-queueId/messages",
			PathArgs:     []any{"test-queueId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getVoicemailSearch",
			Method:       "GET",
			ExpectedPath: "/api/v2/voicemail/search",
			ReqQueryArgs: []sdktest.QueryArg{
				{JSName: "q64", WireName: "q64", Value: "test-q64", Expected: []string{"test-q64"}},
			},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
			},
		},
		{
			FuncName:     "getVoicemailUserMailbox",
			Method:       "GET",
			ExpectedPath: "/api/v2/voicemail/users/test-userId/mailbox",
			PathArgs:     []any{"test-userId"},
		},
		{
			FuncName:     "getVoicemailUserMessages",
			Method:       "GET",
			ExpectedPath: "/api/v2/voicemail/users/test-userId/messages",
			PathArgs:     []any{"test-userId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
			},
		},
		{
			FuncName:     "getVoicemailUserMessagesAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/voicemail/users/test-userId/messages",
			PathArgs:     []any{"test-userId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getVoicemailUserpolicy",
			Method:       "GET",
			ExpectedPath: "/api/v2/voicemail/userpolicies/test-userId",
			PathArgs:     []any{"test-userId"},
		},
		{
			FuncName:     "patchVoicemailGroupPolicy",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/voicemail/groups/test-groupId/policy",
			PathArgs:     []any{"test-groupId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "patchVoicemailMePolicy",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/voicemail/me/policy",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "patchVoicemailMessage",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/voicemail/messages/test-messageId",
			PathArgs:     []any{"test-messageId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "patchVoicemailUserpolicy",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/voicemail/userpolicies/test-userId",
			PathArgs:     []any{"test-userId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postVoicemailMessages",
			Method:       "POST",
			ExpectedPath: "/api/v2/voicemail/messages",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postVoicemailSearch",
			Method:       "POST",
			ExpectedPath: "/api/v2/voicemail/search",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putVoicemailMessage",
			Method:       "PUT",
			ExpectedPath: "/api/v2/voicemail/messages/test-messageId",
			PathArgs:     []any{"test-messageId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putVoicemailPolicy",
			Method:       "PUT",
			ExpectedPath: "/api/v2/voicemail/policy",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putVoicemailUserpolicy",
			Method:       "PUT",
			ExpectedPath: "/api/v2/voicemail/userpolicies/test-userId",
			PathArgs:     []any{"test-userId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "voicemail.js", cases)
}
