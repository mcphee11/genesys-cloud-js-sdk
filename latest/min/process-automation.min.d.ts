import type { GenesysPKCEClient } from './client.min.js';

export interface CreateScheduledTriggerRequest {
  description?: string;
  enabled: boolean;
  name: string;
  schedule: TriggerSchedule;
  target: TriggerTarget;
}

export interface CreateTriggerRequest {
  delayBySeconds?: number;
  description?: string;
  enabled: boolean;
  eventTTLSeconds?: number;
  matchCriteria?: MatchCriteria[];
  name: string;
  target: TriggerTarget;
  topicName: string;
}

export interface JsonNode {
}

export interface MatchCriteria {
  jsonPath?: string;
  operator?: "GreaterThanOrEqual" | "LessThanOrEqual" | "Equal" | "NotEqual" | "LessThan" | "GreaterThan" | "NotIn" | "In" | "Contains" | "All" | "Exists" | "Size";
  value?: JsonNode;
  values?: JsonNode[];
}

export interface MatchCriteriaTestResult {
  generatedJsonPathCondition?: string;
  jsonPath?: string;
  jsonPathExtraction?: MatchTestResult[];
  match?: boolean;
  operator?: "GreaterThanOrEqual" | "LessThanOrEqual" | "Equal" | "NotEqual" | "LessThan" | "GreaterThan" | "NotIn" | "In" | "Contains" | "All" | "Exists" | "Size";
  value?: JsonNode;
  values?: JsonNode[];
}

export interface MatchTestResult {
  path?: string;
  value?: JsonNode;
}

export interface ScheduledTrigger {
  description?: string;
  enabled?: boolean;
  id?: string;
  name?: string;
  schedule?: TriggerSchedule;
  selfUri?: string;
  target?: TriggerTarget;
  version?: number;
}

