package process_automation_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestProcessAutomationEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteProcessautomationScheduledtrigger",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/processautomation/scheduledtriggers/test-scheduledTriggerId",
			PathArgs:     []any{"test-scheduledTriggerId"},
		},
		{
			FuncName:     "deleteProcessautomationTrigger",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/processautomation/triggers/test-triggerId",
			PathArgs:     []any{"test-triggerId"},
		},
		{
			FuncName:     "getProcessautomationScheduledtrigger",
			Method:       "GET",
			ExpectedPath: "/api/v2/processautomation/scheduledtriggers/test-scheduledTriggerId",
			PathArgs:     []any{"test-scheduledTriggerId"},
		},
		{
			FuncName:     "getProcessautomationScheduledtriggers",
			Method:       "GET",
			ExpectedPath: "/api/v2/processautomation/scheduledtriggers",
			OptQuery: []sdktest.QueryArg{
				{JSName: "before", WireName: "before", Value: "test-before", Expected: []string{"test-before"}},
				{JSName: "after", WireName: "after", Value: "test-after", Expected: []string{"test-after"}},
				{JSName: "pageSize", WireName: "pageSize", Value: "test-pageSize", Expected: []string{"test-pageSize"}},
				{JSName: "enabled", WireName: "enabled", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "getProcessautomationTrigger",
			Method:       "GET",
			ExpectedPath: "/api/v2/processautomation/triggers/test-triggerId",
			PathArgs:     []any{"test-triggerId"},
		},
		{
			FuncName:     "getProcessautomationTriggers",
			Method:       "GET",
			ExpectedPath: "/api/v2/processautomation/triggers",
			OptQuery: []sdktest.QueryArg{
				{JSName: "before", WireName: "before", Value: "test-before", Expected: []string{"test-before"}},
				{JSName: "after", WireName: "after", Value: "test-after", Expected: []string{"test-after"}},
				{JSName: "pageSize", WireName: "pageSize", Value: "test-pageSize", Expected: []string{"test-pageSize"}},
				{JSName: "topicName", WireName: "topicName", Value: "test-topicName", Expected: []string{"test-topicName"}},
				{JSName: "enabled", WireName: "enabled", Value: true, Expected: []string{"true"}},
				{JSName: "hasDelayBy", WireName: "hasDelayBy", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "getProcessautomationTriggersTopics",
			Method:       "GET",
			ExpectedPath: "/api/v2/processautomation/triggers/topics",
			OptQuery: []sdktest.QueryArg{
				{JSName: "before", WireName: "before", Value: "test-before", Expected: []string{"test-before"}},
				{JSName: "after", WireName: "after", Value: "test-after", Expected: []string{"test-after"}},
				{JSName: "pageSize", WireName: "pageSize", Value: "test-pageSize", Expected: []string{"test-pageSize"}},
			},
		},
		{
			FuncName:     "postProcessautomationScheduledtriggers",
			Method:       "POST",
			ExpectedPath: "/api/v2/processautomation/scheduledtriggers",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postProcessautomationTriggerTest",
			Method:       "POST",
			ExpectedPath: "/api/v2/processautomation/triggers/test-triggerId/test",
			PathArgs:     []any{"test-triggerId"},
			HasBody:      true,
			Body:         "test-body",
		},
		{
			FuncName:     "postProcessautomationTriggers",
			Method:       "POST",
			ExpectedPath: "/api/v2/processautomation/triggers",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postProcessautomationTriggersTopicTest",
			Method:       "POST",
			ExpectedPath: "/api/v2/processautomation/triggers/topics/test-topicName/test",
			PathArgs:     []any{"test-topicName"},
			HasBody:      true,
			Body:         "test-body",
		},
		{
			FuncName:     "putProcessautomationScheduledtrigger",
			Method:       "PUT",
			ExpectedPath: "/api/v2/processautomation/scheduledtriggers/test-scheduledTriggerId",
			PathArgs:     []any{"test-scheduledTriggerId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putProcessautomationTrigger",
			Method:       "PUT",
			ExpectedPath: "/api/v2/processautomation/triggers/test-triggerId",
			PathArgs:     []any{"test-triggerId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "process-automation.js", cases)
}
