package background_assistant_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestBackgroundAssistantEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "postScreenrecordingToken",
			Method:       "POST",
			ExpectedPath: "/api/v2/screenrecording/token",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "background-assistant.js", cases)
}
