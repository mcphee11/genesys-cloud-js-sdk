import type { GenesysPKCEClient } from './client.min.js';

export interface ArrayNode {
}

export interface DocumentationResult {
  /**
   * The service area of the documentation entity. Will be returned in responses for certain entities.
   */
  "service-area"?: number[];
  /**
   * The category of the documentation entity. Will be returned in responses for certain entities.
   */
  categories?: number[];
  /**
   * The text or html content for the documentation entity. Will be returned in responses for certain entities.
   */
  content?: string;
  /**
   * The description of the documentation entity. Will be returned in responses for certain entities.
   */
  description?: string;
  /**
   * The excerpt of the documentation entity. Will be returned in responses for certain entities.
   */
  excerpt?: string;
  /**
   * The facet feature of the documentation entity. Will be returned in responses for certain entities.
   */
  facet_feature?: number[];
  /**
   * The facet role of the documentation entity. Will be returned in responses for certain entities.
   */
  facet_role?: number[];
  /**
   * The facet service of the documentation entity. Will be returned in responses for certain entities.
   */
  facet_service?: number[];
  /**
   * The faq categories of the documentation entity. Will be returned in responses for certain entities.
   */
  faq_categories?: number[];
  /**
   * The search type. Will be returned in responses for certain entities.
   */
  get_type?: string;
  /**
   * The globally unique identifier for the object.
   */
  id: number;
  /**
   * URL link for the documentation entity. Will be returned in responses for certain entities.
   */
  link?: string;
  /**
   * The modified date for the documentation entity. Will be returned in responses for certain entities. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  modified?: string;
  /**
   * The name of the documentation entity. Will be returned in responses for certain entities.
   */
  name?: string;
  /**
   * The releasenote category of the documentation entity. Will be returned in responses for certain entities.
   */
  releasenote_category?: number[];
  /**
   * The releasenote tag of the documentation entity. Will be returned in responses for certain entities.
   */
  releasenote_tag?: number[];
  /**
   * The service of the documentation entity. Will be returned in responses for certain entities.
   */
  service?: number[];
  /**
   * The slug of the documentation entity. Will be returned in responses for certain entities.
   */
  slug?: string;
  /**
   * The title of the documentation entity. Will be returned in responses for certain entities.
   */
  title?: string;
  /**
   * The video categories of the documentation entity. Will be returned in responses for certain entities.
   */
  video_categories?: number[];
}

export interface DocumentationSearchCriteria {
  /**
   * Set date format for criteria values when using date range search type.  Supports Java date format syntax, example yyyy-MM-dd'T'HH:mm:ss.SSSX.
   */
  dateFormat?: string;
  /**
   * The end value of the range. This field is used for range search types.
   */
  endValue?: string;
  /**
   * Field names to search against
   */
  fields?: string[];
  /**
   * Groups multiple conditions
   */
  group?: DocumentationSearchCriteria[];
  /**
   * How to apply this search criteria against other criteria
   * Allowed values: AND, OR, NOT
   */
  operator?: "AND" | "OR" | "NOT";
  /**
   * The start value of the range. This field is used for range search types.
   */
  startValue?: string;
  /**
   * Search Type
   * Allowed values: EXACT, STARTS_WITH, CONTAINS, TERM, TERMS, MATCH_ALL, SIMPLE, QUERY_STRING, MULTI_MATCH
   */
  type: "EXACT" | "STARTS_WITH" | "CONTAINS" | "TERM" | "TERMS" | "MATCH_ALL" | "SIMPLE" | "QUERY_STRING" | "MULTI_MATCH";
  /**
   * A value for the search to match against
   */
  value?: string;
  /**
   * A list of values for the search to match against
   */
  values?: string[];
}

export interface DocumentationSearchRequest {
  /**
   * The page of resources you want to retrieve
   */
  pageNumber?: number;
  /**
   * The number of results per page
   */
  pageSize?: number;
  query?: DocumentationSearchCriteria[];
  /**
   * Multi-value sort order, list of multiple sort values
   */
  sort?: SearchSort[];
  /**
   * The field in the resource that you want to sort the results by
   */
  sortBy?: string;
  /**
   * The sort order for results
   * Allowed values: ASC, DESC, SCORE
   */
  sortOrder?: "ASC" | "DESC" | "SCORE";
}

