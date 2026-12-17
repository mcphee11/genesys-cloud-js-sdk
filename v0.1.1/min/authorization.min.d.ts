import type { GenesysPKCEClient } from './client.min.js';

export interface Actions {
  skillsToRemove?: SkillsToRemove[];
}

export interface AcwSettings {
  /**
   * The amount of time the agent can stay in ACW (Min: 1 sec, Max: 60 min).  Can only be used when ACW is AGENT_REQUESTED, MANDATORY_TIMEOUT or MANDATORY_FORCED_TIMEOUT.
   */
  timeoutMs?: number;
  /**
   * This field controls how the UI prompts the agent for a wrapup.
   * Allowed values: MANDATORY, OPTIONAL, MANDATORY_TIMEOUT, MANDATORY_FORCED_TIMEOUT, AGENT_REQUESTED
   */
  wrapupPrompt?: "MANDATORY" | "OPTIONAL" | "MANDATORY_TIMEOUT" | "MANDATORY_FORCED_TIMEOUT" | "AGENT_REQUESTED";
}

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AgentOwnedRouting {
  /**
   * Indicates if Agent Owned Callbacks are enabled for the queue
   */
  enableAgentOwnedCallbacks?: boolean;
  /**
   * The max amount of time a callback can be scheduled out into the future (in hours); Allowable range 1 - 720 hour(s) (inclusive)
   */
  maxOwnedCallbackDelayHours?: number;
  /**
   * The max amount of time a callback can be owned (in hours); Allowable range 1 - 168 hour(s) (inclusive)
   */
  maxOwnedCallbackHours?: number;
}

export interface AuthorizationPolicy {
  /**
   * Flag for active enforcement. If this value is false or null, the policy will be saved but will not be checked or enforced on users.
   */
  active?: boolean;
  /**
   * Flag to determine whether policy applies to OAuth Clients
   */
  applyToClients?: boolean;
  /**
   * The condition tree the policy will evaluate
   */
  condition?: PolicyCondition;
  /**
   * Date this policy was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  description?: string;
  /**
   * The effect this policy should have when its conditions are met
   * Allowed values: ALLOW, DENY
   */
  effect: "ALLOW" | "DENY";
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * Map of names and values of preset attributes to use in policy evaluation
   */
  presetAttributes?: Record<string, TypedAttribute>;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The subject to whom the policy will apply, including type and id
   */
  subject: Subject;
  /**
   * The targeted resource to which the policy should apply, in the form of domain:entity:action
   * @readonly
   */
  targetResource?: string;
}

