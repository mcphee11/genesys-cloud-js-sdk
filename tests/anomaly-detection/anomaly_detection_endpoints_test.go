package anomaly_detection_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestAnomalyDetectionEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "getSignalsAnomalydetectionQueueAnalysis",
			Method:       "GET",
			ExpectedPath: "/api/v2/signals/anomalydetection/queues/test-queueId/analysis",
			PathArgs:     []any{"test-queueId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "metrics", WireName: "metrics", Value: []string{"metrics-1", "metrics-2"}, Expected: []string{"metrics-1", "metrics-2"}},
				{JSName: "mediaTypes", WireName: "mediaTypes", Value: []string{"mediaTypes-1", "mediaTypes-2"}, Expected: []string{"mediaTypes-1", "mediaTypes-2"}},
				{JSName: "startTime", WireName: "startTime", Value: "test-startTime", Expected: []string{"test-startTime"}},
				{JSName: "endTime", WireName: "endTime", Value: "test-endTime", Expected: []string{"test-endTime"}},
			},
		},
		{
			FuncName:     "getSignalsAnomalydetectionQueueAnomaliesExportsJob",
			Method:       "GET",
			ExpectedPath: "/api/v2/signals/anomalydetection/queue/anomalies/exports/jobs/test-jobId",
			PathArgs:     []any{"test-jobId"},
		},
		{
			FuncName:     "getSignalsAnomalydetectionQueueAnomaly",
			Method:       "GET",
			ExpectedPath: "/api/v2/signals/anomalydetection/queue/anomalies/test-anomalyId",
			PathArgs:     []any{"test-anomalyId"},
		},
		{
			FuncName:     "getSignalsAnomalydetectionQueuesAvailable",
			Method:       "GET",
			ExpectedPath: "/api/v2/signals/anomalydetection/queues/available",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
		},
		{
			FuncName:     "getSignalsAnomalydetectionQueuesAvailableAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/signals/anomalydetection/queues/available",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getSignalsAnomalydetectionQueuesMonitored",
			Method:       "GET",
			ExpectedPath: "/api/v2/signals/anomalydetection/queues/monitored",
		},
		{
			FuncName:     "getSignalsAnomalydetectionSettings",
			Method:       "GET",
			ExpectedPath: "/api/v2/signals/anomalydetection/settings",
		},
		{
			FuncName:     "patchSignalsAnomalydetectionQueueAnomaly",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/signals/anomalydetection/queue/anomalies/test-anomalyId",
			PathArgs:     []any{"test-anomalyId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "patchSignalsAnomalydetectionQueuesMonitored",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/signals/anomalydetection/queues/monitored",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postSignalsAnomalydetectionQueueAnomaliesExportsJobs",
			Method:       "POST",
			ExpectedPath: "/api/v2/signals/anomalydetection/queue/anomalies/exports/jobs",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postSignalsAnomalydetectionQueueAnomaliesQuery",
			Method:       "POST",
			ExpectedPath: "/api/v2/signals/anomalydetection/queue/anomalies/query",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postSignalsAnomalydetectionQueueAnomaliesSummary",
			Method:       "POST",
			ExpectedPath: "/api/v2/signals/anomalydetection/queue/anomalies/summary",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putSignalsAnomalydetectionSettings",
			Method:       "PUT",
			ExpectedPath: "/api/v2/signals/anomalydetection/settings",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "anomaly-detection.js", cases)
}
