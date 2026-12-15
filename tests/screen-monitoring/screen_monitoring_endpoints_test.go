package screen_monitoring_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestScreenMonitoringEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteConversationParticipantScreenmonitorsSession",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/conversations/test-conversationId/participants/test-participantId/screenmonitors/sessions/test-screenMonitoringId",
			PathArgs:     []any{"test-conversationId", "test-participantId", "test-screenMonitoringId"},
		},
		{
			FuncName:     "deleteUserScreenmonitorsSession",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/users/test-userId/screenmonitors/sessions/test-screenMonitoringId",
			PathArgs:     []any{"test-userId", "test-screenMonitoringId"},
		},
		{
			FuncName:     "getConversationParticipantScreenmonitorsSession",
			Method:       "GET",
			ExpectedPath: "/api/v2/conversations/test-conversationId/participants/test-participantId/screenmonitors/sessions/test-screenMonitoringId",
			PathArgs:     []any{"test-conversationId", "test-participantId", "test-screenMonitoringId"},
		},
		{
			FuncName:     "getScreenmonitorsSessionsDetails",
			Method:       "GET",
			ExpectedPath: "/api/v2/screenmonitors/sessions/details",
		},
		{
			FuncName:     "getScreenmonitorsSettings",
			Method:       "GET",
			ExpectedPath: "/api/v2/screenmonitors/settings",
		},
		{
			FuncName:     "getScreenmonitorsUserSessions",
			Method:       "GET",
			ExpectedPath: "/api/v2/screenmonitors/users/test-userId/sessions",
			PathArgs:     []any{"test-userId"},
		},
		{
			FuncName:     "getUserScreenmonitorsSession",
			Method:       "GET",
			ExpectedPath: "/api/v2/users/test-userId/screenmonitors/sessions/test-screenMonitoringId",
			PathArgs:     []any{"test-userId", "test-screenMonitoringId"},
		},
		{
			FuncName:     "postConversationParticipantScreenmonitorsSessions",
			Method:       "POST",
			ExpectedPath: "/api/v2/conversations/test-conversationId/participants/test-participantId/screenmonitors/sessions",
			PathArgs:     []any{"test-conversationId", "test-participantId"},
		},
		{
			FuncName:     "postScreenmonitorsSessionsUsersDetails",
			Method:       "POST",
			ExpectedPath: "/api/v2/screenmonitors/sessions/users/details",
			HasBody:      true,
			Body:         []string{"item-1", "item-2"},
		},
		{
			FuncName:     "postUserScreenmonitorsSessions",
			Method:       "POST",
			ExpectedPath: "/api/v2/users/test-userId/screenmonitors/sessions",
			PathArgs:     []any{"test-userId"},
		},
		{
			FuncName:     "putScreenmonitorsSettings",
			Method:       "PUT",
			ExpectedPath: "/api/v2/screenmonitors/settings",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "screen-monitoring.js", cases)
}
