package teams_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestTeamsEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteTeam",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/teams/test-teamId",
			PathArgs:     []any{"test-teamId"},
		},
		{
			FuncName:     "deleteTeamMembers",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/teams/test-teamId/members",
			PathArgs:     []any{"test-teamId"},
			ReqQueryArgs: []sdktest.QueryArg{
				{JSName: "id", WireName: "id", Value: "test-id", Expected: []string{"test-id"}},
			},
		},
		{
			FuncName:     "getTeam",
			Method:       "GET",
			ExpectedPath: "/api/v2/teams/test-teamId",
			PathArgs:     []any{"test-teamId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: "test-expand", Expected: []string{"test-expand"}},
			},
		},
		{
			FuncName:     "getTeamMembers",
			Method:       "GET",
			ExpectedPath: "/api/v2/teams/test-teamId/members",
			PathArgs:     []any{"test-teamId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "before", WireName: "before", Value: "test-before", Expected: []string{"test-before"}},
				{JSName: "after", WireName: "after", Value: "test-after", Expected: []string{"test-after"}},
				{JSName: "expand", WireName: "expand", Value: "test-expand", Expected: []string{"test-expand"}},
			},
		},
		{
			FuncName:     "getTeams",
			Method:       "GET",
			ExpectedPath: "/api/v2/teams",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "name", WireName: "name", Value: "test-name", Expected: []string{"test-name"}},
				{JSName: "after", WireName: "after", Value: "test-after", Expected: []string{"test-after"}},
				{JSName: "before", WireName: "before", Value: "test-before", Expected: []string{"test-before"}},
				{JSName: "expand", WireName: "expand", Value: "test-expand", Expected: []string{"test-expand"}},
			},
		},
		{
			FuncName:     "patchTeam",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/teams/test-teamId",
			PathArgs:     []any{"test-teamId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postTeamMembers",
			Method:       "POST",
			ExpectedPath: "/api/v2/teams/test-teamId/members",
			PathArgs:     []any{"test-teamId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postTeams",
			Method:       "POST",
			ExpectedPath: "/api/v2/teams",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postTeamsSearch",
			Method:       "POST",
			ExpectedPath: "/api/v2/teams/search",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "teams.js", cases)
}
