import type { GenesysPKCEClient } from './client.min.js';

export interface DependencyCount {
  estimatedCount?: number;
}

export interface DependencyEntity {
  entityId: string;
  entityType: "Integration" | "DataAction" | "Credential";
}

export interface DependencyEntityListing {
  entities?: DependencyEntity[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface getDependenciesTypeEntityTypeIdEntityIdConnectionsRequiredbyOptions {
  pageSize?: string;
  beforeSourceType?: string;
  beforeSourceId?: string;
  afterSourceType?: string;
  afterSourceId?: string;
  signal?: AbortSignal;
}
export declare function getDependenciesTypeEntityTypeIdEntityIdConnectionsRequiredby(
  client: GenesysPKCEClient,
  entityType: string,
  entityId: string,
  options?: getDependenciesTypeEntityTypeIdEntityIdConnectionsRequiredbyOptions
): Promise<DependencyEntityListing>;

export interface getDependenciesTypeEntityTypeIdEntityIdConnectionsRequiredbycountsOptions {
  signal?: AbortSignal;
}
export declare function getDependenciesTypeEntityTypeIdEntityIdConnectionsRequiredbycounts(
  client: GenesysPKCEClient,
  entityType: string,
  entityId: string,
  options?: getDependenciesTypeEntityTypeIdEntityIdConnectionsRequiredbycountsOptions
): Promise<DependencyCount>;

export interface getDependenciesTypeEntityTypeIdEntityIdConnectionsRequiresOptions {
  pageSize?: string;
  beforeSourceType?: string;
  beforeSourceId?: string;
  afterSourceType?: string;
  afterSourceId?: string;
  signal?: AbortSignal;
}
export declare function getDependenciesTypeEntityTypeIdEntityIdConnectionsRequires(
  client: GenesysPKCEClient,
  entityType: string,
  entityId: string,
  options?: getDependenciesTypeEntityTypeIdEntityIdConnectionsRequiresOptions
): Promise<DependencyEntityListing>;

