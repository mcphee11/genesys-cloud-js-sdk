package telephony_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestTelephonyEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteTelephonyCalleridgroup",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/telephony/calleridgroups/test-callerIdGroupId",
			PathArgs:     []any{"test-callerIdGroupId"},
		},
		{
			FuncName:     "deleteTelephonyOrganizationLinkTargetOrganizationId",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/telephony/organization/link/test-targetOrganizationId",
			PathArgs:     []any{"test-targetOrganizationId"},
		},
		{
			FuncName:     "getTelephonyAgentGreetings",
			Method:       "GET",
			ExpectedPath: "/api/v2/telephony/agents/test-agentId/greetings",
			PathArgs:     []any{"test-agentId"},
		},
		{
			FuncName:     "getTelephonyAgentsGreetingsMe",
			Method:       "GET",
			ExpectedPath: "/api/v2/telephony/agents/greetings/me",
		},
		{
			FuncName:     "getTelephonyCalleridgroup",
			Method:       "GET",
			ExpectedPath: "/api/v2/telephony/calleridgroups/test-callerIdGroupId",
			PathArgs:     []any{"test-callerIdGroupId"},
		},
		{
			FuncName:     "getTelephonyCalleridgroups",
			Method:       "GET",
			ExpectedPath: "/api/v2/telephony/calleridgroups",
			OptQuery: []sdktest.QueryArg{
				{JSName: "divisionId", WireName: "divisionId", Value: []string{"divisionId-1", "divisionId-2"}, Expected: []string{"divisionId-1", "divisionId-2"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
			},
		},
		{
			FuncName:     "getTelephonyCalleridgroupsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/telephony/calleridgroups",
			OptQuery: []sdktest.QueryArg{
				{JSName: "divisionId", WireName: "divisionId", Value: []string{"divisionId-1", "divisionId-2"}, Expected: []string{"divisionId-1", "divisionId-2"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getTelephonyCalleridgroupsEffectiveMe",
			Method:       "GET",
			ExpectedPath: "/api/v2/telephony/calleridgroups/effective/me",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
			},
		},
		{
			FuncName:     "getTelephonyCalleridgroupsEffectiveMeAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/telephony/calleridgroups/effective/me",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getTelephonyCallsMetrics",
			Method:       "GET",
			ExpectedPath: "/api/v2/telephony/calls/metrics",
			OptQuery: []sdktest.QueryArg{
				{JSName: "metricType", WireName: "metricType", Value: "test-metricType", Expected: []string{"test-metricType"}},
			},
		},
		{
			FuncName:     "getTelephonyMediaregions",
			Method:       "GET",
			ExpectedPath: "/api/v2/telephony/mediaregions",
		},
		{
			FuncName:     "getTelephonyNumbersRouting",
			Method:       "GET",
			ExpectedPath: "/api/v2/telephony/numbers/routing",
			OptQuery: []sdktest.QueryArg{
				{JSName: "before", WireName: "before", Value: "test-before", Expected: []string{"test-before"}},
				{JSName: "after", WireName: "after", Value: "test-after", Expected: []string{"test-after"}},
				{JSName: "pageSize", WireName: "pageSize", Value: "test-pageSize", Expected: []string{"test-pageSize"}},
				{JSName: "numberId", WireName: "numberId", Value: "test-numberId", Expected: []string{"test-numberId"}},
				{JSName: "activeRoutingOrganizationId", WireName: "activeRoutingOrganizationId", Value: "test-activeRoutingOrganizationId", Expected: []string{"test-activeRoutingOrganizationId"}},
				{JSName: "ownerOrganizationId", WireName: "ownerOrganizationId", Value: "test-ownerOrganizationId", Expected: []string{"test-ownerOrganizationId"}},
				{JSName: "status", WireName: "status", Value: "test-status", Expected: []string{"test-status"}},
			},
		},
		{
			FuncName:     "getTelephonyOrganizationLink",
			Method:       "GET",
			ExpectedPath: "/api/v2/telephony/organization/link",
		},
		{
			FuncName:     "getTelephonyOrganizationLinkRegions",
			Method:       "GET",
			ExpectedPath: "/api/v2/telephony/organization/link/regions",
		},
		{
			FuncName:     "getTelephonyPrefixes",
			Method:       "GET",
			ExpectedPath: "/api/v2/telephony/prefixes",
			ReqQueryArgs: []sdktest.QueryArg{
				{JSName: "type", WireName: "type", Value: "test-type", Expected: []string{"test-type"}},
			},
			OptQuery: []sdktest.QueryArg{
				{JSName: "before", WireName: "before", Value: "test-before", Expected: []string{"test-before"}},
				{JSName: "after", WireName: "after", Value: "test-after", Expected: []string{"test-after"}},
				{JSName: "pageSize", WireName: "pageSize", Value: "test-pageSize", Expected: []string{"test-pageSize"}},
				{JSName: "prefix", WireName: "prefix", Value: "test-prefix", Expected: []string{"test-prefix"}},
			},
		},
		{
			FuncName:     "getTelephonyPrefixesSimulateCall",
			Method:       "GET",
			ExpectedPath: "/api/v2/telephony/prefixes/simulate/call",
			ReqQueryArgs: []sdktest.QueryArg{
				{JSName: "number", WireName: "number", Value: "test-number", Expected: []string{"test-number"}},
			},
		},
		{
			FuncName:     "getTelephonySettings",
			Method:       "GET",
			ExpectedPath: "/api/v2/telephony/settings",
		},
		{
			FuncName:     "getTelephonySipmessagesConversation",
			Method:       "GET",
			ExpectedPath: "/api/v2/telephony/sipmessages/conversations/test-conversationId",
			PathArgs:     []any{"test-conversationId"},
		},
		{
			FuncName:     "getTelephonySipmessagesConversationHeaders",
			Method:       "GET",
			ExpectedPath: "/api/v2/telephony/sipmessages/conversations/test-conversationId/headers",
			PathArgs:     []any{"test-conversationId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "keys", WireName: "keys", Value: []string{"keys-1", "keys-2"}, Expected: []string{"keys-1", "keys-2"}},
			},
		},
		{
			FuncName:     "getTelephonySiptraces",
			Method:       "GET",
			ExpectedPath: "/api/v2/telephony/siptraces",
			ReqQueryArgs: []sdktest.QueryArg{
				{JSName: "dateStart", WireName: "dateStart", Value: "test-dateStart", Expected: []string{"test-dateStart"}},
				{JSName: "dateEnd", WireName: "dateEnd", Value: "test-dateEnd", Expected: []string{"test-dateEnd"}},
			},
			OptQuery: []sdktest.QueryArg{
				{JSName: "callId", WireName: "callId", Value: "test-callId", Expected: []string{"test-callId"}},
				{JSName: "toUser", WireName: "toUser", Value: "test-toUser", Expected: []string{"test-toUser"}},
				{JSName: "fromUser", WireName: "fromUser", Value: "test-fromUser", Expected: []string{"test-fromUser"}},
				{JSName: "conversationId", WireName: "conversationId", Value: "test-conversationId", Expected: []string{"test-conversationId"}},
			},
		},
		{
			FuncName:     "getTelephonySiptracesDownloadDownloadId",
			Method:       "GET",
			ExpectedPath: "/api/v2/telephony/siptraces/download/test-downloadId",
			PathArgs:     []any{"test-downloadId"},
		},
		{
			FuncName:     "patchTelephonyOrganizationLinkApproveRequestingOrganizationId",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/telephony/organization/link/approve/test-requestingOrganizationId",
			PathArgs:     []any{"test-requestingOrganizationId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postTelephonyCalleridgroups",
			Method:       "POST",
			ExpectedPath: "/api/v2/telephony/calleridgroups",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postTelephonyCalleridgroupsSearch",
			Method:       "POST",
			ExpectedPath: "/api/v2/telephony/calleridgroups/search",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "divisionId", WireName: "divisionId", Value: []string{"divisionId-1", "divisionId-2"}, Expected: []string{"divisionId-1", "divisionId-2"}},
			},
		},
		{
			FuncName:     "postTelephonyNumbersRouting",
			Method:       "POST",
			ExpectedPath: "/api/v2/telephony/numbers/routing",
			HasBody:      true,
			Body:         []any{map[string]any{"id": "item-1"}},
		},
		{
			FuncName:     "postTelephonyNumbersRoutingAll",
			Method:       "POST",
			ExpectedPath: "/api/v2/telephony/numbers/routing/all",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postTelephonyNumbersRoutingReset",
			Method:       "POST",
			ExpectedPath: "/api/v2/telephony/numbers/routing/reset",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postTelephonyOrganizationLink",
			Method:       "POST",
			ExpectedPath: "/api/v2/telephony/organization/link",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postTelephonyPrefixesBulk",
			Method:       "POST",
			ExpectedPath: "/api/v2/telephony/prefixes/bulk",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postTelephonySiptracesDownload",
			Method:       "POST",
			ExpectedPath: "/api/v2/telephony/siptraces/download",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putTelephonyAgentGreetings",
			Method:       "PUT",
			ExpectedPath: "/api/v2/telephony/agents/test-agentId/greetings",
			PathArgs:     []any{"test-agentId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putTelephonyAgentsGreetingsMe",
			Method:       "PUT",
			ExpectedPath: "/api/v2/telephony/agents/greetings/me",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putTelephonyCalleridgroup",
			Method:       "PUT",
			ExpectedPath: "/api/v2/telephony/calleridgroups/test-callerIdGroupId",
			PathArgs:     []any{"test-callerIdGroupId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putTelephonySettings",
			Method:       "PUT",
			ExpectedPath: "/api/v2/telephony/settings",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "telephony.js", cases)
}
