import type { GenesysPKCEClient } from './client.min.js';

export interface EmergencyLocation {
  address: LocationAddress;
  did: string;
  id?: string;
  name?: string;
  selfUri?: string;
  source: "Admin" | "User";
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

export interface getCarrierservicesIntegrationsEmergencylocationsMeOptions {
  signal?: AbortSignal;
}
export declare function getCarrierservicesIntegrationsEmergencylocationsMe(
  client: GenesysPKCEClient,
  phoneNumber: string,
  options?: getCarrierservicesIntegrationsEmergencylocationsMeOptions
): Promise<EmergencyLocation>;

export interface postCarrierservicesIntegrationsEmergencylocationsMeOptions {
  signal?: AbortSignal;
}
export declare function postCarrierservicesIntegrationsEmergencylocationsMe(
  client: GenesysPKCEClient,
  body: EmergencyLocation,
  options?: postCarrierservicesIntegrationsEmergencylocationsMeOptions
): Promise<EmergencyLocation>;

