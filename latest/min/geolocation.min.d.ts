import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface Geolocation {
  city?: string;
  country?: string;
  id?: string;
  latitude?: number;
  locations?: LocationDefinition[];
  longitude?: number;
  name?: string;
  primary?: boolean;
  region?: string;
  selfUri?: string;
  type?: string;
}

export interface GeolocationSettings {
  enabled?: boolean;
  id?: string;
  mapboxKey?: string;
  name?: string;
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

export interface LocationImage {
  imageUri?: string;
  resolution?: string;
}

export interface getGeolocationsSettingsOptions {
  signal?: AbortSignal;
}
export declare function getGeolocationsSettings(
  client: GenesysPKCEClient,
  options?: getGeolocationsSettingsOptions
): Promise<GeolocationSettings>;

export interface getUserGeolocationOptions {
  signal?: AbortSignal;
}
export declare function getUserGeolocation(
  client: GenesysPKCEClient,
  userId: string,
  clientId: string,
  options?: getUserGeolocationOptions
): Promise<Geolocation>;

export interface patchGeolocationsSettingsOptions {
  signal?: AbortSignal;
}
export declare function patchGeolocationsSettings(
  client: GenesysPKCEClient,
  body: GeolocationSettings,
  options?: patchGeolocationsSettingsOptions
): Promise<GeolocationSettings>;

export interface patchUserGeolocationOptions {
  signal?: AbortSignal;
}
export declare function patchUserGeolocation(
  client: GenesysPKCEClient,
  userId: string,
  clientId: string,
  body: Geolocation,
  options?: patchUserGeolocationOptions
): Promise<Geolocation>;

