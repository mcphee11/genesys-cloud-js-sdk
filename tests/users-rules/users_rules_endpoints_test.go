package users_rules_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestUsersRulesEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteUsersRule",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/users/rules/test-ruleId",
			PathArgs:     []any{"test-ruleId"},
		},
		{
			FuncName:     "getUsersRule",
			Method:       "GET",
			ExpectedPath: "/api/v2/users/rules/test-ruleId",
			PathArgs:     []any{"test-ruleId"},
		},
		{
			FuncName:     "getUsersRuleDependentTypeId",
			Method:       "GET",
			ExpectedPath: "/api/v2/users/rules/test-ruleId/dependents/test-ruleType/test-typeId",
			PathArgs:     []any{"test-ruleId", "test-ruleType", "test-typeId"},
		},
		{
			FuncName:     "getUsersRuleDependents",
			Method:       "GET",
			ExpectedPath: "/api/v2/users/rules/test-ruleId/dependents",
			PathArgs:     []any{"test-ruleId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "sortOrder", WireName: "sortOrder", Value: "test-sortOrder", Expected: []string{"test-sortOrder"}},
			},
		},
		{
			FuncName:     "getUsersRuleDependentsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/users/rules/test-ruleId/dependents",
			PathArgs:     []any{"test-ruleId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "sortOrder", WireName: "sortOrder", Value: "test-sortOrder", Expected: []string{"test-sortOrder"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getUsersRules",
			Method:       "GET",
			ExpectedPath: "/api/v2/users/rules",
			ReqQueryArgs: []sdktest.QueryArg{
				{JSName: "types", WireName: "types", Value: []string{"types-1", "types-2"}, Expected: []string{"types-1", "types-2"}},
			},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "enabled", WireName: "enabled", Value: true, Expected: []string{"true"}},
				{JSName: "searchTerm", WireName: "searchTerm", Value: "test-searchTerm", Expected: []string{"test-searchTerm"}},
				{JSName: "sortOrder", WireName: "sortOrder", Value: "test-sortOrder", Expected: []string{"test-sortOrder"}},
			},
		},
		{
			FuncName:     "getUsersRulesAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/users/rules",
			ReqQueryArgs: []sdktest.QueryArg{
				{JSName: "types", WireName: "types", Value: []string{"types-1", "types-2"}, Expected: []string{"types-1", "types-2"}},
			},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "enabled", WireName: "enabled", Value: true, Expected: []string{"true"}},
				{JSName: "searchTerm", WireName: "searchTerm", Value: "test-searchTerm", Expected: []string{"test-searchTerm"}},
				{JSName: "sortOrder", WireName: "sortOrder", Value: "test-sortOrder", Expected: []string{"test-sortOrder"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getUsersRulesSetting",
			Method:       "GET",
			ExpectedPath: "/api/v2/users/rules/settings/test-ruleType",
			PathArgs:     []any{"test-ruleType"},
		},
		{
			FuncName:     "patchUsersRule",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/users/rules/test-ruleId",
			PathArgs:     []any{"test-ruleId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postUsersRules",
			Method:       "POST",
			ExpectedPath: "/api/v2/users/rules",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postUsersRulesQuery",
			Method:       "POST",
			ExpectedPath: "/api/v2/users/rules/query",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
		},
	}
	sdktest.RunModuleTests(t, "users-rules.js", cases)
}
