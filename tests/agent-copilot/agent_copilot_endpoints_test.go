package agent_copilot_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestAgentCopilotEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "getAssistantCopilot",
			Method:       "GET",
			ExpectedPath: "/api/v2/assistants/test-assistantId/copilot",
			PathArgs:     []any{"test-assistantId"},
		},
		{
			FuncName:     "getAssistantsCopilotFeaturesupport",
			Method:       "GET",
			ExpectedPath: "/api/v2/assistants/copilot/featuresupport",
			OptQuery: []sdktest.QueryArg{
				{JSName: "language", WireName: "language", Value: "test-language", Expected: []string{"test-language"}},
			},
		},
		{
			FuncName:     "putAssistantCopilot",
			Method:       "PUT",
			ExpectedPath: "/api/v2/assistants/test-assistantId/copilot",
			PathArgs:     []any{"test-assistantId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "agent-copilot.js", cases)
}
