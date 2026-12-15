package alerting_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestAlertingEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteAlertingAlert",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/alerting/alerts/test-alertId",
			PathArgs:     []any{"test-alertId"},
		},
		{
			FuncName:     "deleteAlertingAlertsAll",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/alerting/alerts/all",
		},
		{
			FuncName:     "deleteAlertingRule",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/alerting/rules/test-ruleId",
			PathArgs:     []any{"test-ruleId"},
		},
		{
			FuncName:     "getAlertingAlert",
			Method:       "GET",
			ExpectedPath: "/api/v2/alerting/alerts/test-alertId",
			PathArgs:     []any{"test-alertId"},
		},
		{
			FuncName:     "getAlertingRule",
			Method:       "GET",
			ExpectedPath: "/api/v2/alerting/rules/test-ruleId",
			PathArgs:     []any{"test-ruleId"},
		},
		{
			FuncName:     "patchAlertingAlert",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/alerting/alerts/test-alertId",
			PathArgs:     []any{"test-alertId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "patchAlertingAlertsAll",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/alerting/alerts/all",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "patchAlertingAlertsBulk",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/alerting/alerts/bulk",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "patchAlertingRulesBulk",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/alerting/rules/bulk",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postAlertingAlertsQuery",
			Method:       "POST",
			ExpectedPath: "/api/v2/alerting/alerts/query",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postAlertingRules",
			Method:       "POST",
			ExpectedPath: "/api/v2/alerting/rules",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postAlertingRulesBulkRemove",
			Method:       "POST",
			ExpectedPath: "/api/v2/alerting/rules/bulk/remove",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postAlertingRulesQuery",
			Method:       "POST",
			ExpectedPath: "/api/v2/alerting/rules/query",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putAlertingAlert",
			Method:       "PUT",
			ExpectedPath: "/api/v2/alerting/alerts/test-alertId",
			PathArgs:     []any{"test-alertId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putAlertingRule",
			Method:       "PUT",
			ExpectedPath: "/api/v2/alerting/rules/test-ruleId",
			PathArgs:     []any{"test-ruleId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "alerting.js", cases)
}
