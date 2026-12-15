package infrastructure_as_code_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestInfrastructureAsCodeEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "getInfrastructureascodeAccelerator",
			Method:       "GET",
			ExpectedPath: "/api/v2/infrastructureascode/accelerators/test-acceleratorId",
			PathArgs:     []any{"test-acceleratorId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "preferredLanguage", WireName: "preferredLanguage", Value: "test-preferredLanguage", Expected: []string{"test-preferredLanguage"}},
			},
		},
		{
			FuncName:     "getInfrastructureascodeAccelerators",
			Method:       "GET",
			ExpectedPath: "/api/v2/infrastructureascode/accelerators",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "sortBy", WireName: "sortBy", Value: "test-sortBy", Expected: []string{"test-sortBy"}},
				{JSName: "sortOrder", WireName: "sortOrder", Value: "test-sortOrder", Expected: []string{"test-sortOrder"}},
				{JSName: "name", WireName: "name", Value: "test-name", Expected: []string{"test-name"}},
				{JSName: "description", WireName: "description", Value: "test-description", Expected: []string{"test-description"}},
				{JSName: "origin", WireName: "origin", Value: "test-origin", Expected: []string{"test-origin"}},
				{JSName: "type", WireName: "type", Value: "test-type", Expected: []string{"test-type"}},
				{JSName: "classification", WireName: "classification", Value: "test-classification", Expected: []string{"test-classification"}},
				{JSName: "tags", WireName: "tags", Value: "test-tags", Expected: []string{"test-tags"}},
			},
		},
		{
			FuncName:     "getInfrastructureascodeAcceleratorsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/infrastructureascode/accelerators",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "sortBy", WireName: "sortBy", Value: "test-sortBy", Expected: []string{"test-sortBy"}},
				{JSName: "sortOrder", WireName: "sortOrder", Value: "test-sortOrder", Expected: []string{"test-sortOrder"}},
				{JSName: "name", WireName: "name", Value: "test-name", Expected: []string{"test-name"}},
				{JSName: "description", WireName: "description", Value: "test-description", Expected: []string{"test-description"}},
				{JSName: "origin", WireName: "origin", Value: "test-origin", Expected: []string{"test-origin"}},
				{JSName: "type", WireName: "type", Value: "test-type", Expected: []string{"test-type"}},
				{JSName: "classification", WireName: "classification", Value: "test-classification", Expected: []string{"test-classification"}},
				{JSName: "tags", WireName: "tags", Value: "test-tags", Expected: []string{"test-tags"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getInfrastructureascodeJob",
			Method:       "GET",
			ExpectedPath: "/api/v2/infrastructureascode/jobs/test-jobId",
			PathArgs:     []any{"test-jobId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "details", WireName: "details", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "getInfrastructureascodeJobs",
			Method:       "GET",
			ExpectedPath: "/api/v2/infrastructureascode/jobs",
			OptQuery: []sdktest.QueryArg{
				{JSName: "maxResults", WireName: "maxResults", Value: 42, Expected: []string{"42"}},
				{JSName: "includeErrors", WireName: "includeErrors", Value: true, Expected: []string{"true"}},
				{JSName: "sortBy", WireName: "sortBy", Value: "test-sortBy", Expected: []string{"test-sortBy"}},
				{JSName: "sortOrder", WireName: "sortOrder", Value: "test-sortOrder", Expected: []string{"test-sortOrder"}},
				{JSName: "acceleratorId", WireName: "acceleratorId", Value: "test-acceleratorId", Expected: []string{"test-acceleratorId"}},
				{JSName: "submittedBy", WireName: "submittedBy", Value: "test-submittedBy", Expected: []string{"test-submittedBy"}},
				{JSName: "status", WireName: "status", Value: "test-status", Expected: []string{"test-status"}},
			},
		},
		{
			FuncName:     "postInfrastructureascodeJobs",
			Method:       "POST",
			ExpectedPath: "/api/v2/infrastructureascode/jobs",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "infrastructure-as-code.js", cases)
}
