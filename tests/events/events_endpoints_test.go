package events_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestEventsEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "postEventsConversations",
			Method:       "POST",
			ExpectedPath: "/api/v2/events/conversations",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postEventsRoutingCustomkpiattributions",
			Method:       "POST",
			ExpectedPath: "/api/v2/events/routing/customkpiattributions",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postEventsUsersPresence",
			Method:       "POST",
			ExpectedPath: "/api/v2/events/users/presence",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postEventsUsersRoutingstatus",
			Method:       "POST",
			ExpectedPath: "/api/v2/events/users/routingstatus",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "events.js", cases)
}
