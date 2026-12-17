import type { GenesysPKCEClient } from './client.min.js';

export interface EmergencyLocation {
  /**
   * Emergency address
   */
  address: LocationAddress;
  /**
   * Phone number in E164 format
   */
  did: string;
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
  /**
   * source
   * Allowed values: Admin, User
   */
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

/** Options for {@link getCarrierservicesIntegrationsEmergencylocationsMe}. */
export interface getCarrierservicesIntegrationsEmergencylocationsMeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getCarrierservicesIntegrationsEmergencylocationsMe calls the GET /api/v2/carrierservices/integrations/emergencylocations/me endpoint. Get location for the logged in user
 */
export declare function getCarrierservicesIntegrationsEmergencylocationsMe(
  client: GenesysPKCEClient,
  phoneNumber: string,
  options?: getCarrierservicesIntegrationsEmergencylocationsMeOptions
): Promise<EmergencyLocation>;

/** Options for {@link postCarrierservicesIntegrationsEmergencylocationsMe}. */
export interface postCarrierservicesIntegrationsEmergencylocationsMeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postCarrierservicesIntegrationsEmergencylocationsMe calls the POST /api/v2/carrierservices/integrations/emergencylocations/me endpoint. Set current location for the logged in user
 */
export declare function postCarrierservicesIntegrationsEmergencylocationsMe(
  client: GenesysPKCEClient,
  body: EmergencyLocation,
  options?: postCarrierservicesIntegrationsEmergencylocationsMeOptions
): Promise<EmergencyLocation>;

