package assistant_copilot_variations_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestAssistantCopilotVariationsEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteAssistantVariation",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/assistants/test-assistantId/variations/test-variationId",
			PathArgs:     []any{"test-assistantId", "test-variationId"},
		},
		{
			FuncName:     "getAssistantVariation",
			Method:       "GET",
			ExpectedPath: "/api/v2/assistants/test-assistantId/variations/test-variationId",
			PathArgs:     []any{"test-assistantId", "test-variationId"},
		},
		{
			FuncName:     "getAssistantVariations",
			Method:       "GET",
			ExpectedPath: "/api/v2/assistants/test-assistantId/variations",
			PathArgs:     []any{"test-assistantId"},
		},
		{
			FuncName:     "postAssistantVariations",
			Method:       "POST",
			ExpectedPath: "/api/v2/assistants/test-assistantId/variations",
			PathArgs:     []any{"test-assistantId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putAssistantVariation",
			Method:       "PUT",
			ExpectedPath: "/api/v2/assistants/test-assistantId/variations/test-variationId",
			PathArgs:     []any{"test-assistantId", "test-variationId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "assistant-copilot-variations.js", cases)
}
