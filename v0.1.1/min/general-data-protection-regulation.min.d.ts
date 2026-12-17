import type { GenesysPKCEClient } from './client.min.js';

export interface DialerContactId {
  contactListId?: string;
  id?: string;
}

export interface DomainEntityRef {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface GDPRJourneyCustomer {
  /**
   * An ID of a customer within the Journey System at a point-in-time. Required if `type` is defined.
   */
  id?: string;
  /**
   * The type of the customerId within the Journey System (e.g. cookie). Required if `id` is defined.
   */
  type?: string;
}

export interface GDPRRequest {
  /**
   * The user that created this request
   * @readonly
   */
  createdBy: DomainEntityRef;
  /**
   * When the request was submitted. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  createdDate: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * The replacement terms for the provided search terms, in the case of a GDPR_UPDATE request
   */
  replacementTerms?: ReplacementTerm[];
  /**
   * The type of GDPR request
   * Allowed values: GDPR_EXPORT, GDPR_UPDATE, GDPR_DELETE
   */
  requestType: "GDPR_EXPORT" | "GDPR_UPDATE" | "GDPR_DELETE";
  /**
   * The location where the results of the request can be retrieved
   * @readonly
   */
  resultsUrl?: string;
  /**
   * The locations where the results of the request can be retrieved if multiple archive files created
   * @readonly
   */
  resultsUrls?: string[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the request
   * Allowed values: INITIATED, SEARCHING, UPDATING, DELETING, COMPLETED, ERROR, FINALIZING
   * @readonly
   */
  status: "INITIATED" | "SEARCHING" | "UPDATING" | "DELETING" | "COMPLETED" | "ERROR" | "FINALIZING";
  /**
   * The subject of the GDPR request
   */
  subject: GDPRSubject;
}

export interface GDPRRequestEntityListing {
  entities?: GDPRRequest[];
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

export interface GDPRSubject {
  addresses?: string[];
  dialerContactId?: DialerContactId;
  emailAddresses?: string[];
  externalContactId?: string;
  externalId?: string;
  journeyCustomer?: GDPRJourneyCustomer;
  name?: string;
  phoneNumbers?: string[];
  socialHandle?: SocialHandle;
  userId?: string;
}

export interface GDPRSubjectEntityListing {
  entities?: GDPRSubject[];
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

export interface ReplacementTerm {
  existingValue?: string;
  /**
   * Replacement term type
   * Allowed values: NAME, ADDRESS, PHONE, EMAIL, TWITTER, INSTAGRAM, FACEBOOK, APPLE_MESSAGES, WHATSAPP, EXTERNAL_ID
   */
  type?: "NAME" | "ADDRESS" | "PHONE" | "EMAIL" | "TWITTER" | "INSTAGRAM" | "FACEBOOK" | "APPLE_MESSAGES" | "WHATSAPP" | "EXTERNAL_ID";
  updatedValue?: string;
}

export interface SocialHandle {
  /**
   * Social Handle Type
   * Allowed values: TWITTER, INSTAGRAM, FACEBOOK, APPLE_MESSAGES, WHATSAPP
   */
  type?: "TWITTER" | "INSTAGRAM" | "FACEBOOK" | "APPLE_MESSAGES" | "WHATSAPP";
  value?: string;
}

/** Options for {@link getGdprRequest}. */
export interface getGdprRequestOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGdprRequest calls the GET /api/v2/gdpr/requests/{requestId} endpoint. Get an existing GDPR request
 */
export declare function getGdprRequest(
  client: GenesysPKCEClient,
  requestId: string,
  options?: getGdprRequestOptions
): Promise<GDPRRequest>;

/** Options for {@link getGdprRequests}. */
export interface getGdprRequestsOptions {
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
 * getGdprRequests calls the GET /api/v2/gdpr/requests endpoint. Get all GDPR requests
 */
export declare function getGdprRequests(
  client: GenesysPKCEClient,
  options?: getGdprRequestsOptions
): Promise<GDPRRequestEntityListing>;

/**
 * getGdprRequestsAllPages calls the GET /api/v2/gdpr/requests endpoint for every page and returns all entities. Get all GDPR requests
 */
export declare function getGdprRequestsAllPages(
  client: GenesysPKCEClient,
  options?: getGdprRequestsOptions
): Promise<GDPRRequest[]>;

/** Options for {@link getGdprSubjects}. */
export interface getGdprSubjectsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getGdprSubjects calls the GET /api/v2/gdpr/subjects endpoint. Get GDPR subjects
 */
export declare function getGdprSubjects(
  client: GenesysPKCEClient,
  searchType: "NAME" | "ADDRESS" | "PHONE" | "EMAIL" | "TWITTER" | "INSTAGRAM" | "FACEBOOK" | "APPLE_MESSAGES" | "WHATSAPP" | "EXTERNAL_ID",
  searchValue: string,
  options?: getGdprSubjectsOptions
): Promise<GDPRSubjectEntityListing>;

/** Options for {@link postGdprRequests}. */
export interface postGdprRequestsOptions {
  /**
   * Confirm delete
   * Default: false
   */
  deleteConfirmed?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postGdprRequests calls the POST /api/v2/gdpr/requests endpoint. Submit a new GDPR request
 */
export declare function postGdprRequests(
  client: GenesysPKCEClient,
  body: GDPRRequest,
  options?: postGdprRequestsOptions
): Promise<GDPRRequest>;

