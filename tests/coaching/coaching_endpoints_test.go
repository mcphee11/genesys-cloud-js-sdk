package coaching_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestCoachingEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteCoachingAppointment",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/coaching/appointments/test-appointmentId",
			PathArgs:     []any{"test-appointmentId"},
		},
		{
			FuncName:     "deleteCoachingAppointmentAnnotation",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/coaching/appointments/test-appointmentId/annotations/test-annotationId",
			PathArgs:     []any{"test-appointmentId", "test-annotationId"},
		},
		{
			FuncName:     "getCoachingAppointment",
			Method:       "GET",
			ExpectedPath: "/api/v2/coaching/appointments/test-appointmentId",
			PathArgs:     []any{"test-appointmentId"},
		},
		{
			FuncName:     "getCoachingAppointmentAnnotation",
			Method:       "GET",
			ExpectedPath: "/api/v2/coaching/appointments/test-appointmentId/annotations/test-annotationId",
			PathArgs:     []any{"test-appointmentId", "test-annotationId"},
		},
		{
			FuncName:     "getCoachingAppointmentAnnotations",
			Method:       "GET",
			ExpectedPath: "/api/v2/coaching/appointments/test-appointmentId/annotations",
			PathArgs:     []any{"test-appointmentId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
		},
		{
			FuncName:     "getCoachingAppointmentAnnotationsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/coaching/appointments/test-appointmentId/annotations",
			PathArgs:     []any{"test-appointmentId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getCoachingAppointmentStatuses",
			Method:       "GET",
			ExpectedPath: "/api/v2/coaching/appointments/test-appointmentId/statuses",
			PathArgs:     []any{"test-appointmentId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
		},
		{
			FuncName:     "getCoachingAppointmentStatusesAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/coaching/appointments/test-appointmentId/statuses",
			PathArgs:     []any{"test-appointmentId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getCoachingAppointments",
			Method:       "GET",
			ExpectedPath: "/api/v2/coaching/appointments",
			ReqQueryArgs: []sdktest.QueryArg{
				{JSName: "userIds", WireName: "userIds", Value: []string{"userIds-1", "userIds-2"}, Expected: []string{"userIds-1", "userIds-2"}},
			},
			OptQuery: []sdktest.QueryArg{
				{JSName: "statuses", WireName: "statuses", Value: []string{"statuses-1", "statuses-2"}, Expected: []string{"statuses-1", "statuses-2"}},
				{JSName: "facilitatorIds", WireName: "facilitatorIds", Value: []string{"facilitatorIds-1", "facilitatorIds-2"}, Expected: []string{"facilitatorIds-1", "facilitatorIds-2"}},
				{JSName: "relationships", WireName: "relationships", Value: []string{"relationships-1", "relationships-2"}, Expected: []string{"relationships-1", "relationships-2"}},
				{JSName: "interval", WireName: "interval", Value: "test-interval", Expected: []string{"test-interval"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "sortOrder", WireName: "sortOrder", Value: "test-sortOrder", Expected: []string{"test-sortOrder"}},
				{JSName: "completionInterval", WireName: "completionInterval", Value: "test-completionInterval", Expected: []string{"test-completionInterval"}},
				{JSName: "overdue", WireName: "overdue", Value: "test-overdue", Expected: []string{"test-overdue"}},
				{JSName: "intervalCondition", WireName: "intervalCondition", Value: "test-intervalCondition", Expected: []string{"test-intervalCondition"}},
			},
		},
		{
			FuncName:     "getCoachingAppointmentsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/coaching/appointments",
			ReqQueryArgs: []sdktest.QueryArg{
				{JSName: "userIds", WireName: "userIds", Value: []string{"userIds-1", "userIds-2"}, Expected: []string{"userIds-1", "userIds-2"}},
			},
			OptQuery: []sdktest.QueryArg{
				{JSName: "statuses", WireName: "statuses", Value: []string{"statuses-1", "statuses-2"}, Expected: []string{"statuses-1", "statuses-2"}},
				{JSName: "facilitatorIds", WireName: "facilitatorIds", Value: []string{"facilitatorIds-1", "facilitatorIds-2"}, Expected: []string{"facilitatorIds-1", "facilitatorIds-2"}},
				{JSName: "relationships", WireName: "relationships", Value: []string{"relationships-1", "relationships-2"}, Expected: []string{"relationships-1", "relationships-2"}},
				{JSName: "interval", WireName: "interval", Value: "test-interval", Expected: []string{"test-interval"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "sortOrder", WireName: "sortOrder", Value: "test-sortOrder", Expected: []string{"test-sortOrder"}},
				{JSName: "completionInterval", WireName: "completionInterval", Value: "test-completionInterval", Expected: []string{"test-completionInterval"}},
				{JSName: "overdue", WireName: "overdue", Value: "test-overdue", Expected: []string{"test-overdue"}},
				{JSName: "intervalCondition", WireName: "intervalCondition", Value: "test-intervalCondition", Expected: []string{"test-intervalCondition"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getCoachingAppointmentsMe",
			Method:       "GET",
			ExpectedPath: "/api/v2/coaching/appointments/me",
			OptQuery: []sdktest.QueryArg{
				{JSName: "statuses", WireName: "statuses", Value: []string{"statuses-1", "statuses-2"}, Expected: []string{"statuses-1", "statuses-2"}},
				{JSName: "facilitatorIds", WireName: "facilitatorIds", Value: []string{"facilitatorIds-1", "facilitatorIds-2"}, Expected: []string{"facilitatorIds-1", "facilitatorIds-2"}},
				{JSName: "relationships", WireName: "relationships", Value: []string{"relationships-1", "relationships-2"}, Expected: []string{"relationships-1", "relationships-2"}},
				{JSName: "interval", WireName: "interval", Value: "test-interval", Expected: []string{"test-interval"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "sortOrder", WireName: "sortOrder", Value: "test-sortOrder", Expected: []string{"test-sortOrder"}},
				{JSName: "completionInterval", WireName: "completionInterval", Value: "test-completionInterval", Expected: []string{"test-completionInterval"}},
				{JSName: "overdue", WireName: "overdue", Value: "test-overdue", Expected: []string{"test-overdue"}},
				{JSName: "intervalCondition", WireName: "intervalCondition", Value: "test-intervalCondition", Expected: []string{"test-intervalCondition"}},
			},
		},
		{
			FuncName:     "getCoachingAppointmentsMeAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/coaching/appointments/me",
			OptQuery: []sdktest.QueryArg{
				{JSName: "statuses", WireName: "statuses", Value: []string{"statuses-1", "statuses-2"}, Expected: []string{"statuses-1", "statuses-2"}},
				{JSName: "facilitatorIds", WireName: "facilitatorIds", Value: []string{"facilitatorIds-1", "facilitatorIds-2"}, Expected: []string{"facilitatorIds-1", "facilitatorIds-2"}},
				{JSName: "relationships", WireName: "relationships", Value: []string{"relationships-1", "relationships-2"}, Expected: []string{"relationships-1", "relationships-2"}},
				{JSName: "interval", WireName: "interval", Value: "test-interval", Expected: []string{"test-interval"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "sortOrder", WireName: "sortOrder", Value: "test-sortOrder", Expected: []string{"test-sortOrder"}},
				{JSName: "completionInterval", WireName: "completionInterval", Value: "test-completionInterval", Expected: []string{"test-completionInterval"}},
				{JSName: "overdue", WireName: "overdue", Value: "test-overdue", Expected: []string{"test-overdue"}},
				{JSName: "intervalCondition", WireName: "intervalCondition", Value: "test-intervalCondition", Expected: []string{"test-intervalCondition"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getCoachingNotification",
			Method:       "GET",
			ExpectedPath: "/api/v2/coaching/notifications/test-notificationId",
			PathArgs:     []any{"test-notificationId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
			},
		},
		{
			FuncName:     "getCoachingNotifications",
			Method:       "GET",
			ExpectedPath: "/api/v2/coaching/notifications",
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
		},
		{
			FuncName:     "getCoachingNotificationsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/coaching/notifications",
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getCoachingScheduleslotsJob",
			Method:       "GET",
			ExpectedPath: "/api/v2/coaching/scheduleslots/jobs/test-jobId",
			PathArgs:     []any{"test-jobId"},
		},
		{
			FuncName:     "patchCoachingAppointment",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/coaching/appointments/test-appointmentId",
			PathArgs:     []any{"test-appointmentId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "patchCoachingAppointmentAnnotation",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/coaching/appointments/test-appointmentId/annotations/test-annotationId",
			PathArgs:     []any{"test-appointmentId", "test-annotationId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "patchCoachingAppointmentStatus",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/coaching/appointments/test-appointmentId/status",
			PathArgs:     []any{"test-appointmentId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "patchCoachingNotification",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/coaching/notifications/test-notificationId",
			PathArgs:     []any{"test-notificationId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postCoachingAppointmentAnnotations",
			Method:       "POST",
			ExpectedPath: "/api/v2/coaching/appointments/test-appointmentId/annotations",
			PathArgs:     []any{"test-appointmentId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postCoachingAppointmentConversations",
			Method:       "POST",
			ExpectedPath: "/api/v2/coaching/appointments/test-appointmentId/conversations",
			PathArgs:     []any{"test-appointmentId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postCoachingAppointments",
			Method:       "POST",
			ExpectedPath: "/api/v2/coaching/appointments",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postCoachingAppointmentsAggregatesQuery",
			Method:       "POST",
			ExpectedPath: "/api/v2/coaching/appointments/aggregates/query",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postCoachingScheduleslotsJobs",
			Method:       "POST",
			ExpectedPath: "/api/v2/coaching/scheduleslots/jobs",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postCoachingScheduleslotsQuery",
			Method:       "POST",
			ExpectedPath: "/api/v2/coaching/scheduleslots/query",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "coaching.js", cases)
}
