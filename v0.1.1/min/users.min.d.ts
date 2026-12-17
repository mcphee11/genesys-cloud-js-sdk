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

export interface Adjacents {
  directReports?: User[];
  siblings?: User[];
  superiors?: User[];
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

export interface AuthenticationExtensionsLargeBlobOutputs {
  /**
   * Whether a large blob was read or written during the ceremony.
   */
  blob?: boolean;
  /**
   * Whether large blob support was negotiated for this credential.
   */
  supported?: boolean;
}

export interface AuthenticationExtensionsPRFOutputs {
  /**
   * Whether the PRF extension was enabled for this ceremony.
   */
  enabled?: boolean;
  /**
   * PRF evaluation results keyed by input name (values are base64url-encoded octets).
   */
  results?: Record<string, string>;
}

export interface AuthenticatorAttestationResponse {
  /**
   * The attestation object containing the credential public key and attestation statement (base64url-encoded CBOR).
   */
  attestationObject: string;
  /**
   * The JSON-serialized client data passed to the authenticator (base64url-encoded).
   */
  clientDataJSON: string;
  /**
   * The transports the authenticator is believed to support.
   */
  transports?: string[];
}

export interface AuthenticatorSelection {
  /**
   * Desired authenticator attachment modality ('platform' or 'cross-platform').
   */
  authenticatorAttachment?: string;
  /**
   * Whether a resident (discoverable) credential is required. Deprecated by the WebAuthn spec in favor of residentKey.
   */
  requireResidentKey?: boolean;
  /**
   * The relying party's requirement for resident (discoverable) credentials ('discouraged', 'preferred', or 'required').
   */
  residentKey?: string;
  /**
   * The user verification requirement ('discouraged', 'preferred', or 'required').
   */
  userVerification?: string;
}

export interface AutoAnswerSetting {
  /**
   * The media type status.
   */
  enabled: boolean;
}

export interface AutoAnswerSettings {
  /**
   * Map of conversation media type enabled status.
   */
  settings: Record<string, AutoAnswerSetting>;
}

export interface BeginWebAuthnRegistrationResponse {
  /**
   * The public key credential creation options the client should pass to the WebAuthn API's navigator.credentials.create() call.
   */
  publicKey: PublicKeyCredentialCreationOptions;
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

export interface CallForwarding {
  /**
   * An ordered list of CallRoutes to be executed when CallForwarding is enabled
   */
  calls?: CallRoute[];
  /**
   * Whether or not CallForwarding is enabled
   */
  enabled?: boolean;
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
  /**
   * This property is deprecated. Please use the calls property
   */
  phoneNumber?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  user?: User;
  /**
   * The type of voicemail to use with the callForwarding configuration
   * Allowed values: PURECLOUD, LASTCALL, NONE
   */
  voicemail?: "PURECLOUD" | "LASTCALL" | "NONE";
}

export interface CallRoute {
  /**
   * A list of CallTargets to be called when the CallRoute is executed
   */
  targets?: CallTarget[];
}

export interface CallTarget {
  /**
   * The type of call
   * Allowed values: STATION, PHONENUMBER
   */
  type?: "STATION" | "PHONENUMBER";
  /**
   * The id of the station or an E.164 formatted phone number
   */
  value?: string;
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

export interface ChangeMyPasswordRequest {
  /**
   * The new password
   */
  newPassword: string;
  /**
   * Your current password
   */
  oldPassword: string;
}

export interface ChangePasswordRequest {
  /**
   * The new password
   */
  newPassword: string;
}

export interface Chat {
  jabberId?: string;
}

export interface ChatFavorite {
  /**
   * The external id of the favorite
   */
  externalId: string;
  /**
   * The guid id of the favorite
   */
  id: string;
}

export interface ChatItem {
  /**
   * The type of chat
   * Allowed values: adhoc, acd, group, oneOnOne, supervisorAssistance
   */
  chatType: "adhoc" | "acd" | "group" | "oneOnOne" | "supervisorAssistance";
  /**
   * The date the chat was closed. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateClosed?: string;
  /**
   * The date of the last message. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateLastMessage?: string;
  /**
   * The favorite entity for the chat, only appears if the chat is favorited
   */
  favorite?: ChatFavorite;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Avatar images for the chat
   */
  images?: Image[];
  name?: string;
  /**
   * If the chat is open
   */
  open: boolean;
  /**
   * The room of the chat
   */
  room?: Room;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The other 1on1 user
   */
  user?: ChatUserRef;
}

export interface ChatItemCursorListing {
  entities?: ChatItem[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface ChatPresence {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  message?: string;
  organizationPresence?: OrganizationPresence;
  outOfOffice?: OutOfOffice;
  source?: string;
  /**
   * Allowed values: Available, Away, Busy, Offline, Idle, OnQueue, Meal, Training, Meeting, Break
   */
  systemPresence?: "Available" | "Away" | "Busy" | "Offline" | "Idle" | "OnQueue" | "Meal" | "Training" | "Meeting" | "Break";
}

export interface ChatUserRef {
  id?: string;
  inactive?: boolean;
  integrations?: Contact[];
  jid?: string;
  name?: string;
  presence?: ChatPresence;
  selfUri?: string;
}

export interface ClientExtensionResults {
  /**
   * App ID extension output (legacy U2F migration).
   */
  appid?: boolean;
  /**
   * Credential properties extension output.
   */
  credProps?: CredentialPropertiesOutput;
  /**
   * HMAC secret extension output.
   */
  hmacCreateSecret?: boolean;
  /**
   * Large blob extension outputs.
   */
  largeBlob?: AuthenticationExtensionsLargeBlobOutputs;
  /**
   * Pseudo-random function (PRF) extension outputs.
   */
  prf?: AuthenticationExtensionsPRFOutputs;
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

export interface Coretype {
  /**
   * A boolean indicating if the core type's version is the current one in use by the system
   */
  current?: boolean;
  /**
   * The date the core type was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Specific to the "tag" core type, this is an array of strings naming the tag item fields of the core type subject to validation
   */
  itemValidationFields?: string[];
  /**
   * A structure denoting the system-imposed minimum and maximum string length for string-array based core types such as "tag" and "enum".  Forexample, the validationLimits for a schema field using a tag core type specify the min/max values for a minimum string length (minLength) constraint supplied by a schema author on individual tags.  Similarly, the maxLength's min/max specifies maximum string length constraint supplied by a schema author for the same field's tags.
   */
  itemValidationLimits?: ItemValidationLimits;
  name?: string;
  /**
   * The core type's built-in schema
   */
  schema?: Schema;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * An array of strings naming the fields of the core type subject to validation.  Validation constraints are specified by a schema author using the core type.
   */
  validationFields?: string[];
  /**
   * A structure denoting the system-imposed minimum and maximum string length (for text-based core types) or numeric values (for number-based) core types.  For example, the validationLimits for a text-based core type specify the min/max values for a minimum string length (minLength) constraint supplied by a schemaauthor on a text field.  Similarly, the maxLength's min/max specifies maximum string length constraint supplied by a schema author for the same field.
   */
  validationLimits?: ValidationLimits;
  /**
   * A positive integer denoting the core type's version
   */
  version?: number;
}

export interface CoretypeListing {
  entities?: Coretype[];
  selfUri?: string;
  total?: number;
}

export interface CreateUser {
  /**
   * Email addresses and phone numbers for this user
   */
  addresses?: Contact[];
  department?: string;
  /**
   * The division to which this user will belong
   */
  divisionId: string;
  /**
   * User's email and username
   */
  email: string;
  /**
   * User's full name
   */
  name: string;
  /**
   * User's password
   */
  password?: string;
  /**
   * Optional initialized state of the user. If not specified, state will be Active if invites are sent, otherwise Inactive.
   * Allowed values: active, inactive, deleted
   */
  state?: "active" | "inactive" | "deleted";
  title?: string;
}

export interface CreateVerifierRequest {
  /**
   * The hashing algorithm for the TOTP verifier.
   * Allowed values: SHA1, SHA256, SHA512
   */
  algorithm?: "SHA1" | "SHA256" | "SHA512";
  /**
   * Indicates whether this will be the default verifier.
   */
  default?: boolean;
  /**
   * The number of digits in the TOTP code. Must be between 6 and 12.
   * Minimum: 6
   * Maximum: 12
   */
  digits?: number;
  /**
   * Indicates whether this verifier will be enabled.
   */
  enabled?: boolean;
  /**
   * The name of the verifier. Maximum length is 100 characters.
   */
  name: string;
  /**
   * The time period in seconds for the TOTP code.
   */
  period?: number;
  /**
   * The size of the shared secret in bytes. Must be between 10 and 64.
   * Minimum: 10
   * Maximum: 64
   */
  secretSize?: number;
}

export interface CreateVerifierResponse {
  /**
   * Indicates whether this is the default verifier.
   */
  default?: boolean;
  /**
   * Indicates whether this verifier is enabled.
   */
  enabled?: boolean;
  /**
   * Base64-encoded PNG of the TOTP registration QR code.
   */
  encodedQuickResponseCode?: string;
  /**
   * The unique identifier of the verifier.
   */
  id?: string;
  /**
   * The key URI for TOTP authenticator app registration.
   */
  keyUri?: string;
  /**
   * The name of the verifier.
   */
  name?: string;
  /**
   * The type of verifier.
   * Allowed values: totp, webauthn
   */
  type?: "totp" | "webauthn";
}

export interface Credential {
  credentialFields?: Record<string, string>;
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
   * The type of credential.
   */
  type: CredentialType;
}

export interface CredentialDescriptor {
  /**
   * The credential identifier (base64url-encoded).
   */
  id: string;
  /**
   * Hints regarding which transports the credential supports.
   */
  transports?: string[];
  /**
   * The credential type (e.g., 'public-key').
   */
  type: string;
}

export interface CredentialParameter {
  /**
   * The COSE algorithm identifier (e.g., -7 for ES256, -257 for RS256).
   */
  alg: number;
  /**
   * The public key credential type (e.g., 'public-key').
   */
  type: string;
}

export interface CredentialPropertiesOutput {
  /**
   * Whether the credential is a resident (discoverable) credential.
   */
  rk?: boolean;
}

export interface CredentialType {
  /**
   * Order in which properties should be displayed in the UI.
   * @readonly
   */
  displayOrder?: string[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * Properties describing credentials of this type.
   * @readonly
   */
  properties?: Record<string, unknown>;
  /**
   * Properties that are required fields.
   * @readonly
   */
  required?: string[];
}

export interface DataSchema {
  /**
   * Indicates the built-in entity type to which this schema applies.
   * @readonly
   */
  appliesTo?: string[];
  /**
   * The URI of the user that created this schema.
   * @readonly
   */
  createdBy?: DomainEntityRef;
  /**
   * The date and time this schema version was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The schema's enabled/disabled status. A disabled schema cannot be assigned to any other entities, but the data on those entities from the schema still exists.
   */
  enabled?: boolean;
  /**
   * The globally unique identifier for the schema.  Only required if a schema is used for custom fields during external entity creation or updates.
   */
  id?: string;
  /**
   * A JSON schema defining the extension to the built-in entity type.
   */
  jsonSchema: JsonSchemaDocument;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The schema's version, a positive integer. Required for updates.
   */
  version: number;
}

export interface DataSchemaListing {
  entities?: DataSchema[];
  selfUri?: string;
  total?: number;
}

export interface DeleteVerifierResponse {
  /**
   * The verifier that is now the default, or null if no default verifier remains.
   */
  defaultVerifier?: Verifier;
}

/**
 * Development Activity object
 */
export interface DevelopmentActivity {
  /**
   * Module archive type
   * Allowed values: Graceful, Immediate
   */
  archivalMode?: "Graceful" | "Immediate";
  /**
   * List of users attending the activity
   */
  attendees?: UserReference[];
  /**
   * User that created activity
   * @readonly
   */
  createdBy?: UserReference;
  /**
   * Date that activity was completed. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCompleted?: string;
  /**
   * Date activity was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Due date for completion of the activity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateDue?: string;
  /**
   * Facilitator of the activity
   */
  facilitator?: UserReference;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * True if this is the latest version of assignment assigned to the user
   */
  isLatest?: boolean;
  /**
   * True if the associated module is archived
   */
  isModuleArchived?: boolean;
  /**
   * Indicates if the activity is overdue
   */
  isOverdue?: boolean;
  /**
   * True if the activity was passed
   * @readonly
   */
  isPassed?: boolean;
  /**
   * The name of the activity
   */
  name?: string;
  /**
   * The user's percentage score for this activity
   * @readonly
   */
  percentageScore?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the activity
   * Allowed values: Planned, InProgress, Completed, InvalidSchedule, NotCompleted
   */
  status?: "Planned" | "InProgress" | "Completed" | "InvalidSchedule" | "NotCompleted";
  /**
   * The type of activity
   * Allowed values: Informational, Coaching, AssessedContent, Assessment, External, Native
   */
  type?: "Informational" | "Coaching" | "AssessedContent" | "Assessment" | "External" | "Native";
}

export interface DevelopmentActivityAggregateParam {
  /**
   * The filter applied to the data. This is ANDed with the interval parameter.
   */
  filter: DevelopmentActivityAggregateQueryRequestFilter;
  /**
   * Specifies if the aggregated data is combined into a single set of metrics (groupBy is empty or not specified), or contains an element per attendeeId (groupBy is "attendeeId")
   */
  groupBy?: string[];
  /**
   * Specifies the range of due dates to be used for filtering. Milliseconds will be truncated. A maximum of 1 year can be specified in the range. End date is not inclusive. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * The list of metrics to be returned. If omitted, all metrics are returned.
   */
  metrics?: string[];
}

export interface DevelopmentActivityAggregateQueryRequestClause {
  /**
   * The list of predicates used to filter the data
   */
  predicates: DevelopmentActivityAggregateQueryRequestPredicate[];
  /**
   * The logic used to combine the predicates
   * Allowed values: And, Or
   */
  type: "And" | "Or";
}

export interface DevelopmentActivityAggregateQueryRequestFilter {
  /**
   * The list of clauses used to filter the data. Note that clauses must filter by attendeeId and a maximum of 100 user IDs are allowed
   */
  clauses: DevelopmentActivityAggregateQueryRequestClause[];
  /**
   * The logic used to combine the clauses
   * Allowed values: And, Or
   */
  type: "And" | "Or";
}

export interface DevelopmentActivityAggregateQueryRequestPredicate {
  /**
   * Each predicates specifies a dimension.
   * Allowed values: attendeeId, type, moduleId, isPassed
   */
  dimension: "attendeeId" | "type" | "moduleId" | "isPassed";
  /**
   * Corresponding value for dimensions in predicates. If the dimension is type, Valid Values: Informational (deprecated), AssessedContent (deprecated), Assessment (deprecated), Coaching, External, Native
   */
  value: string;
}

export interface DevelopmentActivityAggregateQueryResponseData {
  /**
   * Specifies the range of due dates to be used for filtering. A maximum of 1 year can be specified in the range. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval?: string;
  /**
   * The list of aggregated metrics
   */
  metrics?: DevelopmentActivityAggregateQueryResponseMetric[];
}

export interface DevelopmentActivityAggregateQueryResponseGroupedData {
  /**
   * The metrics in this group
   */
  data?: DevelopmentActivityAggregateQueryResponseData[];
  /**
   * The group values for this data
   */
  group?: Record<string, string>;
}

export interface DevelopmentActivityAggregateQueryResponseMetric {
  /**
   * The metric this applies to
   * Allowed values: nActivities, nPlannedActivities, nInProgressActivities, nCompleteActivities, nOverdueActivities, nInvalidScheduleActivities, nPassedActivities, nFailedActivities, oActivityScore, nNotCompletedActivities
   */
  metric?: "nActivities" | "nPlannedActivities" | "nInProgressActivities" | "nCompleteActivities" | "nOverdueActivities" | "nInvalidScheduleActivities" | "nPassedActivities" | "nFailedActivities" | "oActivityScore" | "nNotCompletedActivities";
  /**
   * The aggregated values for this metric
   */
  stats?: DevelopmentActivityAggregateQueryResponseStatistics;
}

export interface DevelopmentActivityAggregateQueryResponseStatistics {
  /**
   * The count for this metric
   */
  count?: number;
  /**
   * The maximum value in this metric
   */
  max?: number;
  /**
   * The minimum value in this metric
   */
  min?: number;
  /**
   * The total of the values for this metric
   */
  sum?: number;
}

export interface DevelopmentActivityAggregateResponse {
  /**
   * The results of the query
   */
  results?: DevelopmentActivityAggregateQueryResponseGroupedData[];
}

export interface DevelopmentActivityListing {
  entities?: DevelopmentActivity[];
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

export interface DomainEntityRef {
  id?: string;
  name?: string;
  selfUri?: string;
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

export interface Empty {
}

export interface Entity {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
}

export interface ExpansionCriterium {
  threshold?: number;
  /**
   * Allowed values: TIMEOUT_SECONDS
   */
  type?: "TIMEOUT_SECONDS";
}

export interface FieldConfig {
  /**
   * Allowed values: person, group, org
   */
  entityType?: "person" | "group" | "org";
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  schemaVersion?: string;
  sections?: Section[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  state?: string;
  version?: string;
}

export interface FieldConfigs {
  group?: FieldConfig;
  org?: FieldConfig;
  person?: FieldConfig;
}

export interface FieldList {
  customLabels?: boolean;
  gdpr?: boolean;
  instructionText?: string;
  key?: string;
  labelKeys?: string[];
  params?: Record<string, Record<string, unknown>>;
  repeatable?: boolean;
  required?: boolean;
  state?: string;
  type?: string;
}

export interface FinishWebAuthnRegistrationRequest {
  /**
   * The credential creation response returned by the authenticator (i.e., the result of navigator.credentials.create()).
   */
  credential: PublicKeyCredentialCreationResponse;
  /**
   * Indicates whether this should be set as the user's default verifier.
   */
  default?: boolean;
  /**
   * The user-facing name for this verifier.
   */
  name: string;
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

export interface GeolocationSettings {
  enabled?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  mapboxKey?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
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

export interface ItemValidationLimits {
  /**
   * A structure denoting the system-imposed minimum and maximum string length (for text-based core types) or numeric values (for number-based) core types.  For example, the validationLimits for a text-based core type specify the min/max values for a minimum string length (minLength) constraint supplied by a schemaauthor on a text field.  Similarly, the maxLength's min/max specifies maximum string length constraint supplied by a schema author for the same field.
   */
  maxLength: MaxLength;
  /**
   * A structure denoting the system-imposed minimum string length (for text-based core types) or numeric values (for number-based) core types.  For example, the validationLimits for a text-based core type specify the min/max values for a minimum string length (minLength) constraint supplied by a schemaauthor on a text field.  Similarly, the maxLength's min/max specifies maximum string length constraint supplied by a schema author for the same field.
   */
  minLength: MinLength;
}

export interface Items {
  pattern?: string;
  type?: string;
}

/**
 * A JSON Schema document.
 */
export interface JsonSchemaDocument {
  $schema?: string;
  additionalProperties?: Record<string, unknown>;
  description?: string;
  id?: string;
  properties?: Record<string, Record<string, unknown>>;
  required?: string[];
  title?: string;
  type?: string;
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

export interface MaxLength {
  /**
   * A non-negative integer for a text-based schema field denoting the maximum largest string the field can contain for a schema instance.
   */
  max: number;
  /**
   * A non-negative integer for a text-based schema field denoting the minimum largest length string the field can contain for a schema instance.
   */
  min: number;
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

export interface MinLength {
  /**
   * A non-negative integer for a text-based schema field denoting the maximum smallest length string the field can contain for a schema instance.
   */
  max: number;
  /**
   * A non-negative integer for a text-based schema field denoting the minimum smallest length a string field can contain for a schema instance.
   */
  min: number;
}

export interface NamedEntity {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The name of the object.
   * @readonly
   */
  name?: string;
}

export interface OAuthLastTokenIssued {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateIssued?: string;
}

export interface OrgOAuthClient {
  /**
   * The OAuth Grant/Client type supported by this client.
   * Code Authorization Grant/Client type - Preferred client type where the Client ID and Secret are required to create tokens. Used where the secret can be secured.
   * PKCE-Enabled Code Authorization grant type - Code grant type which requires PKCE challenge and verifier to create tokens. Used in public clients for increased security.
   * Implicit grant type - Client ID only is required to create tokens. Used in browser and mobile apps where the secret can not be secured.
   * SAML2-Bearer extension grant type - SAML2 assertion provider for user authentication at the token endpoint.
   * Client Credential grant type - Used to created access tokens that are tied only to the client.
   * Allowed values: CODE, TOKEN, SAML2-BEARER, PASSWORD, CLIENT-CREDENTIALS
   */
  authorizedGrantType: "CODE" | "TOKEN" | "SAML2-BEARER" | "PASSWORD" | "CLIENT-CREDENTIALS";
  /**
   * User that created this client
   */
  createdBy?: DomainEntityRef;
  /**
   * Date this client was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Date this client was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The time at which this client will be deleted. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateToDelete?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * User that last modified this client
   */
  modifiedBy?: DomainEntityRef;
  /**
   * The name of the OAuth client.
   */
  name: string;
  /**
   * The  oauth client's organization.
   * @readonly
   */
  organization?: NamedEntity;
  /**
   * Set of roles and their corresponding divisions associated with this client. Roles and divisions only apply to clients using the client_credential grant
   */
  roleDivisions?: RoleDivision[];
  /**
   * The scope requested by this client. Scopes only apply to clients not using the client_credential grant
   */
  scope?: string[];
  /**
   * The state of the OAuth client.
   * Active: The OAuth client can be used to create access tokens. This is the default state.
   * Disabled: Access tokens created by the client are invalid and new ones cannot be created.
   * Inactive: Access tokens cannot be created with this OAuth client and it will be deleted.
   * Allowed values: active, disabled, inactive
   */
  state?: "active" | "disabled" | "inactive";
}

export interface OrgUser {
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
  organization?: Organization;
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

export interface Organization {
  /**
   * The default country code for this organization. Example: 'US'
   */
  defaultCountryCode?: string;
  /**
   * The default language for this organization. Example: 'en'
   */
  defaultLanguage?: string;
  defaultSiteId?: string;
  domain?: string;
  /**
   * The state of features available for the organization.
   * @readonly
   */
  features?: Record<string, boolean>;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * Organizations Originating Platform.
   * Allowed values: GenesysCloud, PureCloud, PureEngage, PureEngageCloud, PureConnect, PureConnectCloud, Unknown
   * @readonly
   */
  productPlatform?: "GenesysCloud" | "PureCloud" | "PureEngage" | "PureEngageCloud" | "PureConnect" | "PureConnectCloud" | "Unknown";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The current state. Examples are active, inactive, deleted.
   * Allowed values: active, inactive, deleted
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * Email address where support tickets are sent to.
   */
  supportURI?: string;
  /**
   * The short name for the organization. This field is globally unique and cannot be changed.
   * @readonly
   */
  thirdPartyOrgName?: string;
  thirdPartyURI?: string;
  /**
   * The current version of the organization.
   */
  version: number;
  voicemailEnabled?: boolean;
}

export interface OrganizationPresence {
  createdBy?: User;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate?: string;
  deactivated?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The label used for the system presence in each specified language
   */
  languageLabels: Record<string, string>;
  modifiedBy?: User;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  modifiedDate?: string;
  name?: string;
  primary?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  systemPresence?: string;
}

export interface OrganizationPresenceDefinition {
  deactivated?: boolean;
  divisionId?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The label used for the definition in each specified language
   */
  languageLabels: Record<string, string>;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Allowed values: Available, Away, Busy, Offline, Idle, OnQueue, Meal, Training, Meeting, Break
   */
  systemPresence?: "Available" | "Away" | "Busy" | "Offline" | "Idle" | "OnQueue" | "Meal" | "Training" | "Meeting" | "Break";
  /**
   * The type of definition
   * Allowed values: System, User
   */
  type?: "System" | "User";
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

export interface PatchUser {
  /**
   * The value that denotes if acdAutoAnswer is set on the user
   */
  acdAutoAnswer?: boolean;
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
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

export interface PublicKeyCredentialCreationOptions {
  /**
   * The relying party's attestation conveyance preference ('none', 'indirect', 'direct', or 'enterprise').
   */
  attestation?: string;
  /**
   * Acceptable attestation statement formats, in order of preference.
   */
  attestationFormats?: string[];
  /**
   * Constraints on the type of authenticator that can be used.
   */
  authenticatorSelection?: AuthenticatorSelection;
  /**
   * Cryptographic challenge from the relying party (base64url-encoded). Must be returned to the relying party in the authenticator's response.
   */
  challenge: string;
  /**
   * Credentials that should be excluded from registration (e.g., to prevent re-registering an existing authenticator).
   */
  excludeCredentials?: CredentialDescriptor[];
  /**
   * Inputs to client-side WebAuthn extensions.
   */
  extensions?: Record<string, Record<string, unknown>>;
  /**
   * Hints about the type of authenticator the user should use (e.g., 'security-key', 'client-device', 'hybrid').
   */
  hints?: string[];
  /**
   * Public key credential parameters acceptable to the relying party, in order of preference.
   */
  pubKeyCredParams: CredentialParameter[];
  /**
   * Information about the relying party.
   */
  rp: RelyingPartyEntity;
  /**
   * Time in milliseconds the relying party is willing to wait for the registration operation to complete.
   */
  timeout?: number;
  /**
   * Information about the user being registered.
   */
  user: UserEntity;
}

export interface PublicKeyCredentialCreationResponse {
  /**
   * The authenticator attachment modality used ('platform' or 'cross-platform').
   */
  authenticatorAttachment?: string;
  /**
   * Outputs from client-side WebAuthn extensions.
   */
  clientExtensionResults?: ClientExtensionResults;
  /**
   * The credential identifier (base64url-encoded).
   */
  id: string;
  /**
   * The raw credential identifier as a binary value (base64url-encoded).
   */
  rawId: string;
  /**
   * The authenticator's attestation response.
   */
  response: AuthenticatorAttestationResponse;
  /**
   * The credential type (must be 'public-key').
   */
  type: string;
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

export interface RelyingPartyEntity {
  /**
   * The relying party identifier (typically the registrable domain).
   */
  id: string;
  /**
   * The human-readable name of the relying party.
   */
  name: string;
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

export interface RoleDivision {
  /**
   * Division associated with the given role which forms a grant
   */
  divisionId: string;
  /**
   * Role to be associated with the given division which forms a grant
   */
  roleId: string;
}

export interface Room {
  /**
   * Room's created time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Room's description
   */
  description?: string;
  /**
   * The jid of the room if adhoc, the id of the group for group rooms
   * @readonly
   */
  id?: string;
  /**
   * The jid of the room
   */
  jid?: string;
  name?: string;
  /**
   * Room's owners
   */
  owners?: UserReference[];
  /**
   * Room's size limit
   */
  participantLimit?: number;
  /**
   * Room's pinned messages
   */
  pinnedMessages?: AddressableEntityRef[];
  /**
   * The type of room
   * Allowed values: adhoc, acd, group, oneOnOne, supervisorAssistance
   */
  roomType?: "adhoc" | "acd" | "group" | "oneOnOne" | "supervisorAssistance";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Room's subject
   */
  subject?: string;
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

export interface RoutingSkill {
  /**
   * Date last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The id of the division this skill belongs to.
   */
  division?: Division;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The name of the skill.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The current state for this skill.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * Required when updating. Version must be the current version. Only the system can assign version.
   * @readonly
   */
  version?: string;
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

export interface Schema {
  /**
   * A core type's description
   * @readonly
   */
  description?: string;
  /**
   * Denotes the type and pattern of the items in an enum core type
   * @readonly
   */
  items?: Items;
  /**
   * For the "date" and "datetime" core types, denotes the regex prescribing the allowable date/datetime format
   * @readonly
   */
  pattern?: string;
  /**
   * A core type's title
   * @readonly
   */
  title?: string;
  /**
   * An array of fundamental JSON Schema primitive types on which the core type is based
   * @readonly
   */
  type?: string[];
}

export interface SchemaQuantityLimits {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The maximum number of schema field description characters allowed.
   * @readonly
   */
  maxFieldDescriptionCharacters?: number;
  /**
   * The maximum number of schema field name characters allowed.
   * @readonly
   */
  maxFieldNameCharacters?: number;
  /**
   * The maximum number of schema field title characters allowed.
   * @readonly
   */
  maxFieldTitleCharacters?: number;
  /**
   * The maximum number of schema fields allowed per organization across all of their schemas.
   * @readonly
   */
  maxNumberOfFieldsPerOrg?: number;
  /**
   * The maximum number of schema fields allowed per schema.
   * @readonly
   */
  maxNumberOfFieldsPerSchema?: number;
  /**
   * The maximum number of schema allowed per org.
   * @readonly
   */
  maxNumberOfSchemasPerOrg?: number;
  /**
   * The maximum number of schema description characters allowed.
   * @readonly
   */
  maxSchemaDescriptionCharacters?: number;
  /**
   * The maximum number of schema name characters allowed.
   * @readonly
   */
  maxSchemaNameCharacters?: number;
  /**
   * The minimum number of schema field description characters allowed.
   * @readonly
   */
  minFieldDescriptionCharacters?: number;
  /**
   * The minimum number of schema field name characters allowed.
   * @readonly
   */
  minFieldNameCharacters?: number;
  /**
   * The minimum number of schema field title characters allowed.
   * @readonly
   */
  minFieldTitleCharacters?: number;
  /**
   * The minimum number of schema description characters allowed.
   * @readonly
   */
  minSchemaDescriptionCharacters?: number;
  /**
   * The minimum number of schema name characters allowed.
   * @readonly
   */
  minSchemaNameCharacters?: number;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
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

export interface SearchSort {
  /**
   * The field in the resource that you want to sort the results by
   */
  sortBy?: string;
  /**
   * The sort order for results
   * Allowed values: ASC, DESC, SCORE
   */
  sortOrder?: "ASC" | "DESC" | "SCORE";
}

export interface Section {
  fieldList?: FieldList[];
  instructionText?: string;
  key?: string;
  state?: string;
}

export interface ServerDate {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  currentDate?: string;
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

export interface TokenInfo {
  OAuthClient?: OrgOAuthClient;
  /**
   * The Authentication Methods References (amr, RFC 8176) that produced this token. Typical values are "pwd" for a native password login, "fed" for a federated SSO sign-in, and "mfa" when a second factor was completed. Empty for tokens that were not issued through user authentication (e.g. the client credentials grant).
   * @readonly
   */
  amr?: string[];
  /**
   * The list of scopes authorized for the OAuth client
   * @readonly
   */
  authorizedScope?: string[];
  /**
   * Only present when a user is a clone of trustee user in the trustor org.
   * @readonly
   */
  clonedUser?: TokenInfoClonedUser;
  /**
   * Date/Time when token is due to expire. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateTokenIdles?: string;
  /**
   * The token's home organization
   * @readonly
   */
  homeOrganization?: NamedEntity;
  /**
   * The current organization
   * @readonly
   */
  organization?: NamedEntity;
}

export interface TokenInfoClonedUser {
  /**
   * User id of the original native user
   * @readonly
   */
  id?: string;
  /**
   * Organization of the original native user
   * @readonly
   */
  organization?: Entity;
}

export interface TrusteeAuthorization {
  /**
   * Permissions that the trustee user has in the trustor organization
   * @readonly
   */
  permissions?: string[];
}

export interface Trustor {
  /**
   * Authorization for the trustee user has in this trustor organization
   * @readonly
   */
  authorization?: TrusteeAuthorization;
  /**
   * User that created trust.
   * @readonly
   */
  createdBy?: OrgUser;
  /**
   * Date Trust was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * If disabled no trustee user will have access, even if they were previously added.
   */
  enabled: boolean;
  /**
   * Organization Id for this trust.
   * @readonly
   */
  id?: string;
  /**
   * Organization associated with this trust.
   * @readonly
   */
  organization?: Organization;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface TrustorEntityListing {
  entities?: Trustor[];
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

export interface UpdateUser {
  /**
   * The value that denotes if acdAutoAnswer is set on the user
   */
  acdAutoAnswer?: boolean;
  /**
   * Email address, phone number, and/or extension for this user. One entry is allowed per media type. The PRIMARY email address cannot be changed through this field; submitting a modified value for the PRIMARY entry returns a 400 error.
   */
  addresses?: Contact[];
  biography?: Biography;
  certifications?: string[];
  chat?: Chat;
  department?: string;
  email?: string;
  employerInfo?: EmployerInfo;
  /**
   * The groups the user is a member of
   */
  groups?: Group[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  images?: Image[];
  /**
   * The user placement at each site location.
   */
  locations?: Location[];
  manager?: string;
  name?: string;
  /**
   * Preferred full name of agent
   */
  preferredName?: string;
  /**
   * The address(s) used for primary contact. Updates to the corresponding address in the addresses list will be reflected here.
   * @readonly
   */
  primaryContactInfo?: Contact[];
  /**
   * Profile skills possessed by the user
   */
  profileSkills?: string[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The state of the user. This property can be used to restore a deleted user or transition between active and inactive. If specified, it is the only modifiable field.
   * Allowed values: active, inactive, deleted
   */
  state?: "active" | "inactive" | "deleted";
  title?: string;
  /**
   * This value is ignored; the username cannot be changed through this endpoint.
   */
  username?: string;
  /**
   * This value should be the current version of the user. The current version can be obtained with a GET on the user before doing a PATCH.
   */
  version: number;
}

export interface UpdateVerifierRequest {
  /**
   * The WebAuthn credential associated with this verifier.
   */
  credential?: Credential;
  /**
   * Indicates whether this will be the default verifier.
   */
  default?: boolean;
  /**
   * Indicates whether this verifier will be enabled.
   */
  enabled?: boolean;
  /**
   * The name of the verifier. Maximum length is 100 characters.
   */
  name: string;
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

export interface UserCursorEntityListing {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  entities?: User[];
  /**
   * URI to next page of users
   */
  nextUri?: string;
  /**
   * Number of users in response
   */
  results?: number;
  /**
   * URI of current page of users
   */
  selfUri?: string;
}

export interface UserCustomAttributes {
  /**
   * The map of attribute values.
   */
  attributes: Record<string, Record<string, unknown>>;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * The schema that dictates which attributes can be included.
   */
  schema?: DataSchema;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The user's Id which the attributes are being assigned to.
   */
  userId?: string;
}

export interface UserCustomAttributesUpdateRequest {
  /**
   * The map of attribute values.
   */
  attributes: Record<string, Record<string, unknown>>;
  /**
   * The id of the schema that dictates which attributes can be included.
   */
  schemaId?: string;
  /**
   * The version of the schema.
   */
  schemaVersion?: number;
}

export interface UserEntity {
  /**
   * A human-friendly display name for the account.
   */
  displayName: string;
  /**
   * The user handle for the account being registered (base64url-encoded binary).
   */
  id: string;
  /**
   * A human-palatable identifier for the account (e.g., username or email).
   */
  name: string;
}

export interface UserEntityListing {
  entities?: User[];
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

export interface UserExpands {
  /**
   * Roles and permissions assigned to the user
   * @readonly
   */
  authorization?: UserAuthorization;
  /**
   * Summary of conversion statistics for conversation types.
   * @readonly
   */
  conversationSummary?: UserConversationSummary;
  /**
   * Current geolocation position
   * @readonly
   */
  geolocation?: Geolocation;
  /**
   * Active 3rd party presence
   * @readonly
   */
  integrationPresence?: UserPresence;
  /**
   * Determine if out of office is enabled
   * @readonly
   */
  outOfOffice?: OutOfOffice;
  /**
   * Active presence
   * @readonly
   */
  presence?: UserPresence;
  /**
   * ACD routing status
   * @readonly
   */
  routingStatus?: RoutingStatus;
  /**
   * Effective, default, and last station information
   * @readonly
   */
  station?: UserStations;
}

/**
 * Defines a link between an External Identifier and Authority pair to a Entity Type and Entity Identifier pair. Represents the two way, one to one mapping of an External Authority or System of Record's identifier to a PureCloud entity. e.g. (ExternalId='05001',Authority='XyzCRM') to (entityType=user,entityId='8eb03b33-3acb-4bc1-a244-50b9b9f19495')
 */
export interface UserExternalIdentifier {
  /**
   * Authority or System of Record which owns the External Identifier
   */
  authorityName: string;
  /**
   * External Key
   */
  externalKey: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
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

export interface UserLanguageEntityListing {
  entities?: UserRoutingLanguage[];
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

export interface UserMe {
  /**
   * acd auto answer
   */
  acdAutoAnswer?: boolean;
  /**
   * Email addresses and phone numbers for this user
   */
  addresses?: Contact[];
  /**
   * The first 50 superiors, direct reports, and siblings of this user. Mutually exclusive with superiors and direct reports expands.
   * @readonly
   */
  adjacents?: Adjacents;
  /**
   * Roles and permissions assigned to the user
   * @readonly
   */
  authorization?: UserAuthorization;
  /**
   * Auto answer settings for this user
   * @readonly
   */
  autoAnswerSettings?: AutoAnswerSettings;
  biography?: Biography;
  certifications?: string[];
  chat?: Chat;
  /**
   * Summary of conversion statistics for conversation types.
   * @readonly
   */
  conversationSummary?: UserConversationSummary;
  /**
   * The PureCloud system date time.
   * @readonly
   */
  date?: ServerDate;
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
   * The first 50 direct reports to this user.
   * @readonly
   */
  directReports?: User[];
  /**
   * The division to which this entity belongs.
   */
  division?: Division;
  /**
   * The presence definitions that the user has access to
   * @readonly
   */
  divisionedPresenceDefinitions?: OrganizationPresenceDefinition[];
  email?: string;
  employerInfo?: EmployerInfo;
  /**
   * The first 50 favorited users.
   * @readonly
   */
  favorites?: User[];
  /**
   * The field config for all entities types of user's organization
   * @readonly
   */
  fieldConfigs?: FieldConfigs;
  /**
   * Current geolocation position
   * @readonly
   */
  geolocation?: Geolocation;
  /**
   * Geolocation settings for user's organization.
   * @readonly
   */
  geolocationSettings?: GeolocationSettings;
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
   * The first 100 site locations for user's organization
   * @readonly
   */
  locationDefinitions?: LocationDefinition[];
  /**
   * The user placement at each site location.
   * @readonly
   */
  locations?: Location[];
  manager?: User;
  name?: string;
  /**
   * The first 100 organization roles, with applicable permission policies, for user's organization.
   * @readonly
   */
  orgAuthorization?: DomainOrganizationRole[];
  /**
   * Products enabled in this organization
   * @readonly
   */
  orgProducts?: DomainOrganizationProduct[];
  /**
   * Organization details for this user.
   * @readonly
   */
  organization?: Organization;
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
   * The first 100 non-divisioned presence definitions for user's organization.
   * @readonly
   */
  presenceDefinitions?: OrganizationPresence[];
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
   * The first 50 routing skills for user's organizations
   * @readonly
   */
  routingSkills?: RoutingSkill[];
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
   * The first 50 superiors of this user.
   * @readonly
   */
  superiors?: User[];
  /**
   * The team the user is a member of
   * @readonly
   */
  team?: Team;
  title?: string;
  /**
   * Information about the current token
   * @readonly
   */
  token?: TokenInfo;
  /**
   * Organizations having this user as a trustee
   * @readonly
   */
  trustors?: Trustor[];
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

export interface UserProfile {
  /**
   * Datetime of the last modification. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * User information expansions
   * @readonly
   */
  expands?: UserExpands;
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
   * The state of the user resource
   * Allowed values: active, inactive, deleted
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * The version of the group resource
   */
  version: number;
}

export interface UserProfileEntityListing {
  entities?: UserProfile[];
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
 * Represents an organization language assigned to a user. When assigning to a user specify the organization langauge id as the id.
 */
export interface UserRoutingLanguagePost {
  /**
   * The id of the existing routing language to add to the user
   */
  id: string;
  /**
   * URI to the organization language used by this user language.
   * @readonly
   */
  languageUri?: string;
  /**
   * Proficiency is a rating from 0.0 to 5.0 on how competent an agent is for a particular language. It is used when a queue is set to "Best available language" mode to allow acd interactions to target agents with higher proficiency ratings.
   */
  proficiency: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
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

/**
 * Represents an organization skill assigned to a user. When assigning to a user specify the organization skill id as the id.
 */
export interface UserRoutingSkillPost {
  /**
   * The id of the existing routing skill to add to the user
   */
  id: string;
  /**
   * Proficiency is a rating from 0.0 to 5.0 on how competent an agent is for a particular skill. It is used when a queue is set to "Best available skills" mode to allow acd interactions to target agents with higher proficiency ratings.
   */
  proficiency: number;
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
}

export interface UserSearchCriteria {
  /**
   * Set date format for criteria values when using date range search type.  Supports Java date format syntax, example yyyy-MM-dd'T'HH:mm:ss.SSSX.
   */
  dateFormat?: string;
  /**
   * The end value of the range. This field is used for range search types.
   */
  endValue?: string;
  /**
   * Field names to search against
   */
  fields?: string[];
  /**
   * Groups multiple conditions
   */
  group?: UserSearchCriteria[];
  /**
   * How to apply this search criteria against other criteria
   * Allowed values: AND, OR, NOT
   */
  operator?: "AND" | "OR" | "NOT";
  /**
   * The start value of the range. This field is used for range search types.
   */
  startValue?: string;
  /**
   * Search Type
   * Allowed values: EXACT, STARTS_WITH, CONTAINS, REGEX, TERM, TERMS, REQUIRED_FIELDS, MATCH_ALL, QUERY_STRING, RANGE, LESS_THAN, LESS_THAN_EQUAL_TO, GREATER_THAN, GREATER_THAN_EQUAL_TO
   */
  type: string;
  /**
   * A value for the search to match against
   */
  value?: string;
  /**
   * A list of values for the search to match against
   */
  values?: string[];
}

export interface UserSearchRequest {
  /**
   * This property only applies to api/v2/user/search; when set to true add additional search criteria to filter users by: directory:user:view
   */
  enforcePermissions?: boolean;
  /**
   * Provides more details about a specified resource
   */
  expand?: string[];
  /**
   * Gets an integration presence for users instead of their defaults. This parameter will only be used when presence is provided as an "expand". When using this parameter the maximum number of users that can be returned is 100.
   * Allowed values: MicrosoftTeams, ZoomPhone, EightByEight, RingCentral
   */
  integrationPresenceSource?: "MicrosoftTeams" | "ZoomPhone" | "EightByEight" | "RingCentral";
  /**
   * The page of resources you want to retrieve
   */
  pageNumber?: number;
  /**
   * The number of results per page
   */
  pageSize?: number;
  query?: UserSearchCriteria[];
  /**
   * Multi-value sort order, list of multiple sort values
   */
  sort?: SearchSort[];
  /**
   * The field in the resource that you want to sort the results by
   */
  sortBy?: string;
  /**
   * The sort order for results
   * Allowed values: ASC, DESC, SCORE
   */
  sortOrder?: "ASC" | "DESC" | "SCORE";
}

export interface UserSkillEntityListing {
  entities?: UserRoutingSkill[];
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

export interface UserState {
  /**
   * User's current state.
   * Allowed values: active, inactive, deleted
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * Date that the state was last changed. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  stateChangeDate?: string;
  /**
   * Reason for a change in the user's state.
   * Allowed values: Voluntary, Seasonal, Leave, Performance, Conduct, Unknown
   */
  stateChangeReason?: "Voluntary" | "Seasonal" | "Leave" | "Performance" | "Conduct" | "Unknown";
  /**
   * Version of this user.
   */
  version?: number;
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

export interface UsersSearchResponse {
  /**
   * Q64 value for the current page of results
   */
  currentPage?: string;
  /**
   * Q64 value for the next page of results
   */
  nextPage?: string;
  /**
   * The total number of pages
   */
  pageCount: number;
  /**
   * The current page number
   */
  pageNumber: number;
  /**
   * The current page size
   */
  pageSize: number;
  /**
   * Q64 value for the previous page of results
   */
  previousPage?: string;
  /**
   * Search results
   */
  results: User[];
  /**
   * The total number of results found
   */
  total: number;
  /**
   * Resource types the search was performed against
   */
  types: string[];
}

export interface ValidateVerifierRequest {
  /**
   * Whether to enable the verifier upon successful validation.
   */
  enable?: boolean;
  /**
   * The verification token to validate against the verifier.
   */
  token: string;
}

export interface ValidationLimits {
  maxItems?: MaxLength;
  maxLength?: MaxLength;
  maximum?: MaxLength;
  minItems?: MinLength;
  minLength?: MinLength;
  minimum?: MinLength;
}

export interface Verifier {
  /**
   * The WebAuthn credential associated with this verifier.
   */
  credential?: Credential;
  /**
   * Indicates whether this is the default verifier.
   */
  default?: boolean;
  /**
   * Indicates whether this verifier is enabled.
   */
  enabled?: boolean;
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
   * The type of verifier.
   * Allowed values: totp, webauthn
   */
  type?: "totp" | "webauthn";
}

export interface VerifierEntityListing {
  entities?: Verifier[];
  selfUri?: string;
  total?: number;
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

/** Options for {@link deleteUser}. */
export interface deleteUserOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteUser calls the DELETE /api/v2/users/{userId} endpoint. Delete user
 */
export declare function deleteUser(
  client: GenesysPKCEClient,
  userId: string,
  options?: deleteUserOptions
): Promise<Empty>;

/** Options for {@link deleteUserCustomattribute}. */
export interface deleteUserCustomattributeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteUserCustomattribute calls the DELETE /api/v2/users/{userId}/customattributes/{schemaId} endpoint. Delete a custom attributes record.
 */
export declare function deleteUserCustomattribute(
  client: GenesysPKCEClient,
  userId: string,
  schemaId: string,
  options?: deleteUserCustomattributeOptions
): Promise<void>;

/** Options for {@link deleteUserExternalidAuthorityNameExternalKey}. */
export interface deleteUserExternalidAuthorityNameExternalKeyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteUserExternalidAuthorityNameExternalKey calls the DELETE /api/v2/users/{userId}/externalid/{authorityName}/{externalKey} endpoint. Delete the external identifier for user.
 */
export declare function deleteUserExternalidAuthorityNameExternalKey(
  client: GenesysPKCEClient,
  userId: string,
  authorityName: string,
  externalKey: string,
  options?: deleteUserExternalidAuthorityNameExternalKeyOptions
): Promise<void>;

/** Options for {@link deleteUserRoutinglanguage}. */
export interface deleteUserRoutinglanguageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteUserRoutinglanguage calls the DELETE /api/v2/users/{userId}/routinglanguages/{languageId} endpoint. Remove a routing language from a user
 */
export declare function deleteUserRoutinglanguage(
  client: GenesysPKCEClient,
  userId: string,
  languageId: string,
  options?: deleteUserRoutinglanguageOptions
): Promise<void>;

/** Options for {@link deleteUserRoutingskill}. */
export interface deleteUserRoutingskillOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteUserRoutingskill calls the DELETE /api/v2/users/{userId}/routingskills/{skillId} endpoint. Remove a routing skill from a user
 */
export declare function deleteUserRoutingskill(
  client: GenesysPKCEClient,
  userId: string,
  skillId: string,
  options?: deleteUserRoutingskillOptions
): Promise<void>;

/** Options for {@link deleteUserStationAssociatedstation}. */
export interface deleteUserStationAssociatedstationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteUserStationAssociatedstation calls the DELETE /api/v2/users/{userId}/station/associatedstation endpoint. Clear associated station
 */
export declare function deleteUserStationAssociatedstation(
  client: GenesysPKCEClient,
  userId: string,
  options?: deleteUserStationAssociatedstationOptions
): Promise<void>;

/** Options for {@link deleteUserStationDefaultstation}. */
export interface deleteUserStationDefaultstationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteUserStationDefaultstation calls the DELETE /api/v2/users/{userId}/station/defaultstation endpoint. Clear default station
 */
export declare function deleteUserStationDefaultstation(
  client: GenesysPKCEClient,
  userId: string,
  options?: deleteUserStationDefaultstationOptions
): Promise<void>;

/** Options for {@link deleteUserVerifier}. */
export interface deleteUserVerifierOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteUserVerifier calls the DELETE /api/v2/users/{userId}/verifiers/{verifierId} endpoint. Delete a verifier
 */
export declare function deleteUserVerifier(
  client: GenesysPKCEClient,
  userId: string,
  verifierId: string,
  options?: deleteUserVerifierOptions
): Promise<void>;

/** Options for {@link deleteUsersCustomattributesSchema}. */
export interface deleteUsersCustomattributesSchemaOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteUsersCustomattributesSchema calls the DELETE /api/v2/users/customattributes/schemas/{schemaId} endpoint. Delete a schema
 */
export declare function deleteUsersCustomattributesSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: deleteUsersCustomattributesSchemaOptions
): Promise<void>;

/** Options for {@link deleteUsersMeVerifier}. */
export interface deleteUsersMeVerifierOptions {
  /**
   * The ID of an enabled verifier to make the default after deleting the current default
   */
  replacementDefaultVerifierId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteUsersMeVerifier calls the DELETE /api/v2/users/me/verifiers/{verifierId} endpoint. Delete a verifier
 */
export declare function deleteUsersMeVerifier(
  client: GenesysPKCEClient,
  verifierId: string,
  options?: deleteUsersMeVerifierOptions
): Promise<DeleteVerifierResponse>;

/** Options for {@link deleteUsersStationsMeAssociatedstation}. */
export interface deleteUsersStationsMeAssociatedstationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteUsersStationsMeAssociatedstation calls the DELETE /api/v2/users/stations/me/associatedstation endpoint. Clear self associated station
 */
export declare function deleteUsersStationsMeAssociatedstation(
  client: GenesysPKCEClient,
  options?: deleteUsersStationsMeAssociatedstationOptions
): Promise<void>;

/** Options for {@link getFieldconfig}. */
export interface getFieldconfigOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getFieldconfig calls the GET /api/v2/fieldconfig endpoint. Fetch field config for an entity type
 * @deprecated
 */
export declare function getFieldconfig(
  client: GenesysPKCEClient,
  type: "person" | "group" | "org",
  options?: getFieldconfigOptions
): Promise<FieldConfig>;

/** Options for {@link getProfilesUsers}. */
export interface getProfilesUsersOptions {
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
   * id
   */
  id?: string[];
  /**
   * jid
   */
  jid?: string[];
  /**
   * Ascending or descending sort order
   * Allowed values: ascending, descending
   * Default: ASC
   */
  sortOrder?: "ascending" | "descending";
  /**
   * Which fields, if any, to expand
   * Allowed values: routingStatus, presence, integrationPresence, conversationSummary, outOfOffice, geolocation, station, authorization
   */
  expand?: ("routingStatus" | "presence" | "integrationPresence" | "conversationSummary" | "outOfOffice" | "geolocation" | "station" | "authorization")[];
  /**
   * Gets an integration presence for users instead of their defaults. This parameter will only be used when presence is provided as an "expand".
   * Allowed values: MicrosoftTeams, ZoomPhone, EightByEight, RingCentral
   */
  integrationPresenceSource?: "MicrosoftTeams" | "ZoomPhone" | "EightByEight" | "RingCentral";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getProfilesUsers calls the GET /api/v2/profiles/users endpoint. Get a user profile listing
 * 
 * This api is deprecated. User /api/v2/users
 * @deprecated
 */
export declare function getProfilesUsers(
  client: GenesysPKCEClient,
  options?: getProfilesUsersOptions
): Promise<UserProfileEntityListing>;

/**
 * getProfilesUsersAllPages calls the GET /api/v2/profiles/users endpoint for every page and returns all entities. Get a user profile listing
 * 
 * This api is deprecated. User /api/v2/users
 * @deprecated
 */
export declare function getProfilesUsersAllPages(
  client: GenesysPKCEClient,
  options?: getProfilesUsersOptions
): Promise<UserProfile[]>;

/** Options for {@link getUser}. */
export interface getUserOptions {
  /**
   * Which fields, if any, to expand. Note, expand parameters are resolved with a best effort approach and not guaranteed to be returned. If requested expand information is absolutely required, it's recommended to use specific API requests instead.
   * Allowed values: routingStatus, presence, integrationPresence, conversationSummary, outOfOffice, geolocation, station, authorization, lasttokenissued, authorization.unusedRoles, team, workPlanBidRanks, externalContactsSettings, groups, customAttributes, profileSkills, certifications, locations, skills, languages, languagePreference, employerInfo, biography, dateLastLogin, dateWelcomeSent
   */
  expand?: string[];
  /**
   * Gets an integration presence for a user instead of their default.
   * Allowed values: MicrosoftTeams, ZoomPhone, EightByEight, RingCentral
   */
  integrationPresenceSource?: "MicrosoftTeams" | "ZoomPhone" | "EightByEight" | "RingCentral";
  /**
   * Gets custom user attribute values for given schemas set for user. This parameter will only be used when customAttributes is provided as an "expand". The maximum number of schemaIds that can be requested is 100
   */
  userCustomAttributeSchemaIds?: string[];
  /**
   * Search for a user with this state
   * Allowed values: active, deleted
   * Default: active
   */
  state?: "active" | "deleted";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUser calls the GET /api/v2/users/{userId} endpoint. Get user.
 */
export declare function getUser(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserOptions
): Promise<User>;

/** Options for {@link getUserAdjacents}. */
export interface getUserAdjacentsOptions {
  /**
   * Which fields, if any, to expand
   * Allowed values: routingStatus, presence, integrationPresence, conversationSummary, outOfOffice, geolocation, station, authorization, lasttokenissued, authorization.unusedRoles, team, workPlanBidRanks, externalContactsSettings, groups, customAttributes, profileSkills, certifications, locations, skills, languages, languagePreference, employerInfo, biography, dateLastLogin, dateWelcomeSent
   */
  expand?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUserAdjacents calls the GET /api/v2/users/{userId}/adjacents endpoint. Get adjacents
 */
export declare function getUserAdjacents(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserAdjacentsOptions
): Promise<Adjacents>;

/** Options for {@link getUserCallforwarding}. */
export interface getUserCallforwardingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUserCallforwarding calls the GET /api/v2/users/{userId}/callforwarding endpoint. Get a user's CallForwarding
 */
export declare function getUserCallforwarding(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserCallforwardingOptions
): Promise<CallForwarding>;

/** Options for {@link getUserCustomattribute}. */
export interface getUserCustomattributeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUserCustomattribute calls the GET /api/v2/users/{userId}/customattributes/{schemaId} endpoint. Get custom attributes by schema id
 */
export declare function getUserCustomattribute(
  client: GenesysPKCEClient,
  userId: string,
  schemaId: string,
  options?: getUserCustomattributeOptions
): Promise<UserCustomAttributes>;

/** Options for {@link getUserCustomattributesBulk}. */
export interface getUserCustomattributesBulkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUserCustomattributesBulk calls the GET /api/v2/users/{userId}/customattributes/bulk endpoint. Get multiple custom attributes records by schema ids
 */
export declare function getUserCustomattributesBulk(
  client: GenesysPKCEClient,
  userId: string,
  schemaIds: string[],
  options?: getUserCustomattributesBulkOptions
): Promise<Record<string, unknown>[]>;

/** Options for {@link getUserDirectreports}. */
export interface getUserDirectreportsOptions {
  /**
   * Which fields, if any, to expand
   * Allowed values: routingStatus, presence, integrationPresence, conversationSummary, outOfOffice, geolocation, station, authorization, lasttokenissued, authorization.unusedRoles, team, workPlanBidRanks, externalContactsSettings, groups, customAttributes, profileSkills, certifications, locations, skills, languages, languagePreference, employerInfo, biography, dateLastLogin, dateWelcomeSent
   */
  expand?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUserDirectreports calls the GET /api/v2/users/{userId}/directreports endpoint. Get direct reports
 */
export declare function getUserDirectreports(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserDirectreportsOptions
): Promise<User[]>;

/** Options for {@link getUserExternalid}. */
export interface getUserExternalidOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUserExternalid calls the GET /api/v2/users/{userId}/externalid endpoint. Get the external identifiers for a user.
 */
export declare function getUserExternalid(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserExternalidOptions
): Promise<UserExternalIdentifier[]>;

/** Options for {@link getUserExternalidAuthorityName}. */
export interface getUserExternalidAuthorityNameOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUserExternalidAuthorityName calls the GET /api/v2/users/{userId}/externalid/{authorityName} endpoint. Get the external identifier of user for an authority.
 * 
 * Authority name and external key are case sensitive.
 */
export declare function getUserExternalidAuthorityName(
  client: GenesysPKCEClient,
  userId: string,
  authorityName: string,
  options?: getUserExternalidAuthorityNameOptions
): Promise<UserExternalIdentifier>;

/** Options for {@link getUserFavorites}. */
export interface getUserFavoritesOptions {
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
   * Sort order
   * Default: ASC
   */
  sortOrder?: string;
  /**
   * Which fields, if any, to expand
   * Allowed values: routingStatus, presence, integrationPresence, conversationSummary, outOfOffice, geolocation, station, authorization, lasttokenissued, authorization.unusedRoles, team, workPlanBidRanks, externalContactsSettings, groups, customAttributes, profileSkills, certifications, locations, skills, languages, languagePreference, employerInfo, biography, dateLastLogin, dateWelcomeSent
   */
  expand?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUserFavorites calls the GET /api/v2/users/{userId}/favorites endpoint. Deprecated; will be revived with new contract
 * @deprecated
 */
export declare function getUserFavorites(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserFavoritesOptions
): Promise<UserEntityListing>;

/**
 * getUserFavoritesAllPages calls the GET /api/v2/users/{userId}/favorites endpoint for every page and returns all entities. Deprecated; will be revived with new contract
 * @deprecated
 */
export declare function getUserFavoritesAllPages(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserFavoritesOptions
): Promise<User[]>;

/** Options for {@link getUserOutofoffice}. */
export interface getUserOutofofficeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUserOutofoffice calls the GET /api/v2/users/{userId}/outofoffice endpoint. Get a OutOfOffice
 */
export declare function getUserOutofoffice(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserOutofofficeOptions
): Promise<OutOfOffice>;

/** Options for {@link getUserProfile}. */
export interface getUserProfileOptions {
  /**
   * Which fields, if any, to expand
   * Allowed values: routingStatus, presence, integrationPresence, conversationSummary, outOfOffice, geolocation, station, authorization, lasttokenissued, authorization.unusedRoles, team, workPlanBidRanks, externalContactsSettings, groups, customAttributes
   */
  expand?: string[];
  /**
   * Gets an integration presence for a user instead of their default.
   * Allowed values: MicrosoftTeams, ZoomPhone, EightByEight, RingCentral
   */
  integrationPresenceSource?: "MicrosoftTeams" | "ZoomPhone" | "EightByEight" | "RingCentral";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUserProfile calls the GET /api/v2/users/{userId}/profile endpoint. Get user profile
 * 
 * This api has been deprecated. Use api/v2/users instead
 * @deprecated
 */
export declare function getUserProfile(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserProfileOptions
): Promise<UserProfile>;

/** Options for {@link getUserProfileskills}. */
export interface getUserProfileskillsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUserProfileskills calls the GET /api/v2/users/{userId}/profileskills endpoint. List profile skills for a user
 */
export declare function getUserProfileskills(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserProfileskillsOptions
): Promise<string[]>;

/** Options for {@link getUserRoutinglanguages}. */
export interface getUserRoutinglanguagesOptions {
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
   * Ascending or descending sort order
   * Allowed values: ascending, descending
   * Default: ASC
   */
  sortOrder?: "ascending" | "descending";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUserRoutinglanguages calls the GET /api/v2/users/{userId}/routinglanguages endpoint. List routing languages assigned to a user
 */
export declare function getUserRoutinglanguages(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserRoutinglanguagesOptions
): Promise<UserLanguageEntityListing>;

/**
 * getUserRoutinglanguagesAllPages calls the GET /api/v2/users/{userId}/routinglanguages endpoint for every page and returns all entities. List routing languages assigned to a user
 */
export declare function getUserRoutinglanguagesAllPages(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserRoutinglanguagesOptions
): Promise<UserRoutingLanguage[]>;

/** Options for {@link getUserRoutingskills}. */
export interface getUserRoutingskillsOptions {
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
   * Ascending or descending sort order
   * Allowed values: ascending, descending
   * Default: ASC
   */
  sortOrder?: "ascending" | "descending";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUserRoutingskills calls the GET /api/v2/users/{userId}/routingskills endpoint. List routing skills assigned to a user
 */
export declare function getUserRoutingskills(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserRoutingskillsOptions
): Promise<UserSkillEntityListing>;

/**
 * getUserRoutingskillsAllPages calls the GET /api/v2/users/{userId}/routingskills endpoint for every page and returns all entities. List routing skills assigned to a user
 */
export declare function getUserRoutingskillsAllPages(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserRoutingskillsOptions
): Promise<UserRoutingSkill[]>;

/** Options for {@link getUserRoutingstatus}. */
export interface getUserRoutingstatusOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUserRoutingstatus calls the GET /api/v2/users/{userId}/routingstatus endpoint. Fetch the routing status of a user
 */
export declare function getUserRoutingstatus(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserRoutingstatusOptions
): Promise<RoutingStatus>;

/** Options for {@link getUserState}. */
export interface getUserStateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUserState calls the GET /api/v2/users/{userId}/state endpoint. Get user state information.
 */
export declare function getUserState(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserStateOptions
): Promise<UserState>;

/** Options for {@link getUserStation}. */
export interface getUserStationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUserStation calls the GET /api/v2/users/{userId}/station endpoint. Get station information for user
 */
export declare function getUserStation(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserStationOptions
): Promise<UserStations>;

/** Options for {@link getUserSuperiors}. */
export interface getUserSuperiorsOptions {
  /**
   * Which fields, if any, to expand
   * Allowed values: routingStatus, presence, integrationPresence, conversationSummary, outOfOffice, geolocation, station, authorization, lasttokenissued, authorization.unusedRoles, team, workPlanBidRanks, externalContactsSettings, groups, customAttributes, profileSkills, certifications, locations, skills, languages, languagePreference, employerInfo, biography, dateLastLogin, dateWelcomeSent
   */
  expand?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUserSuperiors calls the GET /api/v2/users/{userId}/superiors endpoint. Get superiors
 */
export declare function getUserSuperiors(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserSuperiorsOptions
): Promise<User[]>;

/** Options for {@link getUserTrustors}. */
export interface getUserTrustorsOptions {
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
 * getUserTrustors calls the GET /api/v2/users/{userId}/trustors endpoint. List the organizations that have authorized/trusted the user.
 */
export declare function getUserTrustors(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserTrustorsOptions
): Promise<TrustorEntityListing>;

/**
 * getUserTrustorsAllPages calls the GET /api/v2/users/{userId}/trustors endpoint for every page and returns all entities. List the organizations that have authorized/trusted the user.
 */
export declare function getUserTrustorsAllPages(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserTrustorsOptions
): Promise<Trustor[]>;

/** Options for {@link getUserVerifier}. */
export interface getUserVerifierOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUserVerifier calls the GET /api/v2/users/{userId}/verifiers/{verifierId} endpoint. Get a verifier
 */
export declare function getUserVerifier(
  client: GenesysPKCEClient,
  userId: string,
  verifierId: string,
  options?: getUserVerifierOptions
): Promise<Verifier>;

/** Options for {@link getUserVerifiers}. */
export interface getUserVerifiersOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUserVerifiers calls the GET /api/v2/users/{userId}/verifiers endpoint. Get a list of verifiers
 */
export declare function getUserVerifiers(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserVerifiersOptions
): Promise<VerifierEntityListing>;

/** Options for {@link getUsers}. */
export interface getUsersOptions {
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
   * A list of user IDs to fetch by bulk
   */
  id?: string[];
  /**
   * A list of jabberIds to fetch by bulk (cannot be used with the "id" parameter)
   */
  jabberId?: string[];
  /**
   * Ascending or descending sort order
   * Allowed values: ascending, descending
   * Default: ASC
   */
  sortOrder?: "ascending" | "descending";
  /**
   * Which fields, if any, to expand. Note, expand parameters are resolved with a best effort approach and not guaranteed to be returned. If requested expand information is absolutely required, it's recommended to use specific API requests instead.
   * Allowed values: routingStatus, presence, integrationPresence, conversationSummary, outOfOffice, geolocation, station, authorization, lasttokenissued, authorization.unusedRoles, team, workPlanBidRanks, externalContactsSettings, groups, customAttributes, profileSkills, certifications, locations, skills, languages, languagePreference, employerInfo, biography, dateLastLogin, dateWelcomeSent
   */
  expand?: string[];
  /**
   * Gets an integration presence for users instead of their defaults. This parameter will only be used when presence is provided as an "expand". When using this parameter the maximum number of users that can be returned is 100.
   * Allowed values: MicrosoftTeams, ZoomPhone, EightByEight, RingCentral
   */
  integrationPresenceSource?: "MicrosoftTeams" | "ZoomPhone" | "EightByEight" | "RingCentral";
  /**
   * Gets custom user attribute values for given schemas set for user. This parameter will only be used when customAttributes is provided as an "expand". The maximum number of schemaIds that can be requested is 5
   */
  userCustomAttributeSchemaIds?: string[];
  /**
   * Only list users of this state
   * Allowed values: active, inactive, deleted, any
   * Default: active
   */
  state?: "active" | "inactive" | "deleted" | "any";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUsers calls the GET /api/v2/users endpoint. Get the list of available users.
 */
export declare function getUsers(
  client: GenesysPKCEClient,
  options?: getUsersOptions
): Promise<UserEntityListing>;

/**
 * getUsersAllPages calls the GET /api/v2/users endpoint for every page and returns all entities. Get the list of available users.
 */
export declare function getUsersAllPages(
  client: GenesysPKCEClient,
  options?: getUsersOptions
): Promise<User[]>;

/** Options for {@link getUsersChatsMe}. */
export interface getUsersChatsMeOptions {
  /**
   * Whether or not to exclude closed chats
   */
  excludeClosed?: boolean;
  /**
   * Whether or not to include user presence
   */
  includePresence?: boolean;
  /**
   * Whether or not to include room owners
   */
  includeRoomOwners?: boolean;
  /**
   * The key to start after
   */
  after?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUsersChatsMe calls the GET /api/v2/users/chats/me endpoint. Get chats for a user
 */
export declare function getUsersChatsMe(
  client: GenesysPKCEClient,
  options?: getUsersChatsMeOptions
): Promise<ChatItemCursorListing>;

/** Options for {@link getUsersCustomattributesSchema}. */
export interface getUsersCustomattributesSchemaOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUsersCustomattributesSchema calls the GET /api/v2/users/customattributes/schemas/{schemaId} endpoint. Get a schema
 */
export declare function getUsersCustomattributesSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: getUsersCustomattributesSchemaOptions
): Promise<DataSchema>;

/** Options for {@link getUsersCustomattributesSchemaVersion}. */
export interface getUsersCustomattributesSchemaVersionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUsersCustomattributesSchemaVersion calls the GET /api/v2/users/customattributes/schemas/{schemaId}/versions/{versionId} endpoint. Get a specific version of a schema
 */
export declare function getUsersCustomattributesSchemaVersion(
  client: GenesysPKCEClient,
  schemaId: string,
  versionId: string,
  options?: getUsersCustomattributesSchemaVersionOptions
): Promise<DataSchema>;

/** Options for {@link getUsersCustomattributesSchemaVersions}. */
export interface getUsersCustomattributesSchemaVersionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUsersCustomattributesSchemaVersions calls the GET /api/v2/users/customattributes/schemas/{schemaId}/versions endpoint. Get all versions of a user schema
 */
export declare function getUsersCustomattributesSchemaVersions(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: getUsersCustomattributesSchemaVersionsOptions
): Promise<DataSchemaListing>;

/** Options for {@link getUsersCustomattributesSchemas}. */
export interface getUsersCustomattributesSchemasOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUsersCustomattributesSchemas calls the GET /api/v2/users/customattributes/schemas endpoint. Get a list of schemas.
 */
export declare function getUsersCustomattributesSchemas(
  client: GenesysPKCEClient,
  options?: getUsersCustomattributesSchemasOptions
): Promise<DataSchemaListing>;

/** Options for {@link getUsersCustomattributesSchemasCoretype}. */
export interface getUsersCustomattributesSchemasCoretypeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUsersCustomattributesSchemasCoretype calls the GET /api/v2/users/customattributes/schemas/coretypes/{coreTypeName} endpoint. Get the core types from which all schemas are built.
 */
export declare function getUsersCustomattributesSchemasCoretype(
  client: GenesysPKCEClient,
  coreTypeName: string,
  options?: getUsersCustomattributesSchemasCoretypeOptions
): Promise<Coretype>;

/** Options for {@link getUsersCustomattributesSchemasCoretypes}. */
export interface getUsersCustomattributesSchemasCoretypesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUsersCustomattributesSchemasCoretypes calls the GET /api/v2/users/customattributes/schemas/coretypes endpoint. Get the list of core types enabled for a specific namespace.
 */
export declare function getUsersCustomattributesSchemasCoretypes(
  client: GenesysPKCEClient,
  options?: getUsersCustomattributesSchemasCoretypesOptions
): Promise<CoretypeListing>;

/** Options for {@link getUsersCustomattributesSchemasLimits}. */
export interface getUsersCustomattributesSchemasLimitsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUsersCustomattributesSchemasLimits calls the GET /api/v2/users/customattributes/schemas/limits endpoint. Get quantitative limits on schemas
 */
export declare function getUsersCustomattributesSchemasLimits(
  client: GenesysPKCEClient,
  options?: getUsersCustomattributesSchemasLimitsOptions
): Promise<SchemaQuantityLimits>;

/** Options for {@link getUsersDevelopmentActivities}. */
export interface getUsersDevelopmentActivitiesOptions {
  /**
   * Specifies the list of user IDs to be queried, up to 100 user IDs. It searches for any relationship for the userId.
   */
  userId?: string[];
  /**
   * Specifies the ID of the learning module.
   */
  moduleId?: string;
  /**
   * Specifies the dateDue range to be queried. Milliseconds will be truncated. A maximum of 1 year can be specified in the range. End date is not inclusive. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval?: string;
  /**
   * Specifies the range of completion dates to be used for filtering. A maximum of 1 year can be specified in the range. End date is not inclusive. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  completionInterval?: string;
  /**
   * Specifies if non-overdue, overdue, or all activities are returned. If not specified, all activities are returned
   * Allowed values: True, False, Any
   * Default: Any
   */
  overdue?: "True" | "False" | "Any";
  /**
   * Specifies if only the failed (pass is "False") or passed (pass is "True") activities are returned. If pass is "Any" or if the pass parameter is not supplied, all activities are returned
   * Allowed values: True, False, Any
   * Default: Any
   */
  pass?: "True" | "False" | "Any";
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
   * Specifies result set sort order sorted by the date due; if not specified, default sort order is descending (Desc)
   * Allowed values: Asc, Desc
   * Default: Desc
   */
  sortOrder?: "Asc" | "Desc";
  /**
   * Specifies the activity types. Informational, AssessedContent and Assessment are deprecated
   * Allowed values: Informational, Coaching, AssessedContent, Assessment, External, Native
   */
  types?: ("Informational" | "Coaching" | "AssessedContent" | "Assessment" | "External" | "Native")[];
  /**
   * Specifies the activity statuses to filter by
   * Allowed values: Planned, InProgress, Completed, InvalidSchedule, NotCompleted
   */
  statuses?: ("Planned" | "InProgress" | "Completed" | "InvalidSchedule" | "NotCompleted")[];
  /**
   * Specifies how the current user relation should be interpreted, and filters the activities returned to only the activities that have the specified relationship. If a value besides Attendee is specified, it will only return Coaching Appointments. If not specified, no filtering is applied.
   * Allowed values: Creator, Facilitator, Attendee
   */
  relationship?: ("Creator" | "Facilitator" | "Attendee")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUsersDevelopmentActivities calls the GET /api/v2/users/development/activities endpoint. Get list of Development Activities
 * 
 * Either moduleId or userId is required. Results are filtered based on the applicable permissions.
 */
export declare function getUsersDevelopmentActivities(
  client: GenesysPKCEClient,
  options?: getUsersDevelopmentActivitiesOptions
): Promise<DevelopmentActivityListing>;

/**
 * getUsersDevelopmentActivitiesAllPages calls the GET /api/v2/users/development/activities endpoint for every page and returns all entities. Get list of Development Activities
 * 
 * Either moduleId or userId is required. Results are filtered based on the applicable permissions.
 */
export declare function getUsersDevelopmentActivitiesAllPages(
  client: GenesysPKCEClient,
  options?: getUsersDevelopmentActivitiesOptions
): Promise<DevelopmentActivity[]>;

/** Options for {@link getUsersDevelopmentActivitiesMe}. */
export interface getUsersDevelopmentActivitiesMeOptions {
  /**
   * Specifies the ID of the learning module.
   */
  moduleId?: string;
  /**
   * Specifies the dateDue range to be queried. Milliseconds will be truncated. A maximum of 1 year can be specified in the range. End date is not inclusive. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval?: string;
  /**
   * Specifies the range of completion dates to be used for filtering. A maximum of 1 year can be specified in the range. End date is not inclusive. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  completionInterval?: string;
  /**
   * Specifies if non-overdue, overdue, or all activities are returned. If not specified, all activities are returned
   * Allowed values: True, False, Any
   * Default: Any
   */
  overdue?: "True" | "False" | "Any";
  /**
   * Specifies if only the failed (pass is "False") or passed (pass is "True") activities are returned. If pass is "Any" or if the pass parameter is not supplied, all activities are returned
   * Allowed values: True, False, Any
   * Default: Any
   */
  pass?: "True" | "False" | "Any";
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
   * Specifies result set sort order sorted by the date due; if not specified, default sort order is descending (Desc)
   * Allowed values: Asc, Desc
   * Default: Desc
   */
  sortOrder?: "Asc" | "Desc";
  /**
   * Specifies the activity types. Informational, AssessedContent and Assessment are deprecated
   * Allowed values: Informational, Coaching, AssessedContent, Assessment, External, Native
   */
  types?: ("Informational" | "Coaching" | "AssessedContent" | "Assessment" | "External" | "Native")[];
  /**
   * Specifies the activity statuses to filter by
   * Allowed values: Planned, InProgress, Completed, InvalidSchedule, NotCompleted
   */
  statuses?: ("Planned" | "InProgress" | "Completed" | "InvalidSchedule" | "NotCompleted")[];
  /**
   * Specifies how the current user relation should be interpreted, and filters the activities returned to only the activities that have the specified relationship. If a value besides Attendee is specified, it will only return Coaching Appointments. If not specified, no filtering is applied.
   * Allowed values: Creator, Facilitator, Attendee
   */
  relationship?: ("Creator" | "Facilitator" | "Attendee")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUsersDevelopmentActivitiesMe calls the GET /api/v2/users/development/activities/me endpoint. Get list of Development Activities for current user
 * 
 * Results are filtered based on the applicable permissions.
 */
export declare function getUsersDevelopmentActivitiesMe(
  client: GenesysPKCEClient,
  options?: getUsersDevelopmentActivitiesMeOptions
): Promise<DevelopmentActivityListing>;

/**
 * getUsersDevelopmentActivitiesMeAllPages calls the GET /api/v2/users/development/activities/me endpoint for every page and returns all entities. Get list of Development Activities for current user
 * 
 * Results are filtered based on the applicable permissions.
 */
export declare function getUsersDevelopmentActivitiesMeAllPages(
  client: GenesysPKCEClient,
  options?: getUsersDevelopmentActivitiesMeOptions
): Promise<DevelopmentActivity[]>;

/** Options for {@link getUsersDevelopmentActivity}. */
export interface getUsersDevelopmentActivityOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUsersDevelopmentActivity calls the GET /api/v2/users/development/activities/{activityId} endpoint. Get a Development Activity
 * 
 * Permission not required if you are the attendee, creator or facilitator of the coaching appointment or you are the assigned user of the learning assignment.
 */
export declare function getUsersDevelopmentActivity(
  client: GenesysPKCEClient,
  activityId: string,
  type: "Informational" | "Coaching" | "AssessedContent" | "Assessment" | "External" | "Native",
  options?: getUsersDevelopmentActivityOptions
): Promise<DevelopmentActivity>;

/** Options for {@link getUsersExternalidAuthorityNameExternalKey}. */
export interface getUsersExternalidAuthorityNameExternalKeyOptions {
  /**
   * Which fields, if any, to expand
   * Allowed values: routingStatus, presence, integrationPresence, conversationSummary, outOfOffice, geolocation, station, authorization, lasttokenissued, authorization.unusedRoles, team, workPlanBidRanks, externalContactsSettings, groups, customAttributes, profileSkills, certifications, locations, skills, languages, languagePreference, employerInfo, biography, dateLastLogin, dateWelcomeSent
   */
  expand?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUsersExternalidAuthorityNameExternalKey calls the GET /api/v2/users/externalid/{authorityName}/{externalKey} endpoint. Get the user associated with external identifier.
 * 
 * Authority name and external key are case sensitive.
 */
export declare function getUsersExternalidAuthorityNameExternalKey(
  client: GenesysPKCEClient,
  authorityName: string,
  externalKey: string,
  options?: getUsersExternalidAuthorityNameExternalKeyOptions
): Promise<User>;

/** Options for {@link getUsersMe}. */
export interface getUsersMeOptions {
  /**
   * Which fields, if any, to expand.
   * Allowed values: routingStatus, presence, integrationPresence, conversationSummary, outOfOffice, geolocation, station, authorization, lasttokenissued, authorization.unusedRoles, team, workPlanBidRanks, externalContactsSettings, groups, customAttributes, profileSkills, certifications, locations, skills, languages, languagePreference, employerInfo, biography, dateLastLogin, dateWelcomeSent, date, geolocationsettings, organization, presencedefinitions, divisionedpresencedefinitions, locationdefinitions, orgauthorization, orgproducts, favorites, superiors, directreports, adjacents, routingskills, routinglanguages, fieldconfigs, token, trustors, logCapture, autoanswersettings
   */
  expand?: string[];
  /**
   * Get your presence for a given integration. This parameter will only be used when presence is provided as an "expand".
   * Allowed values: MicrosoftTeams, ZoomPhone, EightByEight, RingCentral
   */
  integrationPresenceSource?: "MicrosoftTeams" | "ZoomPhone" | "EightByEight" | "RingCentral";
  /**
   * Gets custom user attribute values for given schemas set for user. This parameter will only be used when customAttributes is provided as an "expand". The maximum number of schemaIds that can be requested is 100
   */
  userCustomAttributeSchemaIds?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUsersMe calls the GET /api/v2/users/me endpoint. Get current user details.
 * 
 * This request is not valid when using the Client Credentials OAuth grant.
 */
export declare function getUsersMe(
  client: GenesysPKCEClient,
  options?: getUsersMeOptions
): Promise<UserMe>;

/** Options for {@link getUsersMeVerifiers}. */
export interface getUsersMeVerifiersOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUsersMeVerifiers calls the GET /api/v2/users/me/verifiers endpoint. Get a list of my verifiers
 */
export declare function getUsersMeVerifiers(
  client: GenesysPKCEClient,
  options?: getUsersMeVerifiersOptions
): Promise<VerifierEntityListing>;

/** Options for {@link getUsersQuery}. */
export interface getUsersQueryOptions {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  /**
   * Page size
   * Default: 25
   */
  pageSize?: number;
  /**
   * Ascending or descending sort order
   * Allowed values: ASC, DESC
   * Default: ASC
   */
  sortOrder?: "ASC" | "DESC";
  /**
   * Which fields, if any, to expand. Note, expand parameters are resolved with a best effort approach and not guaranteed to be returned. If requested expand information is absolutely required, it's recommended to use specific API requests instead.
   * Allowed values: routingStatus, presence, integrationPresence, conversationSummary, outOfOffice, geolocation, station, authorization, lasttokenissued, authorization.unusedRoles, team, workPlanBidRanks, externalContactsSettings, groups, customAttributes, profileSkills, certifications, locations, skills, languages, languagePreference, employerInfo, biography, dateLastLogin, dateWelcomeSent
   */
  expand?: string[];
  /**
   * Gets an integration presence for users instead of their defaults. This parameter will only be used when presence is provided as an "expand". When using this parameter the maximum number of users that can be returned is 100.
   * Allowed values: MicrosoftTeams, ZoomPhone, EightByEight, RingCentral
   */
  integrationPresenceSource?: "MicrosoftTeams" | "ZoomPhone" | "EightByEight" | "RingCentral";
  /**
   * Gets custom user attribute values for given schemas set for user. This parameter will only be used when customAttributes is provided as an "expand". The maximum number of schemaIds that can be requested is 5
   */
  userCustomAttributeSchemaIds?: string[];
  /**
   * Only list users of this state
   * Allowed values: active, inactive, deleted, any
   * Default: active
   */
  state?: "active" | "inactive" | "deleted" | "any";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUsersQuery calls the GET /api/v2/users/query endpoint. Get list of available users, paged by cursor token, No division filtering available so directory:user:view permission for all divisions is required
 */
export declare function getUsersQuery(
  client: GenesysPKCEClient,
  options?: getUsersQueryOptions
): Promise<UserCursorEntityListing>;

/** Options for {@link getUsersSearch}. */
export interface getUsersSearchOptions {
  /**
   * expand
   */
  expand?: string[];
  /**
   * integrationPresenceSource
   * Allowed values: MicrosoftTeams, ZoomPhone, EightByEight, RingCentral
   */
  integrationPresenceSource?: "MicrosoftTeams" | "ZoomPhone" | "EightByEight" | "RingCentral";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUsersSearch calls the GET /api/v2/users/search endpoint. Search users using the q64 value returned from a previous search
 */
export declare function getUsersSearch(
  client: GenesysPKCEClient,
  q64: string,
  options?: getUsersSearchOptions
): Promise<UsersSearchResponse>;

/** Options for {@link getUsersStationsMe}. */
export interface getUsersStationsMeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUsersStationsMe calls the GET /api/v2/users/stations/me endpoint. Get station information for self
 */
export declare function getUsersStationsMe(
  client: GenesysPKCEClient,
  options?: getUsersStationsMeOptions
): Promise<UserStations>;

/** Options for {@link patchUser}. */
export interface patchUserOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchUser calls the PATCH /api/v2/users/{userId} endpoint. Update user
 * 
 * Updating some fields, like a user's extension, requires the telephony:extension:assign permission for the relevant division. Without it, the request will return 403 Forbidden.
 */
export declare function patchUser(
  client: GenesysPKCEClient,
  userId: string,
  body: UpdateUser,
  options?: patchUserOptions
): Promise<User>;

/** Options for {@link patchUserCallforwarding}. */
export interface patchUserCallforwardingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchUserCallforwarding calls the PATCH /api/v2/users/{userId}/callforwarding endpoint. Patch a user's CallForwarding
 */
export declare function patchUserCallforwarding(
  client: GenesysPKCEClient,
  userId: string,
  body: CallForwarding,
  options?: patchUserCallforwardingOptions
): Promise<CallForwarding>;

/** Options for {@link patchUserCustomattributes}. */
export interface patchUserCustomattributesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchUserCustomattributes calls the PATCH /api/v2/users/{userId}/customattributes endpoint. Update a single custom attributes record by amending the data with only the provided fields.
 */
export declare function patchUserCustomattributes(
  client: GenesysPKCEClient,
  userId: string,
  body: UserCustomAttributesUpdateRequest,
  options?: patchUserCustomattributesOptions
): Promise<UserCustomAttributes>;

/** Options for {@link patchUserCustomattributesBulk}. */
export interface patchUserCustomattributesBulkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchUserCustomattributesBulk calls the PATCH /api/v2/users/{userId}/customattributes/bulk endpoint. Update multiple custom attributes records by amending the data with only the provided fields.
 */
export declare function patchUserCustomattributesBulk(
  client: GenesysPKCEClient,
  userId: string,
  body: UserCustomAttributesUpdateRequest[],
  options?: patchUserCustomattributesBulkOptions
): Promise<UserCustomAttributes>;

/** Options for {@link patchUserRoutinglanguage}. */
export interface patchUserRoutinglanguageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchUserRoutinglanguage calls the PATCH /api/v2/users/{userId}/routinglanguages/{languageId} endpoint. Update an assigned routing language's proficiency
 */
export declare function patchUserRoutinglanguage(
  client: GenesysPKCEClient,
  userId: string,
  languageId: string,
  body: UserRoutingLanguage,
  options?: patchUserRoutinglanguageOptions
): Promise<UserRoutingLanguage>;

/** Options for {@link patchUserRoutinglanguagesBulk}. */
export interface patchUserRoutinglanguagesBulkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchUserRoutinglanguagesBulk calls the PATCH /api/v2/users/{userId}/routinglanguages/bulk endpoint. Assign multiple routing languages to a user. Max 50 routing languages in request body
 */
export declare function patchUserRoutinglanguagesBulk(
  client: GenesysPKCEClient,
  userId: string,
  body: UserRoutingLanguagePost[],
  options?: patchUserRoutinglanguagesBulkOptions
): Promise<UserLanguageEntityListing>;

/** Options for {@link patchUserRoutingskillsBulk}. */
export interface patchUserRoutingskillsBulkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchUserRoutingskillsBulk calls the PATCH /api/v2/users/{userId}/routingskills/bulk endpoint. Assign multiple routing skills to a user
 */
export declare function patchUserRoutingskillsBulk(
  client: GenesysPKCEClient,
  userId: string,
  body: UserRoutingSkillPost[],
  options?: patchUserRoutingskillsBulkOptions
): Promise<UserSkillEntityListing>;

/** Options for {@link patchUsersBulk}. */
export interface patchUsersBulkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchUsersBulk calls the PATCH /api/v2/users/bulk endpoint. Update bulk acd autoanswer on users. Max 50 users can be updated at a time.
 */
export declare function patchUsersBulk(
  client: GenesysPKCEClient,
  body: PatchUser[],
  options?: patchUsersBulkOptions
): Promise<UserEntityListing>;

/** Options for {@link postUserExternalid}. */
export interface postUserExternalidOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postUserExternalid calls the POST /api/v2/users/{userId}/externalid endpoint. Create mapping between external identifier and user. Limit 100 per entity.
 * 
 * Authority Name and External key are case sensitive.
 */
export declare function postUserExternalid(
  client: GenesysPKCEClient,
  userId: string,
  body: UserExternalIdentifier,
  options?: postUserExternalidOptions
): Promise<UserExternalIdentifier[]>;

/** Options for {@link postUserInvite}. */
export interface postUserInviteOptions {
  /**
   * Resend the invitation even if one is already outstanding
   * Default: false
   */
  force?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postUserInvite calls the POST /api/v2/users/{userId}/invite endpoint. Send an activation email to the user
 */
export declare function postUserInvite(
  client: GenesysPKCEClient,
  userId: string,
  options?: postUserInviteOptions
): Promise<void>;

/** Options for {@link postUserPassword}. */
export interface postUserPasswordOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postUserPassword calls the POST /api/v2/users/{userId}/password endpoint. Change a users password
 */
export declare function postUserPassword(
  client: GenesysPKCEClient,
  userId: string,
  body: ChangePasswordRequest,
  options?: postUserPasswordOptions
): Promise<void>;

/** Options for {@link postUserRoutinglanguages}. */
export interface postUserRoutinglanguagesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postUserRoutinglanguages calls the POST /api/v2/users/{userId}/routinglanguages endpoint. Assign a routing language to a user
 */
export declare function postUserRoutinglanguages(
  client: GenesysPKCEClient,
  userId: string,
  body: UserRoutingLanguagePost,
  options?: postUserRoutinglanguagesOptions
): Promise<UserRoutingLanguage>;

/** Options for {@link postUserRoutingskills}. */
export interface postUserRoutingskillsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postUserRoutingskills calls the POST /api/v2/users/{userId}/routingskills endpoint. Assign a routing skill to a user
 */
export declare function postUserRoutingskills(
  client: GenesysPKCEClient,
  userId: string,
  body: UserRoutingSkillPost,
  options?: postUserRoutingskillsOptions
): Promise<UserRoutingSkill>;

/** Options for {@link postUsers}. */
export interface postUsersOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postUsers calls the POST /api/v2/users endpoint. Create user
 * 
 * If user creation is successful but the provided password is invalid or configuration fails, POST api/v2/users/{userId}/password can be used to re-attempt password configuration.
 */
export declare function postUsers(
  client: GenesysPKCEClient,
  body: CreateUser,
  options?: postUsersOptions
): Promise<User>;

/** Options for {@link postUsersCustomattributesSchemas}. */
export interface postUsersCustomattributesSchemasOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postUsersCustomattributesSchemas calls the POST /api/v2/users/customattributes/schemas endpoint. Create a schema
 */
export declare function postUsersCustomattributesSchemas(
  client: GenesysPKCEClient,
  body: DataSchema,
  options?: postUsersCustomattributesSchemasOptions
): Promise<DataSchema>;

/** Options for {@link postUsersDevelopmentActivitiesAggregatesQuery}. */
export interface postUsersDevelopmentActivitiesAggregatesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postUsersDevelopmentActivitiesAggregatesQuery calls the POST /api/v2/users/development/activities/aggregates/query endpoint. Retrieve aggregated development activity data
 * 
 * Results are filtered based on the applicable permissions.
 */
export declare function postUsersDevelopmentActivitiesAggregatesQuery(
  client: GenesysPKCEClient,
  body: DevelopmentActivityAggregateParam,
  options?: postUsersDevelopmentActivitiesAggregatesQueryOptions
): Promise<DevelopmentActivityAggregateResponse>;

/** Options for {@link postUsersMePassword}. */
export interface postUsersMePasswordOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postUsersMePassword calls the POST /api/v2/users/me/password endpoint. Change your password
 */
export declare function postUsersMePassword(
  client: GenesysPKCEClient,
  body: ChangeMyPasswordRequest,
  options?: postUsersMePasswordOptions
): Promise<void>;

/** Options for {@link postUsersMeVerifiersTotp}. */
export interface postUsersMeVerifiersTotpOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postUsersMeVerifiersTotp calls the POST /api/v2/users/me/verifiers/totp endpoint. Add a new TOTP verifier
 */
export declare function postUsersMeVerifiersTotp(
  client: GenesysPKCEClient,
  body: CreateVerifierRequest,
  options?: postUsersMeVerifiersTotpOptions
): Promise<CreateVerifierResponse>;

/** Options for {@link postUsersMeVerifiersTotpVerifierId}. */
export interface postUsersMeVerifiersTotpVerifierIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postUsersMeVerifiersTotpVerifierId calls the POST /api/v2/users/me/verifiers/totp/{verifierId} endpoint. Validate a TOTP verifier
 */
export declare function postUsersMeVerifiersTotpVerifierId(
  client: GenesysPKCEClient,
  verifierId: string,
  body: ValidateVerifierRequest,
  options?: postUsersMeVerifiersTotpVerifierIdOptions
): Promise<void>;

/** Options for {@link postUsersMeVerifiersWebauthnRegister}. */
export interface postUsersMeVerifiersWebauthnRegisterOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postUsersMeVerifiersWebauthnRegister calls the POST /api/v2/users/me/verifiers/webauthn/register endpoint. Finish WebAuthn verifier registration
 * 
 * Completes registration of a new WebAuthn authenticator by submitting the credential creation response produced by navigator.credentials.create().
 */
export declare function postUsersMeVerifiersWebauthnRegister(
  client: GenesysPKCEClient,
  body: FinishWebAuthnRegistrationRequest,
  options?: postUsersMeVerifiersWebauthnRegisterOptions
): Promise<Verifier>;

/** Options for {@link postUsersMeVerifiersWebauthnRegisterOptions}. */
export interface postUsersMeVerifiersWebauthnRegisterOptionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postUsersMeVerifiersWebauthnRegisterOptions calls the POST /api/v2/users/me/verifiers/webauthn/register/options endpoint. Begin WebAuthn verifier registration
 * 
 * Returns the public key credential creation options the client passes to navigator.credentials.create() to start registering a new WebAuthn authenticator.
 */
export declare function postUsersMeVerifiersWebauthnRegisterOptions(
  client: GenesysPKCEClient,
  options?: postUsersMeVerifiersWebauthnRegisterOptionsOptions
): Promise<BeginWebAuthnRegistrationResponse>;

/** Options for {@link postUsersSearch}. */
export interface postUsersSearchOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postUsersSearch calls the POST /api/v2/users/search endpoint. Search users
 */
export declare function postUsersSearch(
  client: GenesysPKCEClient,
  body: UserSearchRequest,
  options?: postUsersSearchOptions
): Promise<UsersSearchResponse>;

/** Options for {@link postUsersSearchTeamsAssign}. */
export interface postUsersSearchTeamsAssignOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postUsersSearchTeamsAssign calls the POST /api/v2/users/search/teams/assign endpoint. Search users assigned to teams
 */
export declare function postUsersSearchTeamsAssign(
  client: GenesysPKCEClient,
  body: UserSearchRequest,
  options?: postUsersSearchTeamsAssignOptions
): Promise<UsersSearchResponse>;

/** Options for {@link putUserCallforwarding}. */
export interface putUserCallforwardingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putUserCallforwarding calls the PUT /api/v2/users/{userId}/callforwarding endpoint. Update a user's CallForwarding
 */
export declare function putUserCallforwarding(
  client: GenesysPKCEClient,
  userId: string,
  body: CallForwarding,
  options?: putUserCallforwardingOptions
): Promise<CallForwarding>;

/** Options for {@link putUserCustomattributes}. */
export interface putUserCustomattributesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putUserCustomattributes calls the PUT /api/v2/users/{userId}/customattributes endpoint. Create or update a single custom attributes record. Updating replaces all data with the provided fields.
 */
export declare function putUserCustomattributes(
  client: GenesysPKCEClient,
  userId: string,
  body: UserCustomAttributesUpdateRequest,
  options?: putUserCustomattributesOptions
): Promise<UserCustomAttributes>;

/** Options for {@link putUserOutofoffice}. */
export interface putUserOutofofficeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putUserOutofoffice calls the PUT /api/v2/users/{userId}/outofoffice endpoint. Update an OutOfOffice
 */
export declare function putUserOutofoffice(
  client: GenesysPKCEClient,
  userId: string,
  body: OutOfOffice,
  options?: putUserOutofofficeOptions
): Promise<OutOfOffice>;

/** Options for {@link putUserProfileskills}. */
export interface putUserProfileskillsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putUserProfileskills calls the PUT /api/v2/users/{userId}/profileskills endpoint. Update profile skills for a user
 */
export declare function putUserProfileskills(
  client: GenesysPKCEClient,
  userId: string,
  body: string[],
  options?: putUserProfileskillsOptions
): Promise<string[]>;

/** Options for {@link putUserRoutingskill}. */
export interface putUserRoutingskillOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putUserRoutingskill calls the PUT /api/v2/users/{userId}/routingskills/{skillId} endpoint. Update an assigned routing skill's proficiency
 */
export declare function putUserRoutingskill(
  client: GenesysPKCEClient,
  userId: string,
  skillId: string,
  body: UserRoutingSkill,
  options?: putUserRoutingskillOptions
): Promise<UserRoutingSkill>;

/** Options for {@link putUserRoutingskillsBulk}. */
export interface putUserRoutingskillsBulkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putUserRoutingskillsBulk calls the PUT /api/v2/users/{userId}/routingskills/bulk endpoint. Assign multiple routing skills to a user, replacing any current assignments
 */
export declare function putUserRoutingskillsBulk(
  client: GenesysPKCEClient,
  userId: string,
  body: UserRoutingSkillPost[],
  options?: putUserRoutingskillsBulkOptions
): Promise<UserSkillEntityListing>;

/** Options for {@link putUserRoutingstatus}. */
export interface putUserRoutingstatusOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putUserRoutingstatus calls the PUT /api/v2/users/{userId}/routingstatus endpoint. Update the routing status of a user
 */
export declare function putUserRoutingstatus(
  client: GenesysPKCEClient,
  userId: string,
  body: RoutingStatus,
  options?: putUserRoutingstatusOptions
): Promise<RoutingStatus>;

/** Options for {@link putUserState}. */
export interface putUserStateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putUserState calls the PUT /api/v2/users/{userId}/state endpoint. Update user state information.
 */
export declare function putUserState(
  client: GenesysPKCEClient,
  userId: string,
  body: UserState,
  options?: putUserStateOptions
): Promise<UserState>;

/** Options for {@link putUserStationAssociatedstationStationId}. */
export interface putUserStationAssociatedstationStationIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putUserStationAssociatedstationStationId calls the PUT /api/v2/users/{userId}/station/associatedstation/{stationId} endpoint. Set associated station
 */
export declare function putUserStationAssociatedstationStationId(
  client: GenesysPKCEClient,
  userId: string,
  stationId: string,
  options?: putUserStationAssociatedstationStationIdOptions
): Promise<void>;

/** Options for {@link putUserStationDefaultstationStationId}. */
export interface putUserStationDefaultstationStationIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putUserStationDefaultstationStationId calls the PUT /api/v2/users/{userId}/station/defaultstation/{stationId} endpoint. Set default station
 */
export declare function putUserStationDefaultstationStationId(
  client: GenesysPKCEClient,
  userId: string,
  stationId: string,
  options?: putUserStationDefaultstationStationIdOptions
): Promise<void>;

/** Options for {@link putUserVerifier}. */
export interface putUserVerifierOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putUserVerifier calls the PUT /api/v2/users/{userId}/verifiers/{verifierId} endpoint. Update a verifier
 */
export declare function putUserVerifier(
  client: GenesysPKCEClient,
  userId: string,
  verifierId: string,
  body: UpdateVerifierRequest,
  options?: putUserVerifierOptions
): Promise<Verifier>;

/** Options for {@link putUsersCustomattributesSchema}. */
export interface putUsersCustomattributesSchemaOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putUsersCustomattributesSchema calls the PUT /api/v2/users/customattributes/schemas/{schemaId} endpoint. Update a schema
 */
export declare function putUsersCustomattributesSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  body: DataSchema,
  options?: putUsersCustomattributesSchemaOptions
): Promise<DataSchema>;

/** Options for {@link putUsersMeVerifier}. */
export interface putUsersMeVerifierOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putUsersMeVerifier calls the PUT /api/v2/users/me/verifiers/{verifierId} endpoint. Update a verifier
 */
export declare function putUsersMeVerifier(
  client: GenesysPKCEClient,
  verifierId: string,
  body: UpdateVerifierRequest,
  options?: putUsersMeVerifierOptions
): Promise<Verifier>;

/** Options for {@link putUsersStationsMeAssociatedstationStationId}. */
export interface putUsersStationsMeAssociatedstationStationIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putUsersStationsMeAssociatedstationStationId calls the PUT /api/v2/users/stations/me/associatedstation/{stationId} endpoint. Set self associated station
 */
export declare function putUsersStationsMeAssociatedstationStationId(
  client: GenesysPKCEClient,
  stationId: string,
  options?: putUsersStationsMeAssociatedstationStationIdOptions
): Promise<void>;

