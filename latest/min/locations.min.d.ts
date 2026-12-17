import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface LocationAddress {
  city?: string;
  country?: string;
  countryName?: string;
  state?: string;
  street1?: string;
  street2?: string;
  zipcode?: string;
}

export interface LocationAddressVerificationDetails {
  /**
   * Finished time of address verification process. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateFinished?: string;
  /**
   * Time started of address verification process. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStarted?: string;
  /**
   * Third party service used for address verification
   */
  service?: string;
  /**
   * Status of address verification process
   * Allowed values: Pending, InProgress, Retry, Complete, Failed
   */
  status?: "Pending" | "InProgress" | "Retry" | "Complete" | "Failed";
}

export interface LocationCreateDefinition {
  /**
   * Address of the location
   */
  address?: LocationAddress;
  /**
   * The user id of the location contact
   */
  contactUser?: string;
  /**
   * Emergency number for the location
   */
  emergencyNumber?: LocationEmergencyNumber;
  /**
   * The name of the Location. Required for creates, not required for updates
   */
  name: string;
  /**
   * Notes for the location
   */
  notes?: string;
  /**
   * A list of ancestor ids
   */
  path?: string[];
  /**
   * Current activity status of the location.
   * Allowed values: active, deleted
   */
  state?: "active" | "deleted";
  /**
   * Current version of the location
   */
  version?: number;
}