export interface ScheduledTriggerEntityListing {
  entities?: ScheduledTrigger[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface TestMatchesEventOperation {
  matchedTriggers?: TestModeTrigger[];
  name?: string;
  step?: number;
  unmatchedTriggers?: TestModeTrigger[];
}

export interface TestMatchesOperation {
  details?: MatchCriteriaTestResult[];
  matches?: boolean;
  name?: string;
  step?: number;
}

export interface TestModeEventResults {
  schemaValidation?: TestSchemaOperation;
  triggerMatchValidation?: TestMatchesEventOperation;
}

export interface TestModeResults {
  jsonPathValidation?: TestMatchesOperation;
  schemaValidation?: TestSchemaOperation;
  targetValidation?: TestTargetOperation;
  triggerMatches?: boolean;
}

export interface TestModeTrigger {
  enabled?: boolean;
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface TestSchemaOperation {
  details?: string[];
  matches?: boolean;
  name?: string;
  step?: number;
}

export interface TestTargetOperation {
  details?: string[];
  matches?: boolean;
  name?: string;
  step?: number;
}

export interface TopicCursorEntityListing {
  entities?: string[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface Trigger {
  delayBySeconds?: number;
  description?: string;
  enabled?: boolean;
  eventTTLSeconds?: number;
  id?: string;
  matchCriteria?: MatchCriteria[];
  name?: string;
  selfUri?: string;
  target?: TriggerTarget;
  topicName?: string;
  version?: number;
}

export interface TriggerEntityListing {
  entities?: Trigger[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface TriggerSchedule {
  daysOfMonth?: string;
  daysOfWeek?: string;
  hours?: string;
  minutes?: string;
  months?: string;
  timezone?: string;
}

export interface TriggerTarget {
  id?: string;
  type?: "Workflow";
  workflowTargetSettings?: WorkflowTargetSettings;
}

export interface UpdateScheduledTriggerRequest {
  description?: string;
  enabled: boolean;
  name: string;
  schedule: TriggerSchedule;
  target: TriggerTarget;
  version: number;
}

export interface UpdateTriggerRequest {
  delayBySeconds?: number;
  description?: string;
  enabled: boolean;
  eventTTLSeconds?: number;
  matchCriteria?: MatchCriteria[];
  name: string;
  target: TriggerTarget;
  topicName: string;
  version: number;
}

export interface WorkflowTargetSettings {
  dataFormat?: "Json" | "TopLevelPrimitives";
}

export interface deleteProcessautomationScheduledtriggerOptions {
  signal?: AbortSignal;
}
export declare function deleteProcessautomationScheduledtrigger(
  client: GenesysPKCEClient,
  scheduledTriggerId: string,
  options?: deleteProcessautomationScheduledtriggerOptions
): Promise<void>;

export interface deleteProcessautomationTriggerOptions {
  signal?: AbortSignal;
}
export declare function deleteProcessautomationTrigger(
  client: GenesysPKCEClient,
  triggerId: string,
  options?: deleteProcessautomationTriggerOptions
): Promise<void>;

export interface getProcessautomationScheduledtriggerOptions {
  signal?: AbortSignal;
}
export declare function getProcessautomationScheduledtrigger(
  client: GenesysPKCEClient,
  scheduledTriggerId: string,
  options?: getProcessautomationScheduledtriggerOptions
): Promise<ScheduledTrigger>;

export interface getProcessautomationScheduledtriggersOptions {
  before?: string;
  after?: string;
  pageSize?: string;
  enabled?: boolean;
  signal?: AbortSignal;
}
export declare function getProcessautomationScheduledtriggers(
  client: GenesysPKCEClient,
  options?: getProcessautomationScheduledtriggersOptions
): Promise<ScheduledTriggerEntityListing>;

export interface getProcessautomationTriggerOptions {
  signal?: AbortSignal;
}
export declare function getProcessautomationTrigger(
  client: GenesysPKCEClient,
  triggerId: string,
  options?: getProcessautomationTriggerOptions
): Promise<Trigger>;

export interface getProcessautomationTriggersOptions {
  before?: string;
  after?: string;
  pageSize?: string;
  topicName?: string;
  enabled?: boolean;
  hasDelayBy?: boolean;
  signal?: AbortSignal;
}
export declare function getProcessautomationTriggers(
  client: GenesysPKCEClient,
  options?: getProcessautomationTriggersOptions
): Promise<TriggerEntityListing>;

export interface getProcessautomationTriggersTopicsOptions {
  before?: string;
  after?: string;
  pageSize?: string;
  signal?: AbortSignal;
}
export declare function getProcessautomationTriggersTopics(
  client: GenesysPKCEClient,
  options?: getProcessautomationTriggersTopicsOptions
): Promise<TopicCursorEntityListing>;

export interface postProcessautomationScheduledtriggersOptions {
  signal?: AbortSignal;
}
export declare function postProcessautomationScheduledtriggers(
  client: GenesysPKCEClient,
  body: CreateScheduledTriggerRequest,
  options?: postProcessautomationScheduledtriggersOptions
): Promise<ScheduledTrigger>;

export interface postProcessautomationTriggerTestOptions {
  signal?: AbortSignal;
}
export declare function postProcessautomationTriggerTest(
  client: GenesysPKCEClient,
  triggerId: string,
  body: string,
  options?: postProcessautomationTriggerTestOptions
): Promise<TestModeResults>;

export interface postProcessautomationTriggersOptions {
  signal?: AbortSignal;
}
export declare function postProcessautomationTriggers(
  client: GenesysPKCEClient,
  body: CreateTriggerRequest,
  options?: postProcessautomationTriggersOptions
): Promise<Trigger>;

export interface postProcessautomationTriggersTopicTestOptions {
  signal?: AbortSignal;
}
export declare function postProcessautomationTriggersTopicTest(
  client: GenesysPKCEClient,
  topicName: string,
  body: string,
  options?: postProcessautomationTriggersTopicTestOptions
): Promise<TestModeEventResults>;

export interface putProcessautomationScheduledtriggerOptions {
  signal?: AbortSignal;
}
export declare function putProcessautomationScheduledtrigger(
  client: GenesysPKCEClient,
  scheduledTriggerId: string,
  body: UpdateScheduledTriggerRequest,
  options?: putProcessautomationScheduledtriggerOptions
): Promise<ScheduledTrigger>;

export interface putProcessautomationTriggerOptions {
  signal?: AbortSignal;
}
export declare function putProcessautomationTrigger(
  client: GenesysPKCEClient,
  triggerId: string,
  body: UpdateTriggerRequest,
  options?: putProcessautomationTriggerOptions
): Promise<Trigger>;

