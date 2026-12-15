package search_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestSearchEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "getDocumentationGknSearch",
			Method:       "GET",
			ExpectedPath: "/api/v2/documentation/gkn/search",
			ReqQueryArgs: []sdktest.QueryArg{
				{JSName: "q64", WireName: "q64", Value: "test-q64", Expected: []string{"test-q64"}},
			},
		},
		{
			FuncName:     "getDocumentationSearch",
			Method:       "GET",
			ExpectedPath: "/api/v2/documentation/search",
			ReqQueryArgs: []sdktest.QueryArg{
				{JSName: "q64", WireName: "q64", Value: "test-q64", Expected: []string{"test-q64"}},
			},
		},
		{
			FuncName:     "getSearch",
			Method:       "GET",
			ExpectedPath: "/api/v2/search",
			ReqQueryArgs: []sdktest.QueryArg{
				{JSName: "q64", WireName: "q64", Value: "test-q64", Expected: []string{"test-q64"}},
			},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
				{JSName: "profile", WireName: "profile", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "getSearchSuggest",
			Method:       "GET",
			ExpectedPath: "/api/v2/search/suggest",
			ReqQueryArgs: []sdktest.QueryArg{
				{JSName: "q64", WireName: "q64", Value: "test-q64", Expected: []string{"test-q64"}},
			},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: []string{"expand-1", "expand-2"}, Expected: []string{"expand-1", "expand-2"}},
				{JSName: "profile", WireName: "profile", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "postDocumentationGknSearch",
			Method:       "POST",
			ExpectedPath: "/api/v2/documentation/gkn/search",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postDocumentationSearch",
			Method:       "POST",
			ExpectedPath: "/api/v2/documentation/search",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postSearch",
			Method:       "POST",
			ExpectedPath: "/api/v2/search",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "profile", WireName: "profile", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "postSearchSuggest",
			Method:       "POST",
			ExpectedPath: "/api/v2/search/suggest",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "profile", WireName: "profile", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "postSpeechandtextanalyticsTranscriptsSearch",
			Method:       "POST",
			ExpectedPath: "/api/v2/speechandtextanalytics/transcripts/search",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "search.js", cases)
}
