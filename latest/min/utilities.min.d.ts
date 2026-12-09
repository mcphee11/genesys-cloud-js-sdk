import type { GenesysPKCEClient } from './client.min.js';

export interface Certificate {
  certificate: string;
}

export interface CertificateDetails {
  expirationDate?: string;
  expired?: boolean;
  issueDate?: string;
  issuer?: string;
  signatureValid?: boolean;
  subject?: string;
  valid?: boolean;
}

export interface IpAddressRange {
  cidr?: string;
  direction?: "inbound" | "outbound" | "both";
  region?: string;
  service?: string;
}

export interface IpAddressRangeListing {
  entities?: IpAddressRange[];
}

export interface ParsedCertificate {
  certificateDetails?: CertificateDetails[];
}

export interface RegionTimeZone {
  canonicalId?: string;
  id?: string;
  name?: string;
  offset?: number;
  selfUri?: string;
}

export interface ServerDate {
  currentDate?: string;
}

export interface TimeZoneEntityListing {
  entities?: RegionTimeZone[];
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

export interface getDateOptions {
  signal?: AbortSignal;
}
export declare function getDate(
  client: GenesysPKCEClient,
  options?: getDateOptions
): Promise<ServerDate>;

export interface getIprangesOptions {
  signal?: AbortSignal;
}
export declare function getIpranges(
  client: GenesysPKCEClient,
  options?: getIprangesOptions
): Promise<IpAddressRangeListing>;

export interface getTimezonesOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getTimezones(
  client: GenesysPKCEClient,
  options?: getTimezonesOptions
): Promise<TimeZoneEntityListing>;

export declare function getTimezonesAllPages(
  client: GenesysPKCEClient,
  options?: getTimezonesOptions
): Promise<RegionTimeZone[]>;

export interface postCertificateDetailsOptions {
  signal?: AbortSignal;
}
export declare function postCertificateDetails(
  client: GenesysPKCEClient,
  body: Certificate,
  options?: postCertificateDetailsOptions
): Promise<ParsedCertificate>;

