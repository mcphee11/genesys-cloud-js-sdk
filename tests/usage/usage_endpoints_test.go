package usage_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestUsageEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "getUsageAggregatesQueryJob",
			Method:       "GET",
			ExpectedPath: "/api/v2/usage/aggregates/query/jobs/test-jobId",
			PathArgs:     []any{"test-jobId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "after", WireName: "after", Value: "test-after", Expected: []string{"test-after"}},
			},
		},
		{
			FuncName:     "getUsageClientClientIdAggregatesQueryJob",
			Method:       "GET",
			ExpectedPath: "/api/v2/usage/client/test-clientId/aggregates/query/jobs/test-jobId",
			PathArgs:     []any{"test-clientId", "test-jobId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "after", WireName: "after", Value: "test-after", Expected: []string{"test-after"}},
			},
		},
		{
			FuncName:     "getUsageQueryExecutionIdResults",
			Method:       "GET",
			ExpectedPath: "/api/v2/usage/query/test-executionId/results",
			PathArgs:     []any{"test-executionId"},
		},
		{
			FuncName:     "getUsageSimplesearchExecutionIdResults",
			Method:       "GET",
			ExpectedPath: "/api/v2/usage/simplesearch/test-executionId/results",
			PathArgs:     []any{"test-executionId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "after", WireName: "after", Value: "test-after", Expected: []string{"test-after"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
		},
		{
			FuncName:     "postUsageAggregatesQueryJobs",
			Method:       "POST",
			ExpectedPath: "/api/v2/usage/aggregates/query/jobs",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postUsageClientClientIdAggregatesQueryJobs",
			Method:       "POST",
			ExpectedPath: "/api/v2/usage/client/test-clientId/aggregates/query/jobs",
			PathArgs:     []any{"test-clientId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postUsageQuery",
			Method:       "POST",
			ExpectedPath: "/api/v2/usage/query",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postUsageSimplesearch",
			Method:       "POST",
			ExpectedPath: "/api/v2/usage/simplesearch",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "usage.js", cases)
}
