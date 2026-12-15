package organization_authorization_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestOrganizationAuthorizationEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteOrgauthorizationTrustee",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/orgauthorization/trustees/test-trusteeOrgId",
			PathArgs:     []any{"test-trusteeOrgId"},
		},
		{
			FuncName:     "deleteOrgauthorizationTrusteeCloneduser",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/orgauthorization/trustees/test-trusteeOrgId/clonedusers/test-trusteeUserId",
			PathArgs:     []any{"test-trusteeOrgId", "test-trusteeUserId"},
		},
		{
			FuncName:     "deleteOrgauthorizationTrusteeGroup",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/orgauthorization/trustees/test-trusteeOrgId/groups/test-trusteeGroupId",
			PathArgs:     []any{"test-trusteeOrgId", "test-trusteeGroupId"},
		},
		{
			FuncName:     "deleteOrgauthorizationTrusteeGroupRoles",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/orgauthorization/trustees/test-trusteeOrgId/groups/test-trusteeGroupId/roles",
			PathArgs:     []any{"test-trusteeOrgId", "test-trusteeGroupId"},
		},
		{
			FuncName:     "deleteOrgauthorizationTrusteeUser",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/orgauthorization/trustees/test-trusteeOrgId/users/test-trusteeUserId",
			PathArgs:     []any{"test-trusteeOrgId", "test-trusteeUserId"},
		},
		{
			FuncName:     "deleteOrgauthorizationTrusteeUserRoles",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/orgauthorization/trustees/test-trusteeOrgId/users/test-trusteeUserId/roles",
			PathArgs:     []any{"test-trusteeOrgId", "test-trusteeUserId"},
		},
		{
			FuncName:     "deleteOrgauthorizationTrustor",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/orgauthorization/trustors/test-trustorOrgId",
			PathArgs:     []any{"test-trustorOrgId"},
		},
		{
			FuncName:     "deleteOrgauthorizationTrustorCloneduser",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/orgauthorization/trustors/test-trustorOrgId/clonedusers/test-trusteeUserId",
			PathArgs:     []any{"test-trustorOrgId", "test-trusteeUserId"},
		},
		{
			FuncName:     "deleteOrgauthorizationTrustorGroup",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/orgauthorization/trustors/test-trustorOrgId/groups/test-trustorGroupId",
			PathArgs:     []any{"test-trustorOrgId", "test-trustorGroupId"},
		},
		{
			FuncName:     "deleteOrgauthorizationTrustorUser",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/orgauthorization/trustors/test-trustorOrgId/users/test-trusteeUserId",
			PathArgs:     []any{"test-trustorOrgId", "test-trusteeUserId"},
		},
		{
			FuncName:     "getOrgauthorizationPairing",
			Method:       "GET",
			ExpectedPath: "/api/v2/orgauthorization/pairings/test-pairingId",
			PathArgs:     []any{"test-pairingId"},
		},
		{
			FuncName:     "getOrgauthorizationTrustee",
			Method:       "GET",
			ExpectedPath: "/api/v2/orgauthorization/trustees/test-trusteeOrgId",
			PathArgs:     []any{"test-trusteeOrgId"},
		},
		{
			FuncName:     "getOrgauthorizationTrusteeClonedusers",
			Method:       "GET",
			ExpectedPath: "/api/v2/orgauthorization/trustees/test-trusteeOrgId/clonedusers",
			PathArgs:     []any{"test-trusteeOrgId"},
		},
		{
			FuncName:     "getOrgauthorizationTrusteeGroup",
			Method:       "GET",
			ExpectedPath: "/api/v2/orgauthorization/trustees/test-trusteeOrgId/groups/test-trusteeGroupId",
			PathArgs:     []any{"test-trusteeOrgId", "test-trusteeGroupId"},
		},
		{
			FuncName:     "getOrgauthorizationTrusteeGroupRoles",
			Method:       "GET",
			ExpectedPath: "/api/v2/orgauthorization/trustees/test-trusteeOrgId/groups/test-trusteeGroupId/roles",
			PathArgs:     []any{"test-trusteeOrgId", "test-trusteeGroupId"},
		},
		{
			FuncName:     "getOrgauthorizationTrusteeGroups",
			Method:       "GET",
			ExpectedPath: "/api/v2/orgauthorization/trustees/test-trusteeOrgId/groups",
			PathArgs:     []any{"test-trusteeOrgId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
			},
		},
		{
			FuncName:     "getOrgauthorizationTrusteeGroupsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/orgauthorization/trustees/test-trusteeOrgId/groups",
			PathArgs:     []any{"test-trusteeOrgId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getOrgauthorizationTrusteeUser",
			Method:       "GET",
			ExpectedPath: "/api/v2/orgauthorization/trustees/test-trusteeOrgId/users/test-trusteeUserId",
			PathArgs:     []any{"test-trusteeOrgId", "test-trusteeUserId"},
		},
		{
			FuncName:     "getOrgauthorizationTrusteeUserRoles",
			Method:       "GET",
			ExpectedPath: "/api/v2/orgauthorization/trustees/test-trusteeOrgId/users/test-trusteeUserId/roles",
			PathArgs:     []any{"test-trusteeOrgId", "test-trusteeUserId"},
		},
		{
			FuncName:     "getOrgauthorizationTrusteeUsers",
			Method:       "GET",
			ExpectedPath: "/api/v2/orgauthorization/trustees/test-trusteeOrgId/users",
			PathArgs:     []any{"test-trusteeOrgId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
			},
		},
		{
			FuncName:     "getOrgauthorizationTrusteeUsersAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/orgauthorization/trustees/test-trusteeOrgId/users",
			PathArgs:     []any{"test-trusteeOrgId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getOrgauthorizationTrustees",
			Method:       "GET",
			ExpectedPath: "/api/v2/orgauthorization/trustees",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
			},
		},
		{
			FuncName:     "getOrgauthorizationTrusteesAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/orgauthorization/trustees",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getOrgauthorizationTrusteesCare",
			Method:       "GET",
			ExpectedPath: "/api/v2/orgauthorization/trustees/care",
		},
		{
			FuncName:     "getOrgauthorizationTrusteesDefault",
			Method:       "GET",
			ExpectedPath: "/api/v2/orgauthorization/trustees/default",
		},
		{
			FuncName:     "getOrgauthorizationTrustor",
			Method:       "GET",
			ExpectedPath: "/api/v2/orgauthorization/trustors/test-trustorOrgId",
			PathArgs:     []any{"test-trustorOrgId"},
		},
		{
			FuncName:     "getOrgauthorizationTrustorCloneduser",
			Method:       "GET",
			ExpectedPath: "/api/v2/orgauthorization/trustors/test-trustorOrgId/clonedusers/test-trusteeUserId",
			PathArgs:     []any{"test-trustorOrgId", "test-trusteeUserId"},
		},
		{
			FuncName:     "getOrgauthorizationTrustorClonedusers",
			Method:       "GET",
			ExpectedPath: "/api/v2/orgauthorization/trustors/test-trustorOrgId/clonedusers",
			PathArgs:     []any{"test-trustorOrgId"},
		},
		{
			FuncName:     "getOrgauthorizationTrustorGroup",
			Method:       "GET",
			ExpectedPath: "/api/v2/orgauthorization/trustors/test-trustorOrgId/groups/test-trustorGroupId",
			PathArgs:     []any{"test-trustorOrgId", "test-trustorGroupId"},
		},
		{
			FuncName:     "getOrgauthorizationTrustorGroups",
			Method:       "GET",
			ExpectedPath: "/api/v2/orgauthorization/trustors/test-trustorOrgId/groups",
			PathArgs:     []any{"test-trustorOrgId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
			},
		},
		{
			FuncName:     "getOrgauthorizationTrustorGroupsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/orgauthorization/trustors/test-trustorOrgId/groups",
			PathArgs:     []any{"test-trustorOrgId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getOrgauthorizationTrustorUser",
			Method:       "GET",
			ExpectedPath: "/api/v2/orgauthorization/trustors/test-trustorOrgId/users/test-trusteeUserId",
			PathArgs:     []any{"test-trustorOrgId", "test-trusteeUserId"},
		},
		{
			FuncName:     "getOrgauthorizationTrustorUsers",
			Method:       "GET",
			ExpectedPath: "/api/v2/orgauthorization/trustors/test-trustorOrgId/users",
			PathArgs:     []any{"test-trustorOrgId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
			},
		},
		{
			FuncName:     "getOrgauthorizationTrustorUsersAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/orgauthorization/trustors/test-trustorOrgId/users",
			PathArgs:     []any{"test-trustorOrgId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getOrgauthorizationTrustors",
			Method:       "GET",
			ExpectedPath: "/api/v2/orgauthorization/trustors",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
			},
		},
		{
			FuncName:     "getOrgauthorizationTrustorsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/orgauthorization/trustors",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "postOrgauthorizationPairings",
			Method:       "POST",
			ExpectedPath: "/api/v2/orgauthorization/pairings",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postOrgauthorizationTrusteeGroups",
			Method:       "POST",
			ExpectedPath: "/api/v2/orgauthorization/trustees/test-trusteeOrgId/groups",
			PathArgs:     []any{"test-trusteeOrgId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postOrgauthorizationTrusteeUsers",
			Method:       "POST",
			ExpectedPath: "/api/v2/orgauthorization/trustees/test-trusteeOrgId/users",
			PathArgs:     []any{"test-trusteeOrgId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postOrgauthorizationTrustees",
			Method:       "POST",
			ExpectedPath: "/api/v2/orgauthorization/trustees",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postOrgauthorizationTrusteesAudits",
			Method:       "POST",
			ExpectedPath: "/api/v2/orgauthorization/trustees/audits",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "sortBy", WireName: "sortBy", Value: "test-sortBy", Expected: []string{"test-sortBy"}},
				{JSName: "sortOrder", WireName: "sortOrder", Value: "test-sortOrder", Expected: []string{"test-sortOrder"}},
			},
		},
		{
			FuncName:     "postOrgauthorizationTrusteesCare",
			Method:       "POST",
			ExpectedPath: "/api/v2/orgauthorization/trustees/care",
			OptQuery: []sdktest.QueryArg{
				{JSName: "assignDefaultRole", WireName: "assignDefaultRole", Value: true, Expected: []string{"true"}},
				{JSName: "autoExpire", WireName: "autoExpire", Value: true, Expected: []string{"true"}},
				{JSName: "assignFullAccess", WireName: "assignFullAccess", Value: true, Expected: []string{"true"}},
				{JSName: "allowTrustedUserAccess", WireName: "allowTrustedUserAccess", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "postOrgauthorizationTrusteesDefault",
			Method:       "POST",
			ExpectedPath: "/api/v2/orgauthorization/trustees/default",
			OptQuery: []sdktest.QueryArg{
				{JSName: "assignDefaultRole", WireName: "assignDefaultRole", Value: true, Expected: []string{"true"}},
				{JSName: "autoExpire", WireName: "autoExpire", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "postOrgauthorizationTrustorAudits",
			Method:       "POST",
			ExpectedPath: "/api/v2/orgauthorization/trustor/audits",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "sortBy", WireName: "sortBy", Value: "test-sortBy", Expected: []string{"test-sortBy"}},
				{JSName: "sortOrder", WireName: "sortOrder", Value: "test-sortOrder", Expected: []string{"test-sortOrder"}},
			},
		},
		{
			FuncName:     "putOrgauthorizationTrustee",
			Method:       "PUT",
			ExpectedPath: "/api/v2/orgauthorization/trustees/test-trusteeOrgId",
			PathArgs:     []any{"test-trusteeOrgId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putOrgauthorizationTrusteeGroupRoledivisions",
			Method:       "PUT",
			ExpectedPath: "/api/v2/orgauthorization/trustees/test-trusteeOrgId/groups/test-trusteeGroupId/roledivisions",
			PathArgs:     []any{"test-trusteeOrgId", "test-trusteeGroupId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putOrgauthorizationTrusteeGroupRoles",
			Method:       "PUT",
			ExpectedPath: "/api/v2/orgauthorization/trustees/test-trusteeOrgId/groups/test-trusteeGroupId/roles",
			PathArgs:     []any{"test-trusteeOrgId", "test-trusteeGroupId"},
			HasBody:      true,
			Body:         []string{"item-1", "item-2"},
		},
		{
			FuncName:     "putOrgauthorizationTrusteeUserRoledivisions",
			Method:       "PUT",
			ExpectedPath: "/api/v2/orgauthorization/trustees/test-trusteeOrgId/users/test-trusteeUserId/roledivisions",
			PathArgs:     []any{"test-trusteeOrgId", "test-trusteeUserId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putOrgauthorizationTrusteeUserRoles",
			Method:       "PUT",
			ExpectedPath: "/api/v2/orgauthorization/trustees/test-trusteeOrgId/users/test-trusteeUserId/roles",
			PathArgs:     []any{"test-trusteeOrgId", "test-trusteeUserId"},
			HasBody:      true,
			Body:         []string{"item-1", "item-2"},
		},
		{
			FuncName:     "putOrgauthorizationTrustorCloneduser",
			Method:       "PUT",
			ExpectedPath: "/api/v2/orgauthorization/trustors/test-trustorOrgId/clonedusers/test-trusteeUserId",
			PathArgs:     []any{"test-trustorOrgId", "test-trusteeUserId"},
		},
		{
			FuncName:     "putOrgauthorizationTrustorGroup",
			Method:       "PUT",
			ExpectedPath: "/api/v2/orgauthorization/trustors/test-trustorOrgId/groups/test-trustorGroupId",
			PathArgs:     []any{"test-trustorOrgId", "test-trustorGroupId"},
		},
		{
			FuncName:     "putOrgauthorizationTrustorUser",
			Method:       "PUT",
			ExpectedPath: "/api/v2/orgauthorization/trustors/test-trustorOrgId/users/test-trusteeUserId",
			PathArgs:     []any{"test-trustorOrgId", "test-trusteeUserId"},
		},
	}
	sdktest.RunModuleTests(t, "organization-authorization.js", cases)
}
