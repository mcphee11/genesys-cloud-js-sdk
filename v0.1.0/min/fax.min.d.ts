import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface DocumentThumbnail {
  height?: number;
  imageUri?: string;
  resolution?: string;
  width?: number;
}

export interface DomainEntityRef {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface DownloadResponse {
  contentLocationUri?: string;
  id?: string;
  imageUri?: string;
  resultUri?: string;
  selfUri?: string;
  state?: "Running" | "Completed";
  thumbnails?: DocumentThumbnail[];
}

export interface FaxConfig {
  disableEmailPii: boolean;
  sendEmailNotifications: boolean;
}

export interface FaxDocument {
  callerAddress?: string;
  contentLength?: number;
  contentType?: string;
  contentUri?: string;
  createdBy?: DomainEntityRef;
  dateCreated?: string;
  dateModified?: string;
  downloadSharingUri?: string;
  filename?: string;
  id?: string;
  name?: string;
  pageCount?: number;
  read?: boolean;
  receiverAddress?: string;
  selfUri?: string;
  sharingUri?: string;
  thumbnails?: DocumentThumbnail[];
  workspace?: DomainEntityRef;
}

export interface FaxDocumentEntityListing {
  entities?: FaxDocument[];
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

export interface FaxSummary {
  readCount?: number;
  totalCount?: number;
  unreadCount?: number;
}

export interface OutboundFaxStatus {
  auditTransactionId?: string;
  dateCreated?: string;
  expirationTime?: number;
  id?: string;
  initiatingUser?: AddressableEntityRef;
  result?: string;
  selfUri?: string;
  statusCode?: string;
}

export interface deleteFaxDocumentOptions {
  signal?: AbortSignal;
}
export declare function deleteFaxDocument(
  client: GenesysPKCEClient,
  documentId: string,
  options?: deleteFaxDocumentOptions
): Promise<void>;

export interface getFaxDocumentOptions {
  signal?: AbortSignal;
}
export declare function getFaxDocument(
  client: GenesysPKCEClient,
  documentId: string,
  options?: getFaxDocumentOptions
): Promise<FaxDocument>;

export interface getFaxDocumentContentOptions {
  signal?: AbortSignal;
}
export declare function getFaxDocumentContent(
  client: GenesysPKCEClient,
  documentId: string,
  options?: getFaxDocumentContentOptions
): Promise<DownloadResponse>;

export interface getFaxDocumentsOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getFaxDocuments(
  client: GenesysPKCEClient,
  options?: getFaxDocumentsOptions
): Promise<FaxDocumentEntityListing>;

export declare function getFaxDocumentsAllPages(
  client: GenesysPKCEClient,
  options?: getFaxDocumentsOptions
): Promise<FaxDocument[]>;

export interface getFaxFaxIdStatusOptions {
  signal?: AbortSignal;
}
export declare function getFaxFaxIdStatus(
  client: GenesysPKCEClient,
  faxId: string,
  options?: getFaxFaxIdStatusOptions
): Promise<OutboundFaxStatus>;

export interface getFaxSettingsOptions {
  signal?: AbortSignal;
}
export declare function getFaxSettings(
  client: GenesysPKCEClient,
  options?: getFaxSettingsOptions
): Promise<FaxConfig>;

export interface getFaxSummaryOptions {
  signal?: AbortSignal;
}
export declare function getFaxSummary(
  client: GenesysPKCEClient,
  options?: getFaxSummaryOptions
): Promise<FaxSummary>;

export interface putFaxDocumentOptions {
  signal?: AbortSignal;
}
export declare function putFaxDocument(
  client: GenesysPKCEClient,
  documentId: string,
  body: FaxDocument,
  options?: putFaxDocumentOptions
): Promise<FaxDocument>;

export interface putFaxSettingsOptions {
  signal?: AbortSignal;
}
export declare function putFaxSettings(
  client: GenesysPKCEClient,
  body: FaxConfig,
  options?: putFaxSettingsOptions
): Promise<FaxConfig>;

