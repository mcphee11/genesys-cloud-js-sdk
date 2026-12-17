import type { GenesysPKCEClient } from './client.min.js';

export interface Empty {
}

/**
 * Action function URL upload input.
 */
export interface FunctionUploadRequest {
  /**
   * Name of the file to upload.File name can only contain letters, numbers, spaces, and the following special characters: + - _ . ( )
   */
  fileName: string;
  /**
   * The number of seconds the presigned URL is valid for (from 1 to 604800 seconds). If none provided, defaults to 900 seconds
   * Minimum: 1
   * Maximum: 604800
   */
  signedUrlTimeoutSeconds?: number;
}

/**
 * Action function create upload URL response.
 */
export interface FunctionUploadResponse {
  /**
   * Required headers when uploading a file through PUT request to the URL
   * @readonly
   */
  headers?: Record<string, string>;
  /**
   * Upload time to live in seconds.
   */
  signedUrlTimeoutSeconds?: number;
  /**
   * Presigned URL to PUT the file to
   * @readonly
   */
  url?: string;
}

export interface LearningCoverArtUploadUrlRequest {
  /**
   * Content MD5 of the file to upload
   */
  contentMd5?: string;
  /**
   * The content type of the file to upload.
   * Allowed values: image/bmp, image/gif, image/jpeg, image/jpg, image/png
   */
  contentType: "image/bmp" | "image/gif" | "image/jpeg" | "image/jpg" | "image/png";
  /**
   * Name of the file to upload. It must not start with a dot and not end with a forward slash. Whitespace and the following characters are not allowed: \{^}%`]">[~<#|
   */
  fileName?: string;
  /**
   * Allowed values: AES256
   */
  serverSideEncryption?: "AES256";
  /**
   * The number of seconds the presigned URL is valid for (from 1 to 604800 seconds). If none provided, defaults to 600 seconds
   */
  signedUrlTimeoutSeconds?: number;
}

export interface UploadUrlRequest {
  /**
   * Content MD5 of the file to upload
   */
  contentMd5?: string;
  /**
   * The content type of the file to upload. Allows all MIME types
   */
  contentType?: string;
  /**
   * Name of the file to upload. It must not start with a dot and not end with a forward slash. Whitespace and the following characters are not allowed: \{^}%`]">[~<#|
   */
  fileName?: string;
  /**
   * Allowed values: AES256
   */
  serverSideEncryption?: "AES256";
  /**
   * The number of seconds the presigned URL is valid for (from 1 to 604800 seconds). If none provided, defaults to 600 seconds
   */
  signedUrlTimeoutSeconds?: number;
}

export interface UploadUrlResponse {
  /**
   * Required headers when uploading a file through PUT request to the URL
   * @readonly
   */
  headers?: Record<string, string>;
  /**
   * Key that identifies the file in the storage including the file name
   * @readonly
   */
  uploadKey?: string;
  /**
   * Presigned URL to PUT the file to
   * @readonly
   */
  url?: string;
}

/** Options for {@link postIntegrationsActionDraftFunctionUpload}. */
export interface postIntegrationsActionDraftFunctionUploadOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postIntegrationsActionDraftFunctionUpload calls the POST /api/v2/integrations/actions/{actionId}/draft/function/upload endpoint. Create upload presigned URL for draft function package file.
 */
export declare function postIntegrationsActionDraftFunctionUpload(
  client: GenesysPKCEClient,
  actionId: string,
  body: FunctionUploadRequest,
  options?: postIntegrationsActionDraftFunctionUploadOptions
): Promise<FunctionUploadResponse>;

/** Options for {@link postLanguageunderstandingMinerUploads}. */
export interface postLanguageunderstandingMinerUploadsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLanguageunderstandingMinerUploads calls the POST /api/v2/languageunderstanding/miners/{minerId}/uploads endpoint. Creates a presigned URL for uploading a chat corpus which will be used for mining by intent miner
 */
export declare function postLanguageunderstandingMinerUploads(
  client: GenesysPKCEClient,
  minerId: string,
  body: Empty,
  options?: postLanguageunderstandingMinerUploadsOptions
): Promise<UploadUrlResponse>;

/** Options for {@link postUploadsLearningCoverart}. */
export interface postUploadsLearningCoverartOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postUploadsLearningCoverart calls the POST /api/v2/uploads/learning/coverart endpoint. Generates pre-signed URL to upload cover art for learning modules
 */
export declare function postUploadsLearningCoverart(
  client: GenesysPKCEClient,
  body: LearningCoverArtUploadUrlRequest,
  options?: postUploadsLearningCoverartOptions
): Promise<UploadUrlResponse>;

/** Options for {@link postUploadsPublicassetsImages}. */
export interface postUploadsPublicassetsImagesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postUploadsPublicassetsImages calls the POST /api/v2/uploads/publicassets/images endpoint. Creates presigned url for uploading a public asset image
 */
export declare function postUploadsPublicassetsImages(
  client: GenesysPKCEClient,
  body: UploadUrlRequest,
  options?: postUploadsPublicassetsImagesOptions
): Promise<UploadUrlResponse>;

/** Options for {@link postUploadsRecordings}. */
export interface postUploadsRecordingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postUploadsRecordings calls the POST /api/v2/uploads/recordings endpoint. Creates presigned url for uploading a recording file
 */
export declare function postUploadsRecordings(
  client: GenesysPKCEClient,
  body: UploadUrlRequest,
  options?: postUploadsRecordingsOptions
): Promise<UploadUrlResponse>;

/** Options for {@link postUploadsWorkforcemanagementHistoricaldataCsv}. */
export interface postUploadsWorkforcemanagementHistoricaldataCsvOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postUploadsWorkforcemanagementHistoricaldataCsv calls the POST /api/v2/uploads/workforcemanagement/historicaldata/csv endpoint. Creates presigned url for uploading WFM historical data file. Requires data in csv format.
 */
export declare function postUploadsWorkforcemanagementHistoricaldataCsv(
  client: GenesysPKCEClient,
  body: UploadUrlRequest,
  options?: postUploadsWorkforcemanagementHistoricaldataCsvOptions
): Promise<UploadUrlResponse>;

