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
  dateFinished?: string;
  dateStarted?: string;
  service?: string;
  status?: "Pending" | "InProgress" | "Retry" | "Complete" | "Failed";
}

export interface LocationCreateDefinition {
  address?: LocationAddress;
  contactUser?: string;
  emergencyNumber?: LocationEmergencyNumber;
  name: string;
  notes?: string;
  path?: string[];
  state?: "active" | "deleted";
  version?: number;
}

export interface LocationDefinition {
  address?: LocationAddress;
  addressStored?: boolean;
  addressVerificationDetails?: LocationAddressVerificationDetails;
  addressVerified?: boolean;
  contactUser?: AddressableEntityRef;
  emergencyNumber?: LocationEmergencyNumber;
  floorplanImage?: LocationImage[];
  id?: string;
  images?: string;
  name?: string;
  notes?: string;
  path?: string[];
  profileImage?: LocationImage[];
  selfUri?: string;
  state?: "active" | "deleted";
  version?: number;
}

export interface LocationEmergencyNumber {
  e164?: string;
  number?: string;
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
  resolution?: string;
}

export interface LocationSearchCriteria {
  dateFormat?: string;
  endValue?: string;
  fields?: string[];
  group?: LocationSearchCriteria[];
  operator?: "AND" | "OR" | "NOT";
  startValue?: string;
  type: "EXACT" | "STARTS_WITH" | "CONTAINS" | "REGEX" | "TERM" | "TERMS" | "REQUIRED_FIELDS" | "MATCH_ALL";
  value?: string;
  values?: string[];
}

export interface LocationSearchRequest {
  expand?: string[];
  pageNumber?: number;
  pageSize?: number;
  query?: LocationSearchCriteria[];
  sort?: SearchSort[];
  sortBy?: string;
  sortOrder?: "ASC" | "DESC" | "SCORE";
}

export interface LocationUpdateDefinition {
  address?: LocationAddress;
  contactUser?: string;
  emergencyNumber?: LocationEmergencyNumber;
  name: string;
  notes?: string;
  path?: string[];
  state?: "active" | "deleted";
  version: number;
}

export interface LocationsSearchResponse {
  currentPage?: string;
  nextPage?: string;
  pageCount: number;
  pageNumber: number;
  pageSize: number;
  previousPage?: string;
  results: LocationDefinition[];
  total: number;
  types: string[];
}

export interface SearchSort {
  sortBy?: string;
  sortOrder?: "ASC" | "DESC" | "SCORE";
}

export interface deleteLocationOptions {
  signal?: AbortSignal;
}
export declare function deleteLocation(
  client: GenesysPKCEClient,
  locationId: string,
  options?: deleteLocationOptions
): Promise<void>;

export interface getLocationOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getLocation(
  client: GenesysPKCEClient,
  locationId: string,
  options?: getLocationOptions
): Promise<LocationDefinition>;

export interface getLocationSublocationsOptions {
  signal?: AbortSignal;
}
export declare function getLocationSublocations(
  client: GenesysPKCEClient,
  locationId: string,
  options?: getLocationSublocationsOptions
): Promise<LocationEntityListing>;

export interface getLocationsOptions {
  pageSize?: number;
  pageNumber?: number;
  id?: string[];
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getLocations(
  client: GenesysPKCEClient,
  options?: getLocationsOptions
): Promise<LocationEntityListing>;

export declare function getLocationsAllPages(
  client: GenesysPKCEClient,
  options?: getLocationsOptions
): Promise<LocationDefinition[]>;

export interface getLocationsSearchOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getLocationsSearch(
  client: GenesysPKCEClient,
  q64: string,
  options?: getLocationsSearchOptions
): Promise<LocationsSearchResponse>;

export interface patchLocationOptions {
  signal?: AbortSignal;
}
export declare function patchLocation(
  client: GenesysPKCEClient,
  locationId: string,
  body: LocationUpdateDefinition,
  options?: patchLocationOptions
): Promise<LocationDefinition>;

export interface postLocationsOptions {
  signal?: AbortSignal;
}
export declare function postLocations(
  client: GenesysPKCEClient,
  body: LocationCreateDefinition,
  options?: postLocationsOptions
): Promise<LocationDefinition>;

export interface postLocationsSearchOptions {
  signal?: AbortSignal;
}
export declare function postLocationsSearch(
  client: GenesysPKCEClient,
  body: LocationSearchRequest,
  options?: postLocationsSearchOptions
): Promise<LocationsSearchResponse>;

