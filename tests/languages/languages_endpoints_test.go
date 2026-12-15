package languages_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestLanguagesEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteLanguage",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/languages/test-languageId",
			PathArgs:     []any{"test-languageId"},
		},
		{
			FuncName:     "getLanguage",
			Method:       "GET",
			ExpectedPath: "/api/v2/languages/test-languageId",
			PathArgs:     []any{"test-languageId"},
		},
		{
			FuncName:     "getLanguages",
			Method:       "GET",
			ExpectedPath: "/api/v2/languages",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "sortOrder", WireName: "sortOrder", Value: "test-sortOrder", Expected: []string{"test-sortOrder"}},
				{JSName: "name", WireName: "name", Value: "test-name", Expected: []string{"test-name"}},
			},
		},
		{
			FuncName:     "getLanguagesAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/languages",
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "sortOrder", WireName: "sortOrder", Value: "test-sortOrder", Expected: []string{"test-sortOrder"}},
				{JSName: "name", WireName: "name", Value: "test-name", Expected: []string{"test-name"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getLanguagesTranslations",
			Method:       "GET",
			ExpectedPath: "/api/v2/languages/translations",
		},
		{
			FuncName:     "getLanguagesTranslationsBuiltin",
			Method:       "GET",
			ExpectedPath: "/api/v2/languages/translations/builtin",
			ReqQueryArgs: []sdktest.QueryArg{
				{JSName: "language", WireName: "language", Value: "test-language", Expected: []string{"test-language"}},
			},
		},
		{
			FuncName:     "getLanguagesTranslationsOrganization",
			Method:       "GET",
			ExpectedPath: "/api/v2/languages/translations/organization",
			ReqQueryArgs: []sdktest.QueryArg{
				{JSName: "language", WireName: "language", Value: "test-language", Expected: []string{"test-language"}},
			},
		},
		{
			FuncName:     "getLanguagesTranslationsUser",
			Method:       "GET",
			ExpectedPath: "/api/v2/languages/translations/users/test-userId",
			PathArgs:     []any{"test-userId"},
		},
		{
			FuncName:     "postLanguages",
			Method:       "POST",
			ExpectedPath: "/api/v2/languages",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "languages.js", cases)
}