export interface DocumentationSearchResponse {
  /**
   * Q64 value for the current page of results
   */
  currentPage?: string;
  /**
   * Q64 value for the next page of results
   */
  nextPage?: string;
  /**
   * The total number of pages
   */
  pageCount: number;
  /**
   * The current page number
   */
  pageNumber: number;
  /**
   * The current page size
   */
  pageSize: number;
  /**
   * Q64 value for the previous page of results
   */
  previousPage?: string;
  /**
   * Search results
   */
  results: DocumentationResult[];
  /**
   * The total number of results found
   */
  total: number;
  /**
   * Resource types the search was performed against
   */
  types: string[];
}

export interface GKNDocumentationResult {
  /**
   * The search type. Will be returned in responses for certain entities.
   */
  _type: string;
  /**
   * The text or html content for the documentation entity. Will be returned in responses for certain entities.
   */
  content?: string;
  /**
   * URL link for the documentation entity. Will be returned in responses for certain entities.
   */
  link?: string;
  /**
   * The title of the documentation entity. Will be returned in responses for certain entities.
   */
  title?: string;
}

export interface GKNDocumentationSearchCriteria {
  /**
   * Set date format for criteria values when using date range search type.  Supports Java date format syntax, example yyyy-MM-dd'T'HH:mm:ss.SSSX.
   */
  dateFormat?: string;
  /**
   * The end value of the range. This field is used for range search types.
   */
  endValue?: string;
  /**
   * Field names to search against
   */
  fields?: string[];
  /**
   * Groups multiple conditions
   */
  group?: GKNDocumentationSearchCriteria[];
  /**
   * How to apply this search criteria against other criteria
   * Allowed values: AND, OR, NOT
   */
  operator?: "AND" | "OR" | "NOT";
  /**
   * The start value of the range. This field is used for range search types.
   */
  startValue?: string;
  /**
   * Search Type
   * Allowed values: SIMPLE
   */
  type: "SIMPLE";
  /**
   * A value for the search to match against
   */
  value?: string;
  /**
   * A list of values for the search to match against
   */
  values?: string[];
}

export interface GKNDocumentationSearchRequest {
  /**
   * The page of resources you want to retrieve
   */
  pageNumber?: number;
  /**
   * The number of results per page
   */
  pageSize?: number;
  query?: GKNDocumentationSearchCriteria[];
  /**
   * Multi-value sort order, list of multiple sort values
   */
  sort?: SearchSort[];
  /**
   * The field in the resource that you want to sort the results by
   */
  sortBy?: string;
  /**
   * The sort order for results
   * Allowed values: ASC, DESC, SCORE
   */
  sortOrder?: "ASC" | "DESC" | "SCORE";
}

export interface GKNDocumentationSearchResponse {
  /**
   * Q64 value for the current page of results
   */
  currentPage?: string;
  /**
   * Q64 value for the next page of results
   */
  nextPage?: string;
  /**
   * The total number of pages
   */
  pageCount: number;
  /**
   * The current page number
   */
  pageNumber: number;
  /**
   * The current page size
   */
  pageSize: number;
  /**
   * Q64 value for the previous page of results
   */
  previousPage?: string;
  /**
   * Search results
   */
  results: GKNDocumentationResult[];
  /**
   * The total number of results found
   */
  total: number;
  /**
   * Resource types the search was performed against
   */
  types: string[];
}

export interface JsonNodeSearchResponse {
  aggregations?: ArrayNode;
  /**
   * Q64 value for the current page of results
   */
  currentPage?: string;
  /**
   * Q64 value for the next page of results
   */
  nextPage?: string;
  /**
   * The total number of pages
   */
  pageCount: number;
  /**
   * The current page number
   */
  pageNumber: number;
  /**
   * The current page size
   */
  pageSize: number;
  /**
   * Q64 value for the previous page of results
   */
  previousPage?: string;
  /**
   * Search results
   */
  results: ArrayNode;
  /**
   * The total number of results found
   */
  total: number;
  /**
   * Resource types the search was performed against
   */
  types: string[];
}

