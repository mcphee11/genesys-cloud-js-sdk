package web_deployments_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestWebDeploymentsEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteWebdeploymentsConfiguration",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/webdeployments/configurations/test-configurationId",
			PathArgs:     []any{"test-configurationId"},
		},
		{
			FuncName:     "deleteWebdeploymentsDeployment",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/webdeployments/deployments/test-deploymentId",
			PathArgs:     []any{"test-deploymentId"},
		},
		{
			FuncName:     "deleteWebdeploymentsDeploymentCobrowseSessionId",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/webdeployments/deployments/test-deploymentId/cobrowse/test-sessionId",
			PathArgs:     []any{"test-deploymentId", "test-sessionId"},
		},
		{
			FuncName:     "deleteWebdeploymentsTokenRevoke",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/webdeployments/token/revoke",
			OptHeaders: []sdktest.HeaderArg{
				{JSName: "xJourneySessionId", WireName: "X-Journey-Session-Id", Value: "test-xJourneySessionId"},
				{JSName: "xJourneySessionType", WireName: "X-Journey-Session-Type", Value: "test-xJourneySessionType"},
			},
		},
		{
			FuncName:     "getWebdeploymentsConfigurationVersion",
			Method:       "GET",
			ExpectedPath: "/api/v2/webdeployments/configurations/test-configurationId/versions/test-versionId",
			PathArgs:     []any{"test-configurationId", "test-versionId"},
		},
		{
			FuncName:     "getWebdeploymentsConfigurationVersions",
			Method:       "GET",
			ExpectedPath: "/api/v2/webdeployments/configurations/test-configurationId/versions",
			PathArgs:     []any{"test-configurationId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: "test-pageSize", Expected: []string{"test-pageSize"}},
				{JSName: "before", WireName: "before", Value: "test-before", Expected: []string{"test-before"}},
				{JSName: "after", WireName: "after", Value: "test-after", Expected: []string{"test-after"}},
			},
		},
		{
			FuncName:     "getWebdeploymentsConfigurationVersionsDraft",
			Method:       "GET",
			ExpectedPath: "/api/v2/webdeployments/configurations/test-configurationId/versions/draft",
			PathArgs:     []any{"test-configurationId"},
		},
		{
			FuncName:     "getWebdeploymentsConfigurations",
			Method:       "GET",
			ExpectedPath: "/api/v2/webdeployments/configurations",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: "test-pageSize", Expected: []string{"test-pageSize"}},
				{JSName: "before", WireName: "before", Value: "test-before", Expected: []string{"test-before"}},
				{JSName: "after", WireName: "after", Value: "test-after", Expected: []string{"test-after"}},
				{JSName: "showOnlyPublished", WireName: "showOnlyPublished", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "getWebdeploymentsDeployment",
			Method:       "GET",
			ExpectedPath: "/api/v2/webdeployments/deployments/test-deploymentId",
			PathArgs:     []any{"test-deploymentId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
			},
		},
		{
			FuncName:     "getWebdeploymentsDeploymentCobrowseSessionId",
			Method:       "GET",
			ExpectedPath: "/api/v2/webdeployments/deployments/test-deploymentId/cobrowse/test-sessionId",
			PathArgs:     []any{"test-deploymentId", "test-sessionId"},
		},
		{
			FuncName:     "getWebdeploymentsDeploymentConfigurations",
			Method:       "GET",
			ExpectedPath: "/api/v2/webdeployments/deployments/test-deploymentId/configurations",
			PathArgs:     []any{"test-deploymentId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
				{JSName: "type", WireName: "type", Value: "test-type", Expected: []string{"test-type"}},
			},
		},
		{
			FuncName:     "getWebdeploymentsDeploymentIdentityresolution",
			Method:       "GET",
			ExpectedPath: "/api/v2/webdeployments/deployments/test-deploymentId/identityresolution",
			PathArgs:     []any{"test-deploymentId"},
		},
		{
			FuncName:     "getWebdeploymentsDeployments",
			Method:       "GET",
			ExpectedPath: "/api/v2/webdeployments/deployments",
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
				{JSName: "pageSize", WireName: "pageSize", Value: "test-pageSize", Expected: []string{"test-pageSize"}},
				{JSName: "before", WireName: "before", Value: "test-before", Expected: []string{"test-before"}},
				{JSName: "after", WireName: "after", Value: "test-after", Expected: []string{"test-after"}},
			},
		},
		{
			FuncName:     "postWebdeploymentsConfigurationVersionsDraftPublish",
			Method:       "POST",
			ExpectedPath: "/api/v2/webdeployments/configurations/test-configurationId/versions/draft/publish",
			PathArgs:     []any{"test-configurationId"},
		},
		{
			FuncName:     "postWebdeploymentsConfigurations",
			Method:       "POST",
			ExpectedPath: "/api/v2/webdeployments/configurations",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postWebdeploymentsDeployments",
			Method:       "POST",
			ExpectedPath: "/api/v2/webdeployments/deployments",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postWebdeploymentsTokenOauthcodegrantjwtexchange",
			Method:       "POST",
			ExpectedPath: "/api/v2/webdeployments/token/oauthcodegrantjwtexchange",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postWebdeploymentsTokenRefresh",
			Method:       "POST",
			ExpectedPath: "/api/v2/webdeployments/token/refresh",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putWebdeploymentsConfigurationVersionsDraft",
			Method:       "PUT",
			ExpectedPath: "/api/v2/webdeployments/configurations/test-configurationId/versions/draft",
			PathArgs:     []any{"test-configurationId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putWebdeploymentsDeployment",
			Method:       "PUT",
			ExpectedPath: "/api/v2/webdeployments/deployments/test-deploymentId",
			PathArgs:     []any{"test-deploymentId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putWebdeploymentsDeploymentIdentityresolution",
			Method:       "PUT",
			ExpectedPath: "/api/v2/webdeployments/deployments/test-deploymentId/identityresolution",
			PathArgs:     []any{"test-deploymentId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "web-deployments.js", cases)
}
