package operational_events_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestOperationalEventsEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "getUsageEventsDefinition",
			Method:       "GET",
			ExpectedPath: "/api/v2/usage/events/definitions/test-eventDefinitionId",
			PathArgs:     []any{"test-eventDefinitionId"},
		},
		{
			FuncName:     "getUsageEventsDefinitions",
			Method:       "GET",
			ExpectedPath: "/api/v2/usage/events/definitions",
		},
		{
			FuncName:     "postUsageEventsAggregatesQuery",
			Method:       "POST",
			ExpectedPath: "/api/v2/usage/events/aggregates/query",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postUsageEventsQuery",
			Method:       "POST",
			ExpectedPath: "/api/v2/usage/events/query",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "before", WireName: "before", Value: "test-before", Expected: []string{"test-before"}},
				{JSName: "after", WireName: "after", Value: "test-after", Expected: []string{"test-after"}},
				{JSName: "pageSize", WireName: "pageSize", Value: "test-pageSize", Expected: []string{"test-pageSize"}},
			},
		},
	}
	sdktest.RunModuleTests(t, "operational-events.js", cases)
}