export interface AuthorizationPolicyEntityListing {
  entities?: AuthorizationPolicy[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface AuthorizationSettings {
  /**
   * Integer number of days to analyze user usage
   */
  analysisDays?: number;
  /**
   * Boolean showing if organization is opted in or not to unused role/perm analysis
   */
  analysisEnabled?: boolean;
  /**
   * The date of the most recent org activity used for analysis. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   * @readonly
   */
  dateLastActive?: string;
  /**
   * The date and time of the most recent unused role calculation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateLastCalculated?: string;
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

export interface AuthzDefaultSearchRequest {
  /**
   * The attribute name for the custom user attribute
   */
  attributeName: string;
  /**
   * The schema name for the custom user attribute
   */
  schemaName: string;
}

export interface AuthzDefaultSearchResponse {
  /**
   * The attributeName for default search criteria.
   */
  attributeName?: string;
  /**
   * The itemType for default search criteria.
   * Allowed values: Conversation, Transcript, Evaluation, Workitem
   */
  itemType?: "Conversation" | "Transcript" | "Evaluation" | "Workitem";
  /**
   * The schema for default search criteria.
   */
  schema?: DomainEntityRef;
}

export interface AuthzDivision {
  /**
   * A helpful description for the division.
   */
  description: string;
  /**
   * A flag indicating whether this division is the "Home" (default) division. Cannot be modified and any supplied value will be ignored on create or update.
   * @readonly
   */
  homeDivision?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * A count of objects in this division, grouped by type.
   * @readonly
   */
  objectCounts?: Record<string, number>;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface AuthzDivisionCursorListing {
  entities?: AuthzDivision[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface AuthzDivisionEntityListing {
  entities?: AuthzDivision[];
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

export interface AuthzDivisionGrantEntityListing {
  entities?: AuthzGrant[];
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  total?: number;
}

export interface AuthzGrant {
  division?: AuthzDivision;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  grantMadeAt?: string;
  role?: AuthzGrantRole;
  subjectId?: string;
}

export interface AuthzGrantPolicy {
  actions?: string[];
  condition?: string;
  domain?: string;
  entityName?: string;
}

export interface AuthzGrantRole {
  default?: boolean;
  description?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  policies?: AuthzGrantPolicy[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface AuthzSubject {
  grants?: AuthzGrant[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  version?: number;
}

export interface Biography {
  /**
   * Personal detailed description
   */
  biography?: string;
  /**
   * User education details
   */
  education?: Education[];
  hobbies?: string[];
  interests?: string[];
  spouse?: string;
}

export interface Bullseye {
  /**
   * The bullseye rings configured for this queue.
   */
  rings?: Ring[];
}

export interface CallbackMediaSettings {
  /**
   * The alerting timeout for the media type, in seconds
   */
  alertingTimeoutSeconds?: number;
  /**
   * The inbound flow to transfer to if an answering machine is detected during the outbound call of a customer first callback when answeringMachineReactionType is set to TransferToFlow.
   */
  answeringMachineFlow?: DomainEntityRef;
  /**
   * The action to take if an answering machine is detected during the outbound call of a customer first callback.
   * Allowed values: HangUp, TransferToQueue, TransferToFlow
   */
  answeringMachineReactionType?: "HangUp" | "TransferToQueue" | "TransferToFlow";
  /**
   * How long to play the alerting tone for an auto-answer interaction
   */
  autoAnswerAlertToneSeconds?: number;
  /**
   * Time in seconds after agent connects to callback before outgoing call is auto-dialed. Allowable values in range 0 - 1200 seconds. Defaults to 300 seconds.
   */
  autoDialDelaySeconds?: number;
  /**
   * Time in seconds after agent disconnects from the outgoing call before the encasing callback is auto-ended. Allowable values in range 0 - 1200 seconds. Defaults to 300 seconds.
   */
  autoEndDelaySeconds?: number;
  /**
   * The identifier of the edge group that will place the calls. Can be set to specify custom edge group instead of default one.
   */
  edgeGroup?: DomainEntityRef;
  /**
   * The property to enable pre-dial agent reservation
   */
  enableAgentReservation?: boolean;
  /**
   * Indicates if auto-answer is enabled for the given media type or subtype (default is false).  Subtype settings take precedence over media type settings.
   */
  enableAutoAnswer?: boolean;
  /**
   * Flag to enable Auto-Dial and Auto-End automation for callbacks on this queue.
   */
  enableAutoDialAndEnd?: boolean;
  /**
   * The inbound flow to transfer to if a live voice is detected during the outbound call of a customer first callback.
   */
  liveVoiceFlow?: DomainEntityRef;
  /**
   * The action to take if a live voice is detected during the outbound call of a customer first callback.
   * Allowed values: HangUp, TransferToQueue, TransferToFlow
   */
  liveVoiceReactionType?: "HangUp" | "TransferToQueue" | "TransferToFlow";
  /**
   * How long to play the alerting tone for a manual-answer interaction
   */
  manualAnswerAlertToneSeconds?: number;
  /**
   * The max amount of time a callback can be scheduled out into the future (in hours); Allowable range 1 - 720 hour(s) (inclusive)
   */
  maxCallbackDelayHours?: number;
  /**
   * Maximum number of retries that should be attempted to try and connect a customer first callback to a customer when the initial callback attempt did not connect.
   */
  maxRetryCount?: number;
  /**
   * The mode callbacks will use on this queue.
   * Allowed values: AgentFirst, CustomerFirst
   */
  mode?: "AgentFirst" | "CustomerFirst";
  /**
   * Controls the maximum number of outbound calls at one time when mode is CustomerFirst.
   */
  pacingModifier?: number;
  /**
   * Delay in seconds between each retry of a customer first callback.
   */
  retryDelaySeconds?: number;
  /**
   * The targeted service level for the media type
   */
  serviceLevel?: ServiceLevel;
  /**
   * The identifier of the site to be used for dialing; can be set in place of an edge group.
   */
  site?: DomainEntityRef;
}

export interface CannedResponseLibraries {
  /**
   * Set of canned response library IDs associated with the queue only when mode is SelectedOnly.
   */
  libraryIds?: string[];
  /**
   * The association mode of canned response libraries to queue
   * Allowed values: All, SelectedOnly, None
   */
  mode?: "All" | "SelectedOnly" | "None";
}

export interface Chat {
  jabberId?: string;
}

export interface ConditionalGroupActivation {
  /**
   * The pilot rule for this queue, which executes periodically to determine queue health
   */
  pilotRule?: ConditionalGroupActivationPilotRule;
  /**
   * The set of rules to be periodically executed on the queue (if the pilot rule evaluates as true or there is no pilot rule)
   */
  rules?: ConditionalGroupActivationRule[];
}

export interface ConditionalGroupActivationCondition {
  /**
   * The operator used to compare the actual value against the threshold value
   * Allowed values: GreaterThan, GreaterThanOrEqualTo, LessThan, LessThanOrEqualTo, EqualTo, NotEqualTo
   */
  operator?: "GreaterThan" | "GreaterThanOrEqualTo" | "LessThan" | "LessThanOrEqualTo" | "EqualTo" | "NotEqualTo";
  /**
   * Instructs this condition to evaluate a simple queue-level metric
   */
  simpleMetric?: ConditionalGroupActivationSimpleMetric;
  /**
   * The threshold value, beyond which a rule evaluates as true
   */
  value?: number;
}

export interface ConditionalGroupActivationPilotRule {
  /**
   * A string expression that defines the relationships of conditions in this rule
   */
  conditionExpression?: string;
  /**
   * The list of conditions used in this rule
   */
  conditions?: ConditionalGroupActivationCondition[];
}

export interface ConditionalGroupActivationRule {
  /**
   * A string expression that defines the relationships of conditions in this rule
   */
  conditionExpression?: string;
  /**
   * The list of conditions used in this rule
   */
  conditions?: ConditionalGroupActivationCondition[];
  /**
   * The group(s) that this rule activates (if rule evaluates as true) or deactivates (if rule evaluates as false)
   */
  groups?: MemberGroup[];
}

export interface ConditionalGroupActivationSimpleMetric {
  /**
   * The queue metric being evaluated
   * Allowed values: EstimatedWaitTime, IdleAgentCount, ServiceLevel
   */
  metric?: "EstimatedWaitTime" | "IdleAgentCount" | "ServiceLevel";
  /**
   * The queue being evaluated for this rule.  If null, the current queue will be used.
   */
  queue?: DomainEntityRef;
}

export interface ConditionalGroupRouting {
  /**
   * The set of rules to be executed for each conversation
   */
  rules?: ConditionalGroupRoutingRule[];
}

export interface ConditionalGroupRoutingRule {
  /**
   * The limit value, beyond which a rule evaluates as true
   */
  conditionValue?: number;
  /**
   * The group(s) to activate if the rule evaluates as true
   */
  groups?: MemberGroup[];
  /**
   * The queue metric being evaluated
   * Allowed values: EstimatedWaitTime, ServiceLevel
   */
  metric?: "EstimatedWaitTime" | "ServiceLevel";
  /**
   * The operator that compares the actual value against the condition value
   * Allowed values: GreaterThan, GreaterThanOrEqualTo, LessThan, LessThanOrEqualTo
   */
  operator?: "GreaterThan" | "GreaterThanOrEqualTo" | "LessThan" | "LessThanOrEqualTo";
  /**
   * The queue being evaluated for this rule.  If null, the current queue will be used.
   */
  queue?: DomainEntityRef;
  /**
   * The number of seconds to wait in this rule, if it evaluates as true, before evaluating the next rule.  For the final rule, this is ignored, so need not be specified.
   */
  waitSeconds?: number;
}

export interface Contact {
  /**
   * Email address or phone number for this contact type
   */
  address?: string;
  countryCode?: string;
  /**
   * Formatted version of the address property
   * @readonly
   */
  display?: string;
  /**
   * Use internal extension instead of address. Mutually exclusive with the address field.
   */
  extension?: string;
  /**
   * Integration tag value if this number is associated with an external integration.
   */
  integration?: string;
  /**
   * Allowed values: PHONE, EMAIL, SMS
   */
  mediaType?: "PHONE" | "EMAIL" | "SMS";
  /**
   * The type of this contact entry. Note: the PRIMARY email address cannot be changed via PATCH /api/v2/users/{userId}; submitting a modified value for the PRIMARY entry returns a 400 error.
   * Allowed values: PRIMARY, WORK, WORK2, WORK3, WORK4, HOME, MOBILE, MAIN, OTHER
   */
  type?: "PRIMARY" | "WORK" | "WORK2" | "WORK3" | "WORK4" | "HOME" | "MOBILE" | "MAIN" | "OTHER";
}

export interface DirectRouting {
  /**
   * Time (in seconds) that a Direct Routing interaction will wait for Direct Routing agent before going to selected backup. Valid range [60, 864000].
   */
  agentWaitSeconds?: number;
  /**
   * ID of another queue to be used as the default backup if an agent does not have their Backup Settings configured. If not set, the current queue will be used as backup, but with Direct Routing criteria removed from the conversation.
   */
  backupQueueId?: string;
  /**
   * Direct Routing Settings specific to Call media.
   */
  callMediaSettings?: DirectRoutingMediaSettings;
  /**
   * Direct Routing Settings specific to Email media.
   */
  emailMediaSettings?: DirectRoutingMediaSettings;
  /**
   * Direct Routing Settings specific to Message media.
   */
  messageMediaSettings?: DirectRoutingMediaSettings;
  /**
   * Flag indicating if Direct Routing interactions should wait for Direct Routing agent or go immediately to selected backup.
   */
  waitForAgent?: boolean;
}

export interface DirectRoutingMediaSettings {
  /**
   * Toggle that enables using an agent's Direct Routing address outbound on behalf of queue for this media type.
   */
  useAgentAddressOutbound?: boolean;
}

export interface Division {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface DivsPermittedEntityListing {
  allDivsPermitted?: boolean;
  entities?: AuthzDivision[];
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

export interface DomainEntityRef {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface DomainOrgRoleDifference {
  addedPermissionPolicies?: DomainPermissionPolicy[];
  removedPermissionPolicies?: DomainPermissionPolicy[];
  roleFromDefault?: DomainOrganizationRole;
  samePermissionPolicies?: DomainPermissionPolicy[];
  userOrgRole?: DomainOrganizationRole;
}

export interface DomainOrganizationProduct {
  id?: string;
}

export interface DomainOrganizationRole {
  /**
   * Set addonLicenses only while updating license using PUT /license endpoint
   */
  addonLicenses?: string[];
  base?: boolean;
  /**
   * Set baseLicense only while updating license using PUT /license endpoint
   */
  baseLicense?: string;
  /**
   * The time that this role licenses were most recently updated using the PUT /license endpoint. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateLicenseLastUpdated?: string;
  default?: boolean;
  defaultRoleId?: string;
  description?: string;
  /**
   * role id
   */
  id?: string;
  name?: string;
  permissionPolicies?: DomainPermissionPolicy[];
  permissions?: string[];
  /**
   * Optional unless patch operation.
   */
  roleNeedsUpdate?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * A collection of the permissions the role is not using
   * @readonly
   */
  unusedPermissions?: string[];
  userCount?: number;
}

export interface DomainOrganizationRoleCreate {
  /**
   * Set addonLicenses only while updating license using PUT /license endpoint
   */
  addonLicenses?: string[];
  base?: boolean;
  /**
   * Set baseLicense only while updating license using PUT /license endpoint
   */
  baseLicense?: string;
  /**
   * The time that this role licenses were most recently updated using the PUT /license endpoint. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateLicenseLastUpdated?: string;
  default?: boolean;
  defaultRoleId?: string;
  description?: string;
  /**
   * role id
   */
  id?: string;
  /**
   * The role name
   */
  name: string;
  permissionPolicies?: DomainPermissionPolicy[];
  permissions?: string[];
  /**
   * Optional unless patch operation.
   */
  roleNeedsUpdate?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * A collection of the permissions the role is not using
   * @readonly
   */
  unusedPermissions?: string[];
  userCount?: number;
}

export interface DomainOrganizationRoleUpdate {
  description?: string;
  /**
   * role id
   */
  id?: string;
  /**
   * The name of the role
   */
  name: string;
  permissionPolicies?: DomainPermissionPolicy[];
  permissions?: string[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface DomainPermission {
  action?: string;
  allowsConditions?: boolean;
  divisionAware?: boolean;
  domain?: string;
  entityType?: string;
  label?: string;
}

export interface DomainPermissionCollection {
  domain?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  permissionMap?: Record<string, DomainPermission[]>;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface DomainPermissionPolicy {
  actionSet?: string[];
  allowConditions?: boolean;
  domain?: string;
  entityName?: string;
  namedResources?: string[];
  policyDescription?: string;
  policyName?: string;
  resourceConditionNode?: DomainResourceConditionNode;
}

export interface DomainResourceConditionNode {
  /**
   * Allowed values: AND, OR
   */
  conjunction?: "AND" | "OR";
  operands?: DomainResourceConditionValue[];
  /**
   * Allowed values: EQ, IN, GE, GT, LE, LT
   */
  operator?: "EQ" | "IN" | "GE" | "GT" | "LE" | "LT";
  terms?: DomainResourceConditionNode[];
  variableName?: string;
}

export interface DomainResourceConditionValue {
  queue?: QueueFullReference;
  team?: TeamFullReference;
  /**
   * Allowed values: SCALAR, VARIABLE, USER, TEAM, QUEUE
   */
  type?: "SCALAR" | "VARIABLE" | "USER" | "TEAM" | "QUEUE";
  user?: UserFullReference;
  value?: string;
}

export interface DomainRole {
  /**
   * The ID of the role
   */
  id?: string;
  /**
   * The name of the role
   */
  name?: string;
}

export interface DomainUserDivisionsResult {
  /**
   * The list of division IDs the subject has the queried permission in.
   */
  divisions?: string[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * The permission string being queried for.
   */
  permission?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface DomainUserDivisionsResultListing {
  entities?: DomainUserDivisionsResult[];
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

export interface Education {
  /**
   * Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateEnd?: string;
  /**
   * Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateStart?: string;
  fieldOfStudy?: string;
  /**
   * Notes about education has a 2000 character limit
   */
  notes?: string;
  school?: string;
}

export interface EmailAddress {
  email?: string;
  name?: string;
}

export interface EmailMediaSettings {
  /**
   * The alerting timeout for the media type, in seconds
   */
  alertingTimeoutSeconds?: number;
  /**
   * The list of email addresses that are assigned to the queue and can be used by agents as an outbound email address.
   */
  allOutboundEmailAddresses?: QueueEmailAddress[];
  /**
   * How long to play the alerting tone for an auto-answer interaction
   */
  autoAnswerAlertToneSeconds?: number;
  /**
   * Indicates if auto-answer is enabled for the given media type or subtype (default is false).  Subtype settings take precedence over media type settings.
   */
  enableAutoAnswer?: boolean;
  /**
   * How long to play the alerting tone for a manual-answer interaction
   */
  manualAnswerAlertToneSeconds?: number;
  /**
   * The targeted service level for the media type
   */
  serviceLevel?: ServiceLevel;
}

export interface EmployerInfo {
  dateHire?: string;
  employeeId?: string;
  employeeType?: string;
  officialName?: string;
}

export interface ExpansionCriterium {
  threshold?: number;
  /**
   * Allowed values: TIMEOUT_SECONDS
   */
  type?: "TIMEOUT_SECONDS";
}

export interface Geolocation {
  city?: string;
  country?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  latitude?: number;
  locations?: LocationDefinition[];
  longitude?: number;
  name?: string;
  /**
   * A boolean used to tell whether or not to set this geolocation client as the primary on a PATCH
   */
  primary?: boolean;
  region?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * A string used to describe the type of client the geolocation is being updated from e.g. ios, android, web, etc.
   */
  type?: string;
}

export interface Group {
  addresses?: GroupContact[];
  /**
   * Allow calls to be placed to this group.
   */
  callsEnabled?: boolean;
  /**
   * Last modified date/time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  description?: string;
  /**
   * Email address for the group.
   */
  email?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  images?: Image[];
  /**
   * Allow owners to be included as members of the group
   */
  includeOwners?: boolean;
  /**
   * Number of members.
   * @readonly
   */
  memberCount?: number;
  /**
   * The group name.
   */
  name: string;
  /**
   * Owners of the group
   */
  owners?: User[];
  /**
   * Allow roles to be assigned to this group
   */
  rolesEnabled?: boolean;
  /**
   * Are membership rules visible to the person requesting to view the group
   */
  rulesVisible: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Active, inactive, or deleted state.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * Type of group.
   * Allowed values: official, social
   */
  type: "official" | "social";
  /**
   * Current version for this resource.
   * @readonly
   */
  version?: number;
  /**
   * Who can view this group
   * Allowed values: public, owners, members
   */
  visibility: "public" | "owners" | "members";
}

export interface GroupContact {
  /**
   * Phone number for this contact type
   */
  address: string;
  /**
   * Formatted version of the address property
   * @readonly
   */
  display?: string;
  /**
   * Extension is set if the number is e164 valid
   */
  extension?: string;
  /**
   * Media type of the address
   * Allowed values: PHONE
   */
  mediaType: "PHONE";
  /**
   * Contact type of the address
   * Allowed values: GROUPRING, GROUPPHONE
   */
  type: "GROUPRING" | "GROUPPHONE";
}

export interface Image {
  imageUri?: string;
  /**
   * Height and/or width of image. ex: 640x480 or x128
   */
  resolution?: string;
}

export interface InactivityTimeoutSettings {
  /**
   * Action to take when timeout occurs
   * Allowed values: DISCONNECT, SEND_TO_ARCHITECT_FLOW
   */
  actionType?: "DISCONNECT" | "SEND_TO_ARCHITECT_FLOW";
  /**
   * Flow ID for architect flow action
   */
  flowId?: DomainEntityRef;
  /**
   * Timeout in seconds for inactivity on the interaction
   */
  timeoutSeconds?: number;
}

export interface InboundRoute {
  /**
   * Control if multiple actions are allowed on this route. When true the disconnect has to be done manually. When false a conversation will be disconnected by the system after every action
   */
  allowMultipleActions?: boolean;
  /**
   * The recipients that should be automatically blind copied on outbound emails associated with this InboundRoute.
   */
  autoBcc?: EmailAddress[];
  /**
   * The flow to use for processing the email.
   */
  flow?: DomainEntityRef;
  /**
   * The sender email to use for outgoing replies.
   */
  fromEmail?: string;
  /**
   * The sender name to use for outgoing replies.
   */
  fromName: string;
  /**
   * The configuration to indicate how the history of a conversation has to be included in a draft
   * Allowed values: Include, Exclude, Optional
   */
  historyInclusion?: "Include" | "Exclude" | "Optional";
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The language to use for routing.
   */
  language?: DomainEntityRef;
  /**
   * Integration Folder routed to this route
   */
  mailboxFolders?: string[];
  name?: string;
  /**
   * The search pattern that the mailbox name should match.
   */
  pattern: string;
  /**
   * The priority to use for routing.
   */
  priority?: number;
  /**
   * The queue to route the emails to.
   */
  queue?: DomainEntityRef;
  /**
   * The route to use for email replies.
   */
  replyEmailAddress?: QueueEmailAddress;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The configuration for the canned response signature that will be appended to outbound emails sent via this route
   */
  signature?: Signature;
  /**
   * The skills to use for routing.
   */
  skills?: DomainEntityRef[];
  /**
   * The flow to use for processing inbound emails that have been marked as spam.
   */
  spamFlow?: DomainEntityRef;
  /**
   * The status of the route.
   * Allowed values: Pending, Active, Removing, Error
   * @readonly
   */
  status?: "Pending" | "Active" | "Removing" | "Error";
}

export interface Location {
  /**
   * Users coordinates on the floorplan. Only used when floorplanImage is set
   */
  coordinates?: Record<string, number>;
  /**
   * Unique identifier for the location floorplan image
   * @readonly
   */
  floorplanId?: string;
  /**
   * Unique identifier for the location
   */
  id?: string;
  locationDefinition?: LocationDefinition;
  /**
   * Optional description on the users location
   */
  notes?: string;
}

export interface LocationAddress {
  city?: string;
  country?: string;
  countryName?: string;
  state?: string;
  street1?: string;
  street2?: string;
  zipcode?: string;
}

export interface LocationAddressVerificationDetails {
  /**
   * Finished time of address verification process. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateFinished?: string;
  /**
   * Time started of address verification process. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStarted?: string;
  /**
   * Third party service used for address verification
   */
  service?: string;
  /**
   * Status of address verification process
   * Allowed values: Pending, InProgress, Retry, Complete, Failed
   */
  status?: "Pending" | "InProgress" | "Retry" | "Complete" | "Failed";
}

export interface LocationDefinition {
  address?: LocationAddress;
  /**
   * Boolean field which states if the address has been stored for E911
   * @readonly
   */
  addressStored?: boolean;
  /**
   * Address verification information, retrieve dwith the ?expand=addressVerificationDetails query parameter
   * @readonly
   */
  addressVerificationDetails?: LocationAddressVerificationDetails;
  /**
   * Boolean field which states if the address has been verified as an actual address
   * @readonly
   */
  addressVerified?: boolean;
  /**
   * Site contact for the location entity
   */
  contactUser?: AddressableEntityRef;
  /**
   * Emergency number for the location entity
   */
  emergencyNumber?: LocationEmergencyNumber;
  /**
   * Floorplan images of the location entity, retrieved with ?expand=images query parameter
   * @readonly
   */
  floorplanImage?: LocationImage[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  images?: string;
  name?: string;
  /**
   * Notes for the location entity
   */
  notes?: string;
  /**
   * A list of ancestor IDs in order
   * @readonly
   */
  path?: string[];
  /**
   * Profile image of the location entity, retrieved with ?expand=images query parameter
   * @readonly
   */
  profileImage?: LocationImage[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Current state of the location entity
   * Allowed values: active, deleted
   */
  state?: "active" | "deleted";
  /**
   * Current version of the location entity, value to be supplied should be retrieved by a GET or on create/update response
   */
  version?: number;
}

export interface LocationEmergencyNumber {
  e164?: string;
  number?: string;
  /**
   * The type of emergency number.
   * Allowed values: default, elin
   */
  type?: "default" | "elin";
}

export interface LocationImage {
  imageUri?: string;
  /**
   * Height and/or width of image. ex: 640x480 or x128
   */
  resolution?: string;
}

export interface MediaSettings {
  /**
   * The alerting timeout for the media type, in seconds
   */
  alertingTimeoutSeconds?: number;
  /**
   * How long to play the alerting tone for an auto-answer interaction
   */
  autoAnswerAlertToneSeconds?: number;
  /**
   * Indicates if auto-answer is enabled for the given media type or subtype (default is false).  Subtype settings take precedence over media type settings.
   */
  enableAutoAnswer?: boolean;
  /**
   * How long to play the alerting tone for a manual-answer interaction
   */
  manualAnswerAlertToneSeconds?: number;
  /**
   * The targeted service level for the media type
   */
  serviceLevel?: ServiceLevel;
}

export interface MediaSummary {
  contactCenter?: MediaSummaryDetail;
  enterprise?: MediaSummaryDetail;
}

export interface MediaSummaryDetail {
  active?: number;
  acw?: number;
}

export interface MemberGroup {
  /**
   * The division to which this entity belongs.
   */
  division?: WritableDivision;
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
  /**
   * The number of members in this group
   * @readonly
   */
  memberCount?: number;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The group type
   * Allowed values: TEAM, GROUP, SKILLGROUP
   */
  type?: "TEAM" | "GROUP" | "SKILLGROUP";
}

export interface MessageMediaSettings {
  /**
   * The alerting timeout for the media type, in seconds
   */
  alertingTimeoutSeconds?: number;
  /**
   * How long to play the alerting tone for an auto-answer interaction
   */
  autoAnswerAlertToneSeconds?: number;
  /**
   * Indicates if auto-answer is enabled for the given media type or subtype (default is false).  Subtype settings take precedence over media type settings.
   */
  enableAutoAnswer?: boolean;
  /**
   * Indicates if inactivity timeout is enabled for all subtypes.
   */
  enableInactivityTimeout?: boolean;
  /**
   * Inactivity timeout settings for messages
   */
  inactivityTimeoutSettings?: InactivityTimeoutSettings;
  /**
   * How long to play the alerting tone for a manual-answer interaction
   */
  manualAnswerAlertToneSeconds?: number;
  /**
   * The targeted service level for the media type
   */
  serviceLevel?: ServiceLevel;
  /**
   * Map of media subtype to media subtype specific settings.
   */
  subTypeSettings?: Record<string, MessageSubtypeSettings>;
}

export interface MessageSubtypeSettings {
  /**
   * Indicates if auto-answer is enabled for the given media type or subtype (default is false).  Subtype settings take precedence over media type settings.
   */
  enableAutoAnswer?: boolean;
  /**
   * Indicates if inactivity timeout is enabled for the given subtype.
   */
  enableInactivityTimeout?: boolean;
}

export interface OAuthLastTokenIssued {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateIssued?: string;
}

export interface OrganizationProductEntityListing {
  entities?: DomainOrganizationProduct[];
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  total?: number;
}

export interface OrganizationRoleEntityListing {
  entities?: DomainOrganizationRole[];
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

export interface OutOfOffice {
  active?: boolean;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endDate?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  indefinite?: boolean;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startDate?: string;
  user?: User;
}

export interface Page {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  modifiedDate?: string;
  name?: string;
  properties?: Record<string, Record<string, unknown>>;
  rootContainer?: Record<string, Record<string, unknown>>;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  versionId?: string;
}

export interface PermissionCollectionEntityListing {
  entities?: DomainPermissionCollection[];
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

export interface PolicyAttribute {
  description?: string;
  featureToggle?: string;
  name?: string;
  /**
   * Allowed values: BOOLEAN, NUMBER, STRING, STRING_LIST, TIME, RELATIVE_TIME, DATE, TIME_RANGE, DAY_RANGE, IP_ADDRESS, IP_CIDR
   */
  type?: "BOOLEAN" | "NUMBER" | "STRING" | "STRING_LIST" | "TIME" | "RELATIVE_TIME" | "DATE" | "TIME_RANGE" | "DAY_RANGE" | "IP_ADDRESS" | "IP_CIDR";
}

export interface PolicyAttributeSet {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * A set of the attributes checked by the requested policy.
   */
  policyAttributes?: PolicyAttribute[];
  /**
   * Map of names and values of preset attributes used in this policy.
   */
  presetAttributes?: Record<string, TypedAttribute>;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface PolicyCondition {
}

export interface PolicyConditionResult {
  /**
   * The condition name
   */
  name?: string;
  /**
   * The boolean result of the condition
   */
  result?: boolean;
}

export interface PolicyTestPayload {
  /**
   * A map of attribute names to attribute type and string representation of value. All attributes returned by api/v2/authorization/policies/{policyId}/attributes are required
   */
  attributeData: Record<string, TypedAttribute>;
}

export interface PolicyTestResult {
  /**
   * The ID of the policy being tested.
   */
  id?: string;
  /**
   * The name of the policy being tested.
   */
  name?: string;
  /**
   * The results of conditions, with their boolean result.
   */
  policyConditionResults?: PolicyConditionResult[];
  /**
   * The result of the evaluation against supplied test data.
   */
  result?: string;
}

export interface PresenceDefinition {
  /**
   * description
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  systemPresence?: string;
}

export interface QueueEmailAddress {
  domain?: DomainEntityRef;
  route?: InboundRoute;
}

export interface QueueFullReference {
  /**
   * The ACW settings for the queue.
   */
  acwSettings?: AcwSettings;
  /**
   * The Agent Owned Routing settings for the queue
   */
  agentOwnedRouting?: AgentOwnedRouting;
  /**
   * Specifies whether the configured whisper should play for all ACD calls, or only for those which are auto-answered.
   */
  autoAnswerOnly?: boolean;
  /**
   * The bullseye settings for the queue.
   */
  bullseye?: Bullseye;
  /**
   * The name to use for caller identification for outbound calls from this queue.
   */
  callingPartyName?: string;
  /**
   * The phone number to use for caller identification for outbound calls from this queue.
   */
  callingPartyNumber?: string;
  /**
   * Canned response library IDs and mode with which they are associated with the queue
   */
  cannedResponseLibraries?: CannedResponseLibraries;
  /**
   * The Conditional Group Activation settings for the queue.
   */
  conditionalGroupActivation?: ConditionalGroupActivation;
  /**
   * The Conditional Group Routing settings for the queue.
   */
  conditionalGroupRouting?: ConditionalGroupRouting;
  /**
   * The ID of the user that created the queue.
   */
  createdBy?: string;
  /**
   * The date the queue was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The date of the last modification to the queue. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The canonical language code (e.g. en-US) used for the default media language on the queue.
   */
  defaultMediaLanguage?: string;
  /**
   * The default script Ids for the communication types.
   */
  defaultScripts?: Record<string, Script>;
  /**
   * The queue description.
   */
  description?: string;
  /**
   * The Direct Routing settings for the queue
   */
  directRouting?: DirectRouting;
  /**
   * The division to which this entity belongs.
   */
  division?: Division;
  /**
   * The in-queue flow to use for email conversations waiting in queue.
   */
  emailInQueueFlow?: DomainEntityRef;
  /**
   * Indicates whether audio monitoring is enabled for this queue.
   */
  enableAudioMonitoring?: boolean;
  /**
   * Indicates whether manual assignment is enabled for this queue.
   */
  enableManualAssignment?: boolean;
  /**
   * Indicates whether voice transcription is enabled for this queue.
   */
  enableTranscription?: boolean;
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
  /**
   * The number of joined members in the queue.
   * @readonly
   */
  joinedMemberCount?: number;
  /**
   * The Last Agent Routing Mode for the queue.
   * Allowed values: Disabled, QueueMembersOnly, AnyAgent
   */
  lastAgentRoutingMode?: "Disabled" | "QueueMembersOnly" | "AnyAgent";
  /**
   * The media settings for the queue.
   */
  mediaSettings?: QueueMediaSettings;
  /**
   * The total number of members in the queue.
   * @readonly
   */
  memberCount?: number;
  /**
   * The groups of agents associated with the queue, if any.  Queue membership will update to match group membership changes.
   */
  memberGroups?: MemberGroup[];
  /**
   * The in-queue flow to use for message conversations waiting in queue.
   */
  messageInQueueFlow?: DomainEntityRef;
  /**
   * The ID of the user that last modified the queue.
   */
  modifiedBy?: string;
  name?: string;
  /**
   * The audio to be played when calls on this queue are on hold. If not configured, the default on-hold music will play.
   */
  onHoldPrompt?: DomainEntityRef;
  /**
   * The default email address to use for outbound email from this queue.
   */
  outboundEmailAddress?: QueueEmailAddress;
  /**
   * The messaging addresses for the queue.
   */
  outboundMessagingAddresses?: QueueMessagingAddresses;
  /**
   * The ID of an associated external queue.
   */
  peerId?: string;
  /**
   * The in-queue flow to use for call conversations waiting in queue.
   */
  queueFlow?: DomainEntityRef;
  /**
   * The routing rules for the queue, used for Preferred Agent Routing.
   */
  routingRules?: RoutingRule[];
  /**
   * The Scoring Method for the queue.
   * Allowed values: TimestampAndPriority, PriorityOnly
   */
  scoringMethod?: "TimestampAndPriority" | "PriorityOnly";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The skill evaluation method to use when routing conversations.
   * Allowed values: NONE, BEST, ALL
   */
  skillEvaluationMethod?: "NONE" | "BEST" | "ALL";
  /**
   * Indicates whether recording in-queue calls is suppressed for this queue.
   */
  suppressInQueueCallRecording?: boolean;
  /**
   * The number of user members (i.e., non-group members) in the queue.
   * @readonly
   */
  userMemberCount?: number;
  /**
   * The prompt used for whisper on the queue, if configured.
   */
  whisperPrompt?: DomainEntityRef;
}

export interface QueueMediaSettings {
  /**
   * The queue media settings for call interactions.
   */
  call?: MediaSettings;
  /**
   * The queue media settings for callback interactions.
   */
  callback?: CallbackMediaSettings;
  /**
   * The queue media settings for chat interactions.
   */
  chat?: MediaSettings;
  /**
   * The queue media settings for email interactions.
   */
  email?: EmailMediaSettings;
  /**
   * The queue media settings for message interactions.
   */
  message?: MessageMediaSettings;
}

export interface QueueMessagingAddresses {
  openMessagingRecipient?: DomainEntityRef;
  smsAddress?: DomainEntityRef;
  whatsAppRecipient?: DomainEntityRef;
}

export interface ResourceConditionNode {
  /**
   * Allowed values: AND, OR
   */
  conjunction?: "AND" | "OR";
  operands?: ResourceConditionValue[];
  /**
   * Allowed values: EQ, IN, GE, GT, LE, LT
   */
  operator?: "EQ" | "IN" | "GE" | "GT" | "LE" | "LT";
  terms?: ResourceConditionNode[];
  variableName?: string;
}

export interface ResourceConditionValue {
  /**
   * Allowed values: SCALAR, VARIABLE, USER, QUEUE, TEAM
   */
  type?: "SCALAR" | "VARIABLE" | "USER" | "QUEUE" | "TEAM";
  value?: string;
}

export interface ResourcePermissionPolicy {
  actionSet?: string[];
  actionSetKey?: string;
  allowConditions?: boolean;
  domain?: string;
  entityName?: string;
  id?: string;
  namedResources?: string[];
  policyDescription?: string;
  policyName?: string;
  resourceCondition?: string;
  resourceConditionNode?: ResourceConditionNode;
}

export interface Ring {
  /**
   * The actions that will be performed just before moving conversations to the next bullseye ring.
   */
  actions?: Actions;
  /**
   * The conditions that will trigger conversations to move to the next bullseye ring.
   */
  expansionCriteria?: ExpansionCriterium[];
  /**
   * The groups of agents associated with the ring, if any.  Ring membership will update to match group membership changes.
   */
  memberGroups?: MemberGroup[];
}

export interface RoleDivisionGrants {
  /**
   * A list containing pairs of role and division IDs
   */
  grants: RoleDivisionPair[];
}

export interface RoleDivisionPair {
  /**
   * The ID of the division
   */
  divisionId: string;
  /**
   * The ID of the role
   */
  roleId: string;
}

export interface RoleSettings {
  /**
   * Boolean enabling enforcement of division aware for authorization grant add and delete
   */
  authorizationGrantDivisionAware?: boolean;
  /**
   * Boolean showing if organization is opted in or not to role backfills
   */
  backfillEnabled?: boolean;
  /**
   * Boolean enabling skip of attribute-based access control policy enforcement when enabled and the organization is on the Genesys bypass list
   */
  genesysOrgPolicyBypass?: boolean;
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

export interface RoutingRule {
  /**
   * matching operator.  MEETS_THRESHOLD matches any agent with a score at or above the rule's threshold.  ANY matches all specified agents, regardless of score.
   * Allowed values: MEETS_THRESHOLD, ANY
   */
  operator?: "MEETS_THRESHOLD" | "ANY";
  /**
   * threshold required for routing attempt (generally an agent score).  may be null for operator ANY.
   */
  threshold?: number;
  /**
   * seconds to wait in this rule before moving to the next
   */
  waitSeconds?: number;
}

export interface RoutingStatus {
  /**
   * The timestamp when the agent went into this state. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startTime?: string;
  /**
   * Indicates the Routing State of the agent.  A value of OFF_QUEUE will be returned if the specified user does not exist.
   * Allowed values: OFF_QUEUE, IDLE, INTERACTING, NOT_RESPONDING, COMMUNICATING
   */
  status?: "OFF_QUEUE" | "IDLE" | "INTERACTING" | "NOT_RESPONDING" | "COMMUNICATING";
  /**
   * The userId of the agent
   */
  userId?: string;
}

export interface Script {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate?: string;
  customActions?: Record<string, unknown>;
  /**
   * The division to which this entity belongs.
   */
  division?: Division;
  features?: Record<string, unknown>;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  modifiedDate?: string;
  name?: string;
  pages?: Page[];
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  publishedDate?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  startPageId?: string;
  startPageName?: string;
  variables?: Record<string, unknown>;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  versionDate?: string;
  versionId?: string;
}

export interface ServiceLevel {
  /**
   * Service Level target in milliseconds.
   */
  durationMs?: number;
  /**
   * The desired Service Level. A value between 0 and 1.
   */
  percentage?: number;
}

export interface Signature {
  /**
   * A toggle that defines if a signature is always included or only set on the first email in an email chain.
   */
  alwaysIncluded?: boolean;
  /**
   * The identifier referring to an email signature canned response.
   */
  cannedResponseId?: string;
  /**
   * A toggle to enable the signature on email send.
   */
  enabled?: boolean;
  /**
   * The configuration to indicate when the signature of a conversation has to be included
   * Allowed values: Draft, Send, SendOnce
   */
  inclusionType?: "Draft" | "Send" | "SendOnce";
}

export interface SkillsToRemove {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface Subject {
  id?: string;
  /**
   * Allowed values: USER, CLIENT, GROUP, TEAM, ALL
   */
  type?: "USER" | "CLIENT" | "GROUP" | "TEAM" | "ALL";
}

export interface SubjectDivisionGrants {
  divisions?: Division[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Allowed values: PC_USER, PC_GROUP, PC_OAUTH_CLIENT, PC_TRUSTEE_USER, PC_TRUSTEE_GROUP, UNKNOWN
   */
  type?: "PC_USER" | "PC_GROUP" | "PC_OAUTH_CLIENT" | "PC_TRUSTEE_USER" | "PC_TRUSTEE_GROUP" | "UNKNOWN";
}

export interface SubjectDivisionGrantsEntityListing {
  entities?: SubjectDivisionGrants[];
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

export interface SubjectDivisions {
  /**
   * A collection of division IDs to associate with the given subjects
   */
  divisionIds: string[];
  /**
   * A collection of subject IDs to associate with the given divisions
   */
  subjectIds: string[];
}

export interface TargetAttributeValue {
  description?: string;
  policyAttributes?: PolicyAttribute[];
}

export interface TargetAttributes {
  /**
   * A set of base attributes which may be used in policies for any target.
   */
  baseAttributes?: PolicyAttribute[];
  /**
   * A map of policy targets to any additional attributes which are valid for that target.
   */
  targetAttributes?: Record<string, TargetAttributeValue>;
}

export interface Team {
  /**
   * Last modified datetime. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Last modified datetime. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * Team information.
   */
  description?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: WritableDivision;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Number of members in a team
   * @readonly
   */
  memberCount?: number;
  /**
   * The team name
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface TeamFullReference {
  /**
   * Last modified datetime. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Last modified datetime. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * Team information.
   */
  description?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: WritableDivision;
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
  /**
   * Number of members in a team
   * @readonly
   */
  memberCount?: number;
  /**
   * The team name
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface TypedAttribute {
  type?: string;
  value?: string;
}

export interface User {
  /**
   * acd auto answer
   */
  acdAutoAnswer?: boolean;
  /**
   * Email addresses and phone numbers for this user
   */
  addresses?: Contact[];
  /**
   * Roles and permissions assigned to the user
   * @readonly
   */
  authorization?: UserAuthorization;
  biography?: Biography;
  certifications?: string[];
  chat?: Chat;
  /**
   * Summary of conversion statistics for conversation types.
   * @readonly
   */
  conversationSummary?: UserConversationSummary;
  /**
   * The last time the user logged in using username and password. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateLastLogin?: string;
  /**
   * The date & time the user was sent their welcome email. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateWelcomeSent?: string;
  department?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: Division;
  email?: string;
  employerInfo?: EmployerInfo;
  /**
   * Current geolocation position
   * @readonly
   */
  geolocation?: Geolocation;
  /**
   * The groups the user is a member of
   * @readonly
   */
  groups?: Group[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  images?: Image[];
  /**
   * Integration presence
   * @readonly
   */
  integrationPresence?: UserPresence;
  /**
   * preferred language by the user
   * @readonly
   */
  languagePreference?: string;
  /**
   * Routing (ACD) languages possessed by the user
   * @readonly
   */
  languages?: UserRoutingLanguage[];
  lastTokenIssued?: OAuthLastTokenIssued;
  /**
   * The user placement at each site location.
   * @readonly
   */
  locations?: Location[];
  manager?: User;
  name?: string;
  /**
   * Determine if out of office is enabled
   * @readonly
   */
  outOfOffice?: OutOfOffice;
  /**
   * Preferred full name of the agent
   */
  preferredName?: string;
  /**
   * Active presence
   * @readonly
   */
  presence?: UserPresence;
  /**
   * Auto populated from addresses.
   * @readonly
   */
  primaryContactInfo?: Contact[];
  /**
   * Profile skills possessed by the user
   * @readonly
   */
  profileSkills?: string[];
  /**
   * ACD routing status
   * @readonly
   */
  routingStatus?: RoutingStatus;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Routing (ACD) skills possessed by the user
   * @readonly
   */
  skills?: UserRoutingSkill[];
  /**
   * The current state for this user.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * Effective, default, and last station information
   * @readonly
   */
  station?: UserStations;
  /**
   * The team the user is a member of
   * @readonly
   */
  team?: Team;
  title?: string;
  username?: string;
  /**
   * Required when updating a user, this value should be the current version of the user.  The current version can be obtained with a GET on the user before doing a PATCH.
   */
  version: number;
  /**
   * The WFM work plan bid rank settings for the user
   * @readonly
   */
  workPlanBidRanks?: WorkPlanBidRanks;
}

export interface UserAuthorization {
  /**
   * The policies configured for assigned permissions.
   * @readonly
   */
  permissionPolicies?: ResourcePermissionPolicy[];
  /**
   * A collection of the permissions granted by all assigned roles
   * @readonly
   */
  permissions?: string[];
  roles?: DomainRole[];
  /**
   * A collection of the roles the user is not using
   * @readonly
   */
  unusedRoles?: DomainRole[];
}

export interface UserConversationSummary {
  call?: MediaSummary;
  callback?: MediaSummary;
  chat?: MediaSummary;
  email?: MediaSummary;
  message?: MediaSummary;
  socialExpression?: MediaSummary;
  userId?: string;
  video?: MediaSummary;
}

export interface UserFullReference {
  /**
   * acd auto answer
   */
  acdAutoAnswer?: boolean;
  /**
   * Email addresses and phone numbers for this user
   */
  addresses?: Contact[];
  /**
   * Roles and permissions assigned to the user
   * @readonly
   */
  authorization?: UserAuthorization;
  biography?: Biography;
  certifications?: string[];
  chat?: Chat;
  /**
   * Summary of conversion statistics for conversation types.
   * @readonly
   */
  conversationSummary?: UserConversationSummary;
  /**
   * The last time the user logged in using username and password. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateLastLogin?: string;
  /**
   * The date & time the user was sent their welcome email. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateWelcomeSent?: string;
  department?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: Division;
  email?: string;
  employerInfo?: EmployerInfo;
  /**
   * Current geolocation position
   * @readonly
   */
  geolocation?: Geolocation;
  /**
   * The groups the user is a member of
   * @readonly
   */
  groups?: Group[];
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
  images?: Image[];
  /**
   * Integration presence
   * @readonly
   */
  integrationPresence?: UserPresence;
  /**
   * preferred language by the user
   * @readonly
   */
  languagePreference?: string;
  /**
   * Routing (ACD) languages possessed by the user
   * @readonly
   */
  languages?: UserRoutingLanguage[];
  lastTokenIssued?: OAuthLastTokenIssued;
  /**
   * The user placement at each site location.
   * @readonly
   */
  locations?: Location[];
  manager?: User;
  name?: string;
  /**
   * Determine if out of office is enabled
   * @readonly
   */
  outOfOffice?: OutOfOffice;
  /**
   * Preferred full name of the agent
   */
  preferredName?: string;
  /**
   * Active presence
   * @readonly
   */
  presence?: UserPresence;
  /**
   * Auto populated from addresses.
   * @readonly
   */
  primaryContactInfo?: Contact[];
  /**
   * Profile skills possessed by the user
   * @readonly
   */
  profileSkills?: string[];
  /**
   * ACD routing status
   * @readonly
   */
  routingStatus?: RoutingStatus;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Routing (ACD) skills possessed by the user
   * @readonly
   */
  skills?: UserRoutingSkill[];
  /**
   * The current state for this user.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * Effective, default, and last station information
   * @readonly
   */
  station?: UserStations;
  /**
   * The team the user is a member of
   * @readonly
   */
  team?: Team;
  title?: string;
  username?: string;
  /**
   * Required when updating a user, this value should be the current version of the user.  The current version can be obtained with a GET on the user before doing a PATCH.
   */
  version: number;
  /**
   * The WFM work plan bid rank settings for the user
   * @readonly
   */
  workPlanBidRanks?: WorkPlanBidRanks;
}

export interface UserPresence {
  /**
   * The definition of the user's desired future presence
   * @readonly
   */
  futurePresenceDefinition?: PresenceDefinition;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  message?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  modifiedDate?: string;
  name?: string;
  presenceDefinition?: PresenceDefinition;
  /**
   * A boolean used to tell whether or not to set this presence source as the primary on a PATCH
   */
  primary?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Deprecated - The sourceID field should be used as a replacement.
   */
  source?: string;
  /**
   * Represents the ID of a registered source
   */
  sourceId?: string;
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

export interface UserReferenceEntityListing {
  entities?: UserReference[];
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  total?: number;
}

/**
 * Represents an organization language assigned to a user. When assigning to a user specify the organization language id as the id.
 */
export interface UserRoutingLanguage {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * URI to the organization language used by this user language.
   * @readonly
   */
  languageUri?: string;
  name?: string;
  /**
   * A rating from 0.0 to 5.0 that indicates how fluent an agent is in a particular language. ACD interactions are routed to agents with higher proficiency ratings.
   */
  proficiency?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Activate or deactivate this routing language.
   * Allowed values: active, inactive, deleted
   */
  state?: "active" | "inactive" | "deleted";
}

/**
 * Represents an organization skill assigned to a user. When assigning to a user specify the organization skill id as the id.
 */
export interface UserRoutingSkill {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * A rating from 0.0 to 5.0 that indicates how adept an agent is at a particular skill. When "Best available skills" is enabled for a queue in Genesys Cloud, ACD interactions in that queue are routed to agents with higher proficiency ratings.
   */
  proficiency?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * URI to the organization skill used by this user skill.
   * @readonly
   */
  skillUri?: string;
  /**
   * Activate or deactivate this routing skill.
   * Allowed values: active, inactive, deleted
   */
  state?: "active" | "inactive" | "deleted";
}

export interface UserStation {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  associatedDate?: string;
  associatedUser?: User;
  defaultUser?: User;
  /**
   * A globally unique identifier for this station
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * Provider-specific info for this station, e.g. { "edgeGroupId": "ffe7b15c-a9cc-4f4c-88f5-781327819a49" }
   */
  providerInfo?: Record<string, string>;
  type?: string;
  /**
   * The number of call appearances on the station.
   * @readonly
   */
  webRtcCallAppearances?: number;
}

export interface UserStations {
  /**
   * Current associated station for this user.
   * @readonly
   */
  associatedStation?: UserStation;
  /**
   * Default station to be used if not associated with a station.
   * @readonly
   */
  defaultStation?: UserStation;
  /**
   * The station where the user can be reached based on their default and associated station.
   * @readonly
   */
  effectiveStation?: UserStation;
  /**
   * Last associated station for this user.
   * @readonly
   */
  lastAssociatedStation?: UserStation;
}

export interface ValidationErrorListing {
  entities?: ValidationErrorResponse[];
}

export interface ValidationErrorResponse {
  /**
   * Map of argument names to corresponding values. Used for localization.
   */
  arguments?: Record<string, string>;
  /**
   * Type of validation errror.
   */
  errorType?: string;
  /**
   * Message string of the validation error.
   */
  message?: string;
}

export interface WorkPlanBidRanks {
  /**
   * Custom agent ranking metric that some customers can use.
   */
  biddingTieBreaker?: string;
  /**
   * The globally unique identifier for the user.
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Work plan bidding agent performance ranking. The range of values is between 0 and 9999.
   */
  workPlanBiddingPerformance?: number;
}

export interface WritableDivision {
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

/** Options for {@link deleteAuthorizationCustomattributesItemtype}. */
export interface deleteAuthorizationCustomattributesItemtypeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAuthorizationCustomattributesItemtype calls the DELETE /api/v2/authorization/customattributes/itemtypes/{itemType} endpoint. Delete the default search criteria for an itemType.
 */
export declare function deleteAuthorizationCustomattributesItemtype(
  client: GenesysPKCEClient,
  itemType: "conversation" | "transcript" | "evaluation" | "workitem",
  options?: deleteAuthorizationCustomattributesItemtypeOptions
): Promise<void>;

/** Options for {@link deleteAuthorizationDivision}. */
export interface deleteAuthorizationDivisionOptions {
  /**
   * DEPRECATED -  Force delete this division. Warning: This option may cause any remaining objects in this division to be inaccessible.
   * Default: false
   */
  force?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAuthorizationDivision calls the DELETE /api/v2/authorization/divisions/{divisionId} endpoint. Delete a division.
 */
export declare function deleteAuthorizationDivision(
  client: GenesysPKCEClient,
  divisionId: string,
  options?: deleteAuthorizationDivisionOptions
): Promise<void>;

/** Options for {@link deleteAuthorizationPoliciesTargetSubjectSubjectId}. */
export interface deleteAuthorizationPoliciesTargetSubjectSubjectIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAuthorizationPoliciesTargetSubjectSubjectId calls the DELETE /api/v2/authorization/policies/targets/{targetName}/subject/{subjectId} endpoint. Delete an access control policy
 */
export declare function deleteAuthorizationPoliciesTargetSubjectSubjectId(
  client: GenesysPKCEClient,
  targetName: string,
  subjectId: string,
  options?: deleteAuthorizationPoliciesTargetSubjectSubjectIdOptions
): Promise<void>;

/** Options for {@link deleteAuthorizationRole}. */
export interface deleteAuthorizationRoleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAuthorizationRole calls the DELETE /api/v2/authorization/roles/{roleId} endpoint. Delete an organization role.
 */
export declare function deleteAuthorizationRole(
  client: GenesysPKCEClient,
  roleId: string,
  options?: deleteAuthorizationRoleOptions
): Promise<void>;

/** Options for {@link deleteAuthorizationSubjectDivisionRole}. */
export interface deleteAuthorizationSubjectDivisionRoleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteAuthorizationSubjectDivisionRole calls the DELETE /api/v2/authorization/subjects/{subjectId}/divisions/{divisionId}/roles/{roleId} endpoint. Delete a grant of a role in a division
 */
export declare function deleteAuthorizationSubjectDivisionRole(
  client: GenesysPKCEClient,
  subjectId: string,
  divisionId: string,
  roleId: string,
  options?: deleteAuthorizationSubjectDivisionRoleOptions
): Promise<void>;

/** Options for {@link getAuthorizationCustomattributesItemtype}. */
export interface getAuthorizationCustomattributesItemtypeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuthorizationCustomattributesItemtype calls the GET /api/v2/authorization/customattributes/itemtypes/{itemType} endpoint. Get the default search criteria for an itemType.
 */
export declare function getAuthorizationCustomattributesItemtype(
  client: GenesysPKCEClient,
  itemType: "conversation" | "transcript" | "evaluation" | "workitem",
  options?: getAuthorizationCustomattributesItemtypeOptions
): Promise<AuthzDefaultSearchResponse>;

/** Options for {@link getAuthorizationDivision}. */
export interface getAuthorizationDivisionOptions {
  /**
   * Get count of objects in this division, grouped by type
   * Allowed values: true, false
   * Default: false
   */
  objectCount?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuthorizationDivision calls the GET /api/v2/authorization/divisions/{divisionId} endpoint. Returns an authorization division.
 */
export declare function getAuthorizationDivision(
  client: GenesysPKCEClient,
  divisionId: string,
  options?: getAuthorizationDivisionOptions
): Promise<AuthzDivision>;

/** Options for {@link getAuthorizationDivisionGrants}. */
export interface getAuthorizationDivisionGrantsOptions {
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Page size
   * Default: 25
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuthorizationDivisionGrants calls the GET /api/v2/authorization/divisions/{divisionId}/grants endpoint. Gets all grants for a given division.
 * 
 * Returns all grants assigned to a given division. Maximum page size is 500.
 */
export declare function getAuthorizationDivisionGrants(
  client: GenesysPKCEClient,
  divisionId: string,
  options?: getAuthorizationDivisionGrantsOptions
): Promise<AuthzDivisionGrantEntityListing>;

/**
 * getAuthorizationDivisionGrantsAllPages calls the GET /api/v2/authorization/divisions/{divisionId}/grants endpoint for every page and returns all entities. Gets all grants for a given division.
 * 
 * Returns all grants assigned to a given division. Maximum page size is 500.
 */
export declare function getAuthorizationDivisionGrantsAllPages(
  client: GenesysPKCEClient,
  divisionId: string,
  options?: getAuthorizationDivisionGrantsOptions
): Promise<AuthzGrant[]>;

/** Options for {@link getAuthorizationDivisions}. */
export interface getAuthorizationDivisionsOptions {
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
   * variable name requested by expand list
   */
  expand?: string[];
  /**
   * next page token
   */
  nextPage?: string;
  /**
   * Previous page token
   */
  previousPage?: string;
  /**
   * Include the count of objects contained in the division
   * Default: false
   */
  objectCount?: boolean;
  /**
   * Optionally request specific divisions by their IDs
   */
  id?: string[];
  /**
   * Search term to filter by division name
   */
  name?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuthorizationDivisions calls the GET /api/v2/authorization/divisions endpoint. Retrieve a list of all divisions defined for the organization
 * 
 * Request specific divisions by id using a query param "id", e.g.
 * ?id=5f777167-63be-4c24-ad41-374155d9e28b&id=72e9fb25-c484-488d-9312-7acba82435b3
 */
export declare function getAuthorizationDivisions(
  client: GenesysPKCEClient,
  options?: getAuthorizationDivisionsOptions
): Promise<AuthzDivisionEntityListing>;

/**
 * getAuthorizationDivisionsAllPages calls the GET /api/v2/authorization/divisions endpoint for every page and returns all entities. Retrieve a list of all divisions defined for the organization
 * 
 * Request specific divisions by id using a query param "id", e.g.
 * ?id=5f777167-63be-4c24-ad41-374155d9e28b&id=72e9fb25-c484-488d-9312-7acba82435b3
 */
export declare function getAuthorizationDivisionsAllPages(
  client: GenesysPKCEClient,
  options?: getAuthorizationDivisionsOptions
): Promise<AuthzDivision[]>;

/** Options for {@link getAuthorizationDivisionsDeleted}. */
export interface getAuthorizationDivisionsDeletedOptions {
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Page size
   * Default: 25
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuthorizationDivisionsDeleted calls the GET /api/v2/authorization/divisions/deleted endpoint. Get a list of soft deleted divisions for the org
 */
export declare function getAuthorizationDivisionsDeleted(
  client: GenesysPKCEClient,
  options?: getAuthorizationDivisionsDeletedOptions
): Promise<AuthzDivisionEntityListing>;

/**
 * getAuthorizationDivisionsDeletedAllPages calls the GET /api/v2/authorization/divisions/deleted endpoint for every page and returns all entities. Get a list of soft deleted divisions for the org
 */
export declare function getAuthorizationDivisionsDeletedAllPages(
  client: GenesysPKCEClient,
  options?: getAuthorizationDivisionsDeletedOptions
): Promise<AuthzDivision[]>;

/** Options for {@link getAuthorizationDivisionsHome}. */
export interface getAuthorizationDivisionsHomeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuthorizationDivisionsHome calls the GET /api/v2/authorization/divisions/home endpoint. Retrieve the home division for the organization.
 * 
 * Will not include object counts.
 */
export declare function getAuthorizationDivisionsHome(
  client: GenesysPKCEClient,
  options?: getAuthorizationDivisionsHomeOptions
): Promise<AuthzDivision>;

/** Options for {@link getAuthorizationDivisionsLimit}. */
export interface getAuthorizationDivisionsLimitOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuthorizationDivisionsLimit calls the GET /api/v2/authorization/divisions/limit endpoint. Returns the maximum allowed number of divisions.
 */
export declare function getAuthorizationDivisionsLimit(
  client: GenesysPKCEClient,
  options?: getAuthorizationDivisionsLimitOptions
): Promise<number>;

/** Options for {@link getAuthorizationDivisionsQuery}. */
export interface getAuthorizationDivisionsQueryOptions {
  /**
   * The cursor that points to the start of the set of entities that has been returned.
   */
  before?: string;
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Page size (max 200, default 25)
   * Default: 25
   */
  pageSize?: string;
  /**
   * Optionally request specific divisions by their IDs
   */
  id?: string[];
  /**
   * Optionally request specific divisions by division name
   */
  name?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuthorizationDivisionsQuery calls the GET /api/v2/authorization/divisions/query endpoint. Retrieve a list of all divisions defined for the organization with cursor
 * 
 * Use "after" and "before" param to fetch next/previous page}
 */
export declare function getAuthorizationDivisionsQuery(
  client: GenesysPKCEClient,
  options?: getAuthorizationDivisionsQueryOptions
): Promise<AuthzDivisionCursorListing>;

/** Options for {@link getAuthorizationDivisionspermittedMe}. */
export interface getAuthorizationDivisionspermittedMeOptions {
  /**
   * Search term to filter by division name
   */
  name?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuthorizationDivisionspermittedMe calls the GET /api/v2/authorization/divisionspermitted/me endpoint. Returns which divisions the current user has the given permission in.
 * 
 * This route is deprecated, use authorization/divisionspermitted/paged/me instead.
 * @deprecated
 */
export declare function getAuthorizationDivisionspermittedMe(
  client: GenesysPKCEClient,
  permission: string,
  options?: getAuthorizationDivisionspermittedMeOptions
): Promise<AuthzDivision[]>;

/** Options for {@link getAuthorizationDivisionspermittedPagedMe}. */
export interface getAuthorizationDivisionspermittedPagedMeOptions {
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Page size
   * Default: 25
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuthorizationDivisionspermittedPagedMe calls the GET /api/v2/authorization/divisionspermitted/paged/me endpoint. Returns which divisions the current user has the given permission in.
 */
export declare function getAuthorizationDivisionspermittedPagedMe(
  client: GenesysPKCEClient,
  permission: string,
  options?: getAuthorizationDivisionspermittedPagedMeOptions
): Promise<DivsPermittedEntityListing>;

/**
 * getAuthorizationDivisionspermittedPagedMeAllPages calls the GET /api/v2/authorization/divisionspermitted/paged/me endpoint for every page and returns all entities. Returns which divisions the current user has the given permission in.
 */
export declare function getAuthorizationDivisionspermittedPagedMeAllPages(
  client: GenesysPKCEClient,
  permission: string,
  options?: getAuthorizationDivisionspermittedPagedMeOptions
): Promise<AuthzDivision[]>;

/** Options for {@link getAuthorizationDivisionspermittedPagedSubjectId}. */
export interface getAuthorizationDivisionspermittedPagedSubjectIdOptions {
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Page size
   * Default: 25
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuthorizationDivisionspermittedPagedSubjectId calls the GET /api/v2/authorization/divisionspermitted/paged/{subjectId} endpoint. Returns which divisions the specified user has the given permission in.
 * 
 * This route is deprecated, use authorization/divisionspermitted/paged/me instead.
 * @deprecated
 */
export declare function getAuthorizationDivisionspermittedPagedSubjectId(
  client: GenesysPKCEClient,
  subjectId: string,
  permission: string,
  options?: getAuthorizationDivisionspermittedPagedSubjectIdOptions
): Promise<DivsPermittedEntityListing>;

/**
 * getAuthorizationDivisionspermittedPagedSubjectIdAllPages calls the GET /api/v2/authorization/divisionspermitted/paged/{subjectId} endpoint for every page and returns all entities. Returns which divisions the specified user has the given permission in.
 * 
 * This route is deprecated, use authorization/divisionspermitted/paged/me instead.
 * @deprecated
 */
export declare function getAuthorizationDivisionspermittedPagedSubjectIdAllPages(
  client: GenesysPKCEClient,
  subjectId: string,
  permission: string,
  options?: getAuthorizationDivisionspermittedPagedSubjectIdOptions
): Promise<AuthzDivision[]>;

/** Options for {@link getAuthorizationPermissions}. */
export interface getAuthorizationPermissionsOptions {
  /**
   * Page size
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Query filter type
   * Allowed values: domain, permission
   */
  queryType?: "domain" | "permission";
  /**
   * Comma-separated list of permissions or domains to query
   */
  query?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuthorizationPermissions calls the GET /api/v2/authorization/permissions endpoint. Get all permissions.
 * 
 * Retrieve a list of all permission defined in the system.
 */
export declare function getAuthorizationPermissions(
  client: GenesysPKCEClient,
  options?: getAuthorizationPermissionsOptions
): Promise<PermissionCollectionEntityListing>;

/**
 * getAuthorizationPermissionsAllPages calls the GET /api/v2/authorization/permissions endpoint for every page and returns all entities. Get all permissions.
 * 
 * Retrieve a list of all permission defined in the system.
 */
export declare function getAuthorizationPermissionsAllPages(
  client: GenesysPKCEClient,
  options?: getAuthorizationPermissionsOptions
): Promise<DomainPermissionCollection[]>;

/** Options for {@link getAuthorizationPolicies}. */
export interface getAuthorizationPoliciesOptions {
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Number of entities to return. Maximum of 200.
   * Default: 25
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuthorizationPolicies calls the GET /api/v2/authorization/policies endpoint. Get a page of access policies for an organization
 */
export declare function getAuthorizationPolicies(
  client: GenesysPKCEClient,
  options?: getAuthorizationPoliciesOptions
): Promise<AuthorizationPolicyEntityListing>;

/** Options for {@link getAuthorizationPoliciesSubjectSubjectId}. */
export interface getAuthorizationPoliciesSubjectSubjectIdOptions {
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Number of entities to return. Maximum of 200.
   * Default: 25
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuthorizationPoliciesSubjectSubjectId calls the GET /api/v2/authorization/policies/subject/{subjectId} endpoint. Get a page of access policies for a given subject
 */
export declare function getAuthorizationPoliciesSubjectSubjectId(
  client: GenesysPKCEClient,
  subjectId: string,
  options?: getAuthorizationPoliciesSubjectSubjectIdOptions
): Promise<AuthorizationPolicyEntityListing>;

/** Options for {@link getAuthorizationPoliciesTarget}. */
export interface getAuthorizationPoliciesTargetOptions {
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Number of entities to return. Maximum of 200.
   * Default: 25
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuthorizationPoliciesTarget calls the GET /api/v2/authorization/policies/targets/{targetName} endpoint. Get a page of access policies for a given policy target
 */
export declare function getAuthorizationPoliciesTarget(
  client: GenesysPKCEClient,
  targetName: string,
  options?: getAuthorizationPoliciesTargetOptions
): Promise<AuthorizationPolicyEntityListing>;

/** Options for {@link getAuthorizationPoliciesTargetSubjectSubjectId}. */
export interface getAuthorizationPoliciesTargetSubjectSubjectIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuthorizationPoliciesTargetSubjectSubjectId calls the GET /api/v2/authorization/policies/targets/{targetName}/subject/{subjectId} endpoint. Get an access control policy for a specified resource target and subject
 */
export declare function getAuthorizationPoliciesTargetSubjectSubjectId(
  client: GenesysPKCEClient,
  targetName: string,
  subjectId: string,
  options?: getAuthorizationPoliciesTargetSubjectSubjectIdOptions
): Promise<AuthorizationPolicy>;

/** Options for {@link getAuthorizationPoliciesTargets}. */
export interface getAuthorizationPoliciesTargetsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuthorizationPoliciesTargets calls the GET /api/v2/authorization/policies/targets endpoint. Get a map of policy targets to valid attributes for those targets
 */
export declare function getAuthorizationPoliciesTargets(
  client: GenesysPKCEClient,
  options?: getAuthorizationPoliciesTargetsOptions
): Promise<TargetAttributes>;

/** Options for {@link getAuthorizationPolicy}. */
export interface getAuthorizationPolicyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuthorizationPolicy calls the GET /api/v2/authorization/policies/{policyId} endpoint. Get an access control policy with the specified policy ID
 */
export declare function getAuthorizationPolicy(
  client: GenesysPKCEClient,
  policyId: string,
  options?: getAuthorizationPolicyOptions
): Promise<AuthorizationPolicy>;

/** Options for {@link getAuthorizationPolicyAttributes}. */
export interface getAuthorizationPolicyAttributesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuthorizationPolicyAttributes calls the GET /api/v2/authorization/policies/{policyId}/attributes endpoint. Get the list of attributes used to evaluate an access control policy with the specified policy ID
 */
export declare function getAuthorizationPolicyAttributes(
  client: GenesysPKCEClient,
  policyId: string,
  options?: getAuthorizationPolicyAttributesOptions
): Promise<PolicyAttributeSet>;

/** Options for {@link getAuthorizationProducts}. */
export interface getAuthorizationProductsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuthorizationProducts calls the GET /api/v2/authorization/products endpoint. Get the list of enabled products
 * 
 * Gets the list of enabled products. Some example product names are: collaborateFree, collaboratePro, communicate, and engage.
 */
export declare function getAuthorizationProducts(
  client: GenesysPKCEClient,
  options?: getAuthorizationProductsOptions
): Promise<OrganizationProductEntityListing>;

/** Options for {@link getAuthorizationRole}. */
export interface getAuthorizationRoleOptions {
  /**
   * Fetch the count of users who have this role granted in at least one division. Setting this value or defaulting to 'true' can lead to slower load times or timeouts for role queries with large member counts.
   * Allowed values: true, false
   * Default: true
   */
  userCount?: boolean;
  /**
   * Which fields, if any, to expand. "unusedPermissions" returns the permissions not used for the role
   * Allowed values: unusedPermissions
   */
  expand?: ("unusedPermissions")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuthorizationRole calls the GET /api/v2/authorization/roles/{roleId} endpoint. Get a single organization role.
 * 
 * Get the organization role specified by its ID.
 */
export declare function getAuthorizationRole(
  client: GenesysPKCEClient,
  roleId: string,
  options?: getAuthorizationRoleOptions
): Promise<DomainOrganizationRole>;

/** Options for {@link getAuthorizationRoleComparedefaultRightRoleId}. */
export interface getAuthorizationRoleComparedefaultRightRoleIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuthorizationRoleComparedefaultRightRoleId calls the GET /api/v2/authorization/roles/{leftRoleId}/comparedefault/{rightRoleId} endpoint. Get an org role to default role comparison
 * 
 * Compares any organization role to a default role id and show differences
 */
export declare function getAuthorizationRoleComparedefaultRightRoleId(
  client: GenesysPKCEClient,
  leftRoleId: string,
  rightRoleId: string,
  options?: getAuthorizationRoleComparedefaultRightRoleIdOptions
): Promise<DomainOrgRoleDifference>;

/** Options for {@link getAuthorizationRoleSubjectgrants}. */
export interface getAuthorizationRoleSubjectgrantsOptions {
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
   * variable name requested by expand list
   */
  expand?: string[];
  /**
   * next page token
   */
  nextPage?: string;
  /**
   * Previous page token
   */
  previousPage?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuthorizationRoleSubjectgrants calls the GET /api/v2/authorization/roles/{roleId}/subjectgrants endpoint. Get the subjects' granted divisions in the specified role.
 * 
 * Includes the divisions for which the subject has a grant.
 */
export declare function getAuthorizationRoleSubjectgrants(
  client: GenesysPKCEClient,
  roleId: string,
  options?: getAuthorizationRoleSubjectgrantsOptions
): Promise<SubjectDivisionGrantsEntityListing>;

/**
 * getAuthorizationRoleSubjectgrantsAllPages calls the GET /api/v2/authorization/roles/{roleId}/subjectgrants endpoint for every page and returns all entities. Get the subjects' granted divisions in the specified role.
 * 
 * Includes the divisions for which the subject has a grant.
 */
export declare function getAuthorizationRoleSubjectgrantsAllPages(
  client: GenesysPKCEClient,
  roleId: string,
  options?: getAuthorizationRoleSubjectgrantsOptions
): Promise<SubjectDivisionGrants[]>;

/** Options for {@link getAuthorizationRoleUsers}. */
export interface getAuthorizationRoleUsersOptions {
  /**
   * Page size
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuthorizationRoleUsers calls the GET /api/v2/authorization/roles/{roleId}/users endpoint. Get a list of the users in a specified role.
 * 
 * Get an array of the UUIDs of the users in the specified role.
 */
export declare function getAuthorizationRoleUsers(
  client: GenesysPKCEClient,
  roleId: string,
  options?: getAuthorizationRoleUsersOptions
): Promise<UserReferenceEntityListing>;

/**
 * getAuthorizationRoleUsersAllPages calls the GET /api/v2/authorization/roles/{roleId}/users endpoint for every page and returns all entities. Get a list of the users in a specified role.
 * 
 * Get an array of the UUIDs of the users in the specified role.
 */
export declare function getAuthorizationRoleUsersAllPages(
  client: GenesysPKCEClient,
  roleId: string,
  options?: getAuthorizationRoleUsersOptions
): Promise<UserReference[]>;

/** Options for {@link getAuthorizationRoles}. */
export interface getAuthorizationRolesOptions {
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
   * variable name requested by expand list
   */
  expand?: string[];
  /**
   * next page token
   */
  nextPage?: string;
  /**
   * Previous page token
   */
  previousPage?: string;
  name?: string;
  permission?: string[];
  defaultRoleId?: string[];
  /**
   * Default: true
   */
  userCount?: boolean;
  /**
   * id
   */
  id?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuthorizationRoles calls the GET /api/v2/authorization/roles endpoint. Retrieve a list of all roles defined for the organization
 */
export declare function getAuthorizationRoles(
  client: GenesysPKCEClient,
  options?: getAuthorizationRolesOptions
): Promise<OrganizationRoleEntityListing>;

/**
 * getAuthorizationRolesAllPages calls the GET /api/v2/authorization/roles endpoint for every page and returns all entities. Retrieve a list of all roles defined for the organization
 */
export declare function getAuthorizationRolesAllPages(
  client: GenesysPKCEClient,
  options?: getAuthorizationRolesOptions
): Promise<DomainOrganizationRole[]>;

/** Options for {@link getAuthorizationRolesSettings}. */
export interface getAuthorizationRolesSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuthorizationRolesSettings calls the GET /api/v2/authorization/roles/settings endpoint. Get authorization role settings
 */
export declare function getAuthorizationRolesSettings(
  client: GenesysPKCEClient,
  options?: getAuthorizationRolesSettingsOptions
): Promise<RoleSettings>;

/** Options for {@link getAuthorizationSettings}. */
export interface getAuthorizationSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuthorizationSettings calls the GET /api/v2/authorization/settings endpoint. Get authorization settings
 */
export declare function getAuthorizationSettings(
  client: GenesysPKCEClient,
  options?: getAuthorizationSettingsOptions
): Promise<AuthorizationSettings>;

/** Options for {@link getAuthorizationSubject}. */
export interface getAuthorizationSubjectOptions {
  /**
   * Include multiple entries with the same role and division but different subjects
   * Allowed values: true, false
   * Default: false
   */
  includeDuplicates?: boolean;
  /**
   * Include full role data with permission policies for each grant
   * Allowed values: true, false
   * Default: true
   */
  includeFullRoles?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuthorizationSubject calls the GET /api/v2/authorization/subjects/{subjectId} endpoint. Returns a listing of roles and permissions for a user.
 */
export declare function getAuthorizationSubject(
  client: GenesysPKCEClient,
  subjectId: string,
  options?: getAuthorizationSubjectOptions
): Promise<AuthzSubject>;

/** Options for {@link getAuthorizationSubjectsMe}. */
export interface getAuthorizationSubjectsMeOptions {
  /**
   * Include multiple entries with the same role and division but different subjects
   * Allowed values: true, false
   * Default: false
   */
  includeDuplicates?: boolean;
  /**
   * Include full role data with permission policies for each grant
   * Allowed values: true, false
   * Default: true
   */
  includeFullRoles?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuthorizationSubjectsMe calls the GET /api/v2/authorization/subjects/me endpoint. Returns a listing of roles and permissions for the currently authenticated user.
 */
export declare function getAuthorizationSubjectsMe(
  client: GenesysPKCEClient,
  options?: getAuthorizationSubjectsMeOptions
): Promise<AuthzSubject>;

/** Options for {@link getAuthorizationSubjectsRolecounts}. */
export interface getAuthorizationSubjectsRolecountsOptions {
  /**
   * id
   */
  id?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getAuthorizationSubjectsRolecounts calls the GET /api/v2/authorization/subjects/rolecounts endpoint. Get the count of roles granted to a list of subjects
 */
export declare function getAuthorizationSubjectsRolecounts(
  client: GenesysPKCEClient,
  options?: getAuthorizationSubjectsRolecountsOptions
): Promise<Record<string, Record<string, unknown>>>;

/** Options for {@link getUserRoles}. */
export interface getUserRolesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUserRoles calls the GET /api/v2/users/{subjectId}/roles endpoint. Returns a listing of roles and permissions for a user.
 */
export declare function getUserRoles(
  client: GenesysPKCEClient,
  subjectId: string,
  options?: getUserRolesOptions
): Promise<UserAuthorization>;

/** Options for {@link patchAuthorizationRole}. */
export interface patchAuthorizationRoleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchAuthorizationRole calls the PATCH /api/v2/authorization/roles/{roleId} endpoint. Patch Organization Role for needsUpdate Field
 */
export declare function patchAuthorizationRole(
  client: GenesysPKCEClient,
  roleId: string,
  body: DomainOrganizationRole,
  options?: patchAuthorizationRoleOptions
): Promise<DomainOrganizationRole>;

/** Options for {@link patchAuthorizationSettings}. */
export interface patchAuthorizationSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchAuthorizationSettings calls the PATCH /api/v2/authorization/settings endpoint. Change authorization settings
 */
export declare function patchAuthorizationSettings(
  client: GenesysPKCEClient,
  body: AuthorizationSettings,
  options?: patchAuthorizationSettingsOptions
): Promise<AuthorizationSettings>;

/** Options for {@link postAuthorizationCustomattributesItemtype}. */
export interface postAuthorizationCustomattributesItemtypeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAuthorizationCustomattributesItemtype calls the POST /api/v2/authorization/customattributes/itemtypes/{itemType} endpoint. Add a new default search criteria for an itemType.
 */
export declare function postAuthorizationCustomattributesItemtype(
  client: GenesysPKCEClient,
  itemType: "conversation" | "transcript" | "evaluation" | "workitem",
  body: AuthzDefaultSearchRequest,
  options?: postAuthorizationCustomattributesItemtypeOptions
): Promise<AuthzDefaultSearchResponse>;

/** Options for {@link postAuthorizationDivisionObject}. */
export interface postAuthorizationDivisionObjectOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAuthorizationDivisionObject calls the POST /api/v2/authorization/divisions/{divisionId}/objects/{objectType} endpoint. Assign a list of objects to a division
 * 
 * Set the division of a specified list of objects. The objects must all be of the same type, one of:
 * CAMPAIGN, MANAGEMENTUNIT, FLOW, QUEUE, DATATABLES or USER.
 * The body of the request is a list of object IDs, which are expected to be
 * GUIDs, e.g. ["206ce31f-61ec-40ed-a8b1-be6f06303998","250a754e-f5e4-4f51-800f-a92f09d3bf8c"]
 */
export declare function postAuthorizationDivisionObject(
  client: GenesysPKCEClient,
  divisionId: string,
  objectType: string,
  body: string[],
  options?: postAuthorizationDivisionObjectOptions
): Promise<void>;

/** Options for {@link postAuthorizationDivisionRestore}. */
export interface postAuthorizationDivisionRestoreOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAuthorizationDivisionRestore calls the POST /api/v2/authorization/divisions/{divisionId}/restore endpoint. Recreate a previously deleted division.
 */
export declare function postAuthorizationDivisionRestore(
  client: GenesysPKCEClient,
  divisionId: string,
  body: AuthzDivision,
  options?: postAuthorizationDivisionRestoreOptions
): Promise<AuthzDivision>;

/** Options for {@link postAuthorizationDivisions}. */
export interface postAuthorizationDivisionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAuthorizationDivisions calls the POST /api/v2/authorization/divisions endpoint. Create a division.
 */
export declare function postAuthorizationDivisions(
  client: GenesysPKCEClient,
  body: AuthzDivision,
  options?: postAuthorizationDivisionsOptions
): Promise<AuthzDivision>;

/** Options for {@link postAuthorizationPoliciesTarget}. */
export interface postAuthorizationPoliciesTargetOptions {
  /**
   * Skip lockout check; if true, policy will not be evaluated against current context for lockout risk
   * Default: false
   */
  skipLockoutCheck?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAuthorizationPoliciesTarget calls the POST /api/v2/authorization/policies/targets/{targetName} endpoint. Add an access control policy for a specified resource target and subject
 */
export declare function postAuthorizationPoliciesTarget(
  client: GenesysPKCEClient,
  targetName: string,
  body: AuthorizationPolicy,
  options?: postAuthorizationPoliciesTargetOptions
): Promise<AuthorizationPolicy>;

/** Options for {@link postAuthorizationPoliciesTargetValidate}. */
export interface postAuthorizationPoliciesTargetValidateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAuthorizationPoliciesTargetValidate calls the POST /api/v2/authorization/policies/targets/{targetName}/validate endpoint. Validate the conditions and attributes of an access control policy for a specified resource target
 */
export declare function postAuthorizationPoliciesTargetValidate(
  client: GenesysPKCEClient,
  targetName: string,
  body: AuthorizationPolicy,
  options?: postAuthorizationPoliciesTargetValidateOptions
): Promise<ValidationErrorListing>;

/** Options for {@link postAuthorizationPolicySimulate}. */
export interface postAuthorizationPolicySimulateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAuthorizationPolicySimulate calls the POST /api/v2/authorization/policies/{policyId}/simulate endpoint. Simulate a request and evaluate the specified policy ID against the provided values
 */
export declare function postAuthorizationPolicySimulate(
  client: GenesysPKCEClient,
  policyId: string,
  body: PolicyTestPayload,
  options?: postAuthorizationPolicySimulateOptions
): Promise<PolicyTestResult>;

/** Options for {@link postAuthorizationRole}. */
export interface postAuthorizationRoleOptions {
  /**
   * what the type of the subjects are (PC_GROUP, PC_USER or PC_OAUTH_CLIENT)
   * Default: PC_USER
   */
  subjectType?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAuthorizationRole calls the POST /api/v2/authorization/roles/{roleId} endpoint. Bulk-grant subjects and divisions with an organization role.
 */
export declare function postAuthorizationRole(
  client: GenesysPKCEClient,
  roleId: string,
  body: SubjectDivisions,
  options?: postAuthorizationRoleOptions
): Promise<void>;

/** Options for {@link postAuthorizationRoleComparedefaultRightRoleId}. */
export interface postAuthorizationRoleComparedefaultRightRoleIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAuthorizationRoleComparedefaultRightRoleId calls the POST /api/v2/authorization/roles/{leftRoleId}/comparedefault/{rightRoleId} endpoint. Get an unsaved org role to default role comparison
 * 
 * Allows users to compare their existing roles in an unsaved state to its default role
 */
export declare function postAuthorizationRoleComparedefaultRightRoleId(
  client: GenesysPKCEClient,
  leftRoleId: string,
  rightRoleId: string,
  body: DomainOrganizationRole,
  options?: postAuthorizationRoleComparedefaultRightRoleIdOptions
): Promise<DomainOrgRoleDifference>;

/** Options for {@link postAuthorizationRoles}. */
export interface postAuthorizationRolesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAuthorizationRoles calls the POST /api/v2/authorization/roles endpoint. Create an organization role.
 */
export declare function postAuthorizationRoles(
  client: GenesysPKCEClient,
  body: DomainOrganizationRoleCreate,
  options?: postAuthorizationRolesOptions
): Promise<DomainOrganizationRole>;

/** Options for {@link postAuthorizationRolesDefault}. */
export interface postAuthorizationRolesDefaultOptions {
  /**
   * Restore default roles
   * Default: false
   */
  force?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAuthorizationRolesDefault calls the POST /api/v2/authorization/roles/default endpoint. Restores all default roles
 * 
 * This endpoint serves several purposes. 1. It provides the org with default roles. This is important for default roles that will be added after go-live (they can retroactively add the new default-role). Note: When not using a query param of force=true, it only adds the default roles not configured for the org; it does not overwrite roles. 2. Using the query param force=true, you can restore all default roles. Note: This does not have an effect on custom roles.
 */
export declare function postAuthorizationRolesDefault(
  client: GenesysPKCEClient,
  options?: postAuthorizationRolesDefaultOptions
): Promise<OrganizationRoleEntityListing>;

/** Options for {@link postAuthorizationSubjectBulkadd}. */
export interface postAuthorizationSubjectBulkaddOptions {
  /**
   * what the type of the subject is (PC_GROUP, PC_USER or PC_OAUTH_CLIENT)
   * Default: PC_USER
   */
  subjectType?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAuthorizationSubjectBulkadd calls the POST /api/v2/authorization/subjects/{subjectId}/bulkadd endpoint. Bulk-grant roles and divisions to a subject.
 */
export declare function postAuthorizationSubjectBulkadd(
  client: GenesysPKCEClient,
  subjectId: string,
  body: RoleDivisionGrants,
  options?: postAuthorizationSubjectBulkaddOptions
): Promise<void>;

/** Options for {@link postAuthorizationSubjectBulkremove}. */
export interface postAuthorizationSubjectBulkremoveOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAuthorizationSubjectBulkremove calls the POST /api/v2/authorization/subjects/{subjectId}/bulkremove endpoint. Bulk-remove grants from a subject.
 */
export declare function postAuthorizationSubjectBulkremove(
  client: GenesysPKCEClient,
  subjectId: string,
  body: RoleDivisionGrants,
  options?: postAuthorizationSubjectBulkremoveOptions
): Promise<void>;

/** Options for {@link postAuthorizationSubjectBulkreplace}. */
export interface postAuthorizationSubjectBulkreplaceOptions {
  /**
   * what the type of the subject is (PC_GROUP, PC_USER or PC_OAUTH_CLIENT)
   * Default: PC_USER
   */
  subjectType?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAuthorizationSubjectBulkreplace calls the POST /api/v2/authorization/subjects/{subjectId}/bulkreplace endpoint. Replace subject's roles and divisions with the exact list supplied in the request.
 * 
 * This operation will not remove grants that are inherited from group membership. It will only set the grants directly applied to the subject.
 */
export declare function postAuthorizationSubjectBulkreplace(
  client: GenesysPKCEClient,
  subjectId: string,
  body: RoleDivisionGrants,
  options?: postAuthorizationSubjectBulkreplaceOptions
): Promise<void>;

/** Options for {@link postAuthorizationSubjectDivisionRole}. */
export interface postAuthorizationSubjectDivisionRoleOptions {
  /**
   * what the type of the subject is: PC_GROUP, PC_USER or PC_OAUTH_CLIENT (note: for cross-org authorization, please use the Organization Authorization endpoints)
   * Default: PC_USER
   */
  subjectType?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAuthorizationSubjectDivisionRole calls the POST /api/v2/authorization/subjects/{subjectId}/divisions/{divisionId}/roles/{roleId} endpoint. Make a grant of a role in a division
 */
export declare function postAuthorizationSubjectDivisionRole(
  client: GenesysPKCEClient,
  subjectId: string,
  divisionId: string,
  roleId: string,
  options?: postAuthorizationSubjectDivisionRoleOptions
): Promise<void>;

/** Options for {@link postAuthorizationSubjectDivisionsQuery}. */
export interface postAuthorizationSubjectDivisionsQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postAuthorizationSubjectDivisionsQuery calls the POST /api/v2/authorization/subjects/{subjectId}/divisions/query endpoint. Gets all divisions for a particular user in an org.
 */
export declare function postAuthorizationSubjectDivisionsQuery(
  client: GenesysPKCEClient,
  subjectId: string,
  body: string[],
  options?: postAuthorizationSubjectDivisionsQueryOptions
): Promise<DomainUserDivisionsResultListing>;

/** Options for {@link putAuthorizationDivision}. */
export interface putAuthorizationDivisionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putAuthorizationDivision calls the PUT /api/v2/authorization/divisions/{divisionId} endpoint. Update a division.
 */
export declare function putAuthorizationDivision(
  client: GenesysPKCEClient,
  divisionId: string,
  body: AuthzDivision,
  options?: putAuthorizationDivisionOptions
): Promise<AuthzDivision>;

/** Options for {@link putAuthorizationPoliciesTarget}. */
export interface putAuthorizationPoliciesTargetOptions {
  /**
   * Skip lockout check; if true, policy will not be evaluated against current context for lockout risk
   * Default: false
   */
  skipLockoutCheck?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putAuthorizationPoliciesTarget calls the PUT /api/v2/authorization/policies/targets/{targetName} endpoint. Add an access control policy for a specified resource target and subject, overwriting any existing policy
 */
export declare function putAuthorizationPoliciesTarget(
  client: GenesysPKCEClient,
  targetName: string,
  body: AuthorizationPolicy,
  options?: putAuthorizationPoliciesTargetOptions
): Promise<AuthorizationPolicy>;

/** Options for {@link putAuthorizationPolicy}. */
export interface putAuthorizationPolicyOptions {
  /**
   * Skip lockout check; if true, policy will not be evaluated against current context for lockout risk
   * Default: false
   */
  skipLockoutCheck?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putAuthorizationPolicy calls the PUT /api/v2/authorization/policies/{policyId} endpoint. Update an access control policy with a given ID
 */
export declare function putAuthorizationPolicy(
  client: GenesysPKCEClient,
  policyId: string,
  body: AuthorizationPolicy,
  options?: putAuthorizationPolicyOptions
): Promise<AuthorizationPolicy>;

/** Options for {@link putAuthorizationRole}. */
export interface putAuthorizationRoleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putAuthorizationRole calls the PUT /api/v2/authorization/roles/{roleId} endpoint. Update an organization role.
 * 
 * Update
 */
export declare function putAuthorizationRole(
  client: GenesysPKCEClient,
  roleId: string,
  body: DomainOrganizationRoleUpdate,
  options?: putAuthorizationRoleOptions
): Promise<DomainOrganizationRole>;

/** Options for {@link putAuthorizationRoleUsersAdd}. */
export interface putAuthorizationRoleUsersAddOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putAuthorizationRoleUsersAdd calls the PUT /api/v2/authorization/roles/{roleId}/users/add endpoint. Sets the users for the role
 */
export declare function putAuthorizationRoleUsersAdd(
  client: GenesysPKCEClient,
  roleId: string,
  body: string[],
  options?: putAuthorizationRoleUsersAddOptions
): Promise<string[]>;

/** Options for {@link putAuthorizationRoleUsersRemove}. */
export interface putAuthorizationRoleUsersRemoveOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putAuthorizationRoleUsersRemove calls the PUT /api/v2/authorization/roles/{roleId}/users/remove endpoint. Removes the users from the role
 */
export declare function putAuthorizationRoleUsersRemove(
  client: GenesysPKCEClient,
  roleId: string,
  body: string[],
  options?: putAuthorizationRoleUsersRemoveOptions
): Promise<string[]>;

/** Options for {@link putAuthorizationRolesDefault}. */
export interface putAuthorizationRolesDefaultOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putAuthorizationRolesDefault calls the PUT /api/v2/authorization/roles/default endpoint. Restore specified default roles
 */
export declare function putAuthorizationRolesDefault(
  client: GenesysPKCEClient,
  body: DomainOrganizationRole[],
  options?: putAuthorizationRolesDefaultOptions
): Promise<OrganizationRoleEntityListing>;

/** Options for {@link putAuthorizationRolesSettings}. */
export interface putAuthorizationRolesSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putAuthorizationRolesSettings calls the PUT /api/v2/authorization/roles/settings endpoint. Change authorization role settings
 * 
 * Change role settings
 */
export declare function putAuthorizationRolesSettings(
  client: GenesysPKCEClient,
  body: RoleSettings,
  options?: putAuthorizationRolesSettingsOptions
): Promise<RoleSettings>;

/** Options for {@link putUserRoles}. */
export interface putUserRolesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putUserRoles calls the PUT /api/v2/users/{subjectId}/roles endpoint. Sets the user's roles
 */
export declare function putUserRoles(
  client: GenesysPKCEClient,
  subjectId: string,
  body: string[],
  options?: putUserRolesOptions
): Promise<UserAuthorization>;