export interface JsonSearchResponse {
  aggregations?: ArrayNode;
  /**
   * The total number of pages
   */
  pageCount: number;
  /**
   * The current page number
   */
  pageNumber: number;
  /**
   * The current page size
   */
  pageSize: number;
  /**
   * Search results
   */
  results: ArrayNode;
  /**
   * The total number of results found
   */
  total: number;
  /**
   * Resource types the search was performed against
   */
  types: string[];
}

export interface SearchAggregation {
  /**
   * The field used for aggregation
   */
  field?: string;
  /**
   * The name of the aggregation. The response aggregation uses this name.
   */
  name?: string;
  /**
   * The order in which aggregation results are sorted
   */
  order?: string[];
  /**
   * The number aggregations results to return out of the entire result set
   */
  size?: number;
  /**
   * The type of aggregation to perform
   * Allowed values: COUNT, SUM, AVERAGE, TERM, CONTAINS, STARTS_WITH, ENDS_WITH
   */
  type?: "COUNT" | "SUM" | "AVERAGE" | "TERM" | "CONTAINS" | "STARTS_WITH" | "ENDS_WITH";
  /**
   * A value to use for aggregation
   */
  value?: string;
}

export interface SearchCriteria {
  /**
   * Set date format for criteria values when using date range search type.  Supports Java date format syntax, example yyyy-MM-dd'T'HH:mm:ss.SSSX.
   */
  dateFormat?: string;
  /**
   * The end value of the range. This field is used for range search types.
   */
  endValue?: string;
  /**
   * Field names to search against
   */
  fields?: string[];
  /**
   * Groups multiple conditions
   */
  group?: SearchCriteria[];
  /**
   * How to apply this search criteria against other criteria
   * Allowed values: AND, OR, NOT
   */
  operator?: "AND" | "OR" | "NOT";
  /**
   * The start value of the range. This field is used for range search types.
   */
  startValue?: string;
  /**
   * Allowed values: EXACT, CONTAINS, STARTS_WITH, REQUIRED_FIELDS, RANGE, DATE_RANGE, LESS_THAN, LESS_THAN_EQUAL_TO, GREATER_THAN, GREATER_THAN_EQUAL_TO, SIMPLE, TERM, TERMS, QUERY_STRING, MATCH_ALL, REGEX
   */
  type?: string;
  /**
   * A value for the search to match against
   */
  value?: string;
  /**
   * A list of values for the search to match against
   */
  values?: string[];
}

export interface SearchRequest {
  /**
   * Aggregation criteria
   */
  aggregations?: SearchAggregation[];
  /**
   * Provides more details about a specified resource
   */
  expand?: string[];
  /**
   * The page of resources you want to retrieve
   */
  pageNumber?: number;
  /**
   * The number of results per page
   */
  pageSize?: number;
  /**
   * The search criteria
   */
  query?: SearchCriteria[];
  /**
   * A List of strings.  Possible values are any field in the resource you are searching on.  The other option is to use ALL_FIELDS, when this is provided all fields in the resource will be returned in the search results.
   */
  returnFields?: string[];
  /**
   * Multi-value sort order, list of multiple sort values
   */
  sort?: SearchSort[];
  /**
   * The field in the resource that you want to sort the results by
   */
  sortBy?: string;
  /**
   * The sort order for results
   * Allowed values: ASC, DESC, SCORE
   */
  sortOrder?: "ASC" | "DESC" | "SCORE";
  /**
   * Resource domain type to search
   */
  types: string[];
}

export interface SearchSort {
  /**
   * The field in the resource that you want to sort the results by
   */
  sortBy?: string;
  /**
   * The sort order for results
   * Allowed values: ASC, DESC, SCORE
   */
  sortOrder?: "ASC" | "DESC" | "SCORE";
}

