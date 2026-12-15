package content_management_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestContentManagementEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteContentmanagementDocument",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/contentmanagement/documents/test-documentId",
			PathArgs:     []any{"test-documentId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "override", WireName: "override", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "deleteContentmanagementShare",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/contentmanagement/shares/test-shareId",
			PathArgs:     []any{"test-shareId"},
		},
		{
			FuncName:     "deleteContentmanagementStatusStatusId",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/contentmanagement/status/test-statusId",
			PathArgs:     []any{"test-statusId"},
		},
		{
			FuncName:     "deleteContentmanagementWorkspace",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/contentmanagement/workspaces/test-workspaceId",
			PathArgs:     []any{"test-workspaceId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "moveChildrenToWorkspaceId", WireName: "moveChildrenToWorkspaceId", Value: "test-moveChildrenToWorkspaceId", Expected: []string{"test-moveChildrenToWorkspaceId"}},
			},
		},
		{
			FuncName:     "deleteContentmanagementWorkspaceMember",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/contentmanagement/workspaces/test-workspaceId/members/test-memberId",
			PathArgs:     []any{"test-workspaceId", "test-memberId"},
		},
		{
			FuncName:     "deleteContentmanagementWorkspaceTagvalue",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/contentmanagement/workspaces/test-workspaceId/tagvalues/test-tagId",
			PathArgs:     []any{"test-workspaceId", "test-tagId"},
		},
		{
			FuncName:     "getContentmanagementDocument",
			Method:       "GET",
			ExpectedPath: "/api/v2/contentmanagement/documents/test-documentId",
			PathArgs:     []any{"test-documentId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
			},
		},
		{
			FuncName:     "getContentmanagementDocumentContent",
			Method:       "GET",
			ExpectedPath: "/api/v2/contentmanagement/documents/test-documentId/content",
			PathArgs:     []any{"test-documentId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "disposition", WireName: "disposition", Value: "test-disposition", Expected: []string{"test-disposition"}},
				{JSName: "contentType", WireName: "contentType", Value: "test-contentType", Expected: []string{"test-contentType"}},
			},
		},
		{
			FuncName:     "getContentmanagementDocuments",
			Method:       "GET",
			ExpectedPath: "/api/v2/contentmanagement/documents",
			ReqQueryArgs: []sdktest.QueryArg{
				{JSName: "workspaceId", WireName: "workspaceId", Value: "test-workspaceId", Expected: []string{"test-workspaceId"}},
			},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
				{JSName: "name", WireName: "name", Value: "test-name", Expected: []string{"test-name"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "sortBy", WireName: "sortBy", Value: "test-sortBy", Expected: []string{"test-sortBy"}},
				{JSName: "sortOrder", WireName: "sortOrder", Value: "test-sortOrder", Expected: []string{"test-sortOrder"}},
			},
		},
		{
			FuncName:     "getContentmanagementDocumentsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/contentmanagement/documents",
			ReqQueryArgs: []sdktest.QueryArg{
				{JSName: "workspaceId", WireName: "workspaceId", Value: "test-workspaceId", Expected: []string{"test-workspaceId"}},
			},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
				{JSName: "name", WireName: "name", Value: "test-name", Expected: []string{"test-name"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "sortBy", WireName: "sortBy", Value: "test-sortBy", Expected: []string{"test-sortBy"}},
				{JSName: "sortOrder", WireName: "sortOrder", Value: "test-sortOrder", Expected: []string{"test-sortOrder"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getContentmanagementQuery",
			Method:       "GET",
			ExpectedPath: "/api/v2/contentmanagement/query",
			ReqQueryArgs: []sdktest.QueryArg{
				{JSName: "queryPhrase", WireName: "queryPhrase", Value: "test-queryPhrase", Expected: []string{"test-queryPhrase"}},
			},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "sortBy", WireName: "sortBy", Value: "test-sortBy", Expected: []string{"test-sortBy"}},
				{JSName: "sortOrder", WireName: "sortOrder", Value: "test-sortOrder", Expected: []string{"test-sortOrder"}},
			},
		},
		{
			FuncName:     "getContentmanagementSecurityprofile",
			Method:       "GET",
			ExpectedPath: "/api/v2/contentmanagement/securityprofiles/test-securityProfileId",
			PathArgs:     []any{"test-securityProfileId"},
		},
		{
			FuncName:     "getContentmanagementSecurityprofiles",
			Method:       "GET",
			ExpectedPath: "/api/v2/contentmanagement/securityprofiles",
		},
		{
			FuncName:     "getContentmanagementShare",
			Method:       "GET",
			ExpectedPath: "/api/v2/contentmanagement/shares/test-shareId",
			PathArgs:     []any{"test-shareId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
			},
		},
		{
			FuncName:     "getContentmanagementSharedSharedId",
			Method:       "GET",
			ExpectedPath: "/api/v2/contentmanagement/shared/test-sharedId",
			PathArgs:     []any{"test-sharedId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "disposition", WireName: "disposition", Value: "test-disposition", Expected: []string{"test-disposition"}},
				{JSName: "contentType", WireName: "contentType", Value: "test-contentType", Expected: []string{"test-contentType"}},
				{JSName: "expand", WireName: "expand", Value: "test-expand", Expected: []string{"test-expand"}},
			},
		},
		{
			FuncName:     "getContentmanagementShares",
			Method:       "GET",
			ExpectedPath: "/api/v2/contentmanagement/shares",
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
				{JSName: "entityId", WireName: "entityId", Value: "test-entityId", Expected: []string{"test-entityId"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
			},
		},
		{
			FuncName:     "getContentmanagementSharesAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/contentmanagement/shares",
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
				{JSName: "entityId", WireName: "entityId", Value: "test-entityId", Expected: []string{"test-entityId"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getContentmanagementStatus",
			Method:       "GET",
			ExpectedPath: "/api/v2/contentmanagement/status",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
			},
		},
		{
			FuncName:     "getContentmanagementStatusAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/contentmanagement/status",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getContentmanagementStatusStatusId",
			Method:       "GET",
			ExpectedPath: "/api/v2/contentmanagement/status/test-statusId",
			PathArgs:     []any{"test-statusId"},
		},
		{
			FuncName:     "getContentmanagementUsage",
			Method:       "GET",
			ExpectedPath: "/api/v2/contentmanagement/usage",
		},
		{
			FuncName:     "getContentmanagementWorkspace",
			Method:       "GET",
			ExpectedPath: "/api/v2/contentmanagement/workspaces/test-workspaceId",
			PathArgs:     []any{"test-workspaceId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
			},
		},
		{
			FuncName:     "getContentmanagementWorkspaceDocuments",
			Method:       "GET",
			ExpectedPath: "/api/v2/contentmanagement/workspaces/test-workspaceId/documents",
			PathArgs:     []any{"test-workspaceId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "sortBy", WireName: "sortBy", Value: "test-sortBy", Expected: []string{"test-sortBy"}},
				{JSName: "sortOrder", WireName: "sortOrder", Value: "test-sortOrder", Expected: []string{"test-sortOrder"}},
			},
		},
		{
			FuncName:     "getContentmanagementWorkspaceDocumentsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/contentmanagement/workspaces/test-workspaceId/documents",
			PathArgs:     []any{"test-workspaceId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "sortBy", WireName: "sortBy", Value: "test-sortBy", Expected: []string{"test-sortBy"}},
				{JSName: "sortOrder", WireName: "sortOrder", Value: "test-sortOrder", Expected: []string{"test-sortOrder"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getContentmanagementWorkspaceMember",
			Method:       "GET",
			ExpectedPath: "/api/v2/contentmanagement/workspaces/test-workspaceId/members/test-memberId",
			PathArgs:     []any{"test-workspaceId", "test-memberId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
			},
		},
		{
			FuncName:     "getContentmanagementWorkspaceMembers",
			Method:       "GET",
			ExpectedPath: "/api/v2/contentmanagement/workspaces/test-workspaceId/members",
			PathArgs:     []any{"test-workspaceId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
			},
		},
		{
			FuncName:     "getContentmanagementWorkspaceMembersAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/contentmanagement/workspaces/test-workspaceId/members",
			PathArgs:     []any{"test-workspaceId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getContentmanagementWorkspaceTagvalue",
			Method:       "GET",
			ExpectedPath: "/api/v2/contentmanagement/workspaces/test-workspaceId/tagvalues/test-tagId",
			PathArgs:     []any{"test-workspaceId", "test-tagId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
			},
		},
		{
			FuncName:     "getContentmanagementWorkspaceTagvalues",
			Method:       "GET",
			ExpectedPath: "/api/v2/contentmanagement/workspaces/test-workspaceId/tagvalues",
			PathArgs:     []any{"test-workspaceId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
				{JSName: "value", WireName: "value", Value: "test-value", Expected: []string{"test-value"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
			},
		},
		{
			FuncName:     "getContentmanagementWorkspaceTagvaluesAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/contentmanagement/workspaces/test-workspaceId/tagvalues",
			PathArgs:     []any{"test-workspaceId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
				{JSName: "value", WireName: "value", Value: "test-value", Expected: []string{"test-value"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getContentmanagementWorkspaces",
			Method:       "GET",
			ExpectedPath: "/api/v2/contentmanagement/workspaces",
			OptQuery: []sdktest.QueryArg{
				{JSName: "access", WireName: "access", Value: []string{"access-1", "access-2"}, Expected: []string{"access-1", "access-2"}},
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
			},
		},
		{
			FuncName:     "getContentmanagementWorkspacesAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/contentmanagement/workspaces",
			OptQuery: []sdktest.QueryArg{
				{JSName: "access", WireName: "access", Value: []string{"access-1", "access-2"}, Expected: []string{"access-1", "access-2"}},
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "postContentmanagementDocument",
			Method:       "POST",
			ExpectedPath: "/api/v2/contentmanagement/documents/test-documentId",
			PathArgs:     []any{"test-documentId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: "test-expand", Expected: []string{"test-expand"}},
				{JSName: "override", WireName: "override", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "postContentmanagementDocumentContent",
			Method:       "POST",
			ExpectedPath: "/api/v2/contentmanagement/documents/test-documentId/content",
			PathArgs:     []any{"test-documentId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "override", WireName: "override", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "postContentmanagementDocuments",
			Method:       "POST",
			ExpectedPath: "/api/v2/contentmanagement/documents",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "copySource", WireName: "copySource", Value: "test-copySource", Expected: []string{"test-copySource"}},
				{JSName: "moveSource", WireName: "moveSource", Value: "test-moveSource", Expected: []string{"test-moveSource"}},
				{JSName: "override", WireName: "override", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "postContentmanagementQuery",
			Method:       "POST",
			ExpectedPath: "/api/v2/contentmanagement/query",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: "test-expand", Expected: []string{"test-expand"}},
			},
		},
		{
			FuncName:     "postContentmanagementShares",
			Method:       "POST",
			ExpectedPath: "/api/v2/contentmanagement/shares",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postContentmanagementWorkspaceTagvalues",
			Method:       "POST",
			ExpectedPath: "/api/v2/contentmanagement/workspaces/test-workspaceId/tagvalues",
			PathArgs:     []any{"test-workspaceId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postContentmanagementWorkspaceTagvaluesQuery",
			Method:       "POST",
			ExpectedPath: "/api/v2/contentmanagement/workspaces/test-workspaceId/tagvalues/query",
			PathArgs:     []any{"test-workspaceId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
			},
		},
		{
			FuncName:     "postContentmanagementWorkspaces",
			Method:       "POST",
			ExpectedPath: "/api/v2/contentmanagement/workspaces",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putContentmanagementWorkspace",
			Method:       "PUT",
			ExpectedPath: "/api/v2/contentmanagement/workspaces/test-workspaceId",
			PathArgs:     []any{"test-workspaceId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putContentmanagementWorkspaceMember",
			Method:       "PUT",
			ExpectedPath: "/api/v2/contentmanagement/workspaces/test-workspaceId/members/test-memberId",
			PathArgs:     []any{"test-workspaceId", "test-memberId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putContentmanagementWorkspaceTagvalue",
			Method:       "PUT",
			ExpectedPath: "/api/v2/contentmanagement/workspaces/test-workspaceId/tagvalues/test-tagId",
			PathArgs:     []any{"test-workspaceId", "test-tagId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "content-management.js", cases)
}
