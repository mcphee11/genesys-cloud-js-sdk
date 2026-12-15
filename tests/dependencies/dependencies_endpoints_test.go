package dependencies_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestDependenciesEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "getDependenciesTypeEntityTypeIdEntityIdConnectionsRequiredby",
			Method:       "GET",
			ExpectedPath: "/api/v2/dependencies/type/test-entityType/id/test-entityId/connections/requiredby",
			PathArgs:     []any{"test-entityType", "test-entityId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: "test-pageSize", Expected: []string{"test-pageSize"}},
				{JSName: "beforeSourceType", WireName: "beforeSourceType", Value: "test-beforeSourceType", Expected: []string{"test-beforeSourceType"}},
				{JSName: "beforeSourceId", WireName: "beforeSourceId", Value: "test-beforeSourceId", Expected: []string{"test-beforeSourceId"}},
				{JSName: "afterSourceType", WireName: "afterSourceType", Value: "test-afterSourceType", Expected: []string{"test-afterSourceType"}},
				{JSName: "afterSourceId", WireName: "afterSourceId", Value: "test-afterSourceId", Expected: []string{"test-afterSourceId"}},
			},
		},
		{
			FuncName:     "getDependenciesTypeEntityTypeIdEntityIdConnectionsRequiredbycounts",
			Method:       "GET",
			ExpectedPath: "/api/v2/dependencies/type/test-entityType/id/test-entityId/connections/requiredbycounts",
			PathArgs:     []any{"test-entityType", "test-entityId"},
		},
		{
			FuncName:     "getDependenciesTypeEntityTypeIdEntityIdConnectionsRequires",
			Method:       "GET",
			ExpectedPath: "/api/v2/dependencies/type/test-entityType/id/test-entityId/connections/requires",
			PathArgs:     []any{"test-entityType", "test-entityId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: "test-pageSize", Expected: []string{"test-pageSize"}},
				{JSName: "beforeSourceType", WireName: "beforeSourceType", Value: "test-beforeSourceType", Expected: []string{"test-beforeSourceType"}},
				{JSName: "beforeSourceId", WireName: "beforeSourceId", Value: "test-beforeSourceId", Expected: []string{"test-beforeSourceId"}},
				{JSName: "afterSourceType", WireName: "afterSourceType", Value: "test-afterSourceType", Expected: []string{"test-afterSourceType"}},
				{JSName: "afterSourceId", WireName: "afterSourceId", Value: "test-afterSourceId", Expected: []string{"test-afterSourceId"}},
			},
		},
	}
	sdktest.RunModuleTests(t, "dependencies.js", cases)
}
