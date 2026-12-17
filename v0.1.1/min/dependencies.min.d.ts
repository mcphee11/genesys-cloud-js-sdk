import type { GenesysPKCEClient } from './client.min.js';

/**
 * An estimated count of entities that depend on this entity, including indirect dependencies.
 */
export interface DependencyCount {
  /**
   * Number of dependents.
   * @readonly
   */
  estimatedCount?: number;
}

/**
 * A dependency entity with its type and ID.
 */
export interface DependencyEntity {
  /**
   * The ID of the entity.
   */
  entityId: string;
  /**
   * The type of the entity
   * Allowed values: Integration, DataAction, Credential
   */
  entityType: "Integration" | "DataAction" | "Credential";
}

export interface DependencyEntityListing {
  entities?: DependencyEntity[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

/** Options for {@link getDependenciesTypeEntityTypeIdEntityIdConnectionsRequiredby}. */
export interface getDependenciesTypeEntityTypeIdEntityIdConnectionsRequiredbyOptions {
  /**
   * Page size (max 100)
   * Default: 25
   */
  pageSize?: string;
  /**
   * Cursor for previous page
   */
  beforeSourceType?: string;
  /**
   * Cursor for previous page
   */
  beforeSourceId?: string;
  /**
   * Cursor for next page
   */
  afterSourceType?: string;
  /**
   * Cursor for next page
   */
  afterSourceId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getDependenciesTypeEntityTypeIdEntityIdConnectionsRequiredby calls the GET /api/v2/dependencies/type/{entityType}/id/{entityId}/connections/requiredby endpoint. Get entities that require the given entity
 */
export declare function getDependenciesTypeEntityTypeIdEntityIdConnectionsRequiredby(
  client: GenesysPKCEClient,
  entityType: "Integration" | "DataAction" | "Credential",
  entityId: string,
  options?: getDependenciesTypeEntityTypeIdEntityIdConnectionsRequiredbyOptions
): Promise<DependencyEntityListing>;

/** Options for {@link getDependenciesTypeEntityTypeIdEntityIdConnectionsRequiredbycounts}. */
export interface getDependenciesTypeEntityTypeIdEntityIdConnectionsRequiredbycountsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getDependenciesTypeEntityTypeIdEntityIdConnectionsRequiredbycounts calls the GET /api/v2/dependencies/type/{entityType}/id/{entityId}/connections/requiredbycounts endpoint. An estimated count of entities that depend on this entity, including indirect dependencies.
 */
export declare function getDependenciesTypeEntityTypeIdEntityIdConnectionsRequiredbycounts(
  client: GenesysPKCEClient,
  entityType: "Integration" | "DataAction" | "Credential",
  entityId: string,
  options?: getDependenciesTypeEntityTypeIdEntityIdConnectionsRequiredbycountsOptions
): Promise<DependencyCount>;

/** Options for {@link getDependenciesTypeEntityTypeIdEntityIdConnectionsRequires}. */
export interface getDependenciesTypeEntityTypeIdEntityIdConnectionsRequiresOptions {
  /**
   * Page size (max 100)
   * Default: 25
   */
  pageSize?: string;
  /**
   * Cursor for previous page
   */
  beforeSourceType?: string;
  /**
   * Cursor for previous page
   */
  beforeSourceId?: string;
  /**
   * Cursor for next page
   */
  afterSourceType?: string;
  /**
   * Cursor for next page
   */
  afterSourceId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getDependenciesTypeEntityTypeIdEntityIdConnectionsRequires calls the GET /api/v2/dependencies/type/{entityType}/id/{entityId}/connections/requires endpoint. Get entities that the given entity requires
 */
export declare function getDependenciesTypeEntityTypeIdEntityIdConnectionsRequires(
  client: GenesysPKCEClient,
  entityType: "Integration" | "DataAction" | "Credential",
  entityId: string,
  options?: getDependenciesTypeEntityTypeIdEntityIdConnectionsRequiresOptions
): Promise<DependencyEntityListing>;

