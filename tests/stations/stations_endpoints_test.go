package stations_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestStationsEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteStationAssociateduser",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/stations/test-stationId/associateduser",
			PathArgs:     []any{"test-stationId"},
		},
		{
			FuncName:     "getStation",
			Method:       "GET",
			ExpectedPath: "/api/v2/stations/test-stationId",
			PathArgs:     []any{"test-stationId"},
		},
		{
			FuncName:     "getStations",
			Method:       "GET",
			ExpectedPath: "/api/v2/stations",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "sortBy", WireName: "sortBy", Value: "test-sortBy", Expected: []string{"test-sortBy"}},
				{JSName: "name", WireName: "name", Value: "test-name", Expected: []string{"test-name"}},
				{JSName: "userSelectable", WireName: "userSelectable", Value: "test-userSelectable", Expected: []string{"test-userSelectable"}},
				{JSName: "webRtcUserId", WireName: "webRtcUserId", Value: "test-webRtcUserId", Expected: []string{"test-webRtcUserId"}},
				{JSName: "id", WireName: "id", Value: "test-id", Expected: []string{"test-id"}},
				{JSName: "lineAppearanceId", WireName: "lineAppearanceId", Value: "test-lineAppearanceId", Expected: []string{"test-lineAppearanceId"}},
			},
		},
		{
			FuncName:     "getStationsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/stations",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "sortBy", WireName: "sortBy", Value: "test-sortBy", Expected: []string{"test-sortBy"}},
				{JSName: "name", WireName: "name", Value: "test-name", Expected: []string{"test-name"}},
				{JSName: "userSelectable", WireName: "userSelectable", Value: "test-userSelectable", Expected: []string{"test-userSelectable"}},
				{JSName: "webRtcUserId", WireName: "webRtcUserId", Value: "test-webRtcUserId", Expected: []string{"test-webRtcUserId"}},
				{JSName: "id", WireName: "id", Value: "test-id", Expected: []string{"test-id"}},
				{JSName: "lineAppearanceId", WireName: "lineAppearanceId", Value: "test-lineAppearanceId", Expected: []string{"test-lineAppearanceId"}},
			},
			IsPaged: true,
		},
	}
	sdktest.RunModuleTests(t, "stations.js", cases)
}
