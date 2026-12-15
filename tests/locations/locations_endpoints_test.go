package locations_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestLocationsEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteLocation",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/locations/test-locationId",
			PathArgs:     []any{"test-locationId"},
		},
		{
			FuncName:     "getLocation",
			Method:       "GET",
			ExpectedPath: "/api/v2/locations/test-locationId",
			PathArgs:     []any{"test-locationId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
			},
		},
		{
			FuncName:     "getLocationSublocations",
			Method:       "GET",
			ExpectedPath: "/api/v2/locations/test-locationId/sublocations",
			PathArgs:     []any{"test-locationId"},
		},
		{
			FuncName:     "getLocations",
			Method:       "GET",
			ExpectedPath: "/api/v2/locations",
			OptQuery: []sdktest.QueryArg{
				{JSName: "id", WireName: "id", Value: []string{"id-1", "id-2"}, Expected: []string{"id-1", "id-2"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "sortOrder", WireName: "sortOrder", Value: "test-sortOrder", Expected: []string{"test-sortOrder"}},
			},
		},
		{
			FuncName:     "getLocationsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/locations",
			OptQuery: []sdktest.QueryArg{
				{JSName: "id", WireName: "id", Value: []string{"id-1", "id-2"}, Expected: []string{"id-1", "id-2"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "sortOrder", WireName: "sortOrder", Value: "test-sortOrder", Expected: []string{"test-sortOrder"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getLocationsSearch",
			Method:       "GET",
			ExpectedPath: "/api/v2/locations/search",
			ReqQueryArgs: []sdktest.QueryArg{
				{JSName: "q64", WireName: "q64", Value: "test-q64", Expected: []string{"test-q64"}},
			},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
			},
		},
		{
			FuncName:     "patchLocation",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/locations/test-locationId",
			PathArgs:     []any{"test-locationId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postLocations",
			Method:       "POST",
			ExpectedPath: "/api/v2/locations",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postLocationsSearch",
			Method:       "POST",
			ExpectedPath: "/api/v2/locations/search",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "locations.js", cases)
}
