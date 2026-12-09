import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface BatchGetCustomerIntentsRequest {
  ids: string[];
}

export interface BulkAddSourceIntentsRequest {
  items: SourceIntent[];
}

export interface BulkRemoveSourceIntentsRequest {
  items: string[];
}

export interface BulkResults {
  id?: string;
  success?: boolean;
}

export interface BulkSourceIntentsResponse {
  errorCount?: number;
  errorResultIds?: string[];
  results?: BulkResults[];
}

export interface CustomerIntent {
  categoryId: string;
  description: string;
  expiryTime: number;
  id?: string;
  name: string;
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
  conversationId?: string;
  sessionId?: string;
  sourceId?: string;
  sourceType?: "Bot" | "Case" | "Copilot" | "Digitalbot" | "Segment" | "Topic" | "Unknown";
}

export interface CustomerIntentAssignmentResponse {
  category?: AddressableEntityRef;
  customerIntent?: DomainEntityRef;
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
  categoryId?: string;
  description?: string;
  expiryTime?: number;
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface CustomerIntentResponse {
  category?: AddressableEntityRef;
  dateCreated?: string;
  description: string;
  expiryTime: number;
  id?: string;
  name: string;
  selfUri?: string;
  usage?: CustomerIntentUsage[];
}

export interface CustomerIntentUsage {
  dateCreated?: string;
  entityType?: "Intent" | "Category";
  source?: DomainEntityRef;
  sourceType?: "Bot" | "Copilot" | "Digitalbot" | "Segment" | "Topic" | "Unknown";
}

export interface CustomerSourceIntent {
  customerIntent?: DomainEntityRef;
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
  dateCreated?: string;
  description: string;
  id?: string;
  name: string;
  selfUri?: string;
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
  description?: string;
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface SourceIntent {
  sourceId?: string;
  sourceIntentId?: string;
  sourceIntentName?: string;
  sourceName?: string;
  sourceType?: "Bot" | "Copilot" | "Digitalbot" | "Segment" | "Topic" | "Unknown";
}

export interface deleteIntentsCategoryOptions {
  signal?: AbortSignal;
}
export declare function deleteIntentsCategory(
  client: GenesysPKCEClient,
  categoryId: string,
  options?: deleteIntentsCategoryOptions
): Promise<void>;

export interface deleteIntentsCustomerintentOptions {
  signal?: AbortSignal;
}
export declare function deleteIntentsCustomerintent(
  client: GenesysPKCEClient,
  customerIntentId: string,
  options?: deleteIntentsCustomerintentOptions
): Promise<void>;

export interface getIntentsAssignmentsExternalcontactOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getIntentsAssignmentsExternalcontact(
  client: GenesysPKCEClient,
  externalContactId: string,
  options?: getIntentsAssignmentsExternalcontactOptions
): Promise<CustomerIntentAssignmentListing>;

export declare function getIntentsAssignmentsExternalcontactAllPages(
  client: GenesysPKCEClient,
  externalContactId: string,
  options?: getIntentsAssignmentsExternalcontactOptions
): Promise<CustomerIntentAssignmentResponse[]>;

export interface getIntentsCategoriesOptions {
  pageSize?: number;
  pageNumber?: number;
  queryValue?: string;
  signal?: AbortSignal;
}
export declare function getIntentsCategories(
  client: GenesysPKCEClient,
  options?: getIntentsCategoriesOptions
): Promise<IntentsCategoryListing>;

export declare function getIntentsCategoriesAllPages(
  client: GenesysPKCEClient,
  options?: getIntentsCategoriesOptions
): Promise<IntentsCategory[]>;

export interface getIntentsCategoryOptions {
  includeUsage?: boolean;
  signal?: AbortSignal;
}
export declare function getIntentsCategory(
  client: GenesysPKCEClient,
  categoryId: string,
  options?: getIntentsCategoryOptions
): Promise<IntentsCategory>;

export interface getIntentsCustomerintentOptions {
  includeUsage?: boolean;
  signal?: AbortSignal;
}
export declare function getIntentsCustomerintent(
  client: GenesysPKCEClient,
  customerIntentId: string,
  options?: getIntentsCustomerintentOptions
): Promise<CustomerIntentResponse>;

export interface getIntentsCustomerintentSourceintentsOptions {
  pageSize?: number;
  pageNumber?: number;
  queryValue?: string;
  signal?: AbortSignal;
}
export declare function getIntentsCustomerintentSourceintents(
  client: GenesysPKCEClient,
  customerIntentId: string,
  options?: getIntentsCustomerintentSourceintentsOptions
): Promise<CustomerSourceIntentListing>;

export declare function getIntentsCustomerintentSourceintentsAllPages(
  client: GenesysPKCEClient,
  customerIntentId: string,
  options?: getIntentsCustomerintentSourceintentsOptions
): Promise<CustomerSourceIntent[]>;

export interface getIntentsCustomerintentsOptions {
  pageSize?: number;
  pageNumber?: number;
  queryValue?: string;
  categoryId?: string;
  signal?: AbortSignal;
}
export declare function getIntentsCustomerintents(
  client: GenesysPKCEClient,
  options?: getIntentsCustomerintentsOptions
): Promise<CustomerIntentListing>;

export declare function getIntentsCustomerintentsAllPages(
  client: GenesysPKCEClient,
  options?: getIntentsCustomerintentsOptions
): Promise<CustomerIntentResponse[]>;

export interface getIntentsSourceintentsOptions {
  pageSize?: number;
  pageNumber?: number;
  type?: string;
  sourceId?: string;
  signal?: AbortSignal;
}
export declare function getIntentsSourceintents(
  client: GenesysPKCEClient,
  options?: getIntentsSourceintentsOptions
): Promise<CustomerSourceIntentListing>;

export declare function getIntentsSourceintentsAllPages(
  client: GenesysPKCEClient,
  options?: getIntentsSourceintentsOptions
): Promise<CustomerSourceIntent[]>;

export interface patchIntentsCategoryOptions {
  signal?: AbortSignal;
}
export declare function patchIntentsCategory(
  client: GenesysPKCEClient,
  categoryId: string,
  body: IntentsCategoryPatch,
  options?: patchIntentsCategoryOptions
): Promise<IntentsCategory>;

export interface patchIntentsCustomerintentOptions {
  signal?: AbortSignal;
}
export declare function patchIntentsCustomerintent(
  client: GenesysPKCEClient,
  customerIntentId: string,
  body: CustomerIntentPatch,
  options?: patchIntentsCustomerintentOptions
): Promise<CustomerIntentResponse>;

export interface postIntentsAssignmentsExternalcontactCustomerintentAssignmentOptions {
  signal?: AbortSignal;
}
export declare function postIntentsAssignmentsExternalcontactCustomerintentAssignment(
  client: GenesysPKCEClient,
  externalContactId: string,
  customerIntentId: string,
  body: CustomerIntentAssignmentRequest,
  options?: postIntentsAssignmentsExternalcontactCustomerintentAssignmentOptions
): Promise<CustomerIntentAssignmentResponse>;

export interface postIntentsCategoriesOptions {
  signal?: AbortSignal;
}
export declare function postIntentsCategories(
  client: GenesysPKCEClient,
  body: IntentsCategory,
  options?: postIntentsCategoriesOptions
): Promise<IntentsCategory>;

export interface postIntentsCustomerintentSourceintentsBulkAddOptions {
  signal?: AbortSignal;
}
export declare function postIntentsCustomerintentSourceintentsBulkAdd(
  client: GenesysPKCEClient,
  customerIntentId: string,
  body: BulkAddSourceIntentsRequest,
  options?: postIntentsCustomerintentSourceintentsBulkAddOptions
): Promise<BulkSourceIntentsResponse>;

export interface postIntentsCustomerintentSourceintentsBulkRemoveOptions {
  signal?: AbortSignal;
}
export declare function postIntentsCustomerintentSourceintentsBulkRemove(
  client: GenesysPKCEClient,
  customerIntentId: string,
  body: BulkRemoveSourceIntentsRequest,
  options?: postIntentsCustomerintentSourceintentsBulkRemoveOptions
): Promise<BulkSourceIntentsResponse>;

export interface postIntentsCustomerintentsOptions {
  signal?: AbortSignal;
}
export declare function postIntentsCustomerintents(
  client: GenesysPKCEClient,
  body: CustomerIntent,
  options?: postIntentsCustomerintentsOptions
): Promise<CustomerIntentResponse>;

export interface postIntentsCustomerintentsBulkRetrieveOptions {
  signal?: AbortSignal;
}
export declare function postIntentsCustomerintentsBulkRetrieve(
  client: GenesysPKCEClient,
  body: BatchGetCustomerIntentsRequest,
  options?: postIntentsCustomerintentsBulkRetrieveOptions
): Promise<CustomerIntentResponse[]>;

