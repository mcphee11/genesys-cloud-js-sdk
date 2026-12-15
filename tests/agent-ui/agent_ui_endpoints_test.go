package agent_ui_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestAgentUiEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteUsersAgentuiAgentsAutoanswerAgentIdSettings",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/users/agentui/agents/autoanswer/test-agentId/settings",
			PathArgs:     []any{"test-agentId"},
		},
		{
			FuncName:     "getUsersAgentuiAgentsAutoanswerAgentIdSettings",
			Method:       "GET",
			ExpectedPath: "/api/v2/users/agentui/agents/autoanswer/test-agentId/settings",
			PathArgs:     []any{"test-agentId"},
		},
		{
			FuncName:     "patchUsersAgentuiAgentsAutoanswerAgentIdSettings",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/users/agentui/agents/autoanswer/test-agentId/settings",
			PathArgs:     []any{"test-agentId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putUsersAgentuiAgentsAutoanswerAgentIdSettings",
			Method:       "PUT",
			ExpectedPath: "/api/v2/users/agentui/agents/autoanswer/test-agentId/settings",
			PathArgs:     []any{"test-agentId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "agent-ui.js", cases)
}
