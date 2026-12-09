import type { GenesysPKCEClient } from './client.min.js';

export interface UserReference {
  id?: string;
  selfUri?: string;
}

export interface UsersRulesCreateRuleRequest {
  criteria: UsersRulesCriteria[];
  description?: string;
  name: string;
  type: "Learning" | "ActivityPlan";
}

export interface UsersRulesCriteria {
  group: UsersRulesGroupItem[];
  id?: string;
  operator: "Or";
}

export interface UsersRulesDependent {
  createdBy?: UserReference;
  createdDate?: string;
  lastRun?: UsersRulesLastRunMetadata;
  recentRunCount?: number;
  rule?: UsersRulesDependentRule;
  selfUri?: string;
  type?: "Learning" | "ActivityPlan";
  typeId?: string;
}

export interface UsersRulesDependentList {
  entities?: UsersRulesDependent[];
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

export interface UsersRulesDependentRule {
  id?: string;
  selfUri?: string;
}

export interface UsersRulesGroupItem {
  container: "AcdSkill" | "BusinessUnit" | "DirectoryGroup" | "Division" | "Language" | "Location" | "ManagementUnit" | "Queue" | "ReportsTo" | "Team" | "User";
  id?: string;
  operator: "And" | "Not";
  values: UsersRulesValue[];
}

export interface UsersRulesLastRunMetadata {
  createdBy?: UserReference;
  createdDate?: string;
  id?: string;
  resultCount?: number;
}

export interface UsersRulesLockedCriteriaSettingsCriteria {
  group: UsersRulesLockedCriteriaSettingsGroup[];
  operator: "Or";
}

export interface UsersRulesLockedCriteriaSettingsGroup {
  container: "AcdSkill" | "BusinessUnit" | "DirectoryGroup" | "Division" | "Language" | "Location" | "ManagementUnit" | "Queue" | "ReportsTo" | "Team" | "User";
  maxIdCount?: number;
  operators: string[];
}

export interface UsersRulesQueryResponse {
  entities?: UserReference[];
  nextUri?: string;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
}

export interface UsersRulesQueryRuleRequest {
  criteria: UsersRulesCriteria[];
  type: "Learning" | "ActivityPlan";
  userIds: string[];
}

export interface UsersRulesRule {
  createdBy?: UserReference;
  createdDate?: string;
  criteria?: UsersRulesCriteria[];
  dependentCount?: number;
  description?: string;
  id?: string;
  lastRun?: UsersRulesLastRunMetadata;
  modifiedBy?: UserReference;
  modifiedDate?: string;
  name?: string;
  recentRunCount?: number;
  selfUri?: string;
  type?: "Learning" | "ActivityPlan";
}

export interface UsersRulesRuleList {
  entities?: UsersRulesRule[];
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

export interface UsersRulesRuleSettings {
  allowedContainers?: string[];
  lockedCriteria?: UsersRulesLockedCriteriaSettingsCriteria[];
}

export interface UsersRulesUpdateRuleRequest {
  criteria?: UsersRulesCriteria[];
  description?: string;
  lockedCriteria?: UsersRulesCriteria[];
  name?: string;
}

export interface UsersRulesValue {
  contextId?: string;
  ids: string[];
}

export interface deleteUsersRuleOptions {
  signal?: AbortSignal;
}
export declare function deleteUsersRule(
  client: GenesysPKCEClient,
  ruleId: string,
  options?: deleteUsersRuleOptions
): Promise<void>;

export interface getUsersRuleOptions {
  signal?: AbortSignal;
}
export declare function getUsersRule(
  client: GenesysPKCEClient,
  ruleId: string,
  options?: getUsersRuleOptions
): Promise<UsersRulesRule>;

export interface getUsersRuleDependentTypeIdOptions {
  signal?: AbortSignal;
}
export declare function getUsersRuleDependentTypeId(
  client: GenesysPKCEClient,
  ruleId: string,
  ruleType: string,
  typeId: string,
  options?: getUsersRuleDependentTypeIdOptions
): Promise<UsersRulesDependent>;

export interface getUsersRuleDependentsOptions {
  pageSize?: number;
  pageNumber?: number;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getUsersRuleDependents(
  client: GenesysPKCEClient,
  ruleId: string,
  options?: getUsersRuleDependentsOptions
): Promise<UsersRulesDependentList>;

export declare function getUsersRuleDependentsAllPages(
  client: GenesysPKCEClient,
  ruleId: string,
  options?: getUsersRuleDependentsOptions
): Promise<UsersRulesDependent[]>;

export interface getUsersRulesOptions {
  pageNumber?: number;
  pageSize?: number;
  expand?: string[];
  enabled?: boolean;
  searchTerm?: string;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getUsersRules(
  client: GenesysPKCEClient,
  types: string[],
  options?: getUsersRulesOptions
): Promise<UsersRulesRuleList>;

export declare function getUsersRulesAllPages(
  client: GenesysPKCEClient,
  types: string[],
  options?: getUsersRulesOptions
): Promise<UsersRulesRule[]>;

export interface getUsersRulesSettingOptions {
  signal?: AbortSignal;
}
export declare function getUsersRulesSetting(
  client: GenesysPKCEClient,
  ruleType: string,
  options?: getUsersRulesSettingOptions
): Promise<UsersRulesRuleSettings>;

export interface patchUsersRuleOptions {
  signal?: AbortSignal;
}
export declare function patchUsersRule(
  client: GenesysPKCEClient,
  ruleId: string,
  body: UsersRulesUpdateRuleRequest,
  options?: patchUsersRuleOptions
): Promise<UsersRulesRule>;

export interface postUsersRulesOptions {
  signal?: AbortSignal;
}
export declare function postUsersRules(
  client: GenesysPKCEClient,
  body: UsersRulesCreateRuleRequest,
  options?: postUsersRulesOptions
): Promise<UsersRulesRule>;

export interface postUsersRulesQueryOptions {
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function postUsersRulesQuery(
  client: GenesysPKCEClient,
  body: UsersRulesQueryRuleRequest,
  options?: postUsersRulesQueryOptions
): Promise<UsersRulesQueryResponse>;

