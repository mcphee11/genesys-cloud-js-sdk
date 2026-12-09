import type { GenesysPKCEClient } from './client.min.js';

export interface ArrayNode {
}

export interface DocumentationResult {
  "service-area"?: number[];
  categories?: number[];
  content?: string;
  description?: string;
  excerpt?: string;
  facet_feature?: number[];
  facet_role?: number[];
  facet_service?: number[];
  faq_categories?: number[];
  get_type?: string;
  id: number;
  link?: string;
  modified?: string;
  name?: string;
  releasenote_category?: number[];
  releasenote_tag?: number[];
  service?: number[];
  slug?: string;
  title?: string;
  video_categories?: number[];
}

export interface DocumentationSearchCriteria {
  dateFormat?: string;
  endValue?: string;
  fields?: string[];
  group?: DocumentationSearchCriteria[];
  operator?: "AND" | "OR" | "NOT";
  startValue?: string;
  type: "EXACT" | "STARTS_WITH" | "CONTAINS" | "TERM" | "TERMS" | "MATCH_ALL" | "SIMPLE" | "QUERY_STRING" | "MULTI_MATCH";
  value?: string;
  values?: string[];
}

export interface DocumentationSearchRequest {
  pageNumber?: number;
  pageSize?: number;
  query?: DocumentationSearchCriteria[];
  sort?: SearchSort[];
  sortBy?: string;
  sortOrder?: "ASC" | "DESC" | "SCORE";
}

export interface DocumentationSearchResponse {
  currentPage?: string;
  nextPage?: string;
  pageCount: number;
  pageNumber: number;
  pageSize: number;
  previousPage?: string;
  results: DocumentationResult[];
  total: number;
  types: string[];
}

export interface GKNDocumentationResult {
  _type: string;
  content?: string;
  link?: string;
  title?: string;
}

export interface GKNDocumentationSearchCriteria {
  dateFormat?: string;
  endValue?: string;
  fields?: string[];
  group?: GKNDocumentationSearchCriteria[];
  operator?: "AND" | "OR" | "NOT";
  startValue?: string;
  type: "SIMPLE";
  value?: string;
  values?: string[];
}

export interface GKNDocumentationSearchRequest {
  pageNumber?: number;
  pageSize?: number;
  query?: GKNDocumentationSearchCriteria[];
  sort?: SearchSort[];
  sortBy?: string;
  sortOrder?: "ASC" | "DESC" | "SCORE";
}

export interface GKNDocumentationSearchResponse {
  currentPage?: string;
  nextPage?: string;
  pageCount: number;
  pageNumber: number;
  pageSize: number;
  previousPage?: string;
  results: GKNDocumentationResult[];
  total: number;
  types: string[];
}

export interface JsonNodeSearchResponse {
  aggregations?: ArrayNode;
  currentPage?: string;
  nextPage?: string;
  pageCount: number;
  pageNumber: number;
  pageSize: number;
  previousPage?: string;
  results: ArrayNode;
  total: number;
  types: string[];
}

export interface JsonSearchResponse {
  aggregations?: ArrayNode;
  pageCount: number;
  pageNumber: number;
  pageSize: number;
  results: ArrayNode;
  total: number;
  types: string[];
}

export interface SearchAggregation {
  field?: string;
  name?: string;
  order?: string[];
  size?: number;
  type?: "COUNT" | "SUM" | "AVERAGE" | "TERM" | "CONTAINS" | "STARTS_WITH" | "ENDS_WITH";
  value?: string;
}

export interface SearchCriteria {
  dateFormat?: string;
  endValue?: string;
  fields?: string[];
  group?: SearchCriteria[];
  operator?: "AND" | "OR" | "NOT";
  startValue?: string;
  type?: string;
  value?: string;
  values?: string[];
}

export interface SearchRequest {
  aggregations?: SearchAggregation[];
  expand?: string[];
  pageNumber?: number;
  pageSize?: number;
  query?: SearchCriteria[];
  returnFields?: string[];
  sort?: SearchSort[];
  sortBy?: string;
  sortOrder?: "ASC" | "DESC" | "SCORE";
  types: string[];
}

