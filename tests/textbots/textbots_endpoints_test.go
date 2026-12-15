package textbots_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestTextbotsEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "getTextbotsBotsSearch",
			Method:       "GET",
			ExpectedPath: "/api/v2/textbots/bots/search",
			OptQuery: []sdktest.QueryArg{
				{JSName: "botType", WireName: "botType", Value: []string{"botType-1", "botType-2"}, Expected: []string{"botType-1", "botType-2"}},
				{JSName: "botId", WireName: "botId", Value: []string{"botId-1", "botId-2"}, Expected: []string{"botId-1", "botId-2"}},
				{JSName: "botName", WireName: "botName", Value: "test-botName", Expected: []string{"test-botName"}},
				{JSName: "virtualAgentEnabled", WireName: "virtualAgentEnabled", Value: true, Expected: []string{"true"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
		},
		{
			FuncName:     "postTextbotsBotflowsSessionTurns",
			Method:       "POST",
			ExpectedPath: "/api/v2/textbots/botflows/sessions/test-sessionId/turns",
			PathArgs:     []any{"test-sessionId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postTextbotsBotflowsSessions",
			Method:       "POST",
			ExpectedPath: "/api/v2/textbots/botflows/sessions",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postTextbotsBotsExecute",
			Method:       "POST",
			ExpectedPath: "/api/v2/textbots/bots/execute",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "textbots.js", cases)
}
