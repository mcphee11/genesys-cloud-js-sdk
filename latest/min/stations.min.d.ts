import type { GenesysPKCEClient } from './client.min.js';

export interface DomainEntityRef {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface Station {
  description?: string;
  id?: string;
  lineAppearanceId?: string;
  name?: string;
  primaryEdge?: DomainEntityRef;
  secondaryEdge?: DomainEntityRef;
  selfUri?: string;
  status?: "AVAILABLE" | "ASSOCIATED";
  type?: string;
  userId?: string;
  webRtcCallAppearances?: number;
  webRtcForceTurn?: boolean;
  webRtcMediaDscp?: number;
  webRtcPersistentEnabled?: boolean;
  webRtcRequireMediaHelper?: boolean;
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
  totalNumberOfEntities?: number;
}

export interface deleteStationAssociateduserOptions {
  signal?: AbortSignal;
}
export declare function deleteStationAssociateduser(
  client: GenesysPKCEClient,
  stationId: string,
  options?: deleteStationAssociateduserOptions
): Promise<void>;

export interface getStationOptions {
  signal?: AbortSignal;
}
export declare function getStation(
  client: GenesysPKCEClient,
  stationId: string,
  options?: getStationOptions
): Promise<Station>;

export interface getStationsOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  name?: string;
  userSelectable?: string;
  webRtcUserId?: string;
  id?: string;
  lineAppearanceId?: string;
  signal?: AbortSignal;
}
export declare function getStations(
  client: GenesysPKCEClient,
  options?: getStationsOptions
): Promise<StationEntityListing>;

export declare function getStationsAllPages(
  client: GenesysPKCEClient,
  options?: getStationsOptions
): Promise<Station[]>;

