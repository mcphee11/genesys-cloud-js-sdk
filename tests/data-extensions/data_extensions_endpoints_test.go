package data_extensions_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestDataExtensionsEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "getDataextensionsCoretype",
			Method:       "GET",
			ExpectedPath: "/api/v2/dataextensions/coretypes/test-coretypeName",
			PathArgs:     []any{"test-coretypeName"},
		},
		{
			FuncName:     "getDataextensionsCoretypes",
			Method:       "GET",
			ExpectedPath: "/api/v2/dataextensions/coretypes",
		},
		{
			FuncName:     "getDataextensionsLimits",
			Method:       "GET",
			ExpectedPath: "/api/v2/dataextensions/limits",
		},
	}
	sdktest.RunModuleTests(t, "data-extensions.js", cases)
}