export interface LocationDefinition {
  address?: LocationAddress;
  /**
   * Boolean field which states if the address has been stored for E911
   * @readonly
   */
  addressStored?: boolean;
  /**
   * Address verification information, retrieve dwith the ?expand=addressVerificationDetails query parameter
   * @readonly
   */
  addressVerificationDetails?: LocationAddressVerificationDetails;
  /**
   * Boolean field which states if the address has been verified as an actual address
   * @readonly
   */
  addressVerified?: boolean;
  /**
   * Site contact for the location entity
   */
  contactUser?: AddressableEntityRef;
  /**
   * Emergency number for the location entity
   */
  emergencyNumber?: LocationEmergencyNumber;
  /**
   * Floorplan images of the location entity, retrieved with ?expand=images query parameter
   * @readonly
   */
  floorplanImage?: LocationImage[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  images?: string;
  name?: string;
  /**
   * Notes for the location entity
   */
  notes?: string;
  /**
   * A list of ancestor IDs in order
   * @readonly
   */
  path?: string[];
  /**
   * Profile image of the location entity, retrieved with ?expand=images query parameter
   * @readonly
   */
  profileImage?: LocationImage[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Current state of the location entity
   * Allowed values: active, deleted
   */
  state?: "active" | "deleted";
  /**
   * Current version of the location entity, value to be supplied should be retrieved by a GET or on create/update response
   */
  version?: number;
}

export interface LocationEmergencyNumber {
  e164?: string;
  number?: string;
  /**
   * The type of emergency number.
   * Allowed values: default, elin
   */
  type?: "default" | "elin";
}

export interface LocationEntityListing {
  entities?: LocationDefinition[];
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

export interface LocationImage {
  imageUri?: string;
  /**
   * Height and/or width of image. ex: 640x480 or x128
   */
  resolution?: string;
}

export interface LocationSearchCriteria {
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
  group?: LocationSearchCriteria[];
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
   * Allowed values: EXACT, STARTS_WITH, CONTAINS, REGEX, TERM, TERMS, REQUIRED_FIELDS, MATCH_ALL
   */
  type: "EXACT" | "STARTS_WITH" | "CONTAINS" | "REGEX" | "TERM" | "TERMS" | "REQUIRED_FIELDS" | "MATCH_ALL";
  /**
   * A value for the search to match against
   */
  value?: string;
  /**
   * A list of values for the search to match against
   */
  values?: string[];
}

export interface LocationSearchRequest {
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
  query?: LocationSearchCriteria[];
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

export interface LocationUpdateDefinition {
  /**
   * Address of the location
   */
  address?: LocationAddress;
  /**
   * The user id of the location contact
   */
  contactUser?: string;
  /**
   * Emergency number for the location
   */
  emergencyNumber?: LocationEmergencyNumber;
  /**
   * The name of the Location. Required for creates, not required for updates
   */
  name: string;
  /**
   * Notes for the location
   */
  notes?: string;
  /**
   * A list of ancestor ids
   */
  path?: string[];
  /**
   * Current activity status of the location.
   * Allowed values: active, deleted
   */
  state?: "active" | "deleted";
  /**
   * Current version of the location
   */
  version: number;
}

export interface LocationsSearchResponse {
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
  results: LocationDefinition[];
  /**
   * The total number of results found
   */
  total: number;
  /**
   * Resource types the search was performed against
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

/** Options for {@link deleteLocation}. */
export interface deleteLocationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteLocation calls the DELETE /api/v2/locations/{locationId} endpoint. Delete a location
 */
export declare function deleteLocation(
  client: GenesysPKCEClient,
  locationId: string,
  options?: deleteLocationOptions
): Promise<void>;

/** Options for {@link getLocation}. */
export interface getLocationOptions {
  /**
   * Which fields, if any, to expand
   * Allowed values: images, addressVerificationDetails
   */
  expand?: ("images" | "addressVerificationDetails")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLocation calls the GET /api/v2/locations/{locationId} endpoint. Get Location by ID.
 */
export declare function getLocation(
  client: GenesysPKCEClient,
  locationId: string,
  options?: getLocationOptions
): Promise<LocationDefinition>;

/** Options for {@link getLocationSublocations}. */
export interface getLocationSublocationsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLocationSublocations calls the GET /api/v2/locations/{locationId}/sublocations endpoint. Get sublocations for location ID.
 */
export declare function getLocationSublocations(
  client: GenesysPKCEClient,
  locationId: string,
  options?: getLocationSublocationsOptions
): Promise<LocationEntityListing>;

/** Options for {@link getLocations}. */
export interface getLocationsOptions {
  /**
   * Page size
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * id
   */
  id?: string[];
  /**
   * Sort order
   * Allowed values: asc, desc
   */
  sortOrder?: "asc" | "desc";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLocations calls the GET /api/v2/locations endpoint. Get a list of all locations.
 */
export declare function getLocations(
  client: GenesysPKCEClient,
  options?: getLocationsOptions
): Promise<LocationEntityListing>;

/**
 * getLocationsAllPages calls the GET /api/v2/locations endpoint for every page and returns all entities. Get a list of all locations.
 */
export declare function getLocationsAllPages(
  client: GenesysPKCEClient,
  options?: getLocationsOptions
): Promise<LocationDefinition[]>;

/** Options for {@link getLocationsSearch}. */
export interface getLocationsSearchOptions {
  /**
   * Provides more details about a specified resource
   * Allowed values: images, addressVerificationDetails
   */
  expand?: ("images" | "addressVerificationDetails")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLocationsSearch calls the GET /api/v2/locations/search endpoint. Search locations using the q64 value returned from a previous search
 */
export declare function getLocationsSearch(
  client: GenesysPKCEClient,
  q64: string,
  options?: getLocationsSearchOptions
): Promise<LocationsSearchResponse>;

/** Options for {@link patchLocation}. */
export interface patchLocationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchLocation calls the PATCH /api/v2/locations/{locationId} endpoint. Update a location
 */
export declare function patchLocation(
  client: GenesysPKCEClient,
  locationId: string,
  body: LocationUpdateDefinition,
  options?: patchLocationOptions
): Promise<LocationDefinition>;

/** Options for {@link postLocations}. */
export interface postLocationsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLocations calls the POST /api/v2/locations endpoint. Create a location
 */
export declare function postLocations(
  client: GenesysPKCEClient,
  body: LocationCreateDefinition,
  options?: postLocationsOptions
): Promise<LocationDefinition>;

/** Options for {@link postLocationsSearch}. */
export interface postLocationsSearchOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLocationsSearch calls the POST /api/v2/locations/search endpoint. Search locations
 */
export declare function postLocationsSearch(
  client: GenesysPKCEClient,
  body: LocationSearchRequest,
  options?: postLocationsSearchOptions
): Promise<LocationsSearchResponse>;