export interface SearchSort {
  sortBy?: string;
  sortOrder?: "ASC" | "DESC" | "SCORE";
}

export interface SuggestSearchCriteria {
  dateFormat?: string;
  endValue?: string;
  fields?: string[];
  group?: SuggestSearchCriteria[];
  operator?: "AND" | "OR" | "NOT";
  startValue?: string;
  value?: string;
  values?: string[];
}

export interface SuggestSearchRequest {
  expand?: string[];
  query: SuggestSearchCriteria[];
  types: string[];
}

export interface TranscriptSearchCriteria {
  dateFormat?: string;
  endValue?: string;
  fields?: string[];
  group?: TranscriptSearchCriteria[];
  operator?: "AND" | "OR" | "NOT";
  startValue?: string;
  type?: "EXACT" | "EXACT_PHRASE" | "PHRASE" | "DATE_RANGE" | "RANGE" | "GREATER_THAN" | "LESS_THAN" | "REQUIRED_FIELDS";
  value?: string;
  values?: string[];
}

export interface TranscriptSearchRequest {
  pageNumber?: number;
  pageSize?: number;
  query?: TranscriptSearchCriteria[];
  returnFields?: string[];
  sort?: SearchSort[];
  sortBy?: string;
  sortOrder?: "ASC" | "DESC" | "SCORE";
  types: string[];
}

export interface getDocumentationGknSearchOptions {
  signal?: AbortSignal;
}
export declare function getDocumentationGknSearch(
  client: GenesysPKCEClient,
  q64: string,
  options?: getDocumentationGknSearchOptions
): Promise<GKNDocumentationSearchResponse>;

export interface getDocumentationSearchOptions {
  signal?: AbortSignal;
}
export declare function getDocumentationSearch(
  client: GenesysPKCEClient,
  q64: string,
  options?: getDocumentationSearchOptions
): Promise<DocumentationSearchResponse>;

export interface getSearchOptions {
  expand?: string[];
  profile?: boolean;
  signal?: AbortSignal;
}
export declare function getSearch(
  client: GenesysPKCEClient,
  q64: string,
  options?: getSearchOptions
): Promise<JsonNodeSearchResponse>;

export interface getSearchSuggestOptions {
  expand?: string[];
  profile?: boolean;
  signal?: AbortSignal;
}
export declare function getSearchSuggest(
  client: GenesysPKCEClient,
  q64: string,
  options?: getSearchSuggestOptions
): Promise<JsonNodeSearchResponse>;

export interface postDocumentationGknSearchOptions {
  signal?: AbortSignal;
}
export declare function postDocumentationGknSearch(
  client: GenesysPKCEClient,
  body: GKNDocumentationSearchRequest,
  options?: postDocumentationGknSearchOptions
): Promise<GKNDocumentationSearchResponse>;

export interface postDocumentationSearchOptions {
  signal?: AbortSignal;
}
export declare function postDocumentationSearch(
  client: GenesysPKCEClient,
  body: DocumentationSearchRequest,
  options?: postDocumentationSearchOptions
): Promise<DocumentationSearchResponse>;

export interface postSearchOptions {
  profile?: boolean;
  signal?: AbortSignal;
}
export declare function postSearch(
  client: GenesysPKCEClient,
  body: SearchRequest,
  options?: postSearchOptions
): Promise<JsonNodeSearchResponse>;

export interface postSearchSuggestOptions {
  profile?: boolean;
  signal?: AbortSignal;
}
export declare function postSearchSuggest(
  client: GenesysPKCEClient,
  body: SuggestSearchRequest,
  options?: postSearchSuggestOptions
): Promise<JsonNodeSearchResponse>;

export interface postSpeechandtextanalyticsTranscriptsSearchOptions {
  signal?: AbortSignal;
}
export declare function postSpeechandtextanalyticsTranscriptsSearch(
  client: GenesysPKCEClient,
  body: TranscriptSearchRequest,
  options?: postSpeechandtextanalyticsTranscriptsSearchOptions
): Promise<JsonSearchResponse>;

