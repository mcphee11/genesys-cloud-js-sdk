import type { GenesysPKCEClient } from './client.min.js';

export interface CreateScheduledTriggerRequest {
  /**
   * Description of the trigger. Can be up to 512 characters in length.
   */
  description?: string;
  /**
   * Boolean indicating if scheduled trigger is enabled
   */
  enabled: boolean;
  /**
   * The name of the scheduled trigger. Can be up to 162 characters in length.
   */
  name: string;
  /**
   * The schedule configuration for when this trigger should fire
   */
  schedule: TriggerSchedule;
  /**
   * The target to invoke when the scheduled trigger fires
   */
  target: TriggerTarget;
}

export interface CreateTriggerRequest {
  /**
   * Optional delay invoking target after trigger fires. Must be in the range of 60 to 900 seconds. Only one of eventTTLSeconds or delayBySeconds can be set.
   */
  delayBySeconds?: number;
  /**
   * Description of the trigger. Can be up to 512 characters in length.
   */
  description?: string;
  /**
   * Boolean indicating if Trigger is enabled
   */
  enabled: boolean;
  /**
   * Optional length of time that events are meaningful after origination. Events older than this threshold may be dropped if the platform is delayed in processing events. Unset means events are valid indefinitely, otherwise must be set to at least 10 seconds. Only one of eventTTLSeconds or delayBySeconds can be set.
   */
  eventTTLSeconds?: number;
  /**
   * The configuration for when a trigger is considered to be a match for an event. When not provided, all events will fire the trigger
   */
  matchCriteria?: MatchCriteria[];
  /**
   * The name of the trigger
   */
  name: string;
  /**
   * The target to invoke when a matching event is received
   */
  target: TriggerTarget;
  /**
   * The topic that will cause the trigger to be invoked. Cannot be updated after creation. Valid topics can be found at /processautomation/triggers/topics
   */
  topicName: string;
}

export interface JsonNode {
}

/**
 * Defines a simple matching condition
 */
export interface MatchCriteria {
  /**
   * The Goessner json path of the field to match
   */
  jsonPath?: string;
  /**
   * The type of operation to perform for matching check
   * Allowed values: GreaterThanOrEqual, LessThanOrEqual, Equal, NotEqual, LessThan, GreaterThan, NotIn, In, Contains, All, Exists, Size
   */
  operator?: "GreaterThanOrEqual" | "LessThanOrEqual" | "Equal" | "NotEqual" | "LessThan" | "GreaterThan" | "NotIn" | "In" | "Contains" | "All" | "Exists" | "Size";
  /**
   * The value to match on. Only one of value and values can be included
   */
  value?: JsonNode;
  /**
   * The list of values to match on. Only one of value and values can be included
   */
  values?: JsonNode[];
}

/**
 * Results of a matching expression
 */
export interface MatchCriteriaTestResult {
  /**
   * The generated json path condition
   */
  generatedJsonPathCondition?: string;
  /**
   * The Goessner json path of the field to match
   */
  jsonPath?: string;
  /**
   * The json paths and their values that were compared
   */
  jsonPathExtraction?: MatchTestResult[];
  /**
   * Did the generated json path condition match
   */
  match?: boolean;
  /**
   * The type of operation to perform for matching check
   * Allowed values: GreaterThanOrEqual, LessThanOrEqual, Equal, NotEqual, LessThan, GreaterThan, NotIn, In, Contains, All, Exists, Size
   */
  operator?: "GreaterThanOrEqual" | "LessThanOrEqual" | "Equal" | "NotEqual" | "LessThan" | "GreaterThan" | "NotIn" | "In" | "Contains" | "All" | "Exists" | "Size";
  /**
   * The value to match on. Only one of value and values can be included
   */
  value?: JsonNode;
  /**
   * The list of values to match on. Only one of value and values can be included
   */
  values?: JsonNode[];
}

/**
 * Information about the results being matched by the expressions
 */
export interface MatchTestResult {
  /**
   * The json path to the json node being matched on. ex: $['things'][1]
   */
  path?: string;
  /**
   * The value of the field being matched
   */
  value?: JsonNode;
}

/**
 * Defines a process automation scheduled trigger.
 */
export interface ScheduledTrigger {
  /**
   * Description of the trigger. Can be up to 512 characters in length.
   */
  description?: string;
  /**
   * Whether or not the scheduled trigger is enabled
   */
  enabled?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The name of the scheduled trigger. Can be up to 162 characters in length.
   */
  name?: string;
  /**
   * The schedule configuration for when this trigger should fire
   */
  schedule?: TriggerSchedule;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The target to invoke when the scheduled trigger fires
   */
  target?: TriggerTarget;
  /**
   * Version of this scheduled trigger
   */
  version?: number;
}

