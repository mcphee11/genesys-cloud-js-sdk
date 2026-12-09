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
  id?: string;
  type?: string;
}

export interface GDPRRequest {
  createdBy: DomainEntityRef;
  createdDate: string;
  id?: string;
  name?: string;
  replacementTerms?: ReplacementTerm[];
  requestType: "GDPR_EXPORT" | "GDPR_UPDATE" | "GDPR_DELETE";
  resultsUrl?: string;
  resultsUrls?: string[];
  selfUri?: string;
  status: "INITIATED" | "SEARCHING" | "UPDATING" | "DELETING" | "COMPLETED" | "ERROR" | "FINALIZING";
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
  type?: "NAME" | "ADDRESS" | "PHONE" | "EMAIL" | "TWITTER" | "INSTAGRAM" | "FACEBOOK" | "APPLE_MESSAGES" | "WHATSAPP" | "EXTERNAL_ID";
  updatedValue?: string;
}

export interface SocialHandle {
  type?: "TWITTER" | "INSTAGRAM" | "FACEBOOK" | "APPLE_MESSAGES" | "WHATSAPP";
  value?: string;
}

export interface getGdprRequestOptions {
  signal?: AbortSignal;
}
export declare function getGdprRequest(
  client: GenesysPKCEClient,
  requestId: string,
  options?: getGdprRequestOptions
): Promise<GDPRRequest>;

export interface getGdprRequestsOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getGdprRequests(
  client: GenesysPKCEClient,
  options?: getGdprRequestsOptions
): Promise<GDPRRequestEntityListing>;

export declare function getGdprRequestsAllPages(
  client: GenesysPKCEClient,
  options?: getGdprRequestsOptions
): Promise<GDPRRequest[]>;

export interface getGdprSubjectsOptions {
  signal?: AbortSignal;
}
export declare function getGdprSubjects(
  client: GenesysPKCEClient,
  searchType: string,
  searchValue: string,
  options?: getGdprSubjectsOptions
): Promise<GDPRSubjectEntityListing>;

export interface postGdprRequestsOptions {
  deleteConfirmed?: boolean;
  signal?: AbortSignal;
}
export declare function postGdprRequests(
  client: GenesysPKCEClient,
  body: GDPRRequest,
  options?: postGdprRequestsOptions
): Promise<GDPRRequest>;