export interface SuggestSearchCriteria {
  /**
   * Set date format for criteria values when using date range search type.  Supports Java date format syntax, example yyyy-MM-dd'T'HH:mm:ss.SSSX.
   */
  dateFormat?: string;
  /**
   * The end value of the range. This field is used for range search types.
   */
  endValue?: string;
  /**
   * Field names to search against
   */
  fields?: string[];
  /**
   * Groups multiple conditions
   */
  group?: SuggestSearchCriteria[];
  /**
   * How to apply this search criteria against other criteria
   * Allowed values: AND, OR, NOT
   */
  operator?: "AND" | "OR" | "NOT";
  /**
   * The start value of the range. This field is used for range search types.
   */
  startValue?: string;
  /**
   * A value for the search to match against
   */
  value?: string;
  /**
   * A list of values for the search to match against
   */
  values?: string[];
}

export interface SuggestSearchRequest {
  /**
   * Provides more details about a specified resource
   */
  expand?: string[];
  /**
   * Suggest query
   */
  query: SuggestSearchCriteria[];
  /**
   * Resource domain type to search
   */
  types: string[];
}

export interface TranscriptSearchCriteria {
  /**
   * Set date format for criteria values when using date range search type.  Supports Java date format syntax, example yyyy-MM-dd'T'HH:mm:ss.SSSX.
   */
  dateFormat?: string;
  /**
   * The end value of the range. This field is used for range search types.
   */
  endValue?: string;
  /**
   * Field names to search against
   */
  fields?: string[];
  /**
   * Groups multiple conditions
   */
  group?: TranscriptSearchCriteria[];
  /**
   * How to apply this search criteria against other criteria
   * Allowed values: AND, OR, NOT
   */
  operator?: "AND" | "OR" | "NOT";
  /**
   * The start value of the range. This field is used for range search types.
   */
  startValue?: string;
  /**
   * Allowed values: EXACT, EXACT_PHRASE, PHRASE, DATE_RANGE, RANGE, GREATER_THAN, LESS_THAN, REQUIRED_FIELDS
   */
  type?: "EXACT" | "EXACT_PHRASE" | "PHRASE" | "DATE_RANGE" | "RANGE" | "GREATER_THAN" | "LESS_THAN" | "REQUIRED_FIELDS";
  /**
   * A value for the search to match against
   */
  value?: string;
  /**
   * A list of values for the search to match against
   */
  values?: string[];
}

export interface TranscriptSearchRequest {
  /**
   * The page of resources you want to retrieve
   */
  pageNumber?: number;
  /**
   * The number of results per page
   */
  pageSize?: number;
  /**
   * The search criteria
   */
  query?: TranscriptSearchCriteria[];
  returnFields?: string[];
  /**
   * Multi-value sort order, list of multiple sort values
   */
  sort?: SearchSort[];
  /**
   * The field in the resource that you want to sort the results by
   */
  sortBy?: string;
  /**
   * The sort order for results
   * Allowed values: ASC, DESC, SCORE
   */
  sortOrder?: "ASC" | "DESC" | "SCORE";
  /**
   * Resource domain type to search
   */
  types: string[];
}

/** Options for {@link getDocumentationGknSearch}. */
export interface getDocumentationGknSearchOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getDocumentationGknSearch calls the GET /api/v2/documentation/gkn/search endpoint. Search gkn documentation using the q64 value returned from a previous search
 */
export declare function getDocumentationGknSearch(
  client: GenesysPKCEClient,
  q64: string,
  options?: getDocumentationGknSearchOptions
): Promise<GKNDocumentationSearchResponse>;

/** Options for {@link getDocumentationSearch}. */
export interface getDocumentationSearchOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getDocumentationSearch calls the GET /api/v2/documentation/search endpoint. Search documentation using the q64 value returned from a previous search
 */
export declare function getDocumentationSearch(
  client: GenesysPKCEClient,
  q64: string,
  options?: getDocumentationSearchOptions
): Promise<DocumentationSearchResponse>;

