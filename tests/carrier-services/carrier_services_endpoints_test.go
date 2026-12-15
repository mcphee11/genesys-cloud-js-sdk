package carrier_services_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestCarrierServicesEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "getCarrierservicesIntegrationsEmergencylocationsMe",
			Method:       "GET",
			ExpectedPath: "/api/v2/carrierservices/integrations/emergencylocations/me",
			ReqQueryArgs: []sdktest.QueryArg{
				{JSName: "phoneNumber", WireName: "phoneNumber", Value: "test-phoneNumber", Expected: []string{"test-phoneNumber"}},
			},
		},
		{
			FuncName:     "postCarrierservicesIntegrationsEmergencylocationsMe",
			Method:       "POST",
			ExpectedPath: "/api/v2/carrierservices/integrations/emergencylocations/me",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "carrier-services.js", cases)
}
