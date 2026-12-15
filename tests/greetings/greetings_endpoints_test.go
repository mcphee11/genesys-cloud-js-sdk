package greetings_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestGreetingsEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteGreeting",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/greetings/test-greetingId",
			PathArgs:     []any{"test-greetingId"},
		},
		{
			FuncName:     "getGreeting",
			Method:       "GET",
			ExpectedPath: "/api/v2/greetings/test-greetingId",
			PathArgs:     []any{"test-greetingId"},
		},
		{
			FuncName:     "getGreetingDownloads",
			Method:       "GET",
			ExpectedPath: "/api/v2/greetings/test-greetingId/downloads",
			PathArgs:     []any{"test-greetingId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "formatId", WireName: "formatId", Value: "test-formatId", Expected: []string{"test-formatId"}},
			},
		},
		{
			FuncName:     "getGreetingGroupsDownloads",
			Method:       "GET",
			ExpectedPath: "/api/v2/greetings/test-greetingId/groups/downloads",
			PathArgs:     []any{"test-greetingId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "formatId", WireName: "formatId", Value: "test-formatId", Expected: []string{"test-formatId"}},
			},
		},
		{
			FuncName:     "getGreetingMedia",
			Method:       "GET",
			ExpectedPath: "/api/v2/greetings/test-greetingId/media",
			PathArgs:     []any{"test-greetingId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "formatId", WireName: "formatId", Value: "test-formatId", Expected: []string{"test-formatId"}},
			},
		},
		{
			FuncName:     "getGreetingUsersDownloads",
			Method:       "GET",
			ExpectedPath: "/api/v2/greetings/test-greetingId/users/downloads",
			PathArgs:     []any{"test-greetingId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "formatId", WireName: "formatId", Value: "test-formatId", Expected: []string{"test-formatId"}},
			},
		},
		{
			FuncName:     "getGreetings",
			Method:       "GET",
			ExpectedPath: "/api/v2/greetings",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
			},
		},
		{
			FuncName:     "getGreetingsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/greetings",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getGreetingsDefaults",
			Method:       "GET",
			ExpectedPath: "/api/v2/greetings/defaults",
		},
		{
			FuncName:     "getGroupGreetings",
			Method:       "GET",
			ExpectedPath: "/api/v2/groups/test-groupId/greetings",
			PathArgs:     []any{"test-groupId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
			},
		},
		{
			FuncName:     "getGroupGreetingsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/groups/test-groupId/greetings",
			PathArgs:     []any{"test-groupId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getGroupGreetingsDefaults",
			Method:       "GET",
			ExpectedPath: "/api/v2/groups/test-groupId/greetings/defaults",
			PathArgs:     []any{"test-groupId"},
		},
		{
			FuncName:     "getUserGreetings",
			Method:       "GET",
			ExpectedPath: "/api/v2/users/test-userId/greetings",
			PathArgs:     []any{"test-userId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
			},
		},
		{
			FuncName:     "getUserGreetingsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/users/test-userId/greetings",
			PathArgs:     []any{"test-userId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getUserGreetingsDefaults",
			Method:       "GET",
			ExpectedPath: "/api/v2/users/test-userId/greetings/defaults",
			PathArgs:     []any{"test-userId"},
		},
		{
			FuncName:     "postGreetings",
			Method:       "POST",
			ExpectedPath: "/api/v2/greetings",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postGroupGreetings",
			Method:       "POST",
			ExpectedPath: "/api/v2/groups/test-groupId/greetings",
			PathArgs:     []any{"test-groupId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postUserGreetings",
			Method:       "POST",
			ExpectedPath: "/api/v2/users/test-userId/greetings",
			PathArgs:     []any{"test-userId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putGreeting",
			Method:       "PUT",
			ExpectedPath: "/api/v2/greetings/test-greetingId",
			PathArgs:     []any{"test-greetingId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putGreetingsDefaults",
			Method:       "PUT",
			ExpectedPath: "/api/v2/greetings/defaults",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putGroupGreetingsDefaults",
			Method:       "PUT",
			ExpectedPath: "/api/v2/groups/test-groupId/greetings/defaults",
			PathArgs:     []any{"test-groupId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putUserGreetingsDefaults",
			Method:       "PUT",
			ExpectedPath: "/api/v2/users/test-userId/greetings/defaults",
			PathArgs:     []any{"test-userId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "greetings.js", cases)
}