/** Options for {@link getSearch}. */
export interface getSearchOptions {
  /**
   * Which fields, if any, to expand
   * Allowed values: routingStatus, presence, integrationPresence, conversationSummary, outOfOffice, geolocation, station, authorization, lasttokenissued, authorization.unusedRoles, team, workPlanBidRanks, externalContactsSettings, groups, customAttributes, profileSkills, certifications, locations, skills, languages, languagePreference, employerInfo, biography, dateLastLogin, dateWelcomeSent, callerUser.routingStatus, callerUser.primaryPresence, callerUser.conversationSummary, callerUser.outOfOffice, callerUser.geolocation, conversations, transcription, images, addressVerificationDetails
   */
  expand?: string[];
  /**
   * profile
   * Default: true
   */
  profile?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSearch calls the GET /api/v2/search endpoint. Search using the q64 value returned from a previous search.
 */
export declare function getSearch(
  client: GenesysPKCEClient,
  q64: string,
  options?: getSearchOptions
): Promise<JsonNodeSearchResponse>;

/** Options for {@link getSearchSuggest}. */
export interface getSearchSuggestOptions {
  /**
   * Which fields, if any, to expand
   * Allowed values: routingStatus, presence, integrationPresence, conversationSummary, outOfOffice, geolocation, station, authorization, lasttokenissued, authorization.unusedRoles, team, workPlanBidRanks, externalContactsSettings, groups, customAttributes, profileSkills, certifications, locations, skills, languages, languagePreference, employerInfo, biography, dateLastLogin, dateWelcomeSent, callerUser.routingStatus, callerUser.primaryPresence, callerUser.conversationSummary, callerUser.outOfOffice, callerUser.geolocation, conversations, transcription, images, addressVerificationDetails
   */
  expand?: string[];
  /**
   * profile
   * Default: true
   */
  profile?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSearchSuggest calls the GET /api/v2/search/suggest endpoint. Suggest resources using the q64 value returned from a previous suggest query.
 */
export declare function getSearchSuggest(
  client: GenesysPKCEClient,
  q64: string,
  options?: getSearchSuggestOptions
): Promise<JsonNodeSearchResponse>;

/** Options for {@link postDocumentationGknSearch}. */
export interface postDocumentationGknSearchOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postDocumentationGknSearch calls the POST /api/v2/documentation/gkn/search endpoint. Search gkn documentation
 */
export declare function postDocumentationGknSearch(
  client: GenesysPKCEClient,
  body: GKNDocumentationSearchRequest,
  options?: postDocumentationGknSearchOptions
): Promise<GKNDocumentationSearchResponse>;

/** Options for {@link postDocumentationSearch}. */
export interface postDocumentationSearchOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postDocumentationSearch calls the POST /api/v2/documentation/search endpoint. Search documentation
 */
export declare function postDocumentationSearch(
  client: GenesysPKCEClient,
  body: DocumentationSearchRequest,
  options?: postDocumentationSearchOptions
): Promise<DocumentationSearchResponse>;

/** Options for {@link postSearch}. */
export interface postSearchOptions {
  /**
   * profile
   * Default: true
   */
  profile?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postSearch calls the POST /api/v2/search endpoint. Search resources.
 */
export declare function postSearch(
  client: GenesysPKCEClient,
  body: SearchRequest,
  options?: postSearchOptions
): Promise<JsonNodeSearchResponse>;

/** Options for {@link postSearchSuggest}. */
export interface postSearchSuggestOptions {
  /**
   * profile
   * Default: true
   */
  profile?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postSearchSuggest calls the POST /api/v2/search/suggest endpoint. Suggest resources.
 */
export declare function postSearchSuggest(
  client: GenesysPKCEClient,
  body: SuggestSearchRequest,
  options?: postSearchSuggestOptions
): Promise<JsonNodeSearchResponse>;

/** Options for {@link postSpeechandtextanalyticsTranscriptsSearch}. */
export interface postSpeechandtextanalyticsTranscriptsSearchOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postSpeechandtextanalyticsTranscriptsSearch calls the POST /api/v2/speechandtextanalytics/transcripts/search endpoint. Search resources.
 */
export declare function postSpeechandtextanalyticsTranscriptsSearch(
  client: GenesysPKCEClient,
  body: TranscriptSearchRequest,
  options?: postSpeechandtextanalyticsTranscriptsSearchOptions
): Promise<JsonSearchResponse>;

