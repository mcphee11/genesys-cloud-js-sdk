package scim_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestScimEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteScimUser",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/scim/users/test-userId",
			PathArgs:     []any{"test-userId"},
			OptHeaders: []sdktest.HeaderArg{
				{JSName: "ifMatch", WireName: "If-Match", Value: "test-ifMatch"},
			},
		},
		{
			FuncName:     "deleteScimV2User",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/scim/v2/users/test-userId",
			PathArgs:     []any{"test-userId"},
			OptHeaders: []sdktest.HeaderArg{
				{JSName: "ifMatch", WireName: "If-Match", Value: "test-ifMatch"},
			},
		},
		{
			FuncName:     "getScimGroup",
			Method:       "GET",
			ExpectedPath: "/api/v2/scim/groups/test-groupId",
			PathArgs:     []any{"test-groupId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "attributes", WireName: "attributes", Value: []string{"attributes-1", "attributes-2"}, Expected: []string{"attributes-1", "attributes-2"}},
				{JSName: "excludedAttributes", WireName: "excludedAttributes", Value: []string{"excludedAttributes-1", "excludedAttributes-2"}, Expected: []string{"excludedAttributes-1", "excludedAttributes-2"}},
			},
			OptHeaders: []sdktest.HeaderArg{
				{JSName: "ifNoneMatch", WireName: "If-None-Match", Value: "test-ifNoneMatch"},
			},
		},
		{
			FuncName:     "getScimGroups",
			Method:       "GET",
			ExpectedPath: "/api/v2/scim/groups",
			OptQuery: []sdktest.QueryArg{
				{JSName: "attributes", WireName: "attributes", Value: []string{"attributes-1", "attributes-2"}, Expected: []string{"attributes-1", "attributes-2"}},
				{JSName: "excludedAttributes", WireName: "excludedAttributes", Value: []string{"excludedAttributes-1", "excludedAttributes-2"}, Expected: []string{"excludedAttributes-1", "excludedAttributes-2"}},
				{JSName: "startIndex", WireName: "startIndex", Value: 42, Expected: []string{"42"}},
				{JSName: "count", WireName: "count", Value: 42, Expected: []string{"42"}},
				{JSName: "filter", WireName: "filter", Value: "test-filter", Expected: []string{"test-filter"}},
			},
		},
		{
			FuncName:     "getScimResourcetype",
			Method:       "GET",
			ExpectedPath: "/api/v2/scim/resourcetypes/test-resourceType",
			PathArgs:     []any{"test-resourceType"},
		},
		{
			FuncName:     "getScimResourcetypes",
			Method:       "GET",
			ExpectedPath: "/api/v2/scim/resourcetypes",
		},
		{
			FuncName:     "getScimSchema",
			Method:       "GET",
			ExpectedPath: "/api/v2/scim/schemas/test-schemaId",
			PathArgs:     []any{"test-schemaId"},
		},
		{
			FuncName:     "getScimSchemas",
			Method:       "GET",
			ExpectedPath: "/api/v2/scim/schemas",
			OptQuery: []sdktest.QueryArg{
				{JSName: "filter", WireName: "filter", Value: "test-filter", Expected: []string{"test-filter"}},
			},
		},
		{
			FuncName:     "getScimServiceproviderconfig",
			Method:       "GET",
			ExpectedPath: "/api/v2/scim/serviceproviderconfig",
			OptHeaders: []sdktest.HeaderArg{
				{JSName: "ifNoneMatch", WireName: "If-None-Match", Value: "test-ifNoneMatch"},
			},
		},
		{
			FuncName:     "getScimUser",
			Method:       "GET",
			ExpectedPath: "/api/v2/scim/users/test-userId",
			PathArgs:     []any{"test-userId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "attributes", WireName: "attributes", Value: []string{"attributes-1", "attributes-2"}, Expected: []string{"attributes-1", "attributes-2"}},
				{JSName: "excludedAttributes", WireName: "excludedAttributes", Value: []string{"excludedAttributes-1", "excludedAttributes-2"}, Expected: []string{"excludedAttributes-1", "excludedAttributes-2"}},
			},
			OptHeaders: []sdktest.HeaderArg{
				{JSName: "ifNoneMatch", WireName: "If-None-Match", Value: "test-ifNoneMatch"},
			},
		},
		{
			FuncName:     "getScimUsers",
			Method:       "GET",
			ExpectedPath: "/api/v2/scim/users",
			OptQuery: []sdktest.QueryArg{
				{JSName: "attributes", WireName: "attributes", Value: []string{"attributes-1", "attributes-2"}, Expected: []string{"attributes-1", "attributes-2"}},
				{JSName: "excludedAttributes", WireName: "excludedAttributes", Value: []string{"excludedAttributes-1", "excludedAttributes-2"}, Expected: []string{"excludedAttributes-1", "excludedAttributes-2"}},
				{JSName: "startIndex", WireName: "startIndex", Value: 42, Expected: []string{"42"}},
				{JSName: "count", WireName: "count", Value: 42, Expected: []string{"42"}},
				{JSName: "filter", WireName: "filter", Value: "test-filter", Expected: []string{"test-filter"}},
			},
		},
		{
			FuncName:     "getScimV2Group",
			Method:       "GET",
			ExpectedPath: "/api/v2/scim/v2/groups/test-groupId",
			PathArgs:     []any{"test-groupId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "attributes", WireName: "attributes", Value: []string{"attributes-1", "attributes-2"}, Expected: []string{"attributes-1", "attributes-2"}},
				{JSName: "excludedAttributes", WireName: "excludedAttributes", Value: []string{"excludedAttributes-1", "excludedAttributes-2"}, Expected: []string{"excludedAttributes-1", "excludedAttributes-2"}},
			},
			OptHeaders: []sdktest.HeaderArg{
				{JSName: "ifNoneMatch", WireName: "If-None-Match", Value: "test-ifNoneMatch"},
			},
		},
		{
			FuncName:     "getScimV2Groups",
			Method:       "GET",
			ExpectedPath: "/api/v2/scim/v2/groups",
			ReqQueryArgs: []sdktest.QueryArg{
				{JSName: "filter", WireName: "filter", Value: "test-filter", Expected: []string{"test-filter"}},
			},
			OptQuery: []sdktest.QueryArg{
				{JSName: "attributes", WireName: "attributes", Value: []string{"attributes-1", "attributes-2"}, Expected: []string{"attributes-1", "attributes-2"}},
				{JSName: "excludedAttributes", WireName: "excludedAttributes", Value: []string{"excludedAttributes-1", "excludedAttributes-2"}, Expected: []string{"excludedAttributes-1", "excludedAttributes-2"}},
				{JSName: "startIndex", WireName: "startIndex", Value: 42, Expected: []string{"42"}},
				{JSName: "count", WireName: "count", Value: 42, Expected: []string{"42"}},
			},
		},
		{
			FuncName:     "getScimV2Resourcetype",
			Method:       "GET",
			ExpectedPath: "/api/v2/scim/v2/resourcetypes/test-resourceType",
			PathArgs:     []any{"test-resourceType"},
		},
		{
			FuncName:     "getScimV2Resourcetypes",
			Method:       "GET",
			ExpectedPath: "/api/v2/scim/v2/resourcetypes",
		},
		{
			FuncName:     "getScimV2Schema",
			Method:       "GET",
			ExpectedPath: "/api/v2/scim/v2/schemas/test-schemaId",
			PathArgs:     []any{"test-schemaId"},
		},
		{
			FuncName:     "getScimV2Schemas",
			Method:       "GET",
			ExpectedPath: "/api/v2/scim/v2/schemas",
			OptQuery: []sdktest.QueryArg{
				{JSName: "filter", WireName: "filter", Value: "test-filter", Expected: []string{"test-filter"}},
			},
		},
		{
			FuncName:     "getScimV2Serviceproviderconfig",
			Method:       "GET",
			ExpectedPath: "/api/v2/scim/v2/serviceproviderconfig",
			OptHeaders: []sdktest.HeaderArg{
				{JSName: "ifNoneMatch", WireName: "If-None-Match", Value: "test-ifNoneMatch"},
			},
		},
		{
			FuncName:     "getScimV2User",
			Method:       "GET",
			ExpectedPath: "/api/v2/scim/v2/users/test-userId",
			PathArgs:     []any{"test-userId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "attributes", WireName: "attributes", Value: []string{"attributes-1", "attributes-2"}, Expected: []string{"attributes-1", "attributes-2"}},
				{JSName: "excludedAttributes", WireName: "excludedAttributes", Value: []string{"excludedAttributes-1", "excludedAttributes-2"}, Expected: []string{"excludedAttributes-1", "excludedAttributes-2"}},
			},
			OptHeaders: []sdktest.HeaderArg{
				{JSName: "ifNoneMatch", WireName: "If-None-Match", Value: "test-ifNoneMatch"},
			},
		},
		{
			FuncName:     "getScimV2Users",
			Method:       "GET",
			ExpectedPath: "/api/v2/scim/v2/users",
			OptQuery: []sdktest.QueryArg{
				{JSName: "attributes", WireName: "attributes", Value: []string{"attributes-1", "attributes-2"}, Expected: []string{"attributes-1", "attributes-2"}},
				{JSName: "excludedAttributes", WireName: "excludedAttributes", Value: []string{"excludedAttributes-1", "excludedAttributes-2"}, Expected: []string{"excludedAttributes-1", "excludedAttributes-2"}},
				{JSName: "startIndex", WireName: "startIndex", Value: 42, Expected: []string{"42"}},
				{JSName: "count", WireName: "count", Value: 42, Expected: []string{"42"}},
				{JSName: "filter", WireName: "filter", Value: "test-filter", Expected: []string{"test-filter"}},
			},
		},
		{
			FuncName:     "patchScimGroup",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/scim/groups/test-groupId",
			PathArgs:     []any{"test-groupId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "attributes", WireName: "attributes", Value: []string{"attributes-1", "attributes-2"}, Expected: []string{"attributes-1", "attributes-2"}},
				{JSName: "excludedAttributes", WireName: "excludedAttributes", Value: []string{"excludedAttributes-1", "excludedAttributes-2"}, Expected: []string{"excludedAttributes-1", "excludedAttributes-2"}},
			},
			OptHeaders: []sdktest.HeaderArg{
				{JSName: "ifMatch", WireName: "If-Match", Value: "test-ifMatch"},
			},
		},
		{
			FuncName:     "patchScimUser",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/scim/users/test-userId",
			PathArgs:     []any{"test-userId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
			OptHeaders: []sdktest.HeaderArg{
				{JSName: "ifMatch", WireName: "If-Match", Value: "test-ifMatch"},
			},
		},
		{
			FuncName:     "patchScimV2Group",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/scim/v2/groups/test-groupId",
			PathArgs:     []any{"test-groupId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "attributes", WireName: "attributes", Value: []string{"attributes-1", "attributes-2"}, Expected: []string{"attributes-1", "attributes-2"}},
				{JSName: "excludedAttributes", WireName: "excludedAttributes", Value: []string{"excludedAttributes-1", "excludedAttributes-2"}, Expected: []string{"excludedAttributes-1", "excludedAttributes-2"}},
			},
			OptHeaders: []sdktest.HeaderArg{
				{JSName: "ifMatch", WireName: "If-Match", Value: "test-ifMatch"},
			},
		},
		{
			FuncName:     "patchScimV2User",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/scim/v2/users/test-userId",
			PathArgs:     []any{"test-userId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
			OptHeaders: []sdktest.HeaderArg{
				{JSName: "ifMatch", WireName: "If-Match", Value: "test-ifMatch"},
			},
		},
		{
			FuncName:     "postScimUsers",
			Method:       "POST",
			ExpectedPath: "/api/v2/scim/users",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postScimV2Users",
			Method:       "POST",
			ExpectedPath: "/api/v2/scim/v2/users",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putScimGroup",
			Method:       "PUT",
			ExpectedPath: "/api/v2/scim/groups/test-groupId",
			PathArgs:     []any{"test-groupId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
			OptHeaders: []sdktest.HeaderArg{
				{JSName: "ifMatch", WireName: "If-Match", Value: "test-ifMatch"},
			},
		},
		{
			FuncName:     "putScimUser",
			Method:       "PUT",
			ExpectedPath: "/api/v2/scim/users/test-userId",
			PathArgs:     []any{"test-userId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
			OptHeaders: []sdktest.HeaderArg{
				{JSName: "ifMatch", WireName: "If-Match", Value: "test-ifMatch"},
			},
		},
		{
			FuncName:     "putScimV2Group",
			Method:       "PUT",
			ExpectedPath: "/api/v2/scim/v2/groups/test-groupId",
			PathArgs:     []any{"test-groupId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
			OptHeaders: []sdktest.HeaderArg{
				{JSName: "ifMatch", WireName: "If-Match", Value: "test-ifMatch"},
			},
		},
		{
			FuncName:     "putScimV2User",
			Method:       "PUT",
			ExpectedPath: "/api/v2/scim/v2/users/test-userId",
			PathArgs:     []any{"test-userId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
			OptHeaders: []sdktest.HeaderArg{
				{JSName: "ifMatch", WireName: "If-Match", Value: "test-ifMatch"},
			},
		},
	}
	sdktest.RunModuleTests(t, "scim.js", cases)
}
