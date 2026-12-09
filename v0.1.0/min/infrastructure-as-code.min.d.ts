import type { GenesysPKCEClient } from './client.min.js';

export interface AcceleratorInput {
  acceleratorId: string;
  dryRun?: boolean;
  parameters?: AcceleratorParameter[];
}

export interface AcceleratorList {
  entities?: AcceleratorMetadata[];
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

export interface AcceleratorMetadata {
  classification?: string;
  description?: string;
  id?: string;
  name?: string;
  origin?: "Community" | "Partner" | "Genesys";
  selfUri?: string;
  tags?: string[];
  type?: "Module" | "Accelerator" | "Blueprint";
}

export interface AcceleratorParameter {
  name: string;
  value: string;
}

export interface AcceleratorSpecification {
  classification?: string;
  description?: string;
  documentation?: MetadataDocumentation[];
  id?: string;
  name?: string;
  origin?: "Community" | "Partner" | "Genesys";
  permissions?: string[];
  presentation?: MetadataPresentation[];
  products?: string[];
  results?: MetadataResults;
  selfUri?: string;
  tags?: string[];
  type?: "Module" | "Accelerator" | "Blueprint";
}

export interface ErrorInfo {
  code?: string;
  message?: string;
}

export interface InfrastructureascodeJob {
  acceleratorId?: string;
  dateSubmitted?: string;
  dryRun: boolean;
  errorInfo?: ErrorInfo;
  id?: string;
  results?: string;
  rollbackResults?: string;
  selfUri?: string;
  status?: "Created" | "Queued" | "Running" | "Complete" | "InternalError" | "Incomplete" | "Failed" | "RollbackFailed" | "RollbackComplete";
  submittedBy?: UserReference;
}

export interface MetadataDocumentation {
  description?: string;
  location?: string;
}

export interface MetadataPresentation {
  schema?: MetadataSchema;
  title?: string;
}

export interface MetadataProperty {
  default?: string;
  description?: string;
  displayname?: string;
  enum?: string[];
  help?: string;
  sensitive?: string;
  type?: string;
}

export interface MetadataResultEntity {
  description?: string;
  type?: string;
  visibility?: "Visible" | "Hidden";
}

export interface MetadataResults {
  entities?: MetadataResultEntity[];
}

export interface MetadataSchema {
  description?: string;
  properties?: Record<string, MetadataProperty>[];
  required?: string[];
  title?: string;
  type?: string;
}

export interface UserReference {
  id?: string;
  selfUri?: string;
}

export interface getInfrastructureascodeAcceleratorOptions {
  preferredLanguage?: string;
  signal?: AbortSignal;
}
export declare function getInfrastructureascodeAccelerator(
  client: GenesysPKCEClient,
  acceleratorId: string,
  options?: getInfrastructureascodeAcceleratorOptions
): Promise<AcceleratorSpecification>;

export interface getInfrastructureascodeAcceleratorsOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  sortOrder?: string;
  name?: string;
  description?: string;
  origin?: string;
  type?: string;
  classification?: string;
  tags?: string;
  signal?: AbortSignal;
}
export declare function getInfrastructureascodeAccelerators(
  client: GenesysPKCEClient,
  options?: getInfrastructureascodeAcceleratorsOptions
): Promise<AcceleratorList>;

export declare function getInfrastructureascodeAcceleratorsAllPages(
  client: GenesysPKCEClient,
  options?: getInfrastructureascodeAcceleratorsOptions
): Promise<AcceleratorMetadata[]>;

export interface getInfrastructureascodeJobOptions {
  details?: boolean;
  signal?: AbortSignal;
}
export declare function getInfrastructureascodeJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getInfrastructureascodeJobOptions
): Promise<InfrastructureascodeJob>;

export interface getInfrastructureascodeJobsOptions {
  maxResults?: number;
  includeErrors?: boolean;
  sortBy?: string;
  sortOrder?: string;
  acceleratorId?: string;
  submittedBy?: string;
  status?: string;
  signal?: AbortSignal;
}
export declare function getInfrastructureascodeJobs(
  client: GenesysPKCEClient,
  options?: getInfrastructureascodeJobsOptions
): Promise<InfrastructureascodeJob>;

export interface postInfrastructureascodeJobsOptions {
  signal?: AbortSignal;
}
export declare function postInfrastructureascodeJobs(
  client: GenesysPKCEClient,
  body: AcceleratorInput,
  options?: postInfrastructureascodeJobsOptions
): Promise<InfrastructureascodeJob>;

