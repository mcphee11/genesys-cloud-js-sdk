package audit_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestAuditEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "getAuditsQueryRealtimeServicemapping",
			Method:       "GET",
			ExpectedPath: "/api/v2/audits/query/realtime/servicemapping",
		},
		{
			FuncName:     "getAuditsQueryServicemapping",
			Method:       "GET",
			ExpectedPath: "/api/v2/audits/query/servicemapping",
		},
		{
			FuncName:     "getAuditsQueryTransactionId",
			Method:       "GET",
			ExpectedPath: "/api/v2/audits/query/test-transactionId",
			PathArgs:     []any{"test-transactionId"},
		},
		{
			FuncName:     "getAuditsQueryTransactionIdResults",
			Method:       "GET",
			ExpectedPath: "/api/v2/audits/query/test-transactionId/results",
			PathArgs:     []any{"test-transactionId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
				{JSName: "cursor", WireName: "cursor", Value: "test-cursor", Expected: []string{"test-cursor"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "allowRedirect", WireName: "allowRedirect", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "postAuditsQuery",
			Method:       "POST",
			ExpectedPath: "/api/v2/audits/query",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postAuditsQueryRealtime",
			Method:       "POST",
			ExpectedPath: "/api/v2/audits/query/realtime",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
			},
		},
		{
			FuncName:     "postAuditsQueryRealtimeRelated",
			Method:       "POST",
			ExpectedPath: "/api/v2/audits/query/realtime/related",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
			},
		},
	}
	sdktest.RunModuleTests(t, "audit.js", cases)
}
