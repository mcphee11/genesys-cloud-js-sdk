package geolocation_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestGeolocationEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "getGeolocationsSettings",
			Method:       "GET",
			ExpectedPath: "/api/v2/geolocations/settings",
		},
		{
			FuncName:     "getUserGeolocation",
			Method:       "GET",
			ExpectedPath: "/api/v2/users/test-userId/geolocations/test-clientId",
			PathArgs:     []any{"test-userId", "test-clientId"},
		},
		{
			FuncName:     "patchGeolocationsSettings",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/geolocations/settings",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "patchUserGeolocation",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/users/test-userId/geolocations/test-clientId",
			PathArgs:     []any{"test-userId", "test-clientId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "geolocation.js", cases)
}
