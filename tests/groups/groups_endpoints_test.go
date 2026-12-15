package groups_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestGroupsEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteGroup",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/groups/test-groupId",
			PathArgs:     []any{"test-groupId"},
		},
		{
			FuncName:     "deleteGroupMembers",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/groups/test-groupId/members",
			PathArgs:     []any{"test-groupId"},
			ReqQueryArgs: []sdktest.QueryArg{
				{JSName: "ids", WireName: "ids", Value: "test-ids", Expected: []string{"test-ids"}},
			},
		},
		{
			FuncName:     "getGroup",
			Method:       "GET",
			ExpectedPath: "/api/v2/groups/test-groupId",
			PathArgs:     []any{"test-groupId"},
		},
		{
			FuncName:     "getGroupIndividuals",
			Method:       "GET",
			ExpectedPath: "/api/v2/groups/test-groupId/individuals",
			PathArgs:     []any{"test-groupId"},
		},
		{
			FuncName:     "getGroupMembers",
			Method:       "GET",
			ExpectedPath: "/api/v2/groups/test-groupId/members",
			PathArgs:     []any{"test-groupId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "sortOrder", WireName: "sortOrder", Value: "test-sortOrder", Expected: []string{"test-sortOrder"}},
			},
		},
		{
			FuncName:     "getGroupMembersAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/groups/test-groupId/members",
			PathArgs:     []any{"test-groupId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "sortOrder", WireName: "sortOrder", Value: "test-sortOrder", Expected: []string{"test-sortOrder"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getGroupProfile",
			Method:       "GET",
			ExpectedPath: "/api/v2/groups/test-groupId/profile",
			PathArgs:     []any{"test-groupId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "fields", WireName: "fields", Value: "test-fields", Expected: []string{"test-fields"}},
			},
		},
		{
			FuncName:     "getGroups",
			Method:       "GET",
			ExpectedPath: "/api/v2/groups",
			OptQuery: []sdktest.QueryArg{
				{JSName: "id", WireName: "id", Value: []string{"id-1", "id-2"}, Expected: []string{"id-1", "id-2"}},
				{JSName: "jabberId", WireName: "jabberId", Value: []string{"jabberId-1", "jabberId-2"}, Expected: []string{"jabberId-1", "jabberId-2"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "sortOrder", WireName: "sortOrder", Value: "test-sortOrder", Expected: []string{"test-sortOrder"}},
			},
		},
		{
			FuncName:     "getGroupsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/groups",
			OptQuery: []sdktest.QueryArg{
				{JSName: "id", WireName: "id", Value: []string{"id-1", "id-2"}, Expected: []string{"id-1", "id-2"}},
				{JSName: "jabberId", WireName: "jabberId", Value: []string{"jabberId-1", "jabberId-2"}, Expected: []string{"jabberId-1", "jabberId-2"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "sortOrder", WireName: "sortOrder", Value: "test-sortOrder", Expected: []string{"test-sortOrder"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getGroupsSearch",
			Method:       "GET",
			ExpectedPath: "/api/v2/groups/search",
			ReqQueryArgs: []sdktest.QueryArg{
				{JSName: "q64", WireName: "q64", Value: "test-q64", Expected: []string{"test-q64"}},
			},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
			},
		},
		{
			FuncName:     "getProfilesGroups",
			Method:       "GET",
			ExpectedPath: "/api/v2/profiles/groups",
			OptQuery: []sdktest.QueryArg{
				{JSName: "id", WireName: "id", Value: []string{"id-1", "id-2"}, Expected: []string{"id-1", "id-2"}},
				{JSName: "jabberId", WireName: "jabberId", Value: []string{"jabberId-1", "jabberId-2"}, Expected: []string{"jabberId-1", "jabberId-2"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "sortOrder", WireName: "sortOrder", Value: "test-sortOrder", Expected: []string{"test-sortOrder"}},
			},
		},
		{
			FuncName:     "getProfilesGroupsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/profiles/groups",
			OptQuery: []sdktest.QueryArg{
				{JSName: "id", WireName: "id", Value: []string{"id-1", "id-2"}, Expected: []string{"id-1", "id-2"}},
				{JSName: "jabberId", WireName: "jabberId", Value: []string{"jabberId-1", "jabberId-2"}, Expected: []string{"jabberId-1", "jabberId-2"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "sortOrder", WireName: "sortOrder", Value: "test-sortOrder", Expected: []string{"test-sortOrder"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "postGroupMembers",
			Method:       "POST",
			ExpectedPath: "/api/v2/groups/test-groupId/members",
			PathArgs:     []any{"test-groupId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postGroups",
			Method:       "POST",
			ExpectedPath: "/api/v2/groups",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postGroupsSearch",
			Method:       "POST",
			ExpectedPath: "/api/v2/groups/search",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putGroup",
			Method:       "PUT",
			ExpectedPath: "/api/v2/groups/test-groupId",
			PathArgs:     []any{"test-groupId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "groups.js", cases)
}
