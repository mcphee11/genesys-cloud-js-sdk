package billing_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestBillingEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "getBillingReportsBillableusage",
			Method:       "GET",
			ExpectedPath: "/api/v2/billing/reports/billableusage",
			ReqQueryArgs: []sdktest.QueryArg{
				{JSName: "startDate", WireName: "startDate", Value: "test-startDate", Expected: []string{"test-startDate"}},
				{JSName: "endDate", WireName: "endDate", Value: "test-endDate", Expected: []string{"test-endDate"}},
			},
		},
		{
			FuncName:     "getBillingTrusteebillingoverviewTrustorOrgId",
			Method:       "GET",
			ExpectedPath: "/api/v2/billing/trusteebillingoverview/test-trustorOrgId",
			PathArgs:     []any{"test-trustorOrgId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "billingPeriodIndex", WireName: "billingPeriodIndex", Value: 42, Expected: []string{"42"}},
			},
		},
		{
			FuncName:     "postBillingVendorusageOrganization",
			Method:       "POST",
			ExpectedPath: "/api/v2/billing/vendorusage/organizations/test-organizationId",
			PathArgs:     []any{"test-organizationId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "billing.js", cases)
}
