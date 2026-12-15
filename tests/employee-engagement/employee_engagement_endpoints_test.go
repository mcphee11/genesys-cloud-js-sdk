package employee_engagement_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestEmployeeEngagementEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteEmployeeengagementCelebration",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/employeeengagement/celebrations/test-celebrationId",
			PathArgs:     []any{"test-celebrationId"},
		},
		{
			FuncName:     "getEmployeeengagementCelebrations",
			Method:       "GET",
			ExpectedPath: "/api/v2/employeeengagement/celebrations",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
		},
		{
			FuncName:     "getEmployeeengagementCelebrationsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/employeeengagement/celebrations",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getEmployeeengagementRecognition",
			Method:       "GET",
			ExpectedPath: "/api/v2/employeeengagement/recognitions/test-recognitionId",
			PathArgs:     []any{"test-recognitionId"},
		},
		{
			FuncName:     "getEmployeeengagementRecognitions",
			Method:       "GET",
			ExpectedPath: "/api/v2/employeeengagement/recognitions",
			OptQuery: []sdktest.QueryArg{
				{JSName: "direction", WireName: "direction", Value: "test-direction", Expected: []string{"test-direction"}},
				{JSName: "recipient", WireName: "recipient", Value: "test-recipient", Expected: []string{"test-recipient"}},
				{JSName: "dateStart", WireName: "dateStart", Value: "test-dateStart", Expected: []string{"test-dateStart"}},
				{JSName: "dateEnd", WireName: "dateEnd", Value: "test-dateEnd", Expected: []string{"test-dateEnd"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
			},
		},
		{
			FuncName:     "getEmployeeengagementRecognitionsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/employeeengagement/recognitions",
			OptQuery: []sdktest.QueryArg{
				{JSName: "direction", WireName: "direction", Value: "test-direction", Expected: []string{"test-direction"}},
				{JSName: "recipient", WireName: "recipient", Value: "test-recipient", Expected: []string{"test-recipient"}},
				{JSName: "dateStart", WireName: "dateStart", Value: "test-dateStart", Expected: []string{"test-dateStart"}},
				{JSName: "dateEnd", WireName: "dateEnd", Value: "test-dateEnd", Expected: []string{"test-dateEnd"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "patchEmployeeengagementCelebration",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/employeeengagement/celebrations/test-celebrationId",
			PathArgs:     []any{"test-celebrationId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postEmployeeengagementRecognitions",
			Method:       "POST",
			ExpectedPath: "/api/v2/employeeengagement/recognitions",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "employee-engagement.js", cases)
}
