import type { GenesysPKCEClient } from './client.min.js';

/**
 * Identity of a CX infrastructure as code accelerator to be run and its inputs
 */
export interface AcceleratorInput {
  /**
   * Accelerator ID
   */
  acceleratorId: string;
  /**
   * Set this true to test the job without making any changes. Defaults to false.
   */
  dryRun?: boolean;
  /**
   * Parameters required for this accelerator
   */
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

/**
 * Metadata for a CX infrastructure as code accelerator
 */
export interface AcceleratorMetadata {
  /**
   * architectural classification into which the accelerator belongs
   * @readonly
   */
  classification?: string;
  /**
   * a description of the general purpose of this accelerator
   * @readonly
   */
  description?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * name of this accelerator
   * @readonly
   */
  name?: string;
  /**
   * where the accelerator originated
   * Allowed values: Community, Partner, Genesys
   * @readonly
   */
  origin?: "Community" | "Partner" | "Genesys";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * tags
   * @readonly
   */
  tags?: string[];
  /**
   * type of the artifact
   * Allowed values: Module, Accelerator, Blueprint
   * @readonly
   */
  type?: "Module" | "Accelerator" | "Blueprint";
}

/**
 * Input parameter for a CX infrastructure as code accelerator
 */
export interface AcceleratorParameter {
  /**
   * Parameter Name
   */
  name: string;
  /**
   * Parameter Value
   */
  value: string;
}

/**
 * Metadata for a CX infrastructure as code accelerator
 */
export interface AcceleratorSpecification {
  /**
   * architectural classification into which the accelerator belongs
   * @readonly
   */
  classification?: string;
  /**
   * a description of the general purpose of this accelerator
   * @readonly
   */
  description?: string;
  /**
   * additional documentation about the artifact
   * @readonly
   */
  documentation?: MetadataDocumentation[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * name of this accelerator
   * @readonly
   */
  name?: string;
  /**
   * where the accelerator originated
   * Allowed values: Community, Partner, Genesys
   * @readonly
   */
  origin?: "Community" | "Partner" | "Genesys";
  /**
   * Genesys Cloud permissions required to install the accelerator
   * @readonly
   */
  permissions?: string[];
  /**
   * presentation of data fields to be gathered for the accelerator
   * @readonly
   */
  presentation?: MetadataPresentation[];
  /**
   * Genesys Cloud products required to install the accelerator
   * @readonly
   */
  products?: string[];
  /**
   * resources created or modified as a result of running the accelerator
   * @readonly
   */
  results?: MetadataResults;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * tags
   * @readonly
   */
  tags?: string[];
  /**
   * type of the artifact
   * Allowed values: Module, Accelerator, Blueprint
   * @readonly
   */
  type?: "Module" | "Accelerator" | "Blueprint";
}

export interface ErrorInfo {
  code?: string;
  message?: string;
}

/**
 * Information about a CX infrastructure as code job
 */
export interface InfrastructureascodeJob {
  /**
   * Accelerator associated with the job
   * @readonly
   */
  acceleratorId?: string;
  /**
   * Date and time on which job was submitted. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateSubmitted?: string;
  /**
   * Whether or not the job was a dry run
   */
  dryRun: boolean;
  /**
   * Information about errors, if any
   * @readonly
   */
  errorInfo?: ErrorInfo;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The output results of the terraform job
   * @readonly
   */
  results?: string;
  /**
   * The results of rolling back the job if there were errors.  Not returned if job was successful.
   * @readonly
   */
  rollbackResults?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Job status
   * Allowed values: Created, Queued, Running, Complete, InternalError, Incomplete, Failed, RollbackFailed, RollbackComplete
   * @readonly
   */
  status?: "Created" | "Queued" | "Running" | "Complete" | "InternalError" | "Incomplete" | "Failed" | "RollbackFailed" | "RollbackComplete";
  /**
   * User who submitted the job
   * @readonly
   */
  submittedBy?: UserReference;
}

/**
 * Additional documentation about an artifact
 */
export interface MetadataDocumentation {
  /**
   * description of the documentation
   * @readonly
   */
  description?: string;
  /**
   * location where the documentation can be accessed
   * @readonly
   */
  location?: string;
}

/**
 * A representation of data fields to be gathered for installing the accelerator
 */
export interface MetadataPresentation {
  /**
   * description of the contents of the data gathering interface
   * @readonly
   */
  schema?: MetadataSchema;
  /**
   * title for a set of data to be gathered
   * @readonly
   */
  title?: string;
}

/**
 * Data property required as input for installing an accelerator
 */
export interface MetadataProperty {
  /**
   * optional default value of the input property
   * @readonly
   */
  default?: string;
  /**
   * brief description of the input property
   * @readonly
   */
  description?: string;
  /**
   * user-friendly name of the input property
   * @readonly
   */
  displayname?: string;
  /**
   * set of possible values if the input property is an enumeration
   * @readonly
   */
  enum?: string[];
  /**
   * optional URL with addition information about the input property
   * @readonly
   */
  help?: string;
  /**
   * whether the property's value should be hidden from display
   * @readonly
   */
  sensitive?: string;
  /**
   * the data type of the input property
   * @readonly
   */
  type?: string;
}

/**
 * A Genesys Cloud resource created or modified as a result of running an accelerator
 */
export interface MetadataResultEntity {
  /**
   * description of the modified resource
   * @readonly
   */
  description?: string;
  /**
   * object type of the modified resource
   * @readonly
   */
  type?: string;
  /**
   * whether the modified resource is visible or hidden
   * Allowed values: Visible, Hidden
   * @readonly
   */
  visibility?: "Visible" | "Hidden";
}

/**
 * List of resources created or modified as a result of running an accelerator
 */
export interface MetadataResults {
  /**
   * list of resources
   * @readonly
   */
  entities?: MetadataResultEntity[];
}

/**
 * A description of the contents of a data gathering interface for an accelerator
 */
export interface MetadataSchema {
  /**
   * description of the data being gathered on this page
   * @readonly
   */
  description?: string;
  /**
   * list of properties for which input is to be gathered, bother required and optional
   * @readonly
   */
  properties?: Record<string, MetadataProperty>[];
  /**
   * list of required properties
   * @readonly
   */
  required?: string[];
  /**
   * title for the data gathering page
   * @readonly
   */
  title?: string;
  /**
   * type of data being gathered
   * @readonly
   */
  type?: string;
}

export interface UserReference {
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

/** Options for {@link getInfrastructureascodeAccelerator}. */
export interface getInfrastructureascodeAcceleratorOptions {
  /**
   * Preferred Language
   * Allowed values: ar, cs, da, de, en-US, es, fi, fr, it, iw, ko, ja, nl, no, pl, pt-BR, pt-PT, sv, th, tr, zh-CN, zh-TW
   * Default: en-US
   */
  preferredLanguage?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getInfrastructureascodeAccelerator calls the GET /api/v2/infrastructureascode/accelerators/{acceleratorId} endpoint. Get information about an accelerator
 * 
 * Get the complete metadata specification for an accelerator, including requirements and parameters.
 */
export declare function getInfrastructureascodeAccelerator(
  client: GenesysPKCEClient,
  acceleratorId: string,
  options?: getInfrastructureascodeAcceleratorOptions
): Promise<AcceleratorSpecification>;

/** Options for {@link getInfrastructureascodeAccelerators}. */
export interface getInfrastructureascodeAcceleratorsOptions {
  /**
   * The total page size requested
   * Default: 25
   */
  pageSize?: number;
  /**
   * The page number requested
   * Default: 1
   */
  pageNumber?: number;
  /**
   * variable name requested to sort by
   */
  sortBy?: string;
  /**
   * Sort order
   * Allowed values: asc, desc
   * Default: asc
   */
  sortOrder?: "asc" | "desc";
  /**
   * Filter by name
   */
  name?: string;
  /**
   * Filter by description
   */
  description?: string;
  /**
   * Filter by origin
   * Allowed values: community, partner, genesys
   */
  origin?: "community" | "partner" | "genesys";
  /**
   * Filter by type
   * Allowed values: module, accelerator, blueprint
   */
  type?: "module" | "accelerator" | "blueprint";
  /**
   * Filter by classification
   */
  classification?: string;
  /**
   * Filter by tags
   */
  tags?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getInfrastructureascodeAccelerators calls the GET /api/v2/infrastructureascode/accelerators endpoint. Get a list of available accelerators
 * 
 * Search for accelerators that can be run.
 */
export declare function getInfrastructureascodeAccelerators(
  client: GenesysPKCEClient,
  options?: getInfrastructureascodeAcceleratorsOptions
): Promise<AcceleratorList>;

/**
 * getInfrastructureascodeAcceleratorsAllPages calls the GET /api/v2/infrastructureascode/accelerators endpoint for every page and returns all entities. Get a list of available accelerators
 * 
 * Search for accelerators that can be run.
 */
export declare function getInfrastructureascodeAcceleratorsAllPages(
  client: GenesysPKCEClient,
  options?: getInfrastructureascodeAcceleratorsOptions
): Promise<AcceleratorMetadata[]>;

/** Options for {@link getInfrastructureascodeJob}. */
export interface getInfrastructureascodeJobOptions {
  /**
   * Include details of execution, including job results or error information
   * Default: false
   */
  details?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getInfrastructureascodeJob calls the GET /api/v2/infrastructureascode/jobs/{jobId} endpoint. Get job status and results
 * 
 * Get the execution status of a submitted job, optionally including results and error details.
 */
export declare function getInfrastructureascodeJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getInfrastructureascodeJobOptions
): Promise<InfrastructureascodeJob>;

/** Options for {@link getInfrastructureascodeJobs}. */
export interface getInfrastructureascodeJobsOptions {
  /**
   * Number of jobs to show
   * Default: 1
   */
  maxResults?: number;
  /**
   * Include error messages
   * Default: false
   */
  includeErrors?: boolean;
  /**
   * Sort by
   * Allowed values: id, dateSubmitted, submittedBy, acceleratorId, status
   * Default: dateSubmitted
   */
  sortBy?: "id" | "dateSubmitted" | "submittedBy" | "acceleratorId" | "status";
  /**
   * Sort order
   * Allowed values: asc, desc
   * Default: desc
   */
  sortOrder?: "asc" | "desc";
  /**
   * Find only jobs associated with this accelerator
   */
  acceleratorId?: string;
  /**
   * Find only jobs submitted by this user
   */
  submittedBy?: string;
  /**
   * Find only jobs in this state
   * Allowed values: Created, Queued, Running, Complete, Failed, Incomplete
   */
  status?: "Created" | "Queued" | "Running" | "Complete" | "Failed" | "Incomplete";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getInfrastructureascodeJobs calls the GET /api/v2/infrastructureascode/jobs endpoint. Get job history
 * 
 * Get a history of submitted jobs, optionally including error messages.
 */
export declare function getInfrastructureascodeJobs(
  client: GenesysPKCEClient,
  options?: getInfrastructureascodeJobsOptions
): Promise<InfrastructureascodeJob>;

/** Options for {@link postInfrastructureascodeJobs}. */
export interface postInfrastructureascodeJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postInfrastructureascodeJobs calls the POST /api/v2/infrastructureascode/jobs endpoint. Create a Job
 * 
 * Create and submit a job for remote execution or see job planning results.
 */
export declare function postInfrastructureascodeJobs(
  client: GenesysPKCEClient,
  body: AcceleratorInput,
  options?: postInfrastructureascodeJobsOptions
): Promise<InfrastructureascodeJob>;

