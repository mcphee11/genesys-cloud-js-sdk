package agent_assistants_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestAgentAssistantsEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteAssistant",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/assistants/test-assistantId",
			PathArgs:     []any{"test-assistantId"},
		},
		{
			FuncName:     "deleteAssistantQueue",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/assistants/test-assistantId/queues/test-queueId",
			PathArgs:     []any{"test-assistantId", "test-queueId"},
		},
		{
			FuncName:     "deleteAssistantQueues",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/assistants/test-assistantId/queues",
			PathArgs:     []any{"test-assistantId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "queueIds", WireName: "queueIds", Value: "test-queueIds", Expected: []string{"test-queueIds"}},
			},
		},
		{
			FuncName:     "deleteAssistantsAgentchecklist",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/assistants/agentchecklists/test-agentChecklistId",
			PathArgs:     []any{"test-agentChecklistId"},
		},
		{
			FuncName:     "getAssistant",
			Method:       "GET",
			ExpectedPath: "/api/v2/assistants/test-assistantId",
			PathArgs:     []any{"test-assistantId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: "test-expand", Expected: []string{"test-expand"}},
				{JSName: "languageVariation", WireName: "languageVariation", Value: "test-languageVariation", Expected: []string{"test-languageVariation"}},
				{JSName: "fallbackToPrimaryAssistant", WireName: "fallbackToPrimaryAssistant", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "getAssistantQueue",
			Method:       "GET",
			ExpectedPath: "/api/v2/assistants/test-assistantId/queues/test-queueId",
			PathArgs:     []any{"test-assistantId", "test-queueId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: "test-expand", Expected: []string{"test-expand"}},
			},
		},
		{
			FuncName:     "getAssistantQueueUsersJob",
			Method:       "GET",
			ExpectedPath: "/api/v2/assistants/test-assistantId/queues/test-queueId/users/jobs/test-jobId",
			PathArgs:     []any{"test-assistantId", "test-queueId", "test-jobId"},
		},
		{
			FuncName:     "getAssistantQueues",
			Method:       "GET",
			ExpectedPath: "/api/v2/assistants/test-assistantId/queues",
			PathArgs:     []any{"test-assistantId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "before", WireName: "before", Value: "test-before", Expected: []string{"test-before"}},
				{JSName: "after", WireName: "after", Value: "test-after", Expected: []string{"test-after"}},
				{JSName: "pageSize", WireName: "pageSize", Value: "test-pageSize", Expected: []string{"test-pageSize"}},
				{JSName: "expand", WireName: "expand", Value: "test-expand", Expected: []string{"test-expand"}},
			},
		},
		{
			FuncName:     "getAssistants",
			Method:       "GET",
			ExpectedPath: "/api/v2/assistants",
			OptQuery: []sdktest.QueryArg{
				{JSName: "before", WireName: "before", Value: "test-before", Expected: []string{"test-before"}},
				{JSName: "after", WireName: "after", Value: "test-after", Expected: []string{"test-after"}},
				{JSName: "limit", WireName: "limit", Value: "test-limit", Expected: []string{"test-limit"}},
				{JSName: "pageSize", WireName: "pageSize", Value: "test-pageSize", Expected: []string{"test-pageSize"}},
				{JSName: "name", WireName: "name", Value: "test-name", Expected: []string{"test-name"}},
				{JSName: "expand", WireName: "expand", Value: "test-expand", Expected: []string{"test-expand"}},
			},
		},
		{
			FuncName:     "getAssistantsAgentchecklist",
			Method:       "GET",
			ExpectedPath: "/api/v2/assistants/agentchecklists/test-agentChecklistId",
			PathArgs:     []any{"test-agentChecklistId"},
		},
		{
			FuncName:     "getAssistantsAgentchecklists",
			Method:       "GET",
			ExpectedPath: "/api/v2/assistants/agentchecklists",
			OptQuery: []sdktest.QueryArg{
				{JSName: "agentChecklistIds", WireName: "agentChecklistIds", Value: []string{"agentChecklistIds-1", "agentChecklistIds-2"}, Expected: []string{"agentChecklistIds-1", "agentChecklistIds-2"}},
				{JSName: "before", WireName: "before", Value: "test-before", Expected: []string{"test-before"}},
				{JSName: "after", WireName: "after", Value: "test-after", Expected: []string{"test-after"}},
				{JSName: "pageSize", WireName: "pageSize", Value: "test-pageSize", Expected: []string{"test-pageSize"}},
				{JSName: "namePrefix", WireName: "namePrefix", Value: "test-namePrefix", Expected: []string{"test-namePrefix"}},
				{JSName: "language", WireName: "language", Value: "test-language", Expected: []string{"test-language"}},
				{JSName: "sortOrder", WireName: "sortOrder", Value: "test-sortOrder", Expected: []string{"test-sortOrder"}},
				{JSName: "sortBy", WireName: "sortBy", Value: "test-sortBy", Expected: []string{"test-sortBy"}},
			},
		},
		{
			FuncName:     "getAssistantsAgentchecklistsLanguages",
			Method:       "GET",
			ExpectedPath: "/api/v2/assistants/agentchecklists/languages",
		},
		{
			FuncName:     "getAssistantsQueues",
			Method:       "GET",
			ExpectedPath: "/api/v2/assistants/queues",
			OptQuery: []sdktest.QueryArg{
				{JSName: "before", WireName: "before", Value: "test-before", Expected: []string{"test-before"}},
				{JSName: "after", WireName: "after", Value: "test-after", Expected: []string{"test-after"}},
				{JSName: "pageSize", WireName: "pageSize", Value: "test-pageSize", Expected: []string{"test-pageSize"}},
				{JSName: "queueIds", WireName: "queueIds", Value: "test-queueIds", Expected: []string{"test-queueIds"}},
				{JSName: "expand", WireName: "expand", Value: "test-expand", Expected: []string{"test-expand"}},
			},
		},
		{
			FuncName:     "patchAssistant",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/assistants/test-assistantId",
			PathArgs:     []any{"test-assistantId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "patchAssistantQueues",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/assistants/test-assistantId/queues",
			PathArgs:     []any{"test-assistantId"},
			HasBody:      true,
			Body:         []any{map[string]any{"id": "item-1"}},
		},
		{
			FuncName:     "postAssistantQueueUsersBulkAdd",
			Method:       "POST",
			ExpectedPath: "/api/v2/assistants/test-assistantId/queues/test-queueId/users/bulk/add",
			PathArgs:     []any{"test-assistantId", "test-queueId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postAssistantQueueUsersBulkRemove",
			Method:       "POST",
			ExpectedPath: "/api/v2/assistants/test-assistantId/queues/test-queueId/users/bulk/remove",
			PathArgs:     []any{"test-assistantId", "test-queueId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postAssistantQueueUsersJobs",
			Method:       "POST",
			ExpectedPath: "/api/v2/assistants/test-assistantId/queues/test-queueId/users/jobs",
			PathArgs:     []any{"test-assistantId", "test-queueId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postAssistantQueueUsersQuery",
			Method:       "POST",
			ExpectedPath: "/api/v2/assistants/test-assistantId/queues/test-queueId/users/query",
			PathArgs:     []any{"test-assistantId", "test-queueId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
			},
		},
		{
			FuncName:     "postAssistants",
			Method:       "POST",
			ExpectedPath: "/api/v2/assistants",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postAssistantsAgentchecklists",
			Method:       "POST",
			ExpectedPath: "/api/v2/assistants/agentchecklists",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putAssistantQueue",
			Method:       "PUT",
			ExpectedPath: "/api/v2/assistants/test-assistantId/queues/test-queueId",
			PathArgs:     []any{"test-assistantId", "test-queueId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putAssistantsAgentchecklist",
			Method:       "PUT",
			ExpectedPath: "/api/v2/assistants/agentchecklists/test-agentChecklistId",
			PathArgs:     []any{"test-agentChecklistId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "agent-assistants.js", cases)
}
