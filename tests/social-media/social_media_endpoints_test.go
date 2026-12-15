package social_media_test

import (
	"testing"

	sdktest "github.com/mcphee11/genesys-cloud-js-sdk/tests"
)

func TestSocialMediaEndpoints(t *testing.T) {
	cases := []sdktest.EndpointTestCase{
		{
			FuncName:     "deleteSocialmediaEscalationrule",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/socialmedia/escalationrules/test-escalationRuleId",
			PathArgs:     []any{"test-escalationRuleId"},
		},
		{
			FuncName:     "deleteSocialmediaTopic",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId",
			PathArgs:     []any{"test-topicId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "hardDelete", WireName: "hardDelete", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "deleteSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleId",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/facebook/test-facebookIngestionRuleId",
			PathArgs:     []any{"test-topicId", "test-facebookIngestionRuleId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "hardDelete", WireName: "hardDelete", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "deleteSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleId",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/instagram/test-instagramIngestionRuleId",
			PathArgs:     []any{"test-topicId", "test-instagramIngestionRuleId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "hardDelete", WireName: "hardDelete", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "deleteSocialmediaTopicDataingestionrulesOpenOpenId",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/open/test-openId",
			PathArgs:     []any{"test-topicId", "test-openId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "hardDelete", WireName: "hardDelete", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "deleteSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleId",
			Method:       "DELETE",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/twitter/test-twitterIngestionRuleId",
			PathArgs:     []any{"test-topicId", "test-twitterIngestionRuleId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "hardDelete", WireName: "hardDelete", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "getSocialmediaAnalyticsAggregatesJob",
			Method:       "GET",
			ExpectedPath: "/api/v2/socialmedia/analytics/aggregates/jobs/test-jobId",
			PathArgs:     []any{"test-jobId"},
		},
		{
			FuncName:     "getSocialmediaAnalyticsAggregatesJobResults",
			Method:       "GET",
			ExpectedPath: "/api/v2/socialmedia/analytics/aggregates/jobs/test-jobId/results",
			PathArgs:     []any{"test-jobId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "cursor", WireName: "cursor", Value: "test-cursor", Expected: []string{"test-cursor"}},
			},
		},
		{
			FuncName:     "getSocialmediaAnalyticsMessagesJob",
			Method:       "GET",
			ExpectedPath: "/api/v2/socialmedia/analytics/messages/jobs/test-jobId",
			PathArgs:     []any{"test-jobId"},
		},
		{
			FuncName:     "getSocialmediaAnalyticsMessagesJobResults",
			Method:       "GET",
			ExpectedPath: "/api/v2/socialmedia/analytics/messages/jobs/test-jobId/results",
			PathArgs:     []any{"test-jobId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "cursor", WireName: "cursor", Value: "test-cursor", Expected: []string{"test-cursor"}},
			},
		},
		{
			FuncName:     "getSocialmediaEscalationrule",
			Method:       "GET",
			ExpectedPath: "/api/v2/socialmedia/escalationrules/test-escalationRuleId",
			PathArgs:     []any{"test-escalationRuleId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "expand", WireName: "expand", Value: "test-expand", Expected: []string{"test-expand"}},
			},
		},
		{
			FuncName:     "getSocialmediaEscalationrules",
			Method:       "GET",
			ExpectedPath: "/api/v2/socialmedia/escalationrules",
			ReqQueryArgs: []sdktest.QueryArg{
				{JSName: "divisionId", WireName: "divisionId", Value: "test-divisionId", Expected: []string{"test-divisionId"}},
			},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
		},
		{
			FuncName:     "getSocialmediaEscalationrulesAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/socialmedia/escalationrules",
			ReqQueryArgs: []sdktest.QueryArg{
				{JSName: "divisionId", WireName: "divisionId", Value: "test-divisionId", Expected: []string{"test-divisionId"}},
			},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getSocialmediaTopic",
			Method:       "GET",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId",
			PathArgs:     []any{"test-topicId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "includeDeleted", WireName: "includeDeleted", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "getSocialmediaTopicDataingestionrules",
			Method:       "GET",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules",
			PathArgs:     []any{"test-topicId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "includeDeleted", WireName: "includeDeleted", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "getSocialmediaTopicDataingestionrulesAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules",
			PathArgs:     []any{"test-topicId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "includeDeleted", WireName: "includeDeleted", Value: true, Expected: []string{"true"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleId",
			Method:       "GET",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/facebook/test-facebookIngestionRuleId",
			PathArgs:     []any{"test-topicId", "test-facebookIngestionRuleId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "includeDeleted", WireName: "includeDeleted", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdVersion",
			Method:       "GET",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/facebook/test-facebookIngestionRuleId/versions/test-dataIngestionRuleVersion",
			PathArgs:     []any{"test-topicId", "test-facebookIngestionRuleId", "test-dataIngestionRuleVersion"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "includeDeleted", WireName: "includeDeleted", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdVersions",
			Method:       "GET",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/facebook/test-facebookIngestionRuleId/versions",
			PathArgs:     []any{"test-topicId", "test-facebookIngestionRuleId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "includeDeleted", WireName: "includeDeleted", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdVersionsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/facebook/test-facebookIngestionRuleId/versions",
			PathArgs:     []any{"test-topicId", "test-facebookIngestionRuleId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "includeDeleted", WireName: "includeDeleted", Value: true, Expected: []string{"true"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleId",
			Method:       "GET",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/instagram/test-instagramIngestionRuleId",
			PathArgs:     []any{"test-topicId", "test-instagramIngestionRuleId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "includeDeleted", WireName: "includeDeleted", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdVersion",
			Method:       "GET",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/instagram/test-instagramIngestionRuleId/versions/test-dataIngestionRuleVersion",
			PathArgs:     []any{"test-topicId", "test-instagramIngestionRuleId", "test-dataIngestionRuleVersion"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "includeDeleted", WireName: "includeDeleted", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdVersions",
			Method:       "GET",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/instagram/test-instagramIngestionRuleId/versions",
			PathArgs:     []any{"test-topicId", "test-instagramIngestionRuleId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "includeDeleted", WireName: "includeDeleted", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdVersionsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/instagram/test-instagramIngestionRuleId/versions",
			PathArgs:     []any{"test-topicId", "test-instagramIngestionRuleId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "includeDeleted", WireName: "includeDeleted", Value: true, Expected: []string{"true"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getSocialmediaTopicDataingestionrulesOpenOpenId",
			Method:       "GET",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/open/test-openId",
			PathArgs:     []any{"test-topicId", "test-openId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "includeDeleted", WireName: "includeDeleted", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "getSocialmediaTopicDataingestionrulesOpenOpenIdVersion",
			Method:       "GET",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/open/test-openId/versions/test-dataIngestionRuleVersion",
			PathArgs:     []any{"test-topicId", "test-openId", "test-dataIngestionRuleVersion"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "includeDeleted", WireName: "includeDeleted", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "getSocialmediaTopicDataingestionrulesOpenOpenIdVersions",
			Method:       "GET",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/open/test-openId/versions",
			PathArgs:     []any{"test-topicId", "test-openId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "includeDeleted", WireName: "includeDeleted", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "getSocialmediaTopicDataingestionrulesOpenOpenIdVersionsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/open/test-openId/versions",
			PathArgs:     []any{"test-topicId", "test-openId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "includeDeleted", WireName: "includeDeleted", Value: true, Expected: []string{"true"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleId",
			Method:       "GET",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/twitter/test-twitterIngestionRuleId",
			PathArgs:     []any{"test-topicId", "test-twitterIngestionRuleId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "includeDeleted", WireName: "includeDeleted", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdVersion",
			Method:       "GET",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/twitter/test-twitterIngestionRuleId/versions/test-dataIngestionRuleVersion",
			PathArgs:     []any{"test-topicId", "test-twitterIngestionRuleId", "test-dataIngestionRuleVersion"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "includeDeleted", WireName: "includeDeleted", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdVersions",
			Method:       "GET",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/twitter/test-twitterIngestionRuleId/versions",
			PathArgs:     []any{"test-topicId", "test-twitterIngestionRuleId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "includeDeleted", WireName: "includeDeleted", Value: true, Expected: []string{"true"}},
			},
		},
		{
			FuncName:     "getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdVersionsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/twitter/test-twitterIngestionRuleId/versions",
			PathArgs:     []any{"test-topicId", "test-twitterIngestionRuleId"},
			OptQuery: []sdktest.QueryArg{
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "includeDeleted", WireName: "includeDeleted", Value: true, Expected: []string{"true"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "getSocialmediaTopics",
			Method:       "GET",
			ExpectedPath: "/api/v2/socialmedia/topics",
			OptQuery: []sdktest.QueryArg{
				{JSName: "divisionIds", WireName: "divisionIds", Value: []string{"divisionIds-1", "divisionIds-2"}, Expected: []string{"divisionIds-1", "divisionIds-2"}},
				{JSName: "ids", WireName: "ids", Value: []string{"ids-1", "ids-2"}, Expected: []string{"ids-1", "ids-2"}},
				{JSName: "pageNumber", WireName: "pageNumber", Value: 1, Expected: []string{"1"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "includeDeleted", WireName: "includeDeleted", Value: true, Expected: []string{"true"}},
				{JSName: "name", WireName: "name", Value: "test-name", Expected: []string{"test-name"}},
			},
		},
		{
			FuncName:     "getSocialmediaTopicsAllPages",
			Method:       "GET",
			ExpectedPath: "/api/v2/socialmedia/topics",
			OptQuery: []sdktest.QueryArg{
				{JSName: "divisionIds", WireName: "divisionIds", Value: []string{"divisionIds-1", "divisionIds-2"}, Expected: []string{"divisionIds-1", "divisionIds-2"}},
				{JSName: "ids", WireName: "ids", Value: []string{"ids-1", "ids-2"}, Expected: []string{"ids-1", "ids-2"}},
				{JSName: "pageSize", WireName: "pageSize", Value: 42, Expected: []string{"42"}},
				{JSName: "includeDeleted", WireName: "includeDeleted", Value: true, Expected: []string{"true"}},
				{JSName: "name", WireName: "name", Value: "test-name", Expected: []string{"test-name"}},
			},
			IsPaged: true,
		},
		{
			FuncName:     "patchSocialmediaTopic",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId",
			PathArgs:     []any{"test-topicId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "patchSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleId",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/facebook/test-facebookIngestionRuleId",
			PathArgs:     []any{"test-topicId", "test-facebookIngestionRuleId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "patchSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleId",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/instagram/test-instagramIngestionRuleId",
			PathArgs:     []any{"test-topicId", "test-instagramIngestionRuleId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "patchSocialmediaTopicDataingestionrulesOpenOpenId",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/open/test-openId",
			PathArgs:     []any{"test-topicId", "test-openId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "patchSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleId",
			Method:       "PATCH",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/twitter/test-twitterIngestionRuleId",
			PathArgs:     []any{"test-topicId", "test-twitterIngestionRuleId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postSocialmediaAnalyticsAggregatesJobs",
			Method:       "POST",
			ExpectedPath: "/api/v2/socialmedia/analytics/aggregates/jobs",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postSocialmediaAnalyticsMessagesJobs",
			Method:       "POST",
			ExpectedPath: "/api/v2/socialmedia/analytics/messages/jobs",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postSocialmediaEscalationrules",
			Method:       "POST",
			ExpectedPath: "/api/v2/socialmedia/escalationrules",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postSocialmediaEscalationsMessages",
			Method:       "POST",
			ExpectedPath: "/api/v2/socialmedia/escalations/messages",
			ReqQueryArgs: []sdktest.QueryArg{
				{JSName: "divisionId", WireName: "divisionId", Value: "test-divisionId", Expected: []string{"test-divisionId"}},
			},
			HasBody: true,
			Body:    map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postSocialmediaTopicDataingestionrulesFacebook",
			Method:       "POST",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/facebook",
			PathArgs:     []any{"test-topicId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postSocialmediaTopicDataingestionrulesInstagram",
			Method:       "POST",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/instagram",
			PathArgs:     []any{"test-topicId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postSocialmediaTopicDataingestionrulesOpen",
			Method:       "POST",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/open",
			PathArgs:     []any{"test-topicId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postSocialmediaTopicDataingestionrulesOpenRuleIdMessagesBulk",
			Method:       "POST",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/open/test-ruleId/messages/bulk",
			PathArgs:     []any{"test-topicId", "test-ruleId"},
			HasBody:      true,
			Body:         []any{map[string]any{"id": "item-1"}},
		},
		{
			FuncName:     "postSocialmediaTopicDataingestionrulesOpenRuleIdReactionsBulk",
			Method:       "POST",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/open/test-ruleId/reactions/bulk",
			PathArgs:     []any{"test-topicId", "test-ruleId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postSocialmediaTopicDataingestionrulesTwitter",
			Method:       "POST",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/twitter",
			PathArgs:     []any{"test-topicId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postSocialmediaTopics",
			Method:       "POST",
			ExpectedPath: "/api/v2/socialmedia/topics",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "postSocialmediaTwitterHistoricalTweets",
			Method:       "POST",
			ExpectedPath: "/api/v2/socialmedia/twitter/historical/tweets",
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putSocialmediaEscalationrule",
			Method:       "PUT",
			ExpectedPath: "/api/v2/socialmedia/escalationrules/test-escalationRuleId",
			PathArgs:     []any{"test-escalationRuleId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleId",
			Method:       "PUT",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/facebook/test-facebookIngestionRuleId",
			PathArgs:     []any{"test-topicId", "test-facebookIngestionRuleId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleId",
			Method:       "PUT",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/instagram/test-instagramIngestionRuleId",
			PathArgs:     []any{"test-topicId", "test-instagramIngestionRuleId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putSocialmediaTopicDataingestionrulesOpenOpenId",
			Method:       "PUT",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/open/test-openId",
			PathArgs:     []any{"test-topicId", "test-openId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
		{
			FuncName:     "putSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleId",
			Method:       "PUT",
			ExpectedPath: "/api/v2/socialmedia/topics/test-topicId/dataingestionrules/twitter/test-twitterIngestionRuleId",
			PathArgs:     []any{"test-topicId", "test-twitterIngestionRuleId"},
			HasBody:      true,
			Body:         map[string]any{"id": "test-id", "name": "test-name"},
		},
	}
	sdktest.RunModuleTests(t, "social-media.js", cases)
}
