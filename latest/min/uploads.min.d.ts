import type { GenesysPKCEClient } from './client.min.js';

export interface Empty {
}

export interface FunctionUploadRequest {
  fileName: string;
  signedUrlTimeoutSeconds?: number;
}

export interface FunctionUploadResponse {
  headers?: Record<string, string>;
  signedUrlTimeoutSeconds?: number;
  url?: string;
}

export interface LearningCoverArtUploadUrlRequest {
  contentMd5?: string;
  contentType: "image/bmp" | "image/gif" | "image/jpeg" | "image/jpg" | "image/png";
  fileName?: string;
  serverSideEncryption?: "AES256";
  signedUrlTimeoutSeconds?: number;
}

export interface UploadUrlRequest {
  contentMd5?: string;
  contentType?: string;
  fileName?: string;
  serverSideEncryption?: "AES256";
  signedUrlTimeoutSeconds?: number;
}

export interface UploadUrlResponse {
  headers?: Record<string, string>;
  uploadKey?: string;
  url?: string;
}

export interface postIntegrationsActionDraftFunctionUploadOptions {
  signal?: AbortSignal;
}
export declare function postIntegrationsActionDraftFunctionUpload(
  client: GenesysPKCEClient,
  actionId: string,
  body: FunctionUploadRequest,
  options?: postIntegrationsActionDraftFunctionUploadOptions
): Promise<FunctionUploadResponse>;

export interface postLanguageunderstandingMinerUploadsOptions {
  signal?: AbortSignal;
}
export declare function postLanguageunderstandingMinerUploads(
  client: GenesysPKCEClient,
  minerId: string,
  body: Empty,
  options?: postLanguageunderstandingMinerUploadsOptions
): Promise<UploadUrlResponse>;

export interface postUploadsLearningCoverartOptions {
  signal?: AbortSignal;
}
export declare function postUploadsLearningCoverart(
  client: GenesysPKCEClient,
  body: LearningCoverArtUploadUrlRequest,
  options?: postUploadsLearningCoverartOptions
): Promise<UploadUrlResponse>;

export interface postUploadsPublicassetsImagesOptions {
  signal?: AbortSignal;
}
export declare function postUploadsPublicassetsImages(
  client: GenesysPKCEClient,
  body: UploadUrlRequest,
  options?: postUploadsPublicassetsImagesOptions
): Promise<UploadUrlResponse>;

export interface postUploadsRecordingsOptions {
  signal?: AbortSignal;
}
export declare function postUploadsRecordings(
  client: GenesysPKCEClient,
  body: UploadUrlRequest,
  options?: postUploadsRecordingsOptions
): Promise<UploadUrlResponse>;

export interface postUploadsWorkforcemanagementHistoricaldataCsvOptions {
  signal?: AbortSignal;
}
export declare function postUploadsWorkforcemanagementHistoricaldataCsv(
  client: GenesysPKCEClient,
  body: UploadUrlRequest,
  options?: postUploadsWorkforcemanagementHistoricaldataCsvOptions
): Promise<UploadUrlResponse>;

