import type { GenesysPKCEClient } from './client.min.js';

export interface DomainEntityRef {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface Station {
  description?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  lineAppearanceId?: string;
  name?: string;
  primaryEdge?: DomainEntityRef;
  secondaryEdge?: DomainEntityRef;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Allowed values: AVAILABLE, ASSOCIATED
   */
  status?: "AVAILABLE" | "ASSOCIATED";
  type?: string;
  /**
   * The Id of the user currently logged in and associated with the station.
   */
  userId?: string;
  /**
   * The number of call appearances on the station.
   * @readonly
   */
  webRtcCallAppearances?: number;
  /**
   * Whether the station is configured to require TURN for routing WebRTC calls. Empty if station type is not inin_webrtc_softphone.
   * @readonly
   */
  webRtcForceTurn?: boolean;
  /**
   * The default or configured value of media dscp for the station. Empty if station type is not inin_webrtc_softphone.
   * @readonly
   */
  webRtcMediaDscp?: number;
  /**
   * The default or configured value of persistent connection setting for the station. Empty if station type is not inin_webrtc_softphone.
   * @readonly
   */
  webRtcPersistentEnabled?: boolean;
  /**
   * True when the media helper required.
   * @readonly
   */
  webRtcRequireMediaHelper?: boolean;
  /**
   * The Id of the user configured for the station if it is of type inin_webrtc_softphone. Empty if station type is not inin_webrtc_softphone.
   */
  webRtcUserId?: string;
}

export interface StationEntityListing {
  entities?: Station[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
  /**
   * The total organization-wide number of entities.
   */
  totalNumberOfEntities?: number;
}

/** Options for {@link deleteStationAssociateduser}. */
export interface deleteStationAssociateduserOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteStationAssociateduser calls the DELETE /api/v2/stations/{stationId}/associateduser endpoint. Unassigns the user assigned to this station
 */
export declare function deleteStationAssociateduser(
  client: GenesysPKCEClient,
  stationId: string,
  options?: deleteStationAssociateduserOptions
): Promise<void>;

/** Options for {@link getStation}. */
export interface getStationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getStation calls the GET /api/v2/stations/{stationId} endpoint. Get station.
 */
export declare function getStation(
  client: GenesysPKCEClient,
  stationId: string,
  options?: getStationOptions
): Promise<Station>;

/** Options for {@link getStations}. */
export interface getStationsOptions {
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
   * Sort by
   * Default: name
   */
  sortBy?: string;
  /**
   * Name
   */
  name?: string;
  /**
   * True for stations that the user can select otherwise false
   */
  userSelectable?: string;
  /**
   * Filter for the webRtc station of the webRtcUserId
   */
  webRtcUserId?: string;
  /**
   * Comma separated list of stationIds
   */
  id?: string;
  /**
   * lineAppearanceId
   */
  lineAppearanceId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getStations calls the GET /api/v2/stations endpoint. Get the list of available stations.
 */
export declare function getStations(
  client: GenesysPKCEClient,
  options?: getStationsOptions
): Promise<StationEntityListing>;

/**
 * getStationsAllPages calls the GET /api/v2/stations endpoint for every page and returns all entities. Get the list of available stations.
 */
export declare function getStationsAllPages(
  client: GenesysPKCEClient,
  options?: getStationsOptions
): Promise<Station[]>;

