import type { GenesysPKCEClient } from './client.min.js';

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

/**
 * Create users rule request
 */
export interface UsersRulesCreateRuleRequest {
  /**
   * The criteria of the rule
   */
  criteria: UsersRulesCriteria[];
  /**
   * The description of the rule
   */
  description?: string;
  /**
   * The name of the rule
   */
  name: string;
  /**
   * The type of the rule
   * Allowed values: Learning, ActivityPlan
   */
  type: "Learning" | "ActivityPlan";
}

export interface UsersRulesCriteria {
  /**
   * The user selection groups for this criteria
   */
  group: UsersRulesGroupItem[];
  /**
   * The internal ID for this criteria
   */
  id?: string;
  /**
   * The operator for this criteria
   * Allowed values: Or
   */
  operator: "Or";
}

/**
 * Users rule dependent response
 */
export interface UsersRulesDependent {
  /**
   * The user who created the dependent
   * @readonly
   */
  createdBy?: UserReference;
  /**
   * The date/time the dependent was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  createdDate?: string;
  /**
   * Information on the last run of the dependent
   * @readonly
   */
  lastRun?: UsersRulesLastRunMetadata;
  /**
   * The number of times the rule has run
   * @readonly
   */
  recentRunCount?: number;
  /**
   * The rule associated with this dependent
   * @readonly
   */
  rule?: UsersRulesDependentRule;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The type of the dependent
   * Allowed values: Learning, ActivityPlan
   * @readonly
   */
  type?: "Learning" | "ActivityPlan";
  /**
   * The type id of the dependent
   * @readonly
   */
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

/**
 * Users rule response
 */
export interface UsersRulesDependentRule {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface UsersRulesGroupItem {
  /**
   * The container that the ids belong to
   * Allowed values: AcdSkill, BusinessUnit, DirectoryGroup, Division, Language, Location, ManagementUnit, Queue, ReportsTo, Team, User
   */
  container: "AcdSkill" | "BusinessUnit" | "DirectoryGroup" | "Division" | "Language" | "Location" | "ManagementUnit" | "Queue" | "ReportsTo" | "Team" | "User";
  /**
   * The internal ID for this group
   */
  id?: string;
  /**
   * The operator for this group
   * Allowed values: And, Not
   */
  operator: "And" | "Not";
  /**
   * The ids and contextIds to select for this group
   */
  values: UsersRulesValue[];
}

export interface UsersRulesLastRunMetadata {
  /**
   * The user that started the run
   */
  createdBy?: UserReference;
  /**
   * The date/time the rule was run. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate?: string;
  /**
   * The id of the run
   */
  id?: string;
  /**
   * The number of users returned by the run
   */
  resultCount?: number;
}

export interface UsersRulesLockedCriteriaSettingsCriteria {
  /**
   * The user selection groups for this criteria
   */
  group: UsersRulesLockedCriteriaSettingsGroup[];
  /**
   * The operator for this criteria
   * Allowed values: Or
   */
  operator: "Or";
}

export interface UsersRulesLockedCriteriaSettingsGroup {
  /**
   * The container that the ids belong to
   * Allowed values: AcdSkill, BusinessUnit, DirectoryGroup, Division, Language, Location, ManagementUnit, Queue, ReportsTo, Team, User
   */
  container: "AcdSkill" | "BusinessUnit" | "DirectoryGroup" | "Division" | "Language" | "Location" | "ManagementUnit" | "Queue" | "ReportsTo" | "Team" | "User";
  /**
   * Maximum number of ids that can be specified in this container
   */
  maxIdCount?: number;
  /**
   * The allowed operators for this criteria
   */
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

/**
 * Users query rule request
 */
export interface UsersRulesQueryRuleRequest {
  /**
   * The criteria of the rule
   */
  criteria: UsersRulesCriteria[];
  /**
   * The type of the rule
   * Allowed values: Learning, ActivityPlan
   */
  type: "Learning" | "ActivityPlan";
  /**
   * The user ids to query
   */
  userIds: string[];
}

/**
 * Users rule response
 */
export interface UsersRulesRule {
  /**
   * The user who created the rule
   * @readonly
   */
  createdBy?: UserReference;
  /**
   * The date/time the rule was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  createdDate?: string;
  /**
   * The criteria of the rule
   * @readonly
   */
  criteria?: UsersRulesCriteria[];
  /**
   * The number of dependents this rule has
   * @readonly
   */
  dependentCount?: number;
  /**
   * The description of the rule
   * @readonly
   */
  description?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Information on the last run of the rule
   * @readonly
   */
  lastRun?: UsersRulesLastRunMetadata;
  /**
   * The last user to modify the rule
   * @readonly
   */
  modifiedBy?: UserReference;
  /**
   * The date/time the rule was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  modifiedDate?: string;
  name?: string;
  /**
   * The number of times the rule has run
   * @readonly
   */
  recentRunCount?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The type of the rule
   * Allowed values: Learning, ActivityPlan
   * @readonly
   */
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

/**
 * Users rule type-specific settings response
 */
export interface UsersRulesRuleSettings {
  /**
   * The allowed containers for the rule
   * @readonly
   */
  allowedContainers?: string[];
  /**
   * The locked criteria settings for the rule
   * @readonly
   */
  lockedCriteria?: UsersRulesLockedCriteriaSettingsCriteria[];
}

/**
 * Update users rule request
 */
export interface UsersRulesUpdateRuleRequest {
  /**
   * The criteria of the rule
   */
  criteria?: UsersRulesCriteria[];
  /**
   * The description of the rule
   */
  description?: string;
  lockedCriteria?: UsersRulesCriteria[];
  /**
   * The name of the rule
   */
  name?: string;
}

export interface UsersRulesValue {
  /**
   * The contextId for this group
   */
  contextId?: string;
  /**
   * The ids to select for this group
   */
  ids: string[];
}

/** Options for {@link deleteUsersRule}. */
export interface deleteUsersRuleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteUsersRule calls the DELETE /api/v2/users/rules/{ruleId} endpoint. Delete an existing users rule
 */
export declare function deleteUsersRule(
  client: GenesysPKCEClient,
  ruleId: string,
  options?: deleteUsersRuleOptions
): Promise<void>;

/** Options for {@link getUsersRule}. */
export interface getUsersRuleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUsersRule calls the GET /api/v2/users/rules/{ruleId} endpoint. Get a users rule
 */
export declare function getUsersRule(
  client: GenesysPKCEClient,
  ruleId: string,
  options?: getUsersRuleOptions
): Promise<UsersRulesRule>;

/** Options for {@link getUsersRuleDependentTypeId}. */
export interface getUsersRuleDependentTypeIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUsersRuleDependentTypeId calls the GET /api/v2/users/rules/{ruleId}/dependents/{ruleType}/{typeId} endpoint. Get dependent of a users rule
 */
export declare function getUsersRuleDependentTypeId(
  client: GenesysPKCEClient,
  ruleId: string,
  ruleType: "learning" | "activityplan",
  typeId: string,
  options?: getUsersRuleDependentTypeIdOptions
): Promise<UsersRulesDependent>;

/** Options for {@link getUsersRuleDependents}. */
export interface getUsersRuleDependentsOptions {
  /**
   * Number of results per page
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Sort order for dependents (by last run date, then created date)
   * Allowed values: ascending, descending
   * Default: descending
   */
  sortOrder?: "ascending" | "descending";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUsersRuleDependents calls the GET /api/v2/users/rules/{ruleId}/dependents endpoint. Get dependents for a users rule
 */
export declare function getUsersRuleDependents(
  client: GenesysPKCEClient,
  ruleId: string,
  options?: getUsersRuleDependentsOptions
): Promise<UsersRulesDependentList>;

/**
 * getUsersRuleDependentsAllPages calls the GET /api/v2/users/rules/{ruleId}/dependents endpoint for every page and returns all entities. Get dependents for a users rule
 */
export declare function getUsersRuleDependentsAllPages(
  client: GenesysPKCEClient,
  ruleId: string,
  options?: getUsersRuleDependentsOptions
): Promise<UsersRulesDependent[]>;

/** Options for {@link getUsersRules}. */
export interface getUsersRulesOptions {
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Number of results per page
   * Default: 25
   */
  pageSize?: number;
  /**
   * Fields to expand in response
   * Allowed values: criteria
   */
  expand?: ("criteria")[];
  /**
   * Whether to list enabled or disabled rules
   */
  enabled?: boolean;
  /**
   * a search term for finding a rule by name
   */
  searchTerm?: string;
  /**
   * sort rules by name, ascending, descending
   * Allowed values: ascending, descending
   * Default: ascending
   */
  sortOrder?: "ascending" | "descending";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUsersRules calls the GET /api/v2/users/rules endpoint. Get the list of users rules
 */
export declare function getUsersRules(
  client: GenesysPKCEClient,
  types: ("Learning" | "ActivityPlan")[],
  options?: getUsersRulesOptions
): Promise<UsersRulesRuleList>;

/**
 * getUsersRulesAllPages calls the GET /api/v2/users/rules endpoint for every page and returns all entities. Get the list of users rules
 */
export declare function getUsersRulesAllPages(
  client: GenesysPKCEClient,
  types: ("Learning" | "ActivityPlan")[],
  options?: getUsersRulesOptions
): Promise<UsersRulesRule[]>;

/** Options for {@link getUsersRulesSetting}. */
export interface getUsersRulesSettingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUsersRulesSetting calls the GET /api/v2/users/rules/settings/{ruleType} endpoint. Get the settings for a specific users rule type
 */
export declare function getUsersRulesSetting(
  client: GenesysPKCEClient,
  ruleType: "Learning" | "ActivityPlan",
  options?: getUsersRulesSettingOptions
): Promise<UsersRulesRuleSettings>;

/** Options for {@link patchUsersRule}. */
export interface patchUsersRuleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchUsersRule calls the PATCH /api/v2/users/rules/{ruleId} endpoint. Update an existing users rule
 * 
 * This will update an existing users rule with the specified fields.
 */
export declare function patchUsersRule(
  client: GenesysPKCEClient,
  ruleId: string,
  body: UsersRulesUpdateRuleRequest,
  options?: patchUsersRuleOptions
): Promise<UsersRulesRule>;

/** Options for {@link postUsersRules}. */
export interface postUsersRulesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postUsersRules calls the POST /api/v2/users/rules endpoint. Create a new rule
 * 
 * This will create a new rule with the specified fields.
 */
export declare function postUsersRules(
  client: GenesysPKCEClient,
  body: UsersRulesCreateRuleRequest,
  options?: postUsersRulesOptions
): Promise<UsersRulesRule>;

/** Options for {@link postUsersRulesQuery}. */
export interface postUsersRulesQueryOptions {
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Number of results per page
   * Default: 25
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postUsersRulesQuery calls the POST /api/v2/users/rules/query endpoint. Query the result of a users rule
 * 
 * This will query the result of a rule.
 */
export declare function postUsersRulesQuery(
  client: GenesysPKCEClient,
  body: UsersRulesQueryRuleRequest,
  options?: postUsersRulesQueryOptions
): Promise<UsersRulesQueryResponse>;