export interface ScheduledTriggerEntityListing {
  entities?: ScheduledTrigger[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

/**
 * Results from evaluating matching criteria against test input
 */
export interface TestMatchesEventOperation {
  /**
   * Triggers that matched
   */
  matchedTriggers?: TestModeTrigger[];
  /**
   * The name of the processing step
   */
  name?: string;
  /**
   * The number of the processing step
   */
  step?: number;
  /**
   * Triggers that did not match
   */
  unmatchedTriggers?: TestModeTrigger[];
}

/**
 * Information about the Trigger test mode processing step
 */
export interface TestMatchesOperation {
  /**
   * Details about why the operation did or did not succeed
   */
  details?: MatchCriteriaTestResult[];
  /**
   * Whether or not the operation matches expectations
   */
  matches?: boolean;
  /**
   * The name of the processing step
   */
  name?: string;
  /**
   * The number of the processing step
   */
  step?: number;
}

/**
 * Information about event test mode execution
 */
export interface TestModeEventResults {
  /**
   * Information about the validation of the schema of the event body passed in to test mode
   */
  schemaValidation?: TestSchemaOperation;
  /**
   * Information about matched and unmatched triggers
   */
  triggerMatchValidation?: TestMatchesEventOperation;
}

/**
 * Information about trigger test mode execution
 */
export interface TestModeResults {
  /**
   * Information about the json path matching criteria
   */
  jsonPathValidation?: TestMatchesOperation;
  /**
   * Information about the validation of the schema of the event body passed in to test mode
   */
  schemaValidation?: TestSchemaOperation;
  /**
   * Information about the validation of the trigger target
   */
  targetValidation?: TestTargetOperation;
  /**
   * Whether the trigger would have matched on the provided event body
   */
  triggerMatches?: boolean;
}

/**
 * Basic identifying information about a trigger
 */
export interface TestModeTrigger {
  /**
   * Whether or not the trigger is enabled
   */
  enabled?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The name of the trigger
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

/**
 * Information about the Trigger test mode schema validation step
 */
export interface TestSchemaOperation {
  /**
   * Details about why the operation did or did not succeed
   */
  details?: string[];
  /**
   * Whether or not the operation matches expectations
   */
  matches?: boolean;
  /**
   * The name of the processing step
   */
  name?: string;
  /**
   * The number of the processing step
   */
  step?: number;
}

/**
 * Information about the Trigger test mode target validation step
 */
export interface TestTargetOperation {
  /**
   * Details about why the operation did or did not succeed
   */
  details?: string[];
  /**
   * Whether or not the operation matches expectations
   */
  matches?: boolean;
  /**
   * The name of the processing step
   */
  name?: string;
  /**
   * The number of the processing step
   */
  step?: number;
}

/**
 * Cursor listing of Topics.
 */
export interface TopicCursorEntityListing {
  entities?: string[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

/**
 * Defines a process automation trigger.
 */
export interface Trigger {
  /**
   * Optional delay invoking target after trigger fires. Must be in the range of 60 to 900 seconds. Only one of eventTTLSeconds or delayBySeconds can be set.
   */
  delayBySeconds?: number;
  /**
   * Description of the trigger. Can be up to 512 characters in length.
   */
  description?: string;
  /**
   * Whether or not the trigger is enabled
   */
  enabled?: boolean;
  /**
   * Optional length of time that events are meaningful after origination. Events older than this threshold may be dropped if the platform is delayed in processing events. Unset means events are valid indefinitely, otherwise must be set to at least 10 seconds. Only one of eventTTLSeconds or delayBySeconds can be set.
   */
  eventTTLSeconds?: number;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The configuration for when a trigger is considered to be a match for an event
   */
  matchCriteria?: MatchCriteria[];
  /**
   * The name of the trigger
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The target to invoke when a matching event is received
   */
  target?: TriggerTarget;
  /**
   * The topic that will cause the trigger to be invoked
   */
  topicName?: string;
  /**
   * Version of this trigger
   */
  version?: number;
}

export interface TriggerEntityListing {
  entities?: Trigger[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

/**
 * Schedule configuration for a scheduled trigger
 */
export interface TriggerSchedule {
  /**
   * Days of month on which the trigger should fire. 1-31 or '*' for every or '?' for any
   */
  daysOfMonth?: string;
  /**
   * Days of week on which the trigger should fire. 1-7 or '*' for every or '?' for any
   */
  daysOfWeek?: string;
  /**
   * Hours on which the trigger should fire. 0-23 or '*' for every hour.
   */
  hours?: string;
  /**
   * Minutes on which the trigger should fire. Coma separated list of up to 2 values 0-59
   */
  minutes?: string;
  /**
   * Months on which the trigger should fire. 1-12 or '*' for every
   */
  months?: string;
  /**
   * Timezone for the trigger schedule
   */
  timezone?: string;
}

/**
 * The target of a trigger invocation
 */
export interface TriggerTarget {
  /**
   * The ID of the entity to target
   */
  id?: string;
  /**
   * The entity type to target
   * Allowed values: Workflow
   */
  type?: "Workflow";
  /**
   * Optional config for the target.
   */
  workflowTargetSettings?: WorkflowTargetSettings;
}

export interface UpdateScheduledTriggerRequest {
  /**
   * Description of the trigger. Can be up to 512 characters in length.
   */
  description?: string;
  /**
   * Boolean indicating if scheduled trigger is enabled
   */
  enabled: boolean;
  /**
   * The name of the scheduled trigger. Can be up to 162 characters in length.
   */
  name: string;
  /**
   * The schedule configuration for when this trigger should fire
   */
  schedule: TriggerSchedule;
  /**
   * The target to invoke when the scheduled trigger fires
   */
  target: TriggerTarget;
  /**
   * Version of this scheduled trigger
   */
  version: number;
}

export interface UpdateTriggerRequest {
  /**
   * Optional delay invoking target after trigger fires. Must be in the range of 60 to 900 seconds. Only one of eventTTLSeconds or delayBySeconds can be set.
   */
  delayBySeconds?: number;
  /**
   * Description of the trigger. Can be up to 512 characters in length.
   */
  description?: string;
  /**
   * Boolean indicating if Trigger is enabled
   */
  enabled: boolean;
  /**
   * Optional length of time that events are meaningful after origination. Events older than this threshold may be dropped if the platform is delayed in processing events. Unset means events are valid indefinitely, otherwise must be set to at least 10 seconds. Only one of eventTTLSeconds or delayBySeconds can be set.
   */
  eventTTLSeconds?: number;
  /**
   * The configuration for when a trigger is considered to be a match for an event
   */
  matchCriteria?: MatchCriteria[];
  /**
   * The name of the trigger
   */
  name: string;
  /**
   * The target to invoke when a matching event is received
   */
  target: TriggerTarget;
  /**
   * The topic that will cause the trigger to be invoked. Must match existing trigger topicName.
   */
  topicName: string;
  /**
   * Version of this trigger
   */
  version: number;
}

export interface WorkflowTargetSettings {
  /**
   * The data format to use when invoking target.
   * Allowed values: Json, TopLevelPrimitives
   */
  dataFormat?: "Json" | "TopLevelPrimitives";
}

/** Options for {@link deleteProcessautomationScheduledtrigger}. */
export interface deleteProcessautomationScheduledtriggerOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteProcessautomationScheduledtrigger calls the DELETE /api/v2/processautomation/scheduledtriggers/{scheduledTriggerId} endpoint. Delete a Scheduled Trigger
 */
export declare function deleteProcessautomationScheduledtrigger(
  client: GenesysPKCEClient,
  scheduledTriggerId: string,
  options?: deleteProcessautomationScheduledtriggerOptions
): Promise<void>;

/** Options for {@link deleteProcessautomationTrigger}. */
export interface deleteProcessautomationTriggerOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteProcessautomationTrigger calls the DELETE /api/v2/processautomation/triggers/{triggerId} endpoint. Delete a Trigger
 */
export declare function deleteProcessautomationTrigger(
  client: GenesysPKCEClient,
  triggerId: string,
  options?: deleteProcessautomationTriggerOptions
): Promise<void>;

/** Options for {@link getProcessautomationScheduledtrigger}. */
export interface getProcessautomationScheduledtriggerOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getProcessautomationScheduledtrigger calls the GET /api/v2/processautomation/scheduledtriggers/{scheduledTriggerId} endpoint. Retrieve a single Scheduled Trigger matching id
 */
export declare function getProcessautomationScheduledtrigger(
  client: GenesysPKCEClient,
  scheduledTriggerId: string,
  options?: getProcessautomationScheduledtriggerOptions
): Promise<ScheduledTrigger>;

/** Options for {@link getProcessautomationScheduledtriggers}. */
export interface getProcessautomationScheduledtriggersOptions {
  /**
   * The cursor that points to the start of the set of entities that has been returned.
   */
  before?: string;
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Number of entities to return. Maximum of 200.
   */
  pageSize?: string;
  /**
   * Boolean indicating desired enabled state of scheduled triggers
   */
  enabled?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getProcessautomationScheduledtriggers calls the GET /api/v2/processautomation/scheduledtriggers endpoint. Retrieves all scheduled triggers, optionally filtered by query parameters.
 */
export declare function getProcessautomationScheduledtriggers(
  client: GenesysPKCEClient,
  options?: getProcessautomationScheduledtriggersOptions
): Promise<ScheduledTriggerEntityListing>;

/** Options for {@link getProcessautomationTrigger}. */
export interface getProcessautomationTriggerOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getProcessautomationTrigger calls the GET /api/v2/processautomation/triggers/{triggerId} endpoint. Retrieve a single Trigger matching id
 */
export declare function getProcessautomationTrigger(
  client: GenesysPKCEClient,
  triggerId: string,
  options?: getProcessautomationTriggerOptions
): Promise<Trigger>;

/** Options for {@link getProcessautomationTriggers}. */
export interface getProcessautomationTriggersOptions {
  /**
   * The cursor that points to the start of the set of entities that has been returned.
   */
  before?: string;
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Number of entities to return. Maximum of 200.
   */
  pageSize?: string;
  /**
   * Topic name(s). Separated by commas
   */
  topicName?: string;
  /**
   * Boolean indicating desired enabled state of triggers
   */
  enabled?: boolean;
  /**
   * Boolean to filter based on delayBySeconds being set in triggers. Default returns all, true returns only those with delayBySeconds set, false returns those without delayBySeconds set.
   */
  hasDelayBy?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getProcessautomationTriggers calls the GET /api/v2/processautomation/triggers endpoint. Retrieves all triggers, optionally filtered by query parameters.
 */
export declare function getProcessautomationTriggers(
  client: GenesysPKCEClient,
  options?: getProcessautomationTriggersOptions
): Promise<TriggerEntityListing>;

/** Options for {@link getProcessautomationTriggersTopics}. */
export interface getProcessautomationTriggersTopicsOptions {
  /**
   * The cursor that points to the start of the set of entities that has been returned.
   */
  before?: string;
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Number of entities to return. Maximum of 200.
   */
  pageSize?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getProcessautomationTriggersTopics calls the GET /api/v2/processautomation/triggers/topics endpoint. Get topics available for organization
 */
export declare function getProcessautomationTriggersTopics(
  client: GenesysPKCEClient,
  options?: getProcessautomationTriggersTopicsOptions
): Promise<TopicCursorEntityListing>;

/** Options for {@link postProcessautomationScheduledtriggers}. */
export interface postProcessautomationScheduledtriggersOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postProcessautomationScheduledtriggers calls the POST /api/v2/processautomation/scheduledtriggers endpoint. Create a scheduled Trigger
 */
export declare function postProcessautomationScheduledtriggers(
  client: GenesysPKCEClient,
  body: CreateScheduledTriggerRequest,
  options?: postProcessautomationScheduledtriggersOptions
): Promise<ScheduledTrigger>;

/** Options for {@link postProcessautomationTriggerTest}. */
export interface postProcessautomationTriggerTestOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postProcessautomationTriggerTest calls the POST /api/v2/processautomation/triggers/{triggerId}/test endpoint. Test the matching of a Trigger based on provided event body
 */
export declare function postProcessautomationTriggerTest(
  client: GenesysPKCEClient,
  triggerId: string,
  body: string,
  options?: postProcessautomationTriggerTestOptions
): Promise<TestModeResults>;

/** Options for {@link postProcessautomationTriggers}. */
export interface postProcessautomationTriggersOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postProcessautomationTriggers calls the POST /api/v2/processautomation/triggers endpoint. Create a Trigger
 */
export declare function postProcessautomationTriggers(
  client: GenesysPKCEClient,
  body: CreateTriggerRequest,
  options?: postProcessautomationTriggersOptions
): Promise<Trigger>;

/** Options for {@link postProcessautomationTriggersTopicTest}. */
export interface postProcessautomationTriggersTopicTestOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postProcessautomationTriggersTopicTest calls the POST /api/v2/processautomation/triggers/topics/{topicName}/test endpoint. Test the matching of all organization Triggers on given topic using provided event body
 */
export declare function postProcessautomationTriggersTopicTest(
  client: GenesysPKCEClient,
  topicName: string,
  body: string,
  options?: postProcessautomationTriggersTopicTestOptions
): Promise<TestModeEventResults>;

/** Options for {@link putProcessautomationScheduledtrigger}. */
export interface putProcessautomationScheduledtriggerOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putProcessautomationScheduledtrigger calls the PUT /api/v2/processautomation/scheduledtriggers/{scheduledTriggerId} endpoint. Update a Scheduled Trigger
 */
export declare function putProcessautomationScheduledtrigger(
  client: GenesysPKCEClient,
  scheduledTriggerId: string,
  body: UpdateScheduledTriggerRequest,
  options?: putProcessautomationScheduledtriggerOptions
): Promise<ScheduledTrigger>;

/** Options for {@link putProcessautomationTrigger}. */
export interface putProcessautomationTriggerOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putProcessautomationTrigger calls the PUT /api/v2/processautomation/triggers/{triggerId} endpoint. Update a Trigger
 */
export declare function putProcessautomationTrigger(
  client: GenesysPKCEClient,
  triggerId: string,
  body: UpdateTriggerRequest,
  options?: putProcessautomationTriggerOptions
): Promise<Trigger>;

