import type { GenesysPKCEClient } from './client.min.js';

/**
 * Represents a certificate to parse.
 */
export interface Certificate {
  /**
   * The certificate to parse.
   */
  certificate: string;
}

/**
 * Represents the details of a parsed certificate.
 */
export interface CertificateDetails {
  /**
   * The expiration date of the certificate. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  expirationDate?: string;
  /**
   * True if the certificate is expired, false otherwise.
   */
  expired?: boolean;
  /**
   * The issue date of the certificate. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  issueDate?: string;
  /**
   * Information about the issuer of the certificate.  The value of this property is a comma separated key=value format.  Each key is one of the attribute names supported by X.500.
   */
  issuer?: string;
  signatureValid?: boolean;
  /**
   * Information about the subject of the certificate.  The value of this property is a comma separated key=value format.  Each key is one of the attribute names supported by X.500.
   */
  subject?: string;
  valid?: boolean;
}

export interface IpAddressRange {
  cidr?: string;
  /**
   * The direction of traffic for the IP range from the perspective of Genesys Cloud (e.g. inbound to Genesys; outbound from Genesys)
   * Allowed values: inbound, outbound, both
   */
  direction?: "inbound" | "outbound" | "both";
  region?: string;
  /**
   * Allowed values: api, data-actions, smtp, imap, graphapi, audiohook, open-messaging, tts-connector, audio-connector, byot-stt, bot-connector, byo-smpp, encryption, mcp-integrations, a2a-integrations
   */
  service?: string;
}

export interface IpAddressRangeListing {
  entities?: IpAddressRange[];
}

/**
 * Represents the parsed certificate information.
 */
export interface ParsedCertificate {
  /**
   * The details of the certificates that were parsed correctly.
   */
  certificateDetails?: CertificateDetails[];
}

export interface RegionTimeZone {
  /**
   * Canonical identifier for this time zone, if applicable
   */
  canonicalId?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  offset?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface ServerDate {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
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

/** Options for {@link getDate}. */
export interface getDateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getDate calls the GET /api/v2/date endpoint. Get the current system date/time
 */
export declare function getDate(
  client: GenesysPKCEClient,
  options?: getDateOptions
): Promise<ServerDate>;

/** Options for {@link getIpranges}. */
export interface getIprangesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getIpranges calls the GET /api/v2/ipranges endpoint. Get public ip address ranges for Genesys Cloud
 */
export declare function getIpranges(
  client: GenesysPKCEClient,
  options?: getIprangesOptions
): Promise<IpAddressRangeListing>;

/** Options for {@link getTimezones}. */
export interface getTimezonesOptions {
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
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTimezones calls the GET /api/v2/timezones endpoint. Get time zones list
 */
export declare function getTimezones(
  client: GenesysPKCEClient,
  options?: getTimezonesOptions
): Promise<TimeZoneEntityListing>;

/**
 * getTimezonesAllPages calls the GET /api/v2/timezones endpoint for every page and returns all entities. Get time zones list
 */
export declare function getTimezonesAllPages(
  client: GenesysPKCEClient,
  options?: getTimezonesOptions
): Promise<RegionTimeZone[]>;

/** Options for {@link postCertificateDetails}. */
export interface postCertificateDetailsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postCertificateDetails calls the POST /api/v2/certificate/details endpoint. Returns the information about an X509 PEM encoded certificate or certificate chain.
 */
export declare function postCertificateDetails(
  client: GenesysPKCEClient,
  body: Certificate,
  options?: postCertificateDetailsOptions
): Promise<ParsedCertificate>;

