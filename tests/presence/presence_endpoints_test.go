package presence_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestPresenceEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deletePresenceDefinition",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/presence/definitions/test-definitionId",
			PathArgs:     []any{"test-definitionId"},
		},
		{
			FuncName:     "deletePresenceSource",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/presence/sources/test-sourceId",
			PathArgs:     []any{"test-sourceId"},
		},
		{
			FuncName:     "deletePresencedefinition",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/presencedefinitions/test-presenceId",
			PathArgs:     []any{"test-presenceId"},
		},
		{
			FuncName:     "getPresenceDefinition",
			Method:       "GET",
			ExpectedPath: "/api/v2/presence/definitions/test-definitionId",
			PathArgs:     []any{"test-definitionId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "localeCode", WireName: "localeCode", Value: "test-localeCode", Expected: []string{"test-localeCode"}},
			},
		},
		{
			FuncName:     "getPresenceDefinitions",
			Method:       "GET",
			ExpectedPath: "/api/v2/presence/definitions",
			OptQuery: []sdktest.QueryArg{
				{JSName: "divisionId", WireName: "divisionId", Value: []string{"divisionId-1", "divisionId-2"}, Expected: []string{"divisionId-1", "divisionId-2"}},
				{JSName: "deactivated", WireName: "deactivated", Value: "test-deactivated", Expected: []string{"test-deactivated"}},
				{JSName: "localeCode", WireName: "localeCode", Value: "test-localeCode", Expected: []string{"test-localeCode"}},
			},
		},
		{
			FuncName:     "getPresenceSettings",
			Method:       "GET",
			ExpectedPath: "/api/v2/presence/settings",
		},
		{
			FuncName:     "getPresenceSource",
			Method:       "GET",
			ExpectedPath: "/api/v2/presence/sources/test-sourceId",
			PathArgs:     []any{"test-sourceId"},
		},
		{
			FuncName:     "getPresenceSources",
			Method:       "GET",
			ExpectedPath: "/api/v2/presence/sources",
			OptQuery: []sdktest.QueryArg{
				{JSName: "deactivated", WireName: "deactivated", Value: "test-deactivated", Expected: []string{"test-deactivated"}},
			},
		},
		{
			FuncName:     "getPresenceUserPrimarysource",
			Method:       "GET",
			ExpectedPath: "/api/v2/presence/users/test-userId/primarysource",
			PathArgs:     []any{"test-userId"},
		},
		{
			FuncName:     "getPresencedefinition",
			Method:       "GET",
			ExpectedPath: "/api/v2/presencedefinitions/test-presenceId",
			PathArgs:     []any{"test-presenceId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "localeCode", WireName: "localeCode", Value: "test-localeCode", Expected: []string{"test-localeCode"}},
			},
		},
		{
			FuncName:     "getPresencedefinitions",
			Method:       "GET",
			ExpectedPath: "/api/v2/presencedefinitions",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "deleted", WireName: "deleted", Value: "test-deleted", Expected: []string{"test-deleted"}},
				{JSName: "localeCode", WireName: "localeCode", Value: "test-localeCode", Expected: []string{"test-localeCode"}},
			},
		},
		{
			FuncName:     "getPresencedefinitionsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/presencedefinitions",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "deleted", WireName: "deleted", Value: "test-deleted", Expected: []string{"test-deleted"}},
				{JSName: "localeCode", WireName: "localeCode", Value: "test-localeCode", Expected: []string{"test-localeCode"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getSystempresences",
			Method:       "GET",
			ExpectedPath: "/api/v2/systempresences",
		},
		{
			FuncName:     "getUserPresence",
			Method:       "GET",
			ExpectedPath: "/api/v2/users/test-userId/presences/test-sourceId",
			PathArgs:     []any{"test-userId", "test-sourceId"},
		},
		{
			FuncName:     "getUserPresencesPurecloud",
			Method:       "GET",
			ExpectedPath: "/api/v2/users/test-userId/presences/purecloud",
			PathArgs:     []any{"test-userId"},
		},
		{
			FuncName:     "getUsersPresenceBulk",
			Method:       "GET",
			ExpectedPath: "/api/v2/users/presences/test-sourceId/bulk",
			PathArgs:     []any{"test-sourceId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "id", WireName: "id", Value: []string{"id-1", "id-2"}, Expected: []string{"id-1", "id-2"}},
			},
		},
		{
			FuncName:     "getUsersPresencesPurecloudBulk",
			Method:       "GET",
			ExpectedPath: "/api/v2/users/presences/purecloud/bulk",
			OptQuery: []sdktest.QueryArg{
				{JSName: "id", WireName: "id", Value: []string{"id-1", "id-2"}, Expected: []string{"id-1", "id-2"}},
			},
		},
		{
			FuncName:     "patchUserPresence",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/users/test-userId/presences/test-sourceId",
			PathArgs:     []any{"test-userId", "test-sourceId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "patchUserPresencesPurecloud",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/users/test-userId/presences/purecloud",
			PathArgs:     []any{"test-userId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postPresenceDefinitions",
			Method:       "POST",
			ExpectedPath: "/api/v2/presence/definitions",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postPresenceSources",
			Method:       "POST",
			ExpectedPath: "/api/v2/presence/sources",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postPresencedefinitions",
			Method:       "POST",
			ExpectedPath: "/api/v2/presencedefinitions",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putPresenceDefinition",
			Method:       "PUT",
			ExpectedPath: "/api/v2/presence/definitions/test-definitionId",
			PathArgs:     []any{"test-definitionId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putPresenceSettings",
			Method:       "PUT",
			ExpectedPath: "/api/v2/presence/settings",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putPresenceSource",
			Method:       "PUT",
			ExpectedPath: "/api/v2/presence/sources/test-sourceId",
			PathArgs:     []any{"test-sourceId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putPresenceUserPrimarysource",
			Method:       "PUT",
			ExpectedPath: "/api/v2/presence/users/test-userId/primarysource",
			PathArgs:     []any{"test-userId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putPresencedefinition",
			Method:       "PUT",
			ExpectedPath: "/api/v2/presencedefinitions/test-presenceId",
			PathArgs:     []any{"test-presenceId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putUsersPresencesBulk",
			Method:       "PUT",
			ExpectedPath: "/api/v2/users/presences/bulk",
			HasBody:      true,
			Body:         []any{map[string]any{"id": "item-1"}},
		},
	}
	sdktest.RunModuleTests(t, "presence.js", cases)
}
