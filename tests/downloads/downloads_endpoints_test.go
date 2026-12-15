package downloads_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestDownloadsEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "getDownload",
			Method:       "GET",
			ExpectedPath: "/api/v2/downloads/test-downloadId",
			PathArgs:     []any{"test-downloadId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "contentDisposition", WireName: "contentDisposition", Value: "test-contentDisposition", Expected: []string{"test-contentDisposition"}},
				{JSName: "issueRedirect", WireName: "issueRedirect", Value: true, Expected: []string{"true"}},
				{JSName: "redirectToAuth", WireName: "redirectToAuth", Value: true, Expected: []string{"true"}},
			},
		},
	}
	sdktest.RunModuleTests(t, "downloads.js", cases)
}
