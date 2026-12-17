import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface BatchGetCustomerIntentsRequest {
  /**
   * Customer intent IDs to retrieve
   */
  ids: string[];
}

export interface BulkAddSourceIntentsRequest {
  /**
   * List of items to add
   */
  items: SourceIntent[];
}

export interface BulkRemoveSourceIntentsRequest {
  /**
   * List of ids to delete
   */
  items: string[];
}

export interface BulkResults {
  /**
   * Id of source intent
   */
  id?: string;
  /**
   * Result of operation
   */
  success?: boolean;
}

export interface BulkSourceIntentsResponse {
  /**
   * Count of errors
   */
  errorCount?: number;
  /**
   * List of ids failed to be added or removed
   */
  errorResultIds?: string[];
  /**
   * Results of operation
   */
  results?: BulkResults[];
}

export interface CustomerIntent {
  /**
   * CategoryId of the customer intent
   */
  categoryId: string;
  /**
   * Description of the customer intent
   */
  description: string;
  /**
   * Expiry time in hours of the customer intent
   */
  expiryTime: number;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Name of the customer intent
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface CustomerIntentAssignmentListing {
  entities?: CustomerIntentAssignmentResponse[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
}

export interface CustomerIntentAssignmentRequest {
  /**
   * Id of conversation assignment occurred in
   */
  conversationId?: string;
  /**
   * Id of session assignment occurred in
   */
  sessionId?: string;
  /**
   * Id of the source of assignment
   */
  sourceId?: string;
  /**
   * Type of source of assignment
   * Allowed values: Bot, Case, Copilot, Digitalbot, Segment, Topic, Unknown
   */
  sourceType?: "Bot" | "Case" | "Copilot" | "Digitalbot" | "Segment" | "Topic" | "Unknown";
}

export interface CustomerIntentAssignmentResponse {
  /**
   * Category of the customer intent
   * @readonly
   */
  category?: AddressableEntityRef;
  /**
   * Customer intent assigned
   * @readonly
   */
  customerIntent?: DomainEntityRef;
  /**
   * Date of the most recent assignment. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateMostRecentlyAssigned?: string;
}

export interface CustomerIntentListing {
  entities?: CustomerIntentResponse[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
}

export interface CustomerIntentPatch {
  /**
   * CategoryId of the customer intent
   */
  categoryId?: string;
  /**
   * Description of the customer intent
   */
  description?: string;
  /**
   * Expiry time in hours of the customer intent
   */
  expiryTime?: number;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface CustomerIntentResponse {
  /**
   * Category of the customer intent
   * @readonly
   */
  category?: AddressableEntityRef;
  /**
   * Creation date of the customer intent. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Description of the customer intent
   */
  description: string;
  /**
   * Expiry time in hours of the customer intent
   */
  expiryTime: number;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Name of the customer intent
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Places where the customer intent is used. Omitted when usage tracking is off or includeUsage is false or omitted. Otherwise, empty when unused or populated with usage entries.
   * @readonly
   */
  usage?: CustomerIntentUsage[];
}

/**
 * A place where a customer intent or category is used
 */
export interface CustomerIntentUsage {
  /**
   * Creation date of the usage. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Whether the usage is for a customer intent or category
   * Allowed values: Intent, Category
   * @readonly
   */
  entityType?: "Intent" | "Category";
  /**
   * Source using the customer intent or category. The selfUri is included when the source type has an addressable Public API resource.
   * @readonly
   */
  source?: DomainEntityRef;
  /**
   * Type of the source using the customer intent or category
   * Allowed values: Bot, Copilot, Digitalbot, Segment, Topic, Unknown
   * @readonly
   */
  sourceType?: "Bot" | "Copilot" | "Digitalbot" | "Segment" | "Topic" | "Unknown";
}

export interface CustomerSourceIntent {
  /**
   * Customer intent source intent is assigned to
   */
  customerIntent?: DomainEntityRef;
  /**
   * Source intent data
   */
  sourceIntent?: SourceIntent;
}

export interface CustomerSourceIntentListing {
  entities?: CustomerSourceIntent[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
}

export interface DomainEntityRef {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface IntentsCategory {
  /**
   * Creation date of the category. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Description of the category
   */
  description: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Name of the category
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Places where the category is used. Omitted when usage tracking is off or includeUsage is false or omitted. Otherwise, empty when unused or populated with usage entries.
   * @readonly
   */
  usage?: CustomerIntentUsage[];
}

export interface IntentsCategoryListing {
  entities?: IntentsCategory[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
}

export interface IntentsCategoryPatch {
  /**
   * Description of the category
   */
  description?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface SourceIntent {
  /**
   * Id of the source
   */
  sourceId?: string;
  /**
   * Id of the source intent
   */
  sourceIntentId?: string;
  /**
   * Name of the source intent
   */
  sourceIntentName?: string;
  /**
   * Name of the source
   */
  sourceName?: string;
  /**
   * Source type
   * Allowed values: Bot, Copilot, Digitalbot, Segment, Topic, Unknown
   */
  sourceType?: "Bot" | "Copilot" | "Digitalbot" | "Segment" | "Topic" | "Unknown";
}

/** Options for {@link deleteIntentsCategory}. */
export interface deleteIntentsCategoryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteIntentsCategory calls the DELETE /api/v2/intents/categories/{categoryId} endpoint. Delete category for categoryId
 */
export declare function deleteIntentsCategory(
  client: GenesysPKCEClient,
  categoryId: string,
  options?: deleteIntentsCategoryOptions
): Promise<void>;

/** Options for {@link deleteIntentsCustomerintent}. */
export interface deleteIntentsCustomerintentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteIntentsCustomerintent calls the DELETE /api/v2/intents/customerintents/{customerIntentId} endpoint. Delete customer intent for customerIntentId
 */
export declare function deleteIntentsCustomerintent(
  client: GenesysPKCEClient,
  customerIntentId: string,
  options?: deleteIntentsCustomerintentOptions
): Promise<void>;

/** Options for {@link getIntentsAssignmentsExternalcontact}. */
export interface getIntentsAssignmentsExternalcontactOptions {
  /**
   * The total page size requested
   * Default: 25
   */
  pageSize?: number;
  /**
   * The page number requested
   * Default: 1
   */
  pageNumber?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntentsAssignmentsExternalcontact calls the GET /api/v2/intents/assignments/externalcontacts/{externalContactId} endpoint. Get customer intent assignments for externalContactId
 */
export declare function getIntentsAssignmentsExternalcontact(
  client: GenesysPKCEClient,
  externalContactId: string,
  options?: getIntentsAssignmentsExternalcontactOptions
): Promise<CustomerIntentAssignmentListing>;

/**
 * getIntentsAssignmentsExternalcontactAllPages calls the GET /api/v2/intents/assignments/externalcontacts/{externalContactId} endpoint for every page and returns all entities. Get customer intent assignments for externalContactId
 */
export declare function getIntentsAssignmentsExternalcontactAllPages(
  client: GenesysPKCEClient,
  externalContactId: string,
  options?: getIntentsAssignmentsExternalcontactOptions
): Promise<CustomerIntentAssignmentResponse[]>;

/** Options for {@link getIntentsCategories}. */
export interface getIntentsCategoriesOptions {
  /**
   * The total page size requested
   * Default: 25
   */
  pageSize?: number;
  /**
   * The page number requested
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Search query value to filter results by
   */
  queryValue?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntentsCategories calls the GET /api/v2/intents/categories endpoint. Get categories
 */
export declare function getIntentsCategories(
  client: GenesysPKCEClient,
  options?: getIntentsCategoriesOptions
): Promise<IntentsCategoryListing>;

/**
 * getIntentsCategoriesAllPages calls the GET /api/v2/intents/categories endpoint for every page and returns all entities. Get categories
 */
export declare function getIntentsCategoriesAllPages(
  client: GenesysPKCEClient,
  options?: getIntentsCategoriesOptions
): Promise<IntentsCategory[]>;

/** Options for {@link getIntentsCategory}. */
export interface getIntentsCategoryOptions {
  /**
   * When usage tracking is enabled, usage is absent when includeUsage is false or omitted, empty when no usage exists, and populated when usage exists. includeUsage is ignored when usage tracking is off.
   */
  includeUsage?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntentsCategory calls the GET /api/v2/intents/categories/{categoryId} endpoint. Get category for categoryId
 */
export declare function getIntentsCategory(
  client: GenesysPKCEClient,
  categoryId: string,
  options?: getIntentsCategoryOptions
): Promise<IntentsCategory>;

/** Options for {@link getIntentsCustomerintent}. */
export interface getIntentsCustomerintentOptions {
  /**
   * When usage tracking is enabled, usage is absent when includeUsage is false or omitted, empty when no usage exists, and populated when usage exists. includeUsage is ignored when usage tracking is off.
   */
  includeUsage?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntentsCustomerintent calls the GET /api/v2/intents/customerintents/{customerIntentId} endpoint. Get customer intent for customerIntentId
 */
export declare function getIntentsCustomerintent(
  client: GenesysPKCEClient,
  customerIntentId: string,
  options?: getIntentsCustomerintentOptions
): Promise<CustomerIntentResponse>;

/** Options for {@link getIntentsCustomerintentSourceintents}. */
export interface getIntentsCustomerintentSourceintentsOptions {
  /**
   * The total page size requested
   * Default: 25
   */
  pageSize?: number;
  /**
   * The page number requested
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Search query value to filter results by
   */
  queryValue?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntentsCustomerintentSourceintents calls the GET /api/v2/intents/customerintents/{customerIntentId}/sourceintents endpoint. Get source intents mapped to a customer intent
 */
export declare function getIntentsCustomerintentSourceintents(
  client: GenesysPKCEClient,
  customerIntentId: string,
  options?: getIntentsCustomerintentSourceintentsOptions
): Promise<CustomerSourceIntentListing>;

/**
 * getIntentsCustomerintentSourceintentsAllPages calls the GET /api/v2/intents/customerintents/{customerIntentId}/sourceintents endpoint for every page and returns all entities. Get source intents mapped to a customer intent
 */
export declare function getIntentsCustomerintentSourceintentsAllPages(
  client: GenesysPKCEClient,
  customerIntentId: string,
  options?: getIntentsCustomerintentSourceintentsOptions
): Promise<CustomerSourceIntent[]>;

/** Options for {@link getIntentsCustomerintents}. */
export interface getIntentsCustomerintentsOptions {
  /**
   * The total page size requested
   * Default: 25
   */
  pageSize?: number;
  /**
   * The page number requested
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Search query value to filter results by
   */
  queryValue?: string;
  /**
   * CategoryId to filter query by
   */
  categoryId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntentsCustomerintents calls the GET /api/v2/intents/customerintents endpoint. Get customer intents
 */
export declare function getIntentsCustomerintents(
  client: GenesysPKCEClient,
  options?: getIntentsCustomerintentsOptions
): Promise<CustomerIntentListing>;

/**
 * getIntentsCustomerintentsAllPages calls the GET /api/v2/intents/customerintents endpoint for every page and returns all entities. Get customer intents
 */
export declare function getIntentsCustomerintentsAllPages(
  client: GenesysPKCEClient,
  options?: getIntentsCustomerintentsOptions
): Promise<CustomerIntentResponse[]>;

/** Options for {@link getIntentsSourceintents}. */
export interface getIntentsSourceintentsOptions {
  /**
   * The total page size requested
   * Default: 25
   */
  pageSize?: number;
  /**
   * The page number requested
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Source Type to query by. If none selected default response will be for type Segment.
   * Allowed values: Bot, Copilot, Digitalbot, Segment, Topic, Unknown
   */
  type?: "Bot" | "Copilot" | "Digitalbot" | "Segment" | "Topic" | "Unknown";
  /**
   * Source Id to query by. Only required for sourceType: Copilot, Bot, Digitalbot
   */
  sourceId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIntentsSourceintents calls the GET /api/v2/intents/sourceintents endpoint. Get all mapped source intents by type. If no type selected default is type Segment
 */
export declare function getIntentsSourceintents(
  client: GenesysPKCEClient,
  options?: getIntentsSourceintentsOptions
): Promise<CustomerSourceIntentListing>;

/**
 * getIntentsSourceintentsAllPages calls the GET /api/v2/intents/sourceintents endpoint for every page and returns all entities. Get all mapped source intents by type. If no type selected default is type Segment
 */
export declare function getIntentsSourceintentsAllPages(
  client: GenesysPKCEClient,
  options?: getIntentsSourceintentsOptions
): Promise<CustomerSourceIntent[]>;

/** Options for {@link patchIntentsCategory}. */
export interface patchIntentsCategoryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchIntentsCategory calls the PATCH /api/v2/intents/categories/{categoryId} endpoint. Patch category for categoryId
 */
export declare function patchIntentsCategory(
  client: GenesysPKCEClient,
  categoryId: string,
  body: IntentsCategoryPatch,
  options?: patchIntentsCategoryOptions
): Promise<IntentsCategory>;

/** Options for {@link patchIntentsCustomerintent}. */
export interface patchIntentsCustomerintentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchIntentsCustomerintent calls the PATCH /api/v2/intents/customerintents/{customerIntentId} endpoint. Patch customer intent for customerIntentId
 */
export declare function patchIntentsCustomerintent(
  client: GenesysPKCEClient,
  customerIntentId: string,
  body: CustomerIntentPatch,
  options?: patchIntentsCustomerintentOptions
): Promise<CustomerIntentResponse>;

/** Options for {@link postIntentsAssignmentsExternalcontactCustomerintentAssignment}. */
export interface postIntentsAssignmentsExternalcontactCustomerintentAssignmentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postIntentsAssignmentsExternalcontactCustomerintentAssignment calls the POST /api/v2/intents/assignments/externalcontacts/{externalContactId}/customerintents/{customerIntentId}/assignment endpoint. Create customer intent assignment for external contact
 */
export declare function postIntentsAssignmentsExternalcontactCustomerintentAssignment(
  client: GenesysPKCEClient,
  externalContactId: string,
  customerIntentId: string,
  body: CustomerIntentAssignmentRequest,
  options?: postIntentsAssignmentsExternalcontactCustomerintentAssignmentOptions
): Promise<CustomerIntentAssignmentResponse>;

/** Options for {@link postIntentsCategories}. */
export interface postIntentsCategoriesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postIntentsCategories calls the POST /api/v2/intents/categories endpoint. Create category
 */
export declare function postIntentsCategories(
  client: GenesysPKCEClient,
  body: IntentsCategory,
  options?: postIntentsCategoriesOptions
): Promise<IntentsCategory>;

/** Options for {@link postIntentsCustomerintentSourceintentsBulkAdd}. */
export interface postIntentsCustomerintentSourceintentsBulkAddOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postIntentsCustomerintentSourceintentsBulkAdd calls the POST /api/v2/intents/customerintents/{customerIntentId}/sourceintents/bulk/add endpoint. Bulk add source intents to a customer intent
 */
export declare function postIntentsCustomerintentSourceintentsBulkAdd(
  client: GenesysPKCEClient,
  customerIntentId: string,
  body: BulkAddSourceIntentsRequest,
  options?: postIntentsCustomerintentSourceintentsBulkAddOptions
): Promise<BulkSourceIntentsResponse>;

/** Options for {@link postIntentsCustomerintentSourceintentsBulkRemove}. */
export interface postIntentsCustomerintentSourceintentsBulkRemoveOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postIntentsCustomerintentSourceintentsBulkRemove calls the POST /api/v2/intents/customerintents/{customerIntentId}/sourceintents/bulk/remove endpoint. Bulk remove source intents mapped to a customer intent
 */
export declare function postIntentsCustomerintentSourceintentsBulkRemove(
  client: GenesysPKCEClient,
  customerIntentId: string,
  body: BulkRemoveSourceIntentsRequest,
  options?: postIntentsCustomerintentSourceintentsBulkRemoveOptions
): Promise<BulkSourceIntentsResponse>;

/** Options for {@link postIntentsCustomerintents}. */
export interface postIntentsCustomerintentsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postIntentsCustomerintents calls the POST /api/v2/intents/customerintents endpoint. Create customer intents
 */
export declare function postIntentsCustomerintents(
  client: GenesysPKCEClient,
  body: CustomerIntent,
  options?: postIntentsCustomerintentsOptions
): Promise<CustomerIntentResponse>;

/** Options for {@link postIntentsCustomerintentsBulkRetrieve}. */
export interface postIntentsCustomerintentsBulkRetrieveOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postIntentsCustomerintentsBulkRetrieve calls the POST /api/v2/intents/customerintents/bulk/retrieve endpoint. Get customer intents by IDs
 */
export declare function postIntentsCustomerintentsBulkRetrieve(
  client: GenesysPKCEClient,
  body: BatchGetCustomerIntentsRequest,
  options?: postIntentsCustomerintentsBulkRetrieveOptions
): Promise<CustomerIntentResponse[]>;

