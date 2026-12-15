package uploads_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestUploadsEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "postIntegrationsActionDraftFunctionUpload",
			Method:       "POST",
			ExpectedPath: "/api/v2/integrations/actions/test-actionId/draft/function/upload",
			PathArgs:     []any{"test-actionId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postLanguageunderstandingMinerUploads",
			Method:       "POST",
			ExpectedPath: "/api/v2/languageunderstanding/miners/test-minerId/uploads",
			PathArgs:     []any{"test-minerId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postUploadsLearningCoverart",
			Method:       "POST",
			ExpectedPath: "/api/v2/uploads/learning/coverart",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postUploadsPublicassetsImages",
			Method:       "POST",
			ExpectedPath: "/api/v2/uploads/publicassets/images",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postUploadsRecordings",
			Method:       "POST",
			ExpectedPath: "/api/v2/uploads/recordings",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postUploadsWorkforcemanagementHistoricaldataCsv",
			Method:       "POST",
			ExpectedPath: "/api/v2/uploads/workforcemanagement/historicaldata/csv",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "uploads.js", cases)
}
