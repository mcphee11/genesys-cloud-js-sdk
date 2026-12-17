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
  /**
   * Allowed values: Running, Completed
   */
  state?: "Running" | "Completed";
  thumbnails?: DocumentThumbnail[];
}

export interface FaxConfig {
  /**
   * Whether to disable PII for email notifications
   */
  disableEmailPii: boolean;
  /**
   * Whether to enable email notifications for this organization
   */
  sendEmailNotifications: boolean;
}

export interface FaxDocument {
  callerAddress?: string;
  contentLength?: number;
  contentType?: string;
  contentUri?: string;
  createdBy?: DomainEntityRef;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  downloadSharingUri?: string;
  filename?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  pageCount?: number;
  read?: boolean;
  receiverAddress?: string;
  /**
   * The URI for this object
   * @readonly
   */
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
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  expirationTime?: number;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The user who sent the fax.
   */
  initiatingUser?: AddressableEntityRef;
  /**
   * Transmission result of the fax. Does NOT indicate successful arrival to a workspace's inbox.
   */
  result?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Lifecycle status of the outbound fax send (e.g. UPLOADING, TRANSMITTING, COMPLETE, TERMINATED).
   */
  statusCode?: string;
}

/** Options for {@link deleteFaxDocument}. */
export interface deleteFaxDocumentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteFaxDocument calls the DELETE /api/v2/fax/documents/{documentId} endpoint. Delete a fax document.
 */
export declare function deleteFaxDocument(
  client: GenesysPKCEClient,
  documentId: string,
  options?: deleteFaxDocumentOptions
): Promise<void>;

/** Options for {@link getFaxDocument}. */
export interface getFaxDocumentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFaxDocument calls the GET /api/v2/fax/documents/{documentId} endpoint. Get a document.
 */
export declare function getFaxDocument(
  client: GenesysPKCEClient,
  documentId: string,
  options?: getFaxDocumentOptions
): Promise<FaxDocument>;

/** Options for {@link getFaxDocumentContent}. */
export interface getFaxDocumentContentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFaxDocumentContent calls the GET /api/v2/fax/documents/{documentId}/content endpoint. Download a fax document.
 */
export declare function getFaxDocumentContent(
  client: GenesysPKCEClient,
  documentId: string,
  options?: getFaxDocumentContentOptions
): Promise<DownloadResponse>;

/** Options for {@link getFaxDocuments}. */
export interface getFaxDocumentsOptions {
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
 * getFaxDocuments calls the GET /api/v2/fax/documents endpoint. Get a list of fax documents.
 */
export declare function getFaxDocuments(
  client: GenesysPKCEClient,
  options?: getFaxDocumentsOptions
): Promise<FaxDocumentEntityListing>;

/**
 * getFaxDocumentsAllPages calls the GET /api/v2/fax/documents endpoint for every page and returns all entities. Get a list of fax documents.
 */
export declare function getFaxDocumentsAllPages(
  client: GenesysPKCEClient,
  options?: getFaxDocumentsOptions
): Promise<FaxDocument[]>;

/** Options for {@link getFaxFaxIdStatus}. */
export interface getFaxFaxIdStatusOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFaxFaxIdStatus calls the GET /api/v2/fax/{faxId}/status endpoint. Get fax status
 * 
 * Retrieves status for an outbound (sent) fax. Only the authenticated user who sent the fax can fetch its status; this operation does not expose inbound or other users' faxes. When the `result` field is present on the response body, it describes the terminal outcome of **transmitting** the fax to the remote endpoint (e.g. SUCCESS or FAILURE).
 */
export declare function getFaxFaxIdStatus(
  client: GenesysPKCEClient,
  faxId: string,
  options?: getFaxFaxIdStatusOptions
): Promise<OutboundFaxStatus>;

/** Options for {@link getFaxSettings}. */
export interface getFaxSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFaxSettings calls the GET /api/v2/fax/settings endpoint. Get organization config for given organization
 */
export declare function getFaxSettings(
  client: GenesysPKCEClient,
  options?: getFaxSettingsOptions
): Promise<FaxConfig>;

/** Options for {@link getFaxSummary}. */
export interface getFaxSummaryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFaxSummary calls the GET /api/v2/fax/summary endpoint. Get fax summary
 */
export declare function getFaxSummary(
  client: GenesysPKCEClient,
  options?: getFaxSummaryOptions
): Promise<FaxSummary>;

/** Options for {@link putFaxDocument}. */
export interface putFaxDocumentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putFaxDocument calls the PUT /api/v2/fax/documents/{documentId} endpoint. Update a fax document.
 */
export declare function putFaxDocument(
  client: GenesysPKCEClient,
  documentId: string,
  body: FaxDocument,
  options?: putFaxDocumentOptions
): Promise<FaxDocument>;

/** Options for {@link putFaxSettings}. */
export interface putFaxSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putFaxSettings calls the PUT /api/v2/fax/settings endpoint. Update/write organization config for given organization
 */
export declare function putFaxSettings(
  client: GenesysPKCEClient,
  body: FaxConfig,
  options?: putFaxSettingsOptions
): Promise<FaxConfig>;

