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

export interface Address {
  /**
   * The displayable address. This field is acquired from the Address Normalization Table.  The addressRaw could have gone through some transformations, such as only using the numeric portion, before being run through the Address Normalization Table.
   */
  addressDisplayable?: string;
  /**
   * The normalized address. This field is acquired from the Address Normalization Table.  The addressRaw could have gone through some transformations, such as only using the numeric portion, before being run through the Address Normalization Table.
   */
  addressNormalized?: string;
  /**
   * The address as close to the bits on the wire as possible.
   */
  addressRaw?: string;
  /**
   * This will be nameRaw if present, or a locality lookup of the address field otherwise.
   */
  name?: string;
  /**
   * The name as close to the bits on the wire as possible.
   */
  nameRaw?: string;
}

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AdjustableLiveSpeakerDetection {
  /**
   * The name of the event that triggered the ALSD evaluation (e.g., line.connect, speech.generic).
   */
  eventName?: string;
  /**
   * The output of the ALSD detector, evaluating whether there is likely a person on the call based on the above inputs, and if so, a person is detected early (person disposition name and speech.person analyzer result) and the associated action taken (e.g., speech.person postconnect entry in the disposition table has the action to transfer to a queue).
   */
  isPersonLikely?: boolean;
  /**
   * Protocol line connect received (answered by a person, machine, busy, fax).
   */
  lineConnected?: boolean;
  /**
   * Modes to tune between speed to live speaker detection vs accuracy.
   * Allowed values: unknown, disabled, low, medium, high
   */
  mode?: "unknown" | "disabled" | "low" | "medium" | "high";
  /**
   * ISO 8601 formatted relative duration (e.g., PT30.8427419S for 30.8 seconds), calculated on line connect.
   */
  preconnectDuration?: string;
  /**
   * Number of tone.ring.* analyzer events detected during the call (expected mostly during pre-connect but the last ringback tone detection could potentially complete after line connect, which will increment totalRingbacks still).
   */
  totalRingbacks?: number;
}

export interface AfterCallWork {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endTime?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startTime?: string;
  /**
   * Allowed values: unknown, notApplicable, skipped, pending, complete
   */
  state?: "unknown" | "notApplicable" | "skipped" | "pending" | "complete";
}

export interface Agent {
  /**
   * The current stage for this agent
   */
  stage?: string;
}

export interface AgentOwnedMappingPreview {
  /**
   * The raw value of the agent-owned column
   * @readonly
   */
  agentOwnedColumn?: string;
  /**
   * The email address of the user, if it exists
   * @readonly
   */
  email?: string;
  /**
   * Whether the user exists
   * @readonly
   */
  exists?: boolean;
  /**
   * Whether the user is a member of the campaign's queue
   * @readonly
   */
  isQueueMember?: boolean;
  /**
   * The number of contact records whose agent-owned column matches the raw value
   * @readonly
   */
  recordCount?: number;
  /**
   * The id of the user, if it exists
   * @readonly
   */
  userId?: string;
}

export interface AgentOwnedMappingPreviewListing {
  entities?: AgentOwnedMappingPreview[];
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

export interface AiAnswer {
  /**
   * The unique identifier of the suggested AI answer.
   */
  answerId?: string;
  /**
   * An explanation providing the reasoning behind the suggested answer.
   */
  explanation?: string;
  /**
   * Describes the type of error associated with the AI answer.
   * Allowed values: LowConfidenceError, ParsingError, ServiceError, LowHistoricalAccuracyError
   */
  failureType?: "LowConfidenceError" | "ParsingError" | "ServiceError" | "LowHistoricalAccuracyError";
  /**
   * Indicates whether the AI answer is marked as not applicable.
   */
  markedNotApplicable?: boolean;
}

export interface AiScoring {
  /**
   * The date when the AI scores were last updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateLastChanged?: string;
  /**
   * The type of error that occurred while processing AI scores. It is null where there is no error.
   * Allowed values: QuotaReached, ParsingError, ServiceError, InvalidRequest, DuplicateFormSameAgent, Unauthorized, DuplicateAutomatedFormWithCopiedScore
   * @readonly
   */
  failureType?: "QuotaReached" | "ParsingError" | "ServiceError" | "InvalidRequest" | "DuplicateFormSameAgent" | "Unauthorized" | "DuplicateAutomatedFormWithCopiedScore";
  /**
   * Indicates whether AI scoring is currently processing the evaluation.
   * @readonly
   */
  pending?: boolean;
}

export interface AiScoringSetting {
  /**
   * True if AI Scoring feature is configured.
   */
  enabled?: boolean;
}

export interface AiScoringSettings {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  questionGroupSettings?: QuestionGroupSettings[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface Alteration {
  /**
   * The end date of an alteration range as an ISO-8601 string
   */
  end?: string;
  /**
   * The start date of an alteration range as an ISO-8601 string
   */
  start?: string;
  /**
   * Range type (Exclusion: used to exclude a specific time within the recurrence. Inclusion: used to include a specific time within the recurrence which will execute in addition to the normal recurrence. If both an exclusion and inclusion are specified, the inclusion will take precedence over the exclusion.)
   * Allowed values: Exclusion, Inclusion
   */
  type?: "Exclusion" | "Inclusion";
}

export interface AnswerOption {
  /**
   * List of assistance conditions which are combined together with a logical AND operator. Eg ( assistanceCondtion1 && assistanceCondition2 ) wherein assistanceCondition could be ( EXISTS topic1 || topic2 || ... ) or (NOTEXISTS topic3 || topic4 || ...).
   */
  assistanceConditions?: AssistanceCondition[];
  /**
   * The built-in type of this answer option. Only used for built-in answer options such as selection states for Multiple Select answer options. Possible values include: Selected, Unselected
   * Allowed values: Selected, Unselected
   */
  builtInType?: "Selected" | "Unselected";
  /**
   * An identifier for this answer that stays the same across versions of the form.
   * @readonly
   */
  contextId?: string;
  id?: string;
  text?: string;
  value?: number;
}

export interface AppendToDncActionSettings {
  /**
   * If 'expire' is set to true, how long to keep the record.
   */
  expirationDuration?: string;
  /**
   * Whether to expire the record appended to the DNC list.
   */
  expire: boolean;
  /**
   * The Dnc List Type to append entries to
   * Allowed values: Rds, RdsCustom
   */
  listType?: "Rds" | "RdsCustom";
}

export interface AssistanceCondition {
  /**
   * The operator for the assistance condition. The operator defines whether the listed topicIds should EXIST or NOTEXIST for the condition to be evaluated as true.
   * Allowed values: EXISTS, NOTEXISTS
   */
  operator?: "EXISTS" | "NOTEXISTS";
  /**
   * List of topicIds within the assistance condition which would be combined together using logical OR operator. Eg ( topicId_1 || topicId_2 ) .
   */
  topicIds?: string[];
}

export interface Attachment {
  /**
   * The unique identifier for the attachment.
   */
  attachmentId?: string;
  /**
   * The length of the attachment file.
   */
  contentLength?: number;
  /**
   * The type of file the attachment is.
   */
  contentType?: string;
  /**
   * The content uri of the attachment. If set, this is commonly a public api download location.
   */
  contentUri?: string;
  /**
   * Whether or not the attachment was attached inline.,
   */
  inlineImage?: boolean;
  /**
   * The name of the attachment.
   */
  name?: string;
}

export interface AttemptLimits {
  /**
   * Creation time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Last modified time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The maximum number of times a contact can be called within the resetPeriod. Required if maxAttemptsPerNumber is not defined.
   */
  maxAttemptsPerContact?: number;
  /**
   * The maximum number of times a phone number can be called within the resetPeriod. Required if maxAttemptsPerContact is not defined.
   */
  maxAttemptsPerNumber?: number;
  name?: string;
  /**
   * Configuration for recall attempts per phone type
   */
  phoneTypeRecallEntries?: Record<string, Record<string, RecallEntry>>;
  /**
   * Configuration for recall attempts.
   */
  recallEntries?: Record<string, RecallEntry>;
  /**
   * After how long the number of attempts will be set back to 0. Defaults to NEVER.
   * Allowed values: NEVER, TODAY, DAYS_2, DAYS_3, DAYS_4, DAYS_5, DAYS_6, DAYS_7, DAYS_8, DAYS_9, DAYS_10, DAYS_11, DAYS_12, DAYS_13, DAYS_14, DAYS_15, DAYS_16, DAYS_17, DAYS_18, DAYS_19, DAYS_20, DAYS_21, DAYS_22, DAYS_23, DAYS_24, DAYS_25, DAYS_26, DAYS_27, DAYS_28, DAYS_29, DAYS_30
   */
  resetPeriod?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * If the resetPeriod is TODAY, this specifies the timezone in which TODAY occurs. Required if the resetPeriod is TODAY. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZoneId?: string;
  /**
   * Required for updates, must match the version number of the most recent update
   */
  version?: number;
}

export interface AttemptLimitsEntityListing {
  entities?: AttemptLimits[];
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

export interface AtzmTimeSlot {
  /**
   * The earliest time to dial a contact. Valid format is HH:mm
   */
  earliestCallableTime?: string;
  /**
   * The latest time to dial a contact. Valid format is HH:mm
   */
  latestCallableTime?: string;
}

export interface AtzmTimeSlotWithTimeZone {
  /**
   * The earliest time to dial a contact. Valid format is HH:mm
   */
  earliestCallableTime?: string;
  /**
   * The latest time to dial a contact. Valid format is HH:mm
   */
  latestCallableTime?: string;
  /**
   * The time zone to use for contacts that cannot be mapped.
   */
  timeZoneId?: string;
}

export interface AutomatedAnswer {
  /**
   * Answer ID automatically selected by the system
   * @readonly
   */
  answerId?: string;
  /**
   * Answer type automatically selected by the system
   * Allowed values: HighestScoring, NotApplicable, AiScoring, EvaluationAssistance, LowestScoring, UserDefined
   * @readonly
   */
  type?: "HighestScoring" | "NotApplicable" | "AiScoring" | "EvaluationAssistance" | "LowestScoring" | "UserDefined";
}

export interface AutomaticTimeZoneMappingSettings {
  /**
   * The time intervals to use for automatic time zone mapping.
   */
  callableWindows?: CallableWindow[];
  /**
   * The countries that are supported for automatic time zone mapping.
   */
  supportedCountries?: string[];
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

export interface BulkEntityErrorContactList {
  /**
   * An error code for the specific error condition.
   */
  code?: string;
  /**
   * Additional error details for specific fields.
   */
  details?: BulkErrorDetail[];
  /**
   * The entity body specified in the Bulk request operation that caused this error.
   */
  entity?: ContactList;
  /**
   * A short error message.
   */
  message?: string;
  /**
   * Whether this particular error should be retried.
   */
  retryable?: boolean;
  /**
   * The HTTP Status Code for the error.
   */
  status?: number;
}

export interface BulkErrorDetail {
  /**
   * The name of the field which experienced an error.
   */
  fieldName?: string;
  /**
   * A field-specific error message describing why this operation was rejected.
   */
  message?: string;
  /**
   * The field value from the request which caused the error.
   */
  value?: string;
}

export interface BulkResponseResultContactListContactListBulkEntityErrorContactList {
  /**
   * The entity which was affected by this Bulk operation. Only returned on success.
   */
  entity?: ContactList;
  /**
   * An error describing why this Bulk operation failed. Only returned on failure.
   */
  error?: BulkEntityErrorContactList;
  /**
   * The id associated with this operation. For Bulk Enrich, this id is specified in the request; for all other Bulk endpoints, this id is the id of the affected entity.
   */
  id?: string;
  /**
   * Status Code for the requested operation.
   */
  status?: number;
  /**
   * Whether the requested operation completed successfully.
   */
  success?: boolean;
}

export interface Bullseye {
  /**
   * The bullseye rings configured for this queue.
   */
  rings?: Ring[];
}

export interface Calibration {
  agent?: User;
  averageScore?: number;
  calibrator?: User;
  contextId?: string;
  conversation?: ConversationReference;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate?: string;
  evaluationForm?: EvaluationForm;
  evaluations?: Evaluation[];
  evaluators?: User[];
  expertEvaluator?: User;
  highScore?: number;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  lowScore?: number;
  name?: string;
  scoringIndex?: Evaluation;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface CallBasic {
  /**
   * After-call work for the communication.
   */
  afterCallWork?: AfterCallWork;
  /**
   * Indicates if after-call work is required for a communication. Only used when the ACW Setting is Agent Requested.
   */
  afterCallWorkRequired?: boolean;
  /**
   * UUID of virtual agent assistant that provide suggestions to the agent participant during the conversation.
   */
  agentAssistantId?: string;
  /**
   * The reported client IP of the phone for the call.
   */
  clientIpAddress?: string;
  /**
   * True if this call is held and the person on this side hears hold music.
   */
  confined?: boolean;
  /**
   * The timestamp when this communication was connected in the cloud clock. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  connectedTime?: string;
  /**
   * The direction of the call
   * Allowed values: inbound, outbound
   */
  direction?: "inbound" | "outbound";
  /**
   * List of reasons that this call was disconnected. This will be set once the call disconnects.
   */
  disconnectReasons?: DisconnectReason[];
  /**
   * System defined string indicating what caused the communication to disconnect. Will be null until the communication disconnects.
   * Allowed values: endpoint, endpoint.donotdisturb, client, system, timeout, transfer, transfer.conference, transfer.consult, transfer.donotdisturb, transfer.forward, transfer.noanswer, transfer.notavailable, transport.failure, error, peer, other, spam, uncallable
   */
  disconnectType?: string;
  /**
   * The timestamp when this communication disconnected from the conversation in the provider clock. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  disconnectedTime?: string;
  /**
   * Call resolution data for Dialer bulk make calls commands.
   */
  disposition?: Disposition;
  /**
   * If call is an outbound fax of a document from content management, then this is the id in content management.
   */
  documentId?: string;
  errorInfo?: ErrorInfo;
  /**
   * Extra information on fax transmission.
   */
  faxStatus?: FaxStatus;
  /**
   * True if this call is held and the person on this side hears silence.
   */
  held?: boolean;
  /**
   * A globally unique identifier for this communication.
   */
  id?: string;
  /**
   * The initial connection state of this communication.
   * Allowed values: alerting, dialing, contacting, offering, connected, disconnected, terminated, converting, uploading, transmitting, none
   */
  initialState?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "converting" | "uploading" | "transmitting" | "none";
  /**
   * True if this call is muted so that remote participants can't hear any audio from this end.
   */
  muted?: boolean;
  /**
   * Address and name data for a call endpoint.
   */
  other?: Address;
  /**
   * The id of the peer communication corresponding to a matching leg for this communication.
   */
  peerId?: string;
  /**
   * The source provider for the call.
   */
  provider?: string;
  /**
   * Represents the queue settings for this media type.
   */
  queueMediaSettings?: ConversationQueueMediaSettings;
  /**
   * Contains the states of different recorders.
   */
  recordersState?: RecordersState;
  /**
   * True if this call is being recorded.
   */
  recording?: boolean;
  /**
   * A globally unique identifier for the recording associated with this call.
   */
  recordingId?: string;
  /**
   * State of recording on this call.
   * Allowed values: none, active, paused
   */
  recordingState?: "none" | "active" | "paused";
  /**
   * The UUID of the script to use.
   */
  scriptId?: string;
  /**
   * True when the recording of this call is in secure pause status.
   */
  securePause?: boolean;
  /**
   * The time line of the participant's call, divided into activity segments.
   */
  segments?: Segment[];
  /**
   * Address and name data for a call endpoint.
   */
  self?: Address;
  /**
   * The timestamp the communication has when it is first put into an alerting state. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startAlertingTime?: string;
  /**
   * The timestamp the call was placed on hold in the cloud clock if the call is currently on hold. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startHoldTime?: string;
  /**
   * The connection state of this communication.
   * Allowed values: alerting, dialing, contacting, offering, connected, disconnected, terminated, converting, uploading, transmitting, none
   */
  state?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "converting" | "uploading" | "transmitting" | "none";
  /**
   * Indicates how call reaches the agent.
   */
  transferSource?: string;
  /**
   * User to User Information (UUI) data managed by SIP session application.
   */
  uuiData?: string;
  /**
   * Call wrap up or disposition data.
   */
  wrapup?: Wrapup;
}

export interface CallRecord {
  /**
   * Timestamp of the last attempt to reach this number. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  lastAttempt?: string;
  /**
   * Result of the last attempt to reach this number
   * @readonly
   */
  lastResult?: string;
}

export interface CallableContactsDiagnostic {
  /**
   * Attempt limits for the campaign's contact list
   * @readonly
   */
  attemptLimits?: DomainEntityRef;
  /**
   * Callable time sets for the campaign
   * @readonly
   */
  callableTimeSet?: DomainEntityRef;
  /**
   * Do not call lists for the campaign
   * @readonly
   */
  dncLists?: DomainEntityRef[];
  /**
   * Rule sets for the campaign
   * @readonly
   */
  ruleSets?: DomainEntityRef[];
}

export interface CallableTime {
  /**
   * The name for the callable time.
   */
  name?: string;
  /**
   * The time intervals for which it is acceptable to place outbound calls.
   */
  timeSlots: CampaignTimeSlot[];
  /**
   * The time zone for the time slots; for example, Africa/Abidjan. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZoneId: string;
}

export interface CallableTimeSet {
  /**
   * The list of CallableTimes for which it is acceptable to place outbound calls.
   */
  callableTimes: CallableTime[];
  /**
   * Creation time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Last modified time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The name of the CallableTimeSet.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Required for updates, must match the version number of the most recent update
   */
  version?: number;
}

export interface CallableTimeSetEntityListing {
  entities?: CallableTimeSet[];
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

export interface CallableWindow {
  /**
   * The time interval to place outbound calls, for contacts that can be mapped to a time zone.
   */
  mapped?: AtzmTimeSlot;
  /**
   * The time interval and time zone to place outbound calls, for contacts that cannot be mapped to a time zone.
   */
  unmapped?: AtzmTimeSlotWithTimeZone;
}

export interface CallbackBasic {
  /**
   * After-call work for the communication.
   */
  afterCallWork?: AfterCallWork;
  /**
   * Indicates if after-call work is required for a communication. Only used when the ACW Setting is Agent Requested.
   */
  afterCallWorkRequired?: boolean;
  /**
   * The id of the config for automatically placing the callback (and handling the disposition). If null, the callback will not be placed automatically but routed to an agent as per normal.
   */
  automatedCallbackConfigId?: string;
  /**
   * The phone number(s) to use to place the callback.
   */
  callbackNumbers?: string[];
  /**
   * The timestamp when this communication is scheduled in the provider clock. If this value is missing it indicates the callback will be placed immediately. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  callbackScheduledTime?: string;
  /**
   * The name of the user requesting a callback.
   */
  callbackUserName?: string;
  /**
   * The phone number displayed to recipients of the phone call. The value should conform to the E164 format.
   */
  callerId?: string;
  /**
   * The name displayed to recipients of the phone call.
   */
  callerIdName?: string;
  /**
   * The reported client IP of the phone for the call.
   */
  clientIpAddress?: string;
  /**
   * The timestamp when this communication was connected in the cloud clock. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  connectedTime?: string;
  /**
   * The preview data to be used when this callback is a Preview.
   */
  dialerPreview?: DialerPreview;
  /**
   * The direction of the call
   * Allowed values: inbound, outbound
   */
  direction?: "inbound" | "outbound";
  /**
   * System defined string indicating what caused the communication to disconnect. Will be null until the communication disconnects.
   * Allowed values: endpoint, client, system, timeout, transfer, transfer.conference, transfer.consult, transfer.forward, transfer.noanswer, transfer.notavailable, transport.failure, error, peer, other, spam, uncallable
   */
  disconnectType?: string;
  /**
   * The timestamp when this communication disconnected from the conversation in the provider clock. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  disconnectedTime?: string;
  /**
   * True if the call for the callback uses external dialing.
   */
  externalCampaign?: boolean;
  /**
   * True if this call is held and the person on this side hears silence.
   */
  held?: boolean;
  /**
   * A globally unique identifier for this communication.
   */
  id?: string;
  /**
   * The initial connection state of this communication.
   * Allowed values: alerting, dialing, contacting, offering, connected, disconnected, terminated, scheduled, none
   */
  initialState?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "scheduled" | "none";
  /**
   * The id of the peer communication corresponding to a matching leg for this communication.
   */
  peerId?: string;
  /**
   * The source provider for the callback.
   */
  provider?: string;
  /**
   * Represents the queue settings for this media type.
   */
  queueMediaSettings?: ConversationQueueMediaSettings;
  /**
   * The UUID of the script to use.
   */
  scriptId?: string;
  /**
   * The time line of the participant's callback, divided into activity segments.
   */
  segments?: Segment[];
  /**
   * True if the ability to skip a callback should be enabled.
   */
  skipEnabled?: boolean;
  /**
   * The timestamp the communication has when it is first put into an alerting state. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startAlertingTime?: string;
  /**
   * The timestamp the callback was placed on hold in the cloud clock if the callback is currently on hold. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startHoldTime?: string;
  /**
   * The connection state of this communication.
   * Allowed values: alerting, dialing, contacting, offering, connected, disconnected, terminated, scheduled, none
   */
  state?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "scheduled" | "none";
  /**
   * The number of seconds before the system automatically places a call for a callback.  0 means the automatic placement is disabled.
   */
  timeoutSeconds?: number;
  /**
   * The voicemail data to be used when this callback is an ACD voicemail.
   */
  voicemail?: Voicemail;
  /**
   * Call wrap up or disposition data.
   */
  wrapup?: Wrapup;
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

export interface Campaign {
  /**
   * The targeted compliance abandon rate percentage. Required for power and predictive campaigns.
   */
  abandonRate?: number;
  /**
   * Name of the contact list column containing the id of the agent who owns the record. Only applicable to preview campaigns.
   */
  agentOwnedColumn?: string;
  /**
   * Indicates (when true) that the campaign will remain on after contacts are depleted, allowing additional contacts to be appended/added to the contact list and processed by the still-running campaign. The campaign can still be turned off manually.
   */
  alwaysRunning?: boolean;
  /**
   * The language the edge will use to analyze the call.
   */
  callAnalysisLanguage?: string;
  /**
   * The call analysis response set to handle call analysis results from the edge. Required for all dialing modes except preview.
   */
  callAnalysisResponseSet?: DomainEntityRef;
  /**
   * The callable time set for this campaign to check before placing a call.
   */
  callableTimeSet?: DomainEntityRef;
  /**
   * The option manages the auto-answer callback calls
   */
  callbackAutoAnswer?: boolean;
  /**
   * The caller id phone number to be displayed on the outbound call.
   */
  callerAddress: string;
  /**
   * The caller id name to be displayed on the outbound call.
   */
  callerName: string;
  /**
   * The current status of the Campaign. A Campaign may be turned 'on' or 'off'. Required for updates.
   * Allowed values: on, stopping, off, complete, invalid, forced_off, forced_stopping
   */
  campaignStatus?: "on" | "stopping" | "off" | "complete" | "invalid" | "forced_off" | "forced_stopping";
  /**
   * The ContactList for this Campaign to dial.
   */
  contactList: DomainEntityRef;
  /**
   * Filter to apply to the contact list before dialing. Currently a campaign can only have one filter applied.
   */
  contactListFilters?: DomainEntityRef[];
  /**
   * The order in which to sort contacts for dialing, based on a column.
   */
  contactSort?: ContactSort;
  /**
   * The order in which to sort contacts for dialing, based on up to four columns.
   */
  contactSorts?: ContactSort[];
  /**
   * Creation time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Last modified time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * Campaign diagnostics settings
   */
  diagnosticsSettings?: DiagnosticsSettings;
  /**
   * The strategy this Campaign will use for dialing.
   * Allowed values: agentless, preview, power, predictive, progressive, external
   */
  dialingMode: "agentless" | "preview" | "power" | "predictive" | "progressive" | "external";
  /**
   * The division this campaign belongs to.
   */
  division?: DomainEntityRef;
  /**
   * DncLists for this Campaign to check before placing a call.
   */
  dncLists?: DomainEntityRef[];
  /**
   * Settings for dynamic queueing of contacts.
   */
  dynamicContactQueueingSettings?: DynamicContactQueueingSettings;
  /**
   * Dynamic line balancing settings
   */
  dynamicLineBalancingSettings?: DynamicLineBalancingSettings;
  /**
   * The EdgeGroup that will place the calls. Required for all dialing modes except preview.
   */
  edgeGroup?: DomainEntityRef;
  /**
   * A list of current error conditions associated with the campaign.
   * @readonly
   */
  errors?: RestErrorDetail[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The maximum number of calls that can be placed per agent on this campaign
   */
  maxCallsPerAgent?: number;
  /**
   * The maximum number of calls that can be placed per agent on this campaign with decimal precision
   */
  maxCallsPerAgentDecimal?: number;
  /**
   * The name of the Campaign.
   */
  name: string;
  /**
   * How long to wait before dispositioning a call as 'no-answer'. Default 30 seconds. Only applicable to non-preview campaigns.
   */
  noAnswerTimeout?: number;
  /**
   * The number of outbound lines to be concurrently dialed. Only applicable to non-preview campaigns; only required for agentless.
   */
  outboundLineCount?: number;
  /**
   * The ContactPhoneNumberColumns on the ContactList that this Campaign should dial.
   */
  phoneColumns: PhoneColumn[];
  /**
   * Option to enable precise dialing
   */
  preciseDialingEnabled?: boolean;
  /**
   * Option to enable preview auto end
   */
  previewAutoEnd?: boolean;
  /**
   * The number of seconds before a call will be automatically placed on a preview. A value of 0 indicates no automatic placement of calls. Only applicable to preview campaigns.
   */
  previewTimeOutSeconds?: number;
  /**
   * The priority of this campaign relative to other campaigns that are running on the same queue. 5 is the highest priority, 1 the lowest.
   */
  priority?: number;
  /**
   * The Queue for this Campaign to route calls to. Required for all dialing modes except agentless.
   */
  queue?: DomainEntityRef;
  /**
   * Rule sets to be applied while this campaign is dialing.
   */
  ruleSets?: DomainEntityRef[];
  /**
   * The Script to be displayed to agents that are handling outbound calls. Required for all dialing modes except agentless.
   */
  script?: DomainEntityRef;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The identifier of the site to be used for dialing; can be set in place of an edge group.
   */
  site?: DomainEntityRef;
  /**
   * The skill columns on the ContactList that this Campaign should take into account when dialing
   */
  skillColumns?: string[];
  /**
   * Whether or not agents can skip previews without placing a call. Only applicable for preview campaigns.
   */
  skipPreviewDisabled?: boolean;
  /**
   * Required for updates, must match the version number of the most recent update
   */
  version?: number;
}

export interface CampaignBusinessCategoryMetrics {
  /**
   * Number of calls categorized as business failure
   */
  failureCount?: number;
  /**
   * Number of calls categorized as business neutral
   */
  neutralCount?: number;
  /**
   * Number of calls categorized as business success
   */
  successCount?: number;
}

export interface CampaignDiagnosticCampaignHealthState {
  /**
   * End datetime of the health state. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateEnd?: string;
  /**
   * Start datetime of the health state. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStart?: string;
  /**
   * Campaign health state name
   * Allowed values: healthy, WaitingForAgents, WaitingForContacts, WaitingForLines, WarnThresholdCPS, WarnMaxCPAalarm
   */
  state?: "healthy" | "WaitingForAgents" | "WaitingForContacts" | "WaitingForLines" | "WarnThresholdCPS" | "WarnMaxCPAalarm";
}

export interface CampaignDiagnosticCampaignState {
  /**
   * End datetime of the state. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateEnd?: string;
  /**
   * Start datetime of the state. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStart?: string;
  /**
   * Dialing mode for the campaign state (e.g., "power", "preview", "predictive")
   * Allowed values: agentless, preview, power, predictive, progressive, external
   */
  dialingMode?: "agentless" | "preview" | "power" | "predictive" | "progressive" | "external";
  /**
   * Campaign status
   * Allowed values: on, stopping, off, complete, invalid, forced_off, forced_stopping
   */
  state?: "on" | "stopping" | "off" | "complete" | "invalid" | "forced_off" | "forced_stopping";
}

export interface CampaignDiagnosticConfigChange {
  /**
   * Type of operation applied
   * Allowed values: Update, Create, Delete
   */
  action?: "Update" | "Create" | "Delete";
  /**
   * Timestamp when the configuration change occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  date?: string;
  /**
   * Field name that was changed
   */
  field?: string;
  /**
   * New value assigned to the configuration field
   */
  value?: string;
}

export interface CampaignDiagnosticCurrentState {
  /**
   * Whether this campaign is set to always run
   */
  alwaysRunning?: boolean;
  /**
   * The campaign for which this is the current diagnostic state
   */
  campaign?: AddressableEntityRef;
  /**
   * The current status of the campaign
   * Allowed values: on, stopping, off, complete, invalid, forced_off, forced_stopping
   */
  campaignStatus?: "on" | "stopping" | "off" | "complete" | "invalid" | "forced_off" | "forced_stopping";
  /**
   * Configuration alert for this campaign is ON
   */
  configurationAlert?: boolean;
  /**
   * The configured abandon rate for this campaign
   */
  configuredAbandonRate?: number;
  /**
   * The configured calls per agent for this campaign
   */
  configuredCallsPerAgent?: number;
  /**
   * The timestamp when this state was captured. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  date?: string;
  /**
   * The dialing mode of the campaign
   * Allowed values: agentless, preview, power, predictive, progressive, external
   */
  dialingMode?: "agentless" | "preview" | "power" | "predictive" | "progressive" | "external";
  /**
   * The division this campaign belongs to
   */
  division?: AddressableEntityRef;
  /**
   * Whether the campaign is executed by Schedule
   */
  inSchedule?: boolean;
  /**
   * Whether the campaign is part of a sequence
   */
  inSequence?: boolean;
  /**
   * Operational alert for this campaign is ON
   */
  operationalAlert?: boolean;
  /**
   * The number of outbound lines to be concurrently dialed
   */
  outboundLineCount?: number;
  /**
   * Relative weight of this campaign in dynamic line balancing
   */
  relativeWeight?: number;
  /**
   * Whether the contact list is shared across campaigns
   */
  sharedList?: boolean;
  /**
   * Structured validation results categorized into informational messages, operational alerts, and configuration alerts
   */
  validationReport?: CampaignDiagnosticValidationReport;
  /**
   * Whether the campaign is waiting for agents
   */
  waitingForAgents?: boolean;
  /**
   * Whether the campaign is waiting for contacts
   */
  waitingForContacts?: boolean;
  /**
   * Whether the campaign is waiting for lines
   */
  waitingForLines?: boolean;
  /**
   * Whether the campaign triggered the max calls per agent alarm
   */
  warnMaxCallsPerAgentAlarm?: boolean;
  /**
   * Whether the campaign is at the warning threshold for calls per second
   */
  warnThresholdCPS?: boolean;
}

export interface CampaignDiagnosticCurrentStateBulkRetrieveBody {
  /**
   * The IDs of the Campaigns to retrieve diagnostic state for.
   */
  campaignIds: string[];
  divisionIds?: string[];
}

export interface CampaignDiagnosticCurrentStateEntityListing {
  entities?: CampaignDiagnosticCurrentState[];
  total?: number;
}

export interface CampaignDiagnosticSummary {
  /**
   * Array of campaign health states
   */
  campaignHealthStates?: CampaignDiagnosticCampaignHealthState[];
  /**
   * Campaign ID
   */
  campaignId?: string;
  /**
   * Array of diagnostic windows
   */
  campaignInfo?: CampaignDiagnosticWindow[];
  /**
   * Array of campaign states
   */
  campaignStates?: CampaignDiagnosticCampaignState[];
  /**
   * Configuration changes occurring within the time window
   */
  configChanges?: CampaignDiagnosticConfigChange[];
  /**
   * End of the interval. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateEnd?: string;
  /**
   * Start of the interval. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStart?: string;
}

export interface CampaignDiagnosticUserParam {
  /**
   * Parameter name
   */
  key?: string;
  /**
   * Parameter value
   */
  value?: string;
}

export interface CampaignDiagnosticValidationReport {
  /**
   * Validation entries that contribute to configuration alerts
   */
  configurationAlertItems?: CampaignDiagnosticValidationReportItem[];
  /**
   * Informational validation messages
   */
  infoMessageItems?: CampaignDiagnosticValidationReportItem[];
  /**
   * Validation entries that contribute to operational alerts
   */
  operationalAlertItems?: CampaignDiagnosticValidationReportItem[];
}

export interface CampaignDiagnosticValidationReportItem {
  /**
   * Identifier of the validation rule that fired
   */
  errorCode?: string;
  /**
   * Templating parameters associated with this validation entry
   */
  userParams?: CampaignDiagnosticUserParam[];
}

export interface CampaignDiagnosticWindow {
  /**
   * End datetime of the window. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateEnd?: string;
  /**
   * Start datetime of the window. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStart?: string;
  /**
   * Name of informational attribute
   * Allowed values: WarnMaxCPAalarm
   */
  state?: "WarnMaxCPAalarm";
}

export interface CampaignDiagnostics {
  /**
   * Campaign properties that can impact which contacts are callable
   * @readonly
   */
  callableContacts?: CallableContactsDiagnostic;
  /**
   * A list of current error conditions associated with the campaign.
   * @readonly
   */
  campaignErrors?: RestErrorDetail[];
  /**
   * Information regarding the campaign's skills
   * @readonly
   */
  campaignSkillStatistics?: CampaignSkillStatistics;
  /**
   * Information regarding the campaign's effective available agents.
   * @readonly
   */
  effectiveIdleAgents?: number;
  /**
   * Number of contacts that don't match filter. This is currently supported only for Campaigns with dynamic filter on.
   * @readonly
   */
  filteredOutContactsCount?: number;
  /**
   * Information regarding the campaign's available agents.
   * @readonly
   */
  idleAgents?: number;
  /**
   * Information on the campaign's lines utilization.
   * @readonly
   */
  linesUtilization?: CampaignLinesUtilization;
  /**
   * Number of contacts called during the campaign.
   * @readonly
   */
  numberOfContactsCalled?: number;
  /**
   * Current number of outstanding interactions on the campaign
   * @readonly
   */
  outstandingInteractionsCount?: number;
  /**
   * Information regarding the campaign's queue
   * @readonly
   */
  queueUtilizationDiagnostic?: QueueUtilizationDiagnostic;
  /**
   * Information regarding the campaign's rule sets
   * @readonly
   */
  ruleSetDiagnostics?: RuleSetDiagnostic[];
  /**
   * Current number of scheduled interactions on the campaign
   * @readonly
   */
  scheduledInteractionsCount?: number;
  /**
   * Current number of time zone rescheduled calls on the campaign
   * @readonly
   */
  timeZoneRescheduledCallsCount?: number;
  /**
   * Total number of contacts in the campaign.
   * @readonly
   */
  totalNumberOfContacts?: number;
}

export interface CampaignDivisionView {
  /**
   * The division to which this entity belongs.
   */
  division?: Division;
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

export interface CampaignDivisionViewListing {
  entities?: CampaignDivisionView[];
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

export interface CampaignEntityListing {
  entities?: Campaign[];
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

export interface CampaignInteraction {
  /**
   * Boolean value if there is an active preview call on the interaction
   */
  activePreviewCall?: boolean;
  agent?: DomainEntityRef;
  /**
   * The time when the agent or system places the call. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  callPlacedTime?: string;
  /**
   * The time when the agent was connected to the call. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  callRoutedTime?: string;
  callerAddress?: string;
  callerName?: string;
  campaign?: DomainEntityRef;
  contact?: DomainEntityRef;
  conversation?: ConversationBasic;
  /**
   * The time when dialer created the interaction. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  creationTime?: string;
  destinationAddress?: string;
  /**
   * conversation participant id that is the dialer system participant to monitor the call from dialer perspective
   */
  dialerSystemParticipantId?: string;
  dialingMode?: string;
  /**
   * Describes what happened with call analysis for instance: disposition.classification.callable.person, disposition.classification.callable.noanswer
   * Allowed values: DISCONNECT, LIVE_VOICE, BUSY, MACHINE, NO_ANSWER, SIT_CALLABLE, SIT_UNCALLABLE, FAX
   */
  disposition?: "DISCONNECT" | "LIVE_VOICE" | "BUSY" | "MACHINE" | "NO_ANSWER" | "SIT_CALLABLE" | "SIT_UNCALLABLE" | "FAX";
  id?: string;
  /**
   * The time when the last preview of the interaction was wrapped up. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  lastActivePreviewWrapupTime?: string;
  /**
   * The time when the customer and routing participant are connected. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  previewConnectedTime?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  previewPopDeliveredTime?: string;
  queue?: DomainEntityRef;
  script?: DomainEntityRef;
  /**
   * Any skills that are attached to the call for routing
   */
  skills?: DomainEntityRef[];
}

export interface CampaignInteractions {
  campaign?: DomainEntityRef;
  interactingInteractions?: CampaignInteraction[];
  pendingInteractions?: CampaignInteraction[];
  previewingInteractions?: CampaignInteraction[];
  proceedingInteractions?: CampaignInteraction[];
  scheduledInteractions?: CampaignInteraction[];
}

export interface CampaignLinesUtilization {
  /**
   * Number of outbound lines assigned to the campaign
   */
  assignedOutboundLines?: number;
  /**
   * Total number of available outbound lines in Campaign's Edge Group or Site
   */
  totalAvailableOutboundLines?: number;
}

export interface CampaignOutboundLinesAllocation {
  /**
   * The Campaign
   */
  campaign?: DomainEntityRef;
  /**
   * The relative weight of the campaign
   */
  campaignWeight?: number;
  /**
   * true if relative weight of the campaign is not explicitly specified, false otherwise
   */
  legacyWeight?: boolean;
  /**
   * The number of lines dynamically assigned to the campaign
   */
  linesAssigned?: number;
}

/**
 * Lines distribution information or Campaign's Edge Group or Site
 */
export interface CampaignOutboundLinesDistribution {
  /**
   * Number of available outbound lines in Campaign's Edge Group or Site
   */
  availableOutboundLines?: number;
  /**
   * The Campaign for which dialing group distribution information was requested
   */
  campaign?: AddressableEntityRef;
  /**
   * Information about campaigns using dynamic lines allocation in Campaign's Edge Group or Site
   */
  campaignsWithDynamicallyAllocatedLines?: CampaignOutboundLinesAllocation[];
  /**
   * Information about campaigns with reserving lines in Campaign's Edge Group or Site
   */
  campaignsWithReservedLines?: CampaignOutboundLinesReservation[];
  /**
   * Maximum ratio of dialer calls to Campaign's Edge Group or Site capacity
   */
  maxLineUtilization?: number;
  /**
   * Maximum outbound calls that can be placed for Campaign's Edge Group or Site
   */
  maxOutboundLineCount?: number;
  /**
   * Number of reserved outbound lines in Campaign's Edge Group or Site
   */
  reservedLines?: number;
}

export interface CampaignOutboundLinesReservation {
  /**
   * The Campaign
   */
  campaign?: DomainEntityRef;
  /**
   * The number of lines reserved for the campaign
   */
  linesReserved?: number;
}

/**
 * Campaign patch request
 */
export interface CampaignPatchRequest {
  /**
   * The targeted compliance abandon rate percentage
   */
  abandonRate?: number;
  /**
   * Dynamic line balancing settings
   */
  dynamicLineBalancingSettings?: DynamicLineBalancingSettingsPatchRequest;
  /**
   * The maximum number of calls that can be placed per agent on this campaign
   */
  maxCallsPerAgent?: number;
  /**
   * The number of outbound lines to be concurrently dialed.
   */
  outboundLineCount?: number;
  /**
   * The Queue for this Campaign to route calls to.
   */
  queue?: AddressableEntityRef;
}

export interface CampaignPerformanceData {
  /**
   * Calls per agent adjusted by pace
   */
  adjustedCallsPerAgent?: number;
  /**
   * Information on the campaign's business category metrics
   */
  businessCategoryMetrics?: CampaignBusinessCategoryMetrics;
  /**
   * Identifier of the campaign
   */
  campaign: DomainEntityRef;
  /**
   * The status of the campaign
   * Allowed values: on, stopping, off, complete, invalid, forced_off, forced_stopping
   */
  campaignStatus?: "on" | "stopping" | "off" | "complete" | "invalid" | "forced_off" | "forced_stopping";
  /**
   * Information regarding the campaign's connect rate
   */
  contactRate?: CampaignPerformanceDataContactRate;
  /**
   * The strategy this Campaign will use for dialing
   * Allowed values: agentless, preview, power, predictive, progressive, external
   */
  dialingMode?: "agentless" | "preview" | "power" | "predictive" | "progressive" | "external";
  /**
   * The division the campaign belongs to
   */
  division?: AddressableEntityRef;
  /**
   * Number of effective available agents not currently being utilized
   */
  effectiveIdleAgents?: number;
  /**
   * Number of available agents not currently being utilized
   */
  idleAgents?: number;
  /**
   * Information on the campaign's lines utilization
   */
  linesUtilization?: CampaignLinesUtilization;
  /**
   * Number of campaign calls currently ongoing
   */
  outstandingCalls?: number;
  /**
   * Information on the campaign's progress
   */
  progress?: CampaignPerformanceDataProgress;
  /**
   * Information on the campaign's number of Right Party Contacts
   */
  rightPartyContactsCount?: number;
  /**
   * Number of campaign calls currently scheduled
   */
  scheduledCalls?: number;
}

export interface CampaignPerformanceDataContactRate {
  /**
   * Ratio of connects to attempts
   */
  connectRatio?: number;
}

export interface CampaignPerformanceDataListing {
  entities?: CampaignPerformanceData[];
}

export interface CampaignPerformanceDataProgress {
  /**
   * Percentage of contacts processed during the campaign
   */
  percentage?: number;
}

export interface CampaignProgress {
  /**
   * Identifier of the campaign
   */
  campaign: DomainEntityRef;
  /**
   * Identifier of the contact list
   */
  contactList: DomainEntityRef;
  /**
   * Number of contacts called during the campaign
   * @readonly
   */
  numberOfContactsCalled?: number;
  /**
   * Number of contacts messaged during the campaign
   * @readonly
   */
  numberOfContactsMessaged?: number;
  /**
   * Number of contacts skipped during the campaign
   * @readonly
   */
  numberOfContactsSkipped?: Record<string, number>;
  /**
   * Percentage of contacts processed during the campaign
   * @readonly
   */
  percentage?: number;
  /**
   * Total number of contacts in the campaign
   * @readonly
   */
  totalNumberOfContacts?: number;
}

export interface CampaignRule {
  /**
   * The list of actions that are executed if the conditions are satisfied.
   */
  campaignRuleActions: CampaignRuleAction[];
  /**
   * The list of conditions that are evaluated on the entities.
   */
  campaignRuleConditions: CampaignRuleCondition[];
  /**
   * The list of entities that this CampaignRule monitors.
   */
  campaignRuleEntities: CampaignRuleEntities;
  /**
   * CampaignRule processing algorithm
   * Allowed values: v2
   */
  campaignRuleProcessing?: "v2";
  /**
   * List of condition groups that are evaluated, used only with campaignRuleProcessing="v2"
   */
  conditionGroups?: CampaignRuleConditionGroup[];
  /**
   * Creation time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Last modified time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * Whether or not this CampaignRule is currently enabled. Required on updates.
   */
  enabled?: boolean;
  /**
   * CampaignRule execution settings
   */
  executionSettings?: CampaignRuleExecutionSettings;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  matchAnyConditions?: boolean;
  /**
   * The name of the CampaignRule.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The time zone to use for date-time conditions.
   */
  timeZoneId?: string;
  /**
   * Required for updates, must match the version number of the most recent update
   */
  version?: number;
  /**
   * A list of current warning conditions associated with the campaign rule.
   * @readonly
   */
  warnings?: CampaignRuleWarning[];
}

export interface CampaignRuleAction {
  /**
   * The action to take on the campaignRuleActionEntities.
   * Allowed values: turnOnCampaign, turnOffCampaign, turnOnSequence, turnOffSequence, setCampaignPriority, recycleCampaign, setCampaignDialingMode, setCampaignAbandonRate, setCampaignNumberOfLines, setCampaignWeight, setCampaignMaxCallsPerAgent, setCampaignMessagesPerMinute, changeCampaignQueue, changeCampaignTemplate, setCampaignReservation
   */
  actionType: string;
  /**
   * The list of entities that this action will apply to.
   */
  campaignRuleActionEntities: CampaignRuleActionEntities;
  id?: string;
  /**
   * The parameters for the CampaignRuleAction. Required for certain actionTypes.
   */
  parameters?: CampaignRuleParameters;
}

export interface CampaignRuleActionEntities {
  /**
   * The list of campaigns for a CampaignRule to monitor. Required if the CampaignRule has any conditions that run on a campaign.
   */
  campaigns?: DomainEntityRef[];
  /**
   * The list of Email campaigns for a CampaignRule to monitor. Required if the CampaignRule has any conditions that run on a Email campaign.
   */
  emailCampaigns?: DomainEntityRef[];
  /**
   * The list of sequences for a CampaignRule to monitor. Required if the CampaignRule has any conditions that run on a sequence.
   */
  sequences?: DomainEntityRef[];
  /**
   * The list of SMS campaigns for a CampaignRule to monitor. Required if the CampaignRule has any conditions that run on a SMS campaign.
   */
  smsCampaigns?: DomainEntityRef[];
  /**
   * If true, the CampaignRuleAction will apply to the same entity that triggered the CampaignRuleCondition.
   */
  useTriggeringEntity?: boolean;
}

export interface CampaignRuleCampaignRunTimeSettings {
  /**
   * When true counts all campaign running time, otherwise only running time that a campaign was not waiting. Default: true
   */
  includeWaitingTime?: boolean;
}

export interface CampaignRuleCampaignWaitTimeSettings {
  /**
   * Campaign wait type
   * Allowed values: WaitingForAgents, WaitingForContacts, WaitingForLines
   */
  waitType: "WaitingForAgents" | "WaitingForContacts" | "WaitingForLines";
}

export interface CampaignRuleCondition {
  /**
   * Settings for campaignRunTime conditions
   */
  campaignRunTimeSettings?: CampaignRuleCampaignRunTimeSettings;
  /**
   * Settings for campaignWaitTime conditions
   */
  campaignWaitTimeSettings?: CampaignRuleCampaignWaitTimeSettings;
  /**
   * The type of condition to evaluate.
   * Allowed values: campaignProgress, campaignAgents, campaignRecordsAttempted, campaignContactsMessaged, campaignBusinessSuccess, campaignBusinessFailure, campaignBusinessNeutral, campaignValidAttempts, campaignRightPartyContacts, timeOfDay, dayOfWeek, dayOfMonth, weekDayOfMonth, specificDate, campaignRunTime, campaignWaitTime
   */
  conditionType: string;
  /**
   * Parameters for conditions (timeOfDay, dayOfWeek, dayOfMonth, weekDayOfMonth and specificDate)
   */
  dateTimeParameters?: CampaignRuleDateTimeConditionParameters;
  id?: string;
  /**
   * The parameters for the CampaignRuleCondition.
   */
  parameters: CampaignRuleParameters;
}

export interface CampaignRuleConditionGroup {
  /**
   * The parameters for the CampaignRuleCondition.
   */
  conditions: CampaignRuleCondition[];
  /**
   * Whether or not this condition group should be evaluated as true if any of sub conditions is matched
   */
  matchAnyConditions: boolean;
}

export interface CampaignRuleDateTimeConditionParameters {
  /**
   * Parameters for "dayOfMonth" conditionType
   */
  dayOfMonth?: CampaignRuleDayOfMonthParameters;
  /**
   * Parameters for "dayOfWeek" conditionType
   */
  dayOfWeek?: CampaignRuleDayOfWeekParameters;
  /**
   * If true, inverts the result of evaluating this sub-condition. Default is false
   */
  inverted?: boolean;
  /**
   * Parameters for "specificDate" conditionType
   */
  specificDate?: CampaignRuleSpecificDateParameters;
  /**
   * Parameters for "timeOfDay" conditionType
   */
  timeOfDay?: CampaignRuleTimeOfDayParameters;
  /**
   * Parameters for "weekDayOfMonth" conditionType
   */
  weekDayOfMonth?: CampaignRuleWeekDayOfMonthParameters;
}

export interface CampaignRuleDayOfMonthInterval {
  /**
   * The maximum value of month (exact day: 1-31 or "LAST_DAY") for the "between" operator
   */
  max?: string;
  /**
   * The minimal day of month (exact day: 1-31) for the "between" operator
   */
  min?: string;
}

export interface CampaignRuleDayOfMonthParameters {
  /**
   * The operand for the "in" operator, each element can be either exact day (1,31) or "LAST_DAY", "EVEN_DAY", "ODD_DAY"
   */
  inSet?: string[];
  /**
   * The interval operand for the "between" operator
   */
  interval?: CampaignRuleDayOfMonthInterval;
  /**
   * The operand for the "before" and "after" operators, can be either exact day (1-31) or "LAST_DAY"
   */
  thresholdValue?: string;
}

export interface CampaignRuleDayOfWeekInterval {
  /**
   * The maximum value of the interval in 1-7 (Monday-Sunday). Required for the "between" operator
   */
  max?: number;
  /**
   * The minimum value of the interval in 1-7 (Monday-Sunday). Required for the "between" operator
   */
  min?: number;
}

export interface CampaignRuleDayOfWeekParameters {
  /**
   * The operand for the "in" operator, each value in 1-7 (Monday-Sunday) format
   */
  inSet?: number[];
  /**
   * The operand for the "between" operator
   */
  interval?: CampaignRuleDayOfWeekInterval;
}

export interface CampaignRuleEntities {
  /**
   * The list of campaigns for a CampaignRule to monitor. Required if the CampaignRule has any conditions that run on a campaign.
   */
  campaigns?: DomainEntityRef[];
  /**
   * The list of Email campaigns for a CampaignRule to monitor. Required if the CampaignRule has any conditions that run on a Email campaign.
   */
  emailCampaigns?: DomainEntityRef[];
  /**
   * The list of sequences for a CampaignRule to monitor. Required if the CampaignRule has any conditions that run on a sequence.
   */
  sequences?: DomainEntityRef[];
  /**
   * The list of SMS campaigns for a CampaignRule to monitor. Required if the CampaignRule has any conditions that run on a SMS campaign.
   */
  smsCampaigns?: DomainEntityRef[];
}

export interface CampaignRuleEntityListing {
  entities?: CampaignRule[];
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

export interface CampaignRuleExecutionSettings {
  /**
   * Execution control frequency
   * Allowed values: onEachTrigger, oncePerDay
   */
  frequency: "onEachTrigger" | "oncePerDay";
  /**
   * The time zone for the execution control frequency="oncePerDay"; for example, Africa/Abidjan. This property is ignored when frequency is not "oncePerDay"
   */
  timeZoneId?: string;
}

export interface CampaignRuleParameters {
  /**
   * The abandon rate to set a campaign to. Required for the 'setCampaignAbandonRate' action.
   */
  abandonRate?: number;
  /**
   * The dialing mode to set a campaign to. Required for the 'setCampaignDialingMode' action.
   * Allowed values: agentless, preview, power, predictive, progressive, external
   */
  dialingMode?: "agentless" | "preview" | "power" | "predictive" | "progressive" | "external";
  /**
   * The content template to set a Email campaign to.
   */
  emailContentTemplate?: DomainEntityRef;
  /**
   * The number of messages per minute to set a Email messaging campaign to.
   */
  emailMessagesPerMinute?: number;
  /**
   * ISO-8601 Duration for which condition expression must be continuously true before condition is evaluated as true
   */
  forDuration?: Duration;
  /**
   * The maximum number of calls per agent to set a campaign to. Required for the 'setCampaignMaxCallsPerAgent' action.
   */
  maxCallsPerAgent?: number;
  /**
   * The number of messages per minute to set a messaging campaign to.
   */
  messagesPerMinute?: number;
  /**
   * The operator for comparison. Required for a CampaignRuleCondition.
   * Allowed values: equals, greaterThan, greaterThanEqualTo, lessThan, lessThanEqualTo, before, after, between, in
   */
  operator?: "equals" | "greaterThan" | "greaterThanEqualTo" | "lessThan" | "lessThanEqualTo" | "before" | "after" | "between" | "in";
  /**
   * The  number of outbound lines to set a campaign to. Required for the 'setCampaignNumberOfLines' action.
   */
  outboundLineCount?: number;
  /**
   * The priority to set a campaign to. Required for the 'setCampaignPriority' action.
   * Allowed values: 1, 2, 3, 4, 5
   */
  priority?: "1" | "2" | "3" | "4" | "5";
  /**
   * The queue a campaign to. Required for the 'changeCampaignQueue' action.
   */
  queue?: DomainEntityRef;
  /**
   * The relative weight to set a campaign to. Required for the 'setCampaignWeight' action.
   */
  relativeWeight?: number;
  /**
   * The content template to set a SMS campaign to.
   */
  smsContentTemplate?: DomainEntityRef;
  /**
   * The number of messages per minute to set a SMS messaging campaign to.
   */
  smsMessagesPerMinute?: number;
  /**
   * The value for comparison. Required for a CampaignRuleCondition.
   */
  value?: string;
}

export interface CampaignRuleSpecificDateInterval {
  /**
   * The maximum value of the interval in yyyy-MM-dd format (if includeYear=true) or in MM-dd format (if includeYear=false). Required for the "between" operator
   */
  max?: string;
  /**
   * The minimum value of the interval in yyyy-MM-dd format (if includeYear=true) or in MM-dd format (if includeYear=false). Required for the "between" operator
   */
  min?: string;
}

export interface CampaignRuleSpecificDateParameters {
  /**
   * If true, includes year in date comparison for specificDate type. When false, only month and day are compared. Default is true.
   */
  includeYear?: boolean;
  /**
   * The operand for the "between" operator
   */
  interval?: CampaignRuleSpecificDateInterval;
  /**
   * The operand for the "equals", "after" and "before" operators in yyyy-MM-dd (if includeYear=true) or MM-dd (if includeYear=false) format.
   */
  thresholdValue?: string;
}

export interface CampaignRuleTimeOfDayInterval {
  /**
   * Time is represented as an ISO-8601 string without a timezone. For example: HH:mm:ss.SSS
   */
  max?: string;
  /**
   * Time is represented as an ISO-8601 string without a timezone. For example: HH:mm:ss.SSS
   */
  min?: string;
}

export interface CampaignRuleTimeOfDayParameters {
  /**
   * The operand for the "between" operator
   */
  interval?: CampaignRuleTimeOfDayInterval;
  /**
   * Time is represented as an ISO-8601 string without a timezone. For example: HH:mm:ss.SSS
   */
  thresholdValue?: string;
}

export interface CampaignRuleWarning {
  /**
   * Warning code for this warning.
   * Allowed values: ConditionsNoEntities, ConditionsNoSequences, ConditionsNoCampaigns, ConditionsNoMessagingCampaigns, ActionNoEntities, ActionNoSequences, ActionNoCampaigns, ActionNoMessagingCampaigns, NoQueue, NoContentTemplates, NoSmsContentTemplate, NoEmailContentTemplate, ConditionsWaitingForLinesOnlyPreviewOrExternal, ConditionsWaitingForAgentsOnlyAgentless
   */
  code: string;
  /**
   * Warning message for this warning.
   */
  message: string;
  /**
   * Additional warning information
   */
  params?: CampaignRuleWarningParameters;
}

export interface CampaignRuleWarningParameters {
  /**
   * ID of action
   */
  actionId?: string;
  /**
   * Type of action
   * Allowed values: turnOnCampaign, turnOffCampaign, turnOnSequence, turnOffSequence, setCampaignPriority, recycleCampaign, setCampaignDialingMode, setCampaignAbandonRate, setCampaignNumberOfLines, setCampaignWeight, setCampaignMaxCallsPerAgent, setCampaignMessagesPerMinute, changeCampaignQueue, changeCampaignTemplate, setCampaignReservation
   */
  actionType?: string;
  /**
   * ID of condition
   */
  conditionId?: string;
  /**
   * Type of condition
   * Allowed values: campaignProgress, campaignAgents, campaignRecordsAttempted, campaignContactsMessaged, campaignBusinessSuccess, campaignBusinessFailure, campaignBusinessNeutral, campaignValidAttempts, campaignRightPartyContacts, timeOfDay, dayOfWeek, dayOfMonth, weekDayOfMonth, specificDate, campaignRunTime, campaignWaitTime
   */
  conditionType?: string;
}

export interface CampaignRuleWeekDayOfMonth {
  /**
   * Day of week (1-7)
   */
  dayOfWeek: number;
  /**
   * Month (1-12)
   */
  month?: number;
  /**
   * Occurrence 1-4, -1 (last)
   */
  occurrence?: number;
}

export interface CampaignRuleWeekDayOfMonthInterval {
  /**
   * The maximum value of the interval. Required for the "between" operator
   */
  max: CampaignRuleWeekDayOfMonth;
  /**
   * The minimum value of the interval. Required for the "between" operator
   */
  min: CampaignRuleWeekDayOfMonth;
}

export interface CampaignRuleWeekDayOfMonthParameters {
  /**
   * The operand for the "between" operator
   */
  interval?: CampaignRuleWeekDayOfMonthInterval;
  /**
   * The operand for the "equals", "before" and "after" operators
   */
  thresholdValue?: CampaignRuleWeekDayOfMonth;
}

export interface CampaignSchedule {
  /**
   * The Campaign that this CampaignSchedule is for.
   */
  campaign: DivisionedDomainEntityRef;
  /**
   * Creation time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Last modified time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * A list of intervals during which to run the associated Campaign.
   */
  intervals: ScheduleInterval[];
  name?: string;
  /**
   * Recurring schedules of the campaign
   */
  recurrences?: Reoccurrence[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The time zone for this CampaignSchedule. Defaults to UTC if empty or not provided. See here for a list of valid time zones https://www.iana.org/time-zones. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Required for updates, must match the version number of the most recent update
   */
  version?: number;
}

export interface CampaignSequence {
  /**
   * The ordered list of Campaigns that this CampaignSequence will run.
   */
  campaigns: DomainEntityRef[];
  /**
   * A zero-based index indicating which Campaign this CampaignSequence is currently on.
   * @readonly
   */
  currentCampaign: number;
  /**
   * Creation time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Last modified time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * Indicates if a sequence should repeat from the beginning after the last campaign completes. Default is false.
   */
  repeat?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The current status of the CampaignSequence. A CampaignSequence can be turned 'on' or 'off'.
   * Allowed values: on, off, complete
   */
  status: "on" | "off" | "complete";
  /**
   * A message indicating if and why a CampaignSequence has stopped unexpectedly.
   * @readonly
   */
  stopMessage?: string;
  /**
   * Required for updates, must match the version number of the most recent update
   */
  version?: number;
}

export interface CampaignSequenceEntityListing {
  entities?: CampaignSequence[];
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

export interface CampaignSkillStatistics {
  /**
   * Number of eligible agents with skills for campaign
   * @readonly
   */
  eligibleSkilledAgents?: number;
  /**
   * Number of available skill combinations for the campaign
   * @readonly
   */
  skillCombinations?: number;
}

export interface CampaignStats {
  /**
   * Calls per agent adjusted by pace
   * @readonly
   */
  adjustedCallsPerAgent?: number;
  /**
   * Information on the campaign's business category metrics
   * @readonly
   */
  businessCategoryMetrics?: CampaignBusinessCategoryMetrics;
  /**
   * Information regarding the campaign's connect rate
   * @readonly
   */
  contactRate?: ConnectRate;
  /**
   * Number of effective available agents not currently being utilized
   * @readonly
   */
  effectiveIdleAgents?: number;
  /**
   * Number of contacts that don't match filter. This is currently supported only for Campaigns with dynamic filter on.
   * @readonly
   */
  filteredOutContactsCount?: number;
  /**
   * Number of available agents not currently being utilized
   * @readonly
   */
  idleAgents?: number;
  /**
   * Information on the campaign's lines utilization
   * @readonly
   */
  linesUtilization?: CampaignLinesUtilization;
  /**
   * Number of campaign calls currently ongoing
   * @readonly
   */
  outstandingCalls?: number;
  /**
   * Information on the campaign's number of Right Party Contacts
   * @readonly
   */
  rightPartyContactsCount?: number;
  /**
   * Number of campaign calls currently scheduled
   * @readonly
   */
  scheduledCalls?: number;
  /**
   * Number of campaign calls currently timezone rescheduled
   * @readonly
   */
  timeZoneRescheduledCalls?: number;
  /**
   * Information on the campaign's valid attempts
   * @readonly
   */
  validAttempts?: number;
}

export interface CampaignTimeSlot {
  /**
   * The day of the interval. Valid values: [1-7], representing Monday through Sunday
   */
  day: number;
  /**
   * The start time of the interval as an ISO-8601 string, i.e. HH:mm:ss
   */
  startTime: string;
  /**
   * The end time of the interval as an ISO-8601 string, i.e. HH:mm:ss
   */
  stopTime: string;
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

export interface Cobrowsesession {
  /**
   * After-call work for the communication.
   */
  afterCallWork?: AfterCallWork;
  /**
   * Indicates if after-call work is required for a communication. Only used when the ACW Setting is Agent Requested.
   */
  afterCallWorkRequired?: boolean;
  /**
   * This value identifies the role of the co-browse client within the co-browse session (a client is a sharer or a viewer).
   */
  cobrowseRole?: string;
  /**
   * The co-browse session ID.
   */
  cobrowseSessionId?: string;
  /**
   * The timestamp when this communication was connected in the cloud clock. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  connectedTime?: string;
  /**
   * ID of co-browse participants for which this client has been granted control (list is empty if this client cannot control any shared pages).
   */
  controlling?: string[];
  /**
   * System defined string indicating what caused the communication to disconnect. Will be null until the communication disconnects.
   * Allowed values: endpoint, client, system, timeout, transfer, transfer.conference, transfer.consult, transfer.forward, transport.failure, error, peer, other, spam, uncallable
   */
  disconnectType?: string;
  /**
   * The timestamp when this communication disconnected from the conversation in the provider clock. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  disconnectedTime?: string;
  /**
   * A globally unique identifier for this communication.
   */
  id?: string;
  /**
   * The initial connection state of this communication.
   * Allowed values: alerting, dialing, contacting, offering, connected, disconnected, terminated, scheduled, none
   */
  initialState?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "scheduled" | "none";
  /**
   * The id of the peer communication corresponding to a matching leg for this communication.
   */
  peerId?: string;
  /**
   * The source provider for the co-browse session.
   */
  provider?: string;
  /**
   * The time when the provider event which triggered this conversation update happened in the corrected provider clock (milliseconds since 1970-01-01 00:00:00 UTC). Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  providerEventTime?: string;
  /**
   * The time line of the participant's call, divided into activity segments.
   */
  segments?: Segment[];
  /**
   * Address and name data for a call endpoint.
   */
  self?: Address;
  /**
   * The timestamp the communication has when it is first put into an alerting state. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startAlertingTime?: string;
  /**
   * The connection state of this communication.
   * Allowed values: alerting, dialing, contacting, offering, connected, disconnected, terminated, scheduled, none
   */
  state?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "scheduled" | "none";
  /**
   * The URL that can be used to open co-browse session in web browser.
   */
  viewerUrl?: string;
  /**
   * Call wrap up or disposition data.
   */
  wrapup?: Wrapup;
}

export interface Column {
  /**
   * Column name. Mandatory for Fixed position/length file format.
   */
  columnName?: string;
  /**
   * 0 based column number in delimited file format
   */
  columnNumber?: number;
  /**
   * Column width. Mandatory for Fixed position/length file format.
   */
  length?: number;
  /**
   * Zero-based position of the first column's character. Mandatory for Fixed position/length file format.
   */
  startPosition?: number;
}

export interface ColumnDataTypeSpecification {
  /**
   * The data type of the column selected for dynamic queueing (TEXT, NUMERIC, TIMESTAMP or DATETIME). DATETIME supports dates from 1000-01-01 to 9999-12-31; TIMESTAMP is limited to 1970-01-01 through 2038-01-19.
   * Allowed values: NUMERIC, TEXT, TIMESTAMP, DATETIME
   */
  columnDataType?: "NUMERIC" | "TEXT" | "TIMESTAMP" | "DATETIME";
  /**
   * The column name of a column selected for dynamic queueing
   */
  columnName?: string;
  /**
   * The maximum length of the numeric column selected for dynamic queueing
   */
  max?: number;
  /**
   * The maximum length of the text column selected for dynamic queueing
   */
  maxLength?: number;
  /**
   * The minimum length of the numeric column selected for dynamic queueing
   */
  min?: number;
}

export interface ColumnStatus {
  /**
   * Indicates whether or not an individual contact method column is contactable.
   */
  contactable?: boolean;
}

export interface CommonCampaign {
  /**
   * The division to which this entity belongs.
   */
  division?: Division;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The media type used for this campaign.
   * Allowed values: email, sms, voice, whatsapp
   */
  mediaType?: "email" | "sms" | "voice" | "whatsapp";
  /**
   * The name of the Campaign.
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface CommonCampaignDivisionView {
  /**
   * The division to which this entity belongs.
   */
  division?: Division;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The media type used for this campaign.
   * Allowed values: email, sms, voice, whatsapp
   */
  mediaType?: "email" | "sms" | "voice" | "whatsapp";
  /**
   * The name of the Campaign.
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface CommonCampaignDivisionViewEntityListing {
  entities?: CommonCampaignDivisionView[];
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

export interface CommonCampaignEntityListing {
  entities?: CommonCampaign[];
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

export interface Condition {
  /**
   * The input field from the data action that the agentWrapup will be passed to for this condition. Valid for a wrapup dataActionCondition.
   */
  agentWrapupField?: string;
  /**
   * An attribute name associated with this Condition. Required for a contactAttributeCondition.
   */
  attributeName?: string;
  /**
   * The input field from the data action that the callAnalysisResult will be passed to for this condition. Valid for a wrapup dataActionCondition.
   */
  callAnalysisResultField?: string;
  /**
   * List of wrap-up code identifiers. Required for a wrapupCondition.
   */
  codes?: string[];
  /**
   * A list of mappings defining which contact data fields will be passed to which data action input fields for this condition. Valid for a dataActionCondition.
   */
  contactColumnToDataActionFieldMappings?: ContactColumnToDataActionFieldMapping[];
  /**
   * The input field from the data action that the contactId will be passed to for this condition. Valid for a dataActionCondition.
   */
  contactIdField?: string;
  /**
   * The Data Action to use for this condition. Required for a dataActionCondition.
   */
  dataAction?: DomainEntityRef;
  /**
   * The result of this condition if the data action returns a result indicating there was no data. Required for a DataActionCondition.
   */
  dataNotFoundResolution?: boolean;
  /**
   * If true, inverts the result of evaluating this Condition. Default is false.
   */
  inverted?: boolean;
  /**
   * If true, only one sub-condition must match for the condition to be true. If false, all sub-conditions must match. Default is false. Required for a timeAndDateCondition.
   */
  matchAnyConditions?: boolean;
  /**
   * An operation with which to evaluate the Condition. Not used for a DataActionCondition.
   * Allowed values: EQUALS, LESS_THAN, LESS_THAN_EQUALS, GREATER_THAN, GREATER_THAN_EQUALS, CONTAINS, BEGINS_WITH, ENDS_WITH, BEFORE, AFTER, IN, BETWEEN
   */
  operator?: "EQUALS" | "LESS_THAN" | "LESS_THAN_EQUALS" | "GREATER_THAN" | "GREATER_THAN_EQUALS" | "CONTAINS" | "BEGINS_WITH" | "ENDS_WITH" | "BEFORE" | "AFTER" | "IN" | "BETWEEN";
  /**
   * A list of predicates defining the comparisons to use for this condition. Required for a dataActionCondition.
   */
  predicates?: DataActionConditionPredicate[];
  /**
   * A value associated with the property type of this Condition. Required for a contactPropertyCondition.
   */
  property?: string;
  /**
   * The type of the property associated with this Condition. Required for a contactPropertyCondition.
   * Allowed values: LAST_ATTEMPT_BY_COLUMN, LAST_ATTEMPT_OVERALL, LAST_WRAPUP_BY_COLUMN, LAST_WRAPUP_OVERALL
   */
  propertyType?: "LAST_ATTEMPT_BY_COLUMN" | "LAST_ATTEMPT_OVERALL" | "LAST_WRAPUP_BY_COLUMN" | "LAST_WRAPUP_OVERALL";
  /**
   * A list of sub-conditions to evaluate. Required for a timeAndDateCondition.
   */
  subConditions?: TimeAndDateSubCondition[];
  /**
   * The time zone to use for this condition. Required for a timeAndDateCondition.
   */
  timeZoneId?: string;
  /**
   * The type of the condition.
   * Allowed values: wrapupCondition, systemDispositionCondition, contactAttributeCondition, phoneNumberCondition, phoneNumberTypeCondition, callAnalysisCondition, contactPropertyCondition, dataActionCondition, timeAndDateCondition
   */
  type?: "wrapupCondition" | "systemDispositionCondition" | "contactAttributeCondition" | "phoneNumberCondition" | "phoneNumberTypeCondition" | "callAnalysisCondition" | "contactPropertyCondition" | "dataActionCondition" | "timeAndDateCondition";
  /**
   * A value associated with this Condition. This could be text, a number, or a relative time. Not used for a DataActionCondition.
   */
  value?: string;
  /**
   * The type of the value associated with this Condition. Not used for a DataActionCondition.
   * Allowed values: STRING, NUMERIC, DATETIME, PERIOD
   */
  valueType?: "STRING" | "NUMERIC" | "DATETIME" | "PERIOD";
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

export interface ConfigurationOverrides {
  /**
   * Indicates whether or not the contact will be placed in front of the queue or at the end of the queue.
   */
  priority?: boolean;
}

export interface ConnectRate {
  /**
   * Number of call attempts made
   * @readonly
   */
  attempts?: number;
  /**
   * Ratio of connects to attempts
   * @readonly
   */
  connectRatio?: number;
  /**
   * Number of calls with a live voice detected
   * @readonly
   */
  connects?: number;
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

export interface ContactAddressConditionSettings {
  /**
   * The operator to use when comparing address values.
   * Allowed values: Equals, Contains, BeginsWith, EndsWith
   */
  operator: "Equals" | "Contains" | "BeginsWith" | "EndsWith";
  /**
   * The value to compare against the contact's address.
   */
  value: string;
}

export interface ContactAddressTypeConditionSettings {
  /**
   * The operator to use when comparing the address types.
   * Allowed values: Equals, Contains, BeginsWith, EndsWith
   */
  operator: "Equals" | "Contains" | "BeginsWith" | "EndsWith";
  /**
   * The type value to compare against the contact column type.
   */
  value: string;
}

export interface ContactBulkEditRequest {
  /**
   * Contact object with details of fields used for patching.
   */
  contact?: DialerContact;
  /**
   * Contact IDs to be bulk edited.
   */
  contactIds?: string[];
  /**
   * Contact List Filter ID.
   */
  contactListFilterId?: string;
  /**
   * Criteria to filter the contacts by.
   */
  criteria?: ContactBulkSearchCriteria;
  /**
   * Whether to do backup export as part of Bulk Operation or not. Default: true.
   */
  generateDownloadURI?: boolean;
}

export interface ContactBulkSearchCriteria {
  /**
   * Groups of conditions to filter the contacts by.
   */
  clauses?: ContactListFilterClause[];
  /**
   * How to join clauses together.
   * Allowed values: AND, OR
   */
  filterType?: "AND" | "OR";
}

export interface ContactBulkSearchParameters {
  /**
   * Contact List Filter ID. Either this property or criteria is required.
   */
  contactListFilterId?: string;
  /**
   * Criteria to filter the contacts by. Either this property or contactListFilterId is required.
   */
  criteria?: ContactBulkSearchCriteria;
  /**
   * Whether to do backup export as part of Bulk Operation or not. Default: true.
   */
  generateDownloadURI?: boolean;
}

export interface ContactCallbackRequest {
  /**
   * Campaign identifier
   */
  campaignId: string;
  /**
   * Contact identifier
   */
  contactId: string;
  /**
   * Contact list identifier
   */
  contactListId: string;
  /**
   * Name of the phone column containing the number to be called
   */
  phoneColumn: string;
  /**
   * The scheduled time for the callback as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss.SSSZ", example = "2016-01-02T16:59:59"
   */
  schedule: string;
}

export interface ContactColumnConditionSettings {
  /**
   * The name of the contact list column to evaluate.
   */
  columnName: string;
  /**
   * The operator to use when comparing values.
   * Allowed values: Equals, LessThan, LessThanEquals, GreaterThan, GreaterThanEquals, Contains, BeginsWith, EndsWith, Before, After
   */
  operator: "Equals" | "LessThan" | "LessThanEquals" | "GreaterThan" | "GreaterThanEquals" | "Contains" | "BeginsWith" | "EndsWith" | "Before" | "After";
  /**
   * The value to compare against the contact's data.
   */
  value: string;
  /**
   * The data type the value should be treated as.
   * Allowed values: DateTime, Numeric, Period, String
   */
  valueType: "DateTime" | "Numeric" | "Period" | "String";
}

export interface ContactColumnTimeZone {
  /**
   * Column Type will be either PHONE or ZIP
   * Allowed values: PHONE, ZIP
   * @readonly
   */
  columnType?: "PHONE" | "ZIP";
  /**
   * Time zone that the column matched to. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
}

export interface ContactColumnToDataActionFieldMapping {
  /**
   * The name of a contact column whose data will be passed to the data action
   */
  contactColumnName: string;
  /**
   * The name of an input field from the data action that the contact column data will be passed to
   */
  dataActionField: string;
}

export interface ContactList {
  /**
   * AttemptLimits for this ContactList.
   */
  attemptLimits?: DomainEntityRef;
  /**
   * Indicates if automatic time zone mapping is to be used for this ContactList.
   */
  automaticTimeZoneMapping?: boolean;
  /**
   * The settings of the columns selected for dynamic queueing
   */
  columnDataTypeSpecifications?: ColumnDataTypeSpecification[];
  /**
   * The names of the contact data columns.
   */
  columnNames: string[];
  /**
   * Creation time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The expiration date of the contact list. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateExpiration?: string;
  /**
   * Last modified time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The division this entity belongs to.
   */
  division?: DomainEntityRef;
  /**
   * Indicates which columns are email addresses
   */
  emailColumns?: EmailColumn[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The status of the import process.
   * @readonly
   */
  importStatus?: ImportStatus;
  name?: string;
  /**
   * Indicates which columns are phone numbers.
   */
  phoneColumns?: ContactPhoneNumberColumn[];
  /**
   * The values in the previewModeColumnName column that indicate a contact should always be dialed in preview mode.
   */
  previewModeAcceptedValues?: string[];
  /**
   * A column to check if a contact should always be dialed in preview mode.
   */
  previewModeColumnName?: string;
  /**
   * The number of days to retain this list. Required when retentionType is RetentionDays.
   */
  retentionDays?: number;
  /**
   * The type of retention for this list. Valid values: Never, Today, RetentionDays
   * Allowed values: Never, Today, RetentionDays
   */
  retentionType?: "Never" | "Today" | "RetentionDays";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The number of contacts in the ContactList.
   * @readonly
   */
  size?: number;
  /**
   * The time zone for this contact list; for example, Africa/Abidjan. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Whether to trim white space when importing a contactlist csv file, default value = true
   */
  trimWhitespace?: boolean;
  /**
   * Required for updates, must match the version number of the most recent update
   */
  version?: number;
  /**
   * Indicates which columns are whatsApp contacts
   */
  whatsAppColumns?: WhatsAppColumn[];
  /**
   * The name of contact list column containing the zip code for use with automatic time zone mapping. Only allowed if 'automaticTimeZoneMapping' is set to true.
   */
  zipCodeColumnName?: string;
}

export interface ContactListDivisionView {
  /**
   * The names of the contact data columns.
   */
  columnNames: string[];
  /**
   * The division to which this entity belongs.
   */
  division?: Division;
  /**
   * Indicates which columns are email addresses.
   */
  emailColumns?: EmailColumn[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The status of the import process.
   * @readonly
   */
  importStatus?: ImportStatus;
  name?: string;
  /**
   * Indicates which columns are phone numbers.
   */
  phoneColumns?: ContactPhoneNumberColumn[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The number of contacts in the ContactList.
   * @readonly
   */
  size?: number;
  /**
   * Indicates which columns are whatsApp contacts.
   */
  whatsAppColumns?: WhatsAppColumn[];
}

export interface ContactListDivisionViewListing {
  entities?: ContactListDivisionView[];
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

export interface ContactListEntityListing {
  entities?: ContactList[];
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

export interface ContactListFilter {
  /**
   * Groups of conditions to filter the contacts by.
   */
  clauses?: ContactListFilterClause[];
  /**
   * The contact list the filter is based on. Required if sourceType is ContactList
   */
  contactList?: DomainEntityRef;
  /**
   * The contact list template the filter is based on. Required if sourceType is ContactListTemplate
   */
  contactListTemplate?: DomainEntityRef;
  /**
   * Creation time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Last modified time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * How to join clauses together.
   * Allowed values: AND, OR
   */
  filterType?: "AND" | "OR";
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The name of the list.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The source type the filter is based on.
   * Allowed values: ContactList, ContactListTemplate
   */
  sourceType?: "ContactList" | "ContactListTemplate";
  /**
   * Required for updates, must match the version number of the most recent update
   */
  version?: number;
}

export interface ContactListFilterBulkRetrieveBody {
  /**
   * The IDs of the Contact List Filters to retrieve.
   */
  ids: string[];
}

export interface ContactListFilterClause {
  /**
   * How to join predicates together.
   * Allowed values: AND, OR
   */
  filterType?: "AND" | "OR";
  /**
   * Conditions to filter the contacts by.
   */
  predicates?: ContactListFilterPredicate[];
}

export interface ContactListFilterEntityListing {
  entities?: ContactListFilter[];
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

export interface ContactListFilterPredicate {
  /**
   * Contact list column from the ContactListFilter's contactList.
   */
  column?: string;
  /**
   * The type of data in the contact column.
   * Allowed values: numeric, alphabetic
   */
  columnType?: "numeric" | "alphabetic";
  /**
   * Inverts the result of the predicate (i.e., if the predicate returns true, inverting it will return false).
   */
  inverted?: boolean;
  /**
   * The operator for this ContactListFilterPredicate.
   * Allowed values: EQUALS, LESS_THAN, LESS_THAN_EQUALS, GREATER_THAN, GREATER_THAN_EQUALS, CONTAINS, BEGINS_WITH, ENDS_WITH, BEFORE, AFTER, BETWEEN, IN
   */
  operator?: "EQUALS" | "LESS_THAN" | "LESS_THAN_EQUALS" | "GREATER_THAN" | "GREATER_THAN_EQUALS" | "CONTAINS" | "BEGINS_WITH" | "ENDS_WITH" | "BEFORE" | "AFTER" | "BETWEEN" | "IN";
  /**
   * A range of values. Required for operators BETWEEN and IN.
   */
  range?: ContactListFilterRange;
  /**
   * Value with which to compare the contact's data. This could be text, a number, or a relative time. A value for relative time should follow the format PxxDTyyHzzM, where xx, yy, and zz specify the days, hours and minutes. For example, a value of P01DT08H30M corresponds to 1 day, 8 hours, and 30 minutes from now. To specify a time in the past, include a negative sign before each numeric value. For example, a value of P-01DT-08H-30M corresponds to 1 day, 8 hours, and 30 minutes in the past. You can also do things like P01DT00H-30M, which would correspond to 23 hours and 30 minutes from now (1 day - 30 minutes).
   */
  value?: string;
}

export interface ContactListFilterRange {
  /**
   * A set of values that the contact data should be in. Required for the IN operator.
   */
  inSet?: string[];
  /**
   * The maximum value of the range. Required for the operator BETWEEN.
   */
  max?: string;
  /**
   * Whether or not to include the maximum in the range.
   */
  maxInclusive?: boolean;
  /**
   * The minimum value of the range. Required for the operator BETWEEN.
   */
  min?: string;
  /**
   * Whether or not to include the minimum in the range.
   */
  minInclusive?: boolean;
}

export interface ContactListTemplate {
  /**
   * AttemptLimits for this ContactListTemplate.
   */
  attemptLimits?: DomainEntityRef;
  /**
   * Indicates if automatic time zone mapping is to be used for this ContactListTemplate.
   */
  automaticTimeZoneMapping?: boolean;
  /**
   * The settings of the columns selected for dynamic queueing
   */
  columnDataTypeSpecifications?: ColumnDataTypeSpecification[];
  /**
   * The names of the contact data columns.
   */
  columnNames: string[];
  /**
   * Creation time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Last modified time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * Indicates which columns are email addresses
   */
  emailColumns?: EmailColumn[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * Indicates which columns are phone numbers.
   */
  phoneColumns?: ContactPhoneNumberColumn[];
  /**
   * The values in the previewModeColumnName column that indicate a contact should always be dialed in preview mode.
   */
  previewModeAcceptedValues?: string[];
  /**
   * A column to check if a contact should always be dialed in preview mode.
   */
  previewModeColumnName?: string;
  /**
   * The number of days to retain contact lists created from this template. Required when retentionType is RetentionDays.
   */
  retentionDays?: number;
  /**
   * The type of retention for this ContactListTemplate. Valid values: Never, Today, RetentionDays
   * Allowed values: Never, Today, RetentionDays
   */
  retentionType?: "Never" | "Today" | "RetentionDays";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The time zone for this contact list template; for example, Africa/Abidjan. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Whether to trim white space when importing a ContactListTemplate csv file, default value = true
   */
  trimWhitespace?: boolean;
  /**
   * Required for updates, must match the version number of the most recent update
   */
  version?: number;
  /**
   * Indicates which columns are whatsApp contacts
   */
  whatsAppColumns?: WhatsAppColumn[];
  /**
   * The name of ContactListTemplate column containing the zip code for use with automatic time zone mapping. Only allowed if 'automaticTimeZoneMapping' is set to true.
   */
  zipCodeColumnName?: string;
}

export interface ContactListTemplateBulkRetrieveBody {
  /**
   * The IDs of the Contact List Templates to retrieve.
   */
  ids: string[];
}

export interface ContactListTemplateEntityListing {
  entities?: ContactListTemplate[];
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

export interface ContactListUploadUrlRequest {
  /**
   * Whether to clear system data
   */
  clearSystemData?: boolean;
  /**
   * The column name from your file to use as the contact id.
   */
  contactIdName?: string;
  /**
   * The content type of the file to upload. Allows MIME types are text/csv, application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet
   */
  contentType: string;
  /**
   * Id of the division to be used for the creation of the target contact lists. If not provided, Home division will be used.
   */
  divisionIdForTargetContactLists?: string;
  /**
   * File specification template ID
   */
  fileSpecificationTemplateId?: string;
  /**
   * Id of your contact list to upload to
   */
  id?: string;
  /**
   * Id of your import template to use.
   */
  importTemplateId?: string;
  /**
   * String that will replace %N in the listNameFormat specified on the import template.
   */
  listNamePrefix?: string;
  /**
   * The column name from your file to get date expiration values from.
   */
  retentionDateExpirationColumn?: string;
  /**
   * The column name from your file to get retention day values from.
   */
  retentionDaysColumn?: string;
  /**
   * The column name from your file to get retention type values from.
   */
  retentionTypeColumn?: string;
  /**
   * The number of seconds the presigned URL is valid for (from 1 to 604800 seconds). If none provided, defaults to 600 seconds
   */
  signedUrlTimeoutSeconds?: number;
}

export interface ContactListingRequest {
  /**
   * Contact List Filter ID.
   */
  contactListFilterId?: string;
  /**
   * The order in which to sort contacts.
   */
  contactSorts?: ContactSort[];
  /**
   * Criteria to filter the contacts by.
   */
  criteria?: ContactBulkSearchCriteria;
  /**
   * Page number.
   */
  pageNumber: number;
  /**
   * Page size. The max that will be returned is 100.
   */
  pageSize: number;
}

export interface ContactListingResponse {
  contactsCount?: number;
  entities?: DialerContact[];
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

export interface ContactListsBulkEditRequest {
  /**
   * Contact list object with details of fields used for patching. Accepted fields: retentionType, retentionDays, timeZone
   */
  contactList?: ContactList;
  /**
   * Contact List IDs to be bulk edited.
   */
  contactListIds?: string[];
}

export interface ContactListsBulkEditResponse {
  /**
   * The number of failed operations in the results.
   */
  errorCount?: number;
  /**
   * The indexes of all failed operations in the results field.
   */
  errorIndexes?: number[];
  /**
   * A list of results for all of the Bulk operations specified in the request. Includes both successes and failures. Ordering is NOT guaranteed - may be in a different order from the request.
   */
  results?: BulkResponseResultContactListContactListBulkEntityErrorContactList[];
}

export interface ContactPhoneNumberColumn {
  /**
   * A column that indicates the timezone to use for a given contact when checking callable times. Not allowed if 'automaticTimeZoneMapping' is set to true.
   */
  callableTimeColumn?: string;
  /**
   * A name of the callableTimeColumn
   */
  callableTimeColumnName?: string;
  /**
   * The name of the phone column.
   */
  columnName: string;
  /**
   * Indicates the type of the phone column. For example, 'cell' or 'home'.
   */
  type: string;
}

export interface ContactSearchCountRequest {
  /**
   * Contact List Filter ID. Either this property or criteria is required.
   */
  contactListFilterId?: string;
  /**
   * Criteria to filter the contacts by. Either this property or contactListFilterId is required.
   */
  criteria?: ContactBulkSearchCriteria;
}

export interface ContactSearchCountResponse {
  filteredContacts?: number;
}

export interface ContactSort {
  /**
   * The direction in which to sort contacts.
   * Allowed values: ASC, DESC
   */
  direction?: "ASC" | "DESC";
  fieldName?: string;
  /**
   * Whether or not the column contains numeric data.
   */
  numeric?: boolean;
}

export interface ContactableStatus {
  /**
   * A map of individual contact method columns to whether the individual column is contactable for the associated media type.
   */
  columnStatus?: Record<string, ColumnStatus>;
  /**
   * Indicates whether or not the entire contact is contactable for the associated media type.
   */
  contactable?: boolean;
}

export interface ContactsBulkOperationJob {
  /**
   * Amount of records that have been impacted by the bulk operation.
   * @readonly
   */
  completedRecords?: number;
  /**
   * URI to download the original backup contacts.
   * @readonly
   */
  downloadURI?: string;
  /**
   * Information on failure reason.
   * @readonly
   */
  failureReason?: ErrorInfo;
  /**
   * The globally unique job identifier.
   * @readonly
   */
  id?: string;
  /**
   * Percentage of records that have been impacted by the bulk operation.
   * @readonly
   */
  percentComplete?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The job state.
   * Allowed values: InProgress, Complete, Failed
   * @readonly
   */
  state?: "InProgress" | "Complete" | "Failed";
  /**
   * Total records that will be impacted by the bulk operation.
   * @readonly
   */
  totalRecords?: number;
  /**
   * The job type.
   * Allowed values: BulkDelete, BulkEdit
   * @readonly
   */
  type?: "BulkDelete" | "BulkEdit";
}

export interface ContactsBulkOperationJobListing {
  entities?: ContactsBulkOperationJob[];
  selfUri?: string;
  total?: number;
}

export interface ContactsExportRequest {
  /**
   * Contact IDs to be exported.
   */
  contactIds?: string[];
  /**
   * Contact List Filter ID.
   */
  contactListFilterId?: string;
  /**
   * Criteria to filter the contacts by.
   */
  criteria?: ContactBulkSearchCriteria;
}

export interface ConversationBasic {
  /**
   * Identifiers of divisions associated with this conversation
   */
  divisions?: ConversationDivisionMembership[];
  /**
   * The time when the conversation ended. This will be the time when the last participant left the conversation, or null when the conversation is still active. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endTime?: string;
  /**
   * The external tag associated with the conversation.
   */
  externalTag?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The time in the future, after which this conversation would be considered inactive. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  inactivityTimeout?: string;
  name?: string;
  /**
   * @readonly
   */
  participants?: ParticipantBasic[];
  /**
   * True when the recording of this conversation is in secure pause status.
   */
  securePause?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The time when the conversation started. This will be the time when the first participant joined the conversation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startTime: string;
  /**
   * An optional label that categorizes the conversation.  Max-utilization settings can be configured at a per-label level
   */
  utilizationLabelId?: string;
}

export interface ConversationChat {
  /**
   * After-call work for the communication.
   */
  afterCallWork?: AfterCallWork;
  /**
   * Indicates if after-call work is required for a communication. Only used when the ACW Setting is Agent Requested.
   */
  afterCallWorkRequired?: boolean;
  /**
   * If available, the URI to the avatar image of this communication.
   */
  avatarImageUrl?: string;
  /**
   * The timestamp when this communication was connected in the cloud clock. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  connectedTime?: string;
  /**
   * The direction of the chat
   * Allowed values: inbound, outbound
   */
  direction?: "inbound" | "outbound";
  /**
   * System defined string indicating what caused the communication to disconnect. Will be null until the communication disconnects.
   * Allowed values: endpoint, client, system, transfer, transfer.conference, transfer.consult, transfer.forward, error, peer, other, uncallable, timeout
   */
  disconnectType?: "endpoint" | "client" | "system" | "transfer" | "transfer.conference" | "transfer.consult" | "transfer.forward" | "error" | "peer" | "other" | "uncallable" | "timeout";
  /**
   * The timestamp when this communication disconnected from the conversation in the provider clock. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  disconnectedTime?: string;
  /**
   * True if this call is held and the person on this side hears silence.
   */
  held?: boolean;
  /**
   * A globally unique identifier for this communication.
   */
  id?: string;
  /**
   * The initial connection state of this communication.
   * Allowed values: alerting, dialing, contacting, offering, connected, disconnected, terminated, none
   */
  initialState?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "none";
  /**
   * A subset of the Journey System's data relevant to a part of a conversation (for external linkage and internal usage/context).
   */
  journeyContext?: JourneyContext;
  /**
   * The id of the peer communication corresponding to a matching leg for this communication.
   */
  peerId?: string;
  /**
   * The source provider for the email.
   */
  provider?: string;
  /**
   * Represents the queue settings for this media type.
   */
  queueMediaSettings?: ConversationQueueMediaSettings;
  /**
   * A globally unique identifier for the recording associated with this chat.
   */
  recordingId?: string;
  /**
   * The room id for the chat.
   */
  roomId?: string;
  /**
   * The UUID of the script to use.
   */
  scriptId?: string;
  /**
   * The time line of the participant's chat, divided into activity segments.
   */
  segments?: Segment[];
  /**
   * The timestamp the communication has when it is first put into an alerting state. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startAlertingTime?: string;
  /**
   * The timestamp the chat was placed on hold in the cloud clock if the chat is currently on hold. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startHoldTime?: string;
  /**
   * The connection state of this communication.
   * Allowed values: alerting, dialing, contacting, offering, connected, disconnected, terminated, none
   */
  state?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "none";
  /**
   * Call wrap up or disposition data.
   */
  wrapup?: Wrapup;
}

export interface ConversationDivisionMembership {
  /**
   * A division the conversation belongs to.
   */
  division?: DomainEntityRef;
  /**
   * The entities on the conversation within the division. These are the users, queues, work flows, etc. that can be on conversations and and be assigned to different divisions.
   */
  entities?: DivisionEntityRef[];
}

/**
 * Metadata information about a message.
 */
export interface ConversationMessageMetadata {
  /**
   * List of message content
   */
  content?: ConversationMessageMetadataContent[];
  /**
   * List of events metadata
   */
  events?: ConversationMessageMetadataEvent[];
  /**
   * Message type.
   * Allowed values: Text, Structured, Receipt, Event, Message, Unknown
   */
  type?: "Text" | "Structured" | "Receipt" | "Event" | "Message" | "Unknown";
}

/**
 * Metadata information about a message content.
 */
export interface ConversationMessageMetadataContent {
  /**
   * Type of this content element.
   * Allowed values: Reactions, Attachment, Location, QuickReply, Notification, ButtonResponse, Story, Mention, Card, Carousel, Text, QuickReplyV2, DatePicker, InteractiveApplication, ListPicker, PaymentRequest, PaymentResponse, Push, Form, RoadsideAssistance, RichLink, NotificationResponse, Survey, Unknown
   */
  contentType?: string;
  /**
   * Content subtype
   * Allowed values: Image, Video, Audio, File, Link, Mention, Reply, Button, QuickReply, Postback, Unknown
   */
  subType?: "Image" | "Video" | "Audio" | "File" | "Link" | "Mention" | "Reply" | "Button" | "QuickReply" | "Postback" | "Unknown";
}

/**
 * Metadata information about a message event.
 */
export interface ConversationMessageMetadataEvent {
  /**
   * Type of this event element
   * Allowed values: CoBrowse, Typing, Presence, Video, Unknown
   */
  eventType?: "CoBrowse" | "Typing" | "Presence" | "Video" | "Unknown";
  /**
   * Event subtype
   * Allowed values: On, Join, Offering, OfferingExpired, OfferingAccepted, OfferingRejected, Disconnect, Clear, SignIn, SessionExpired, Authenticate, AuthenticateFailure, AuthenticateCancel, Unknown
   */
  subType?: string;
}

export interface ConversationQueueMediaSettings {
  /**
   * Specifies how long the agent has to answer an interaction before being marked as not responding.
   */
  alertingTimeoutSeconds?: number;
  /**
   * Specifies the duration of the alerting sound to be played for auto answered interactions.
   */
  autoAnswerAlertToneSeconds?: number;
  /**
   * Flag to indicate if auto answer is enabled for the given media type or media subtype.
   */
  enableAutoAnswer?: boolean;
  /**
   * Specifies the duration of the alerting sound to be played for manually answered interactions.
   */
  manualAnswerAlertToneSeconds?: number;
}

export interface ConversationReference {
  id?: string;
  selfUri?: string;
}

export interface ConversationRoutingData {
  /**
   * An optional label that categorizes the conversation.  Max-utilization settings can be configured at a per-label level
   */
  label?: string;
  /**
   * The language to use for routing decisions
   */
  language?: AddressableEntityRef;
  /**
   * The priority of the conversation to use for routing decisions
   */
  priority?: number;
  /**
   * The queue to use for routing decisions
   */
  queue?: AddressableEntityRef;
  /**
   * A collection of agents and their assigned scores for this conversation (0 - 100, higher being better), for use in routing to preferred agents
   */
  scoredAgents?: ScoredAgent[];
  /**
   * The string with skill expression requested by the caller for routing decisions
   */
  skillExpression?: string;
  /**
   * The internal id of the skill expression, if any, that is currently in use for routing decisions
   */
  skillExpressionId?: string;
  /**
   * The skills to use for routing decisions
   */
  skills?: AddressableEntityRef[];
}

export interface DNCListUploadUrlRequest {
  /**
   * The content type of the file to upload. Allows all types are text/csv, application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet
   */
  contentType: string;
  /**
   * The column names from your file from which to upload dnc custom exclusion column entries.
   */
  customExclusionColumns?: string;
  /**
   * The column names from your file from which to upload dnc emails.
   */
  emailColumns?: string;
  /**
   * The column name from your file to use as the dnc expiration date time.
   */
  expirationDateTimeColumn?: string;
  /**
   * Id of your dnc list to upload to
   */
  id: string;
  /**
   * The column names from your file from which to upload dnc phone numbers.
   */
  phoneColumns?: string;
  /**
   * The number of seconds the presigned URL is valid for (from 1 to 604800 seconds). If none provided, defaults to 600 seconds
   */
  signedUrlTimeoutSeconds?: number;
  /**
   * The column names from your file from which to upload dnc whatsapp.
   */
  whatsAppColumns?: string;
}

export interface DataActionConditionPredicate {
  /**
   * The value to compare against for this condition
   */
  comparisonValue: string;
  /**
   * If true, inverts the result of evaluating this Predicate. Default is false.
   */
  inverted: boolean;
  /**
   * The name of an output field from the data action's output to use for this condition
   */
  outputField: string;
  /**
   * The result of this predicate if the requested output field is missing from the data action's result
   */
  outputFieldMissingResolution: boolean;
  /**
   * The operation with which to evaluate this condition
   * Allowed values: EQUALS, LESS_THAN, LESS_THAN_EQUALS, GREATER_THAN, GREATER_THAN_EQUALS, CONTAINS, BEGINS_WITH, ENDS_WITH, BEFORE, AFTER
   */
  outputOperator: "EQUALS" | "LESS_THAN" | "LESS_THAN_EQUALS" | "GREATER_THAN" | "GREATER_THAN_EQUALS" | "CONTAINS" | "BEGINS_WITH" | "ENDS_WITH" | "BEFORE" | "AFTER";
}

export interface DataActionConditionSettings {
  /**
   * A list of mappings defining which contact data fields will be passed to which data action input fields.
   */
  contactColumnToDataActionFieldMappings?: DataActionContactColumnFieldMapping[];
  /**
   * The input field from the data action that the contactId will be passed into.
   */
  contactIdField?: string;
  /**
   * The Data Action Id to use for this condition.
   */
  dataActionId: string;
  /**
   * The result of this condition if the data action returns a result indicating there was no data.
   */
  dataNotFoundResolution: boolean;
  /**
   * A list of predicates defining the comparisons to use for this condition.
   */
  predicates?: DigitalDataActionConditionPredicate[];
}

export interface DataActionContactColumnFieldMapping {
  /**
   * The name of a contact column whose data will be passed to the data action
   */
  contactColumnName: string;
  /**
   * The name of an input field from the data action that the contact column data will be passed to
   */
  dataActionField: string;
}

export interface DefaultAnswer {
  /**
   * Selected default answer id for the question.
   */
  id?: string;
  /**
   * Is true if the selected default answer for the question is N/A
   * @readonly
   */
  notApplicable?: boolean;
}

export interface DefaultAnswersTo {
  /**
   * True, when answer should default to highest score
   */
  highestScore?: boolean;
  /**
   * True, when answer should default to lowest score
   */
  lowestScore?: boolean;
  /**
   * True, when answer should default to N/A
   */
  notApplicable?: boolean;
  /**
   * True, when answer should default to user defined answer
   */
  userDefined?: boolean;
}

export interface Detail {
  entityId?: string;
  entityName?: string;
  errorCode?: string;
  fieldName?: string;
}

export interface DiagnosticsSettings {
  /**
   * Whether to report on low max calls per agent alerts.
   */
  reportLowMaxCallsPerAgentAlert?: boolean;
}

export interface DialerAction {
  /**
   * Additional type specification for this DialerAction.
   * Allowed values: DO_NOT_DIAL, MODIFY_CONTACT_ATTRIBUTE, SWITCH_TO_PREVIEW, APPEND_NUMBER_TO_DNC_LIST, APPEND_CUSTOM_ENTRY_TO_DNC_LIST, SCHEDULE_CALLBACK, CONTACT_UNCALLABLE, NUMBER_UNCALLABLE, SET_CALLER_ID, SET_SKILLS, DATA_ACTION
   */
  actionTypeName: "DO_NOT_DIAL" | "MODIFY_CONTACT_ATTRIBUTE" | "SWITCH_TO_PREVIEW" | "APPEND_NUMBER_TO_DNC_LIST" | "APPEND_CUSTOM_ENTRY_TO_DNC_LIST" | "SCHEDULE_CALLBACK" | "CONTACT_UNCALLABLE" | "NUMBER_UNCALLABLE" | "SET_CALLER_ID" | "SET_SKILLS" | "DATA_ACTION";
  /**
   * The input field from the data action that the agentWrapup will be passed to for this condition. Valid for a wrapup dataActionBehavior.
   */
  agentWrapupField?: string;
  /**
   * The input field from the data action that the callAnalysisResult will be passed to for this condition. Valid for a wrapup dataActionBehavior.
   */
  callAnalysisResultField?: string;
  /**
   * A list of mappings defining which contact data fields will be passed to which data action input fields for this condition. Valid for a dataActionBehavior.
   */
  contactColumnToDataActionFieldMappings?: ContactColumnToDataActionFieldMapping[];
  /**
   * The input field from the data action that the contactId will be passed to for this condition. Valid for a dataActionBehavior.
   */
  contactIdField?: string;
  /**
   * The Data Action to use for this action. Required for a dataActionBehavior.
   */
  dataAction?: DomainEntityRef;
  /**
   * A map of key-value pairs pertinent to the DialerAction. Different types of DialerActions require different properties. MODIFY_CONTACT_ATTRIBUTE with an updateOption of SET takes a contact column as the key and accepts any value. SCHEDULE_CALLBACK takes a key 'callbackOffset' that specifies how far in the future the callback should be scheduled, in minutes. SET_CALLER_ID takes two keys: 'callerAddress', which should be the caller id phone number, and 'callerName'. For either key, you can also specify a column on the contact to get the value from. To do this, specify 'contact.Column', where 'Column' is the name of the contact column from which to get the value. SET_SKILLS takes a key 'skills' with an array of skill ids wrapped into a string (Example: {'skills': '['skillIdHere']'} ).
   */
  properties?: Record<string, string>;
  /**
   * The type of this DialerAction.
   * Allowed values: Action, modifyContactAttribute, dataActionBehavior
   */
  type: "Action" | "modifyContactAttribute" | "dataActionBehavior";
  /**
   * Specifies how a contact attribute should be updated. Required for MODIFY_CONTACT_ATTRIBUTE.
   * Allowed values: SET, INCREMENT, DECREMENT, CURRENT_TIME
   */
  updateOption?: "SET" | "INCREMENT" | "DECREMENT" | "CURRENT_TIME";
}

export interface DialerContact {
  /**
   * A map of call records for the contact phone columns.
   * @readonly
   */
  callRecords?: Record<string, CallRecord>;
  /**
   * Indicates whether or not the contact can be called.
   */
  callable?: boolean;
  /**
   * the priority property within ConfigurationOverides indicates whether or not the contact to be placed in front of the queue or at the end of the queue
   * @readonly
   */
  configurationOverrides?: ConfigurationOverrides;
  /**
   * Map containing data about the timezone the contact is mapped to. This will only be populated if the contact list has automatic timezone mapping turned on. The key is the column name. The value is the timezone it mapped to and the type of column: Phone or Zip
   * @readonly
   */
  contactColumnTimeZones?: Record<string, ContactColumnTimeZone>;
  /**
   * The identifier of the contact list containing this contact.
   */
  contactListId: string;
  /**
   * A map of media types (Voice, SMS and Email) to ContactableStatus, which indicates if the contact can be contacted using the specified media type.
   */
  contactableStatus?: Record<string, ContactableStatus>;
  /**
   * An ordered map of the contact's columns and corresponding values.
   */
  data: Record<string, string>;
  /**
   * Timestamp for when the contact was added. Contacts added prior to 2023 September 1 may be missing this value. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The expiration date of the contact. Required when retentionType is DateExpiration. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateExpiration?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * A map of email records for the contact email columns.
   * @readonly
   */
  latestEmailEvaluations?: Record<string, MessageEvaluation>;
  /**
   * A map of SMS records for the contact phone columns.
   * @readonly
   */
  latestSmsEvaluations?: Record<string, MessageEvaluation>;
  /**
   * A map of whatsapp records for the contact whatsapp columns.
   */
  latestWhatsAppEvaluations?: Record<string, MessageEvaluation>;
  name?: string;
  /**
   * A map of phone number columns to PhoneNumberStatuses, which indicate if the phone number is callable or not.
   */
  phoneNumberStatus?: Record<string, PhoneNumberStatus>;
  /**
   * The number of days to retain this contact. Required when retentionType is RetentionDays.
   */
  retentionDays?: number;
  /**
   * The type of retention for this contact. Valid values: Never, Today, RetentionDays, DateExpiration
   * Allowed values: Never, Today, RetentionDays, DateExpiration
   */
  retentionType?: "Never" | "Today" | "RetentionDays" | "DateExpiration";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface DialerEventEntityListing {
  entities?: EventLog[];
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

export interface DialerPreview {
  /**
   * Whether or not to auto answer the callback
   */
  callbackAutoAnswer?: boolean;
  /**
   * The campaignId associated with this preview data pop.
   */
  campaignId?: string;
  /**
   * The contact associated with this preview data pop
   */
  contactId?: string;
  /**
   * The contactList associated with this preview data pop.
   */
  contactListId?: string;
  id?: string;
  /**
   * The phone number columns associated with this campaign
   */
  phoneNumberColumns?: PhoneNumberColumn[];
}

export interface DialerRule {
  /**
   * The list of actions to be taken if the conditions are true.
   */
  actions?: DialerAction[];
  /**
   * The category of the rule.
   * Allowed values: DIALER_PRECALL, DIALER_WRAPUP
   */
  category: "DIALER_PRECALL" | "DIALER_WRAPUP";
  /**
   * A list of Conditions. All of the Conditions must evaluate to true to trigger the actions.
   */
  conditions: Condition[];
  /**
   * The identifier of the rule.
   * @readonly
   */
  id?: string;
  /**
   * The name of the rule.
   */
  name: string;
  /**
   * The ranked order of the rule. Rules are processed from lowest number to highest.
   */
  order?: number;
}

export interface DigitalAction {
  /**
   * The settings for an 'Append to DNC' action.
   */
  appendToDncActionSettings?: AppendToDncActionSettings;
  /**
   * The settings for a 'do not send' action.
   */
  doNotSendActionSettings?: DoNotSendActionSettings;
  /**
   * The settings for an 'mark contact address uncontactable' action.
   */
  markContactAddressUncontactableActionSettings?: MarkContactAddressUncontactableActionSettings;
  /**
   * The settings for a 'mark contact uncontactable' action.
   */
  markContactUncontactableActionSettings?: MarkContactUncontactableActionSettings;
  /**
   * The settings for a 'Set content template' action.
   */
  setContentTemplateActionSettings?: SetContentTemplateActionSettings;
  /**
   * The settings for a 'set sms phone number' action.
   */
  setSmsPhoneNumberActionSettings?: SetSmsPhoneNumberActionSettings;
  /**
   * The settings for a 'set WhatsApp integration' action.
   */
  setWhatsAppIntegrationActionSettings?: SetWhatsAppIntegrationActionSettings;
  /**
   * The settings for an 'update contact column' action.
   */
  updateContactColumnActionSettings?: UpdateContactColumnActionSettings;
}

export interface DigitalCondition {
  /**
   * The settings for a 'contact address' condition.
   */
  contactAddressConditionSettings?: ContactAddressConditionSettings;
  /**
   * The settings for a 'contact address type' condition.
   */
  contactAddressTypeConditionSettings?: ContactAddressTypeConditionSettings;
  /**
   * The settings for a 'contact list column' condition.
   */
  contactColumnConditionSettings?: ContactColumnConditionSettings;
  /**
   * The settings for a 'data action' condition.
   */
  dataActionConditionSettings?: DataActionConditionSettings;
  /**
   * If true, inverts the result of evaluating this condition. Default is false.
   */
  inverted?: boolean;
  /**
   * The settings for a 'last attempt by column' condition.
   */
  lastAttemptByColumnConditionSettings?: LastAttemptByColumnConditionSettings;
  /**
   * The settings for a 'last attempt overall' condition.
   */
  lastAttemptOverallConditionSettings?: LastAttemptOverallConditionSettings;
  /**
   * The settings for a 'last result by column' condition.
   */
  lastResultByColumnConditionSettings?: LastResultByColumnConditionSettings;
  /**
   * The settings for a 'last result overall' condition.
   */
  lastResultOverallConditionSettings?: LastResultOverallConditionSettings;
}

export interface DigitalDataActionConditionPredicate {
  /**
   * The value to compare against for this condition
   */
  comparisonValue: string;
  /**
   * If true, inverts the result of evaluating this Predicate. Default is false.
   */
  inverted: boolean;
  /**
   * The name of an output field from the data action's output to use for this condition
   */
  outputField: string;
  /**
   * The result of this predicate if the requested output field is missing from the data action's result
   */
  outputFieldMissingResolution: boolean;
  /**
   * The operation with which to evaluate this condition
   * Allowed values: Equals, LessThan, LessThanEquals, GreaterThan, GreaterThanEquals, Contains, BeginsWith, EndsWith, Before, After
   */
  outputOperator: "Equals" | "LessThan" | "LessThanEquals" | "GreaterThan" | "GreaterThanEquals" | "Contains" | "BeginsWith" | "EndsWith" | "Before" | "After";
}

export interface DigitalRule {
  /**
   * The list of actions to be taken if all conditions are true.
   */
  actions: DigitalAction[];
  /**
   * The category of the rule.
   * Allowed values: PreContact, PostContact
   */
  category: "PreContact" | "PostContact";
  /**
   * A list of conditions to evaluate. All of the Conditions must evaluate to true to trigger the actions.
   */
  conditions: DigitalCondition[];
  /**
   * The identifier of the rule.
   * @readonly
   */
  id?: string;
  /**
   * The name of the rule.
   */
  name: string;
  /**
   * The ranked order of the rule. Rules are processed from lowest number to highest.
   */
  order: number;
}

export interface DigitalRuleSet {
  /**
   * A ContactList to provide suggestions for contact columns on relevant conditions and actions.
   */
  contactList?: DomainEntityRef;
  /**
   * Creation time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Last modified time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * The list of rules.
   */
  rules: DigitalRule[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Required for updates, must match the version number of the most recent update
   */
  version?: number;
}

export interface DigitalRuleSetEntityListing {
  entities?: DigitalRuleSet[];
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

export interface DisconnectReason {
  /**
   * Protocol specific reason code. See the Q.850 and SIP specs.
   */
  code?: number;
  /**
   * Human readable English description of the disconnect reason.
   */
  phrase?: string;
  /**
   * Final disconnect reason code that triggered the disposition result.
   */
  reason?: string;
  /**
   * Disconnect reason protocol type.
   * Allowed values: q850, sip
   */
  type?: "q850" | "sip";
}

export interface Disposition {
  /**
   * Answering Machine Detection timeout configuration.
   */
  amdTimeout?: DispositionAmdTimeout;
  /**
   * The final media analyzer result that triggered the disposition result, if any.
   */
  analyzer?: string;
  /**
   * Absolute time when the speech ended. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  detectedSpeechEnd?: string;
  /**
   * Absolute time when the speech started. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  detectedSpeechStart?: string;
  /**
   * Contains various parameters related to call analysis.
   */
  dispositionParameters?: DispositionParameters;
  /**
   * Name of the disposition. Either a platform predefined value, or the name of the disposition in the disposition table..
   */
  name: string;
  /**
   * Silent Call timeout configuration.
   */
  silentCallTimeout?: DispositionSilentCallTimeout;
}

export interface DispositionAmdTimeout {
  /**
   * Configured AMD timeout value.
   */
  timeoutMs?: number;
  /**
   * Timer end time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  timerEndTime?: string;
  /**
   * Configured option for when to start the AMD timer, such as on line connect or speech start.
   */
  timerStartEvent?: string;
  /**
   * Timer start time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  timerStartTime?: string;
}

export interface DispositionParameters {
  /**
   * ALSD evaluation inputs and output (isPersonalLikely) of the ALSD detector the last time it ran on the call (could be multiple times)
   */
  adjustableLiveSpeakerDetection?: AdjustableLiveSpeakerDetection;
}

export interface DispositionSilentCallTimeout {
  /**
   * Configured silent call timeout value.
   */
  timeoutMs?: number;
  /**
   * Timer end time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  timerEndTime?: string;
  /**
   * Timer start time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  timerStartTime?: string;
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

export interface DivisionEntityRef {
  /**
   * The time the entity division was last updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateDivisionUpdated?: string;
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface DivisionReference {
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

export interface DivisionedDomainEntityRef {
  /**
   * The division this entity belongs to.
   * @readonly
   */
  division?: DivisionReference;
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface DncList {
  /**
   * A dnc.com campaignId. Optional if the dncSourceType is dnc.com.
   */
  campaignId?: string;
  /**
   * The contact method. Required if dncSourceType is rds.
   * Allowed values: Email, Phone, Any, WhatsApp
   */
  contactMethod?: "Email" | "Phone" | "Any" | "WhatsApp";
  /**
   * The column to evaluate exclusion against. Required if the dncSourceType is rds_custom.
   */
  customExclusionColumn?: string;
  /**
   * Creation time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Last modified time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The division this DncList belongs to.
   */
  division?: DomainEntityRef;
  /**
   * The list of dnc.com codes to be treated as DNC. Required if the dncSourceType is dnc.com.
   */
  dncCodes?: string[];
  /**
   * The type of the DncList.
   * Allowed values: rds, rds_custom, dnc.com, gryphon
   * @readonly
   */
  dncSourceType: "rds" | "rds_custom" | "dnc.com" | "gryphon";
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The status of the import process
   * @readonly
   */
  importStatus?: ImportStatus;
  /**
   * A gryphon license number. Required if the dncSourceType is gryphon.
   */
  licenseId?: string;
  /**
   * A dnc.com loginId. Required if the dncSourceType is dnc.com.
   */
  loginId?: string;
  /**
   * The name of the DncList.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The total number of phone numbers in the DncList.
   * @readonly
   */
  size?: number;
  /**
   * Required for updates, must match the version number of the most recent update
   */
  version?: number;
}

export interface DncListCreate {
  /**
   * A dnc.com campaignId. Optional if the dncSourceType is dnc.com.
   */
  campaignId?: string;
  /**
   * The contact method. Required if dncSourceType is rds.
   * Allowed values: Email, Phone, Any, WhatsApp
   */
  contactMethod?: "Email" | "Phone" | "Any" | "WhatsApp";
  /**
   * The column to evaluate exclusion against. Required if the dncSourceType is rds_custom.
   */
  customExclusionColumn?: string;
  /**
   * Creation time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Last modified time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The division this DncList belongs to.
   */
  division?: DomainEntityRef;
  /**
   * The list of dnc.com codes to be treated as DNC. Required if the dncSourceType is dnc.com.
   */
  dncCodes?: string[];
  /**
   * The type of the DncList.
   * Allowed values: rds, rds_custom, dnc.com, gryphon
   */
  dncSourceType: "rds" | "rds_custom" | "dnc.com" | "gryphon";
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The status of the import process
   * @readonly
   */
  importStatus?: ImportStatus;
  /**
   * A gryphon license number. Required if the dncSourceType is gryphon.
   */
  licenseId?: string;
  /**
   * A dnc.com loginId. Required if the dncSourceType is dnc.com.
   */
  loginId?: string;
  /**
   * The name of the DncList.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The total number of phone numbers in the DncList.
   * @readonly
   */
  size?: number;
  /**
   * Required for updates, must match the version number of the most recent update
   */
  version?: number;
}

export interface DncListDivisionView {
  /**
   * The contact method. Required if dncSourceType is rds.
   * Allowed values: Email, Phone, Any, WhatsApp
   */
  contactMethod?: "Email" | "Phone" | "Any" | "WhatsApp";
  /**
   * The division to which this entity belongs.
   */
  division?: Division;
  /**
   * The type of the DncList.
   * Allowed values: rds, rds_custom, dnc.com, gryphon
   * @readonly
   */
  dncSourceType?: "rds" | "rds_custom" | "dnc.com" | "gryphon";
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The status of the import process.
   * @readonly
   */
  importStatus?: ImportStatus;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The number of contacts in the DncList.
   * @readonly
   */
  size?: number;
}

export interface DncListDivisionViewListing {
  entities?: DncListDivisionView[];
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

export interface DncListEntityListing {
  entities?: DncList[];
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

export interface DncPatchCustomExclusionColumnsRequest {
  /**
   * The action to perform
   * Allowed values: Add, Remove
   */
  action?: "Add" | "Remove";
  /**
   * The list of custom exclusion column entries to Add to / Remove from the DNC list
   */
  customExclusionColumnEntries?: string[];
  /**
   * Expiration date for DNC customExclusionColumnEntries in yyyy-MM-ddTHH:mmZ format
   */
  expirationDateTime?: string;
}

export interface DncPatchEmailsRequest {
  /**
   * The action to perform
   * Allowed values: Add, Remove
   */
  action?: "Add" | "Remove";
  /**
   * The list of email addresses to Add to / Remove from the DNC list
   */
  emailAddresses?: string[];
  /**
   * Expiration date for DNC email addresses in yyyy-MM-ddTHH:mmZ format
   */
  expirationDateTime?: string;
}

export interface DncPatchPhoneNumbersRequest {
  /**
   * The action to perform
   * Allowed values: Add, Remove
   */
  action?: "Add" | "Remove";
  /**
   * Expiration date for DNC phone numbers in yyyy-MM-ddTHH:mmZ format
   */
  expirationDateTime?: string;
  /**
   * The list of phone numbers to Add to / Remove from the DNC list
   */
  phoneNumbers?: string[];
}

export interface DncPatchWhatsAppNumbersRequest {
  /**
   * The action to perform
   * Allowed values: Add, Remove
   */
  action?: "Add" | "Remove";
  /**
   * Expiration date for DNC whatsApp numbers in yyyy-MM-ddTHH:mmZ format
   */
  expirationDateTime?: string;
  /**
   * The list of whatsApp numbers to Add to / Remove from the DNC list
   */
  whatsAppNumbers?: string[];
}

export interface DoNotSendActionSettings {
}

export interface DomainEntityListingEvaluationForm {
  entities?: EvaluationForm[];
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

export interface Duration {
  nano?: number;
  negative?: boolean;
  positive?: boolean;
  seconds?: number;
  units?: TemporalUnit[];
  zero?: boolean;
}

export interface DynamicContactQueueingSettings {
  /**
   * Whether to filter contacts dynamically
   */
  filter?: boolean;
  /**
   * Whether to sort contacts dynamically
   */
  sort?: boolean;
}

export interface DynamicLineBalancingSettings {
  /**
   * Indicates that this campaign is subject of dynamic line balancing
   */
  enabled?: boolean;
  /**
   * Relative weight of this campaign in dynamic line balancing
   */
  relativeWeight?: number;
}

export interface DynamicLineBalancingSettingsPatchRequest {
  /**
   * Indicates that this campaign is subject of dynamic line balancing
   */
  enabled?: boolean;
  /**
   * Relative weight of this campaign in dynamic line balancing
   */
  relativeWeight?: number;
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

export interface Email {
  /**
   * After-call work for the communication.
   */
  afterCallWork?: AfterCallWork;
  /**
   * Indicates if after-call work is required for a communication. Only used when the ACW Setting is Agent Requested.
   */
  afterCallWorkRequired?: boolean;
  /**
   * Indicates that the email was auto-generated like an Out of Office reply.
   */
  autoGenerated?: boolean;
  /**
   * The timestamp when this communication was connected in the cloud clock. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  connectedTime?: string;
  /**
   * The direction of the email
   * Allowed values: inbound, outbound
   */
  direction?: "inbound" | "outbound";
  /**
   * System defined string indicating what caused the communication to disconnect. Will be null until the communication disconnects.
   * Allowed values: endpoint, client, system, timeout, transfer, transfer.conference, transfer.consult, transfer.forward, transfer.noanswer, transfer.notavailable, transport.failure, error, peer, other, spam, uncallable
   */
  disconnectType?: string;
  /**
   * The timestamp when this communication disconnected from the conversation in the provider clock. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  disconnectedTime?: string;
  /**
   * A list of uploaded attachments on the email draft.
   */
  draftAttachments?: Attachment[];
  errorInfo?: ErrorBody;
  /**
   * True if this call is held and the person on this side hears silence.
   */
  held?: boolean;
  /**
   * A globally unique identifier for this communication.
   */
  id?: string;
  /**
   * The initial connection state of this communication.
   * Allowed values: alerting, connected, disconnected, none, parked, transmitting
   */
  initialState?: "alerting" | "connected" | "disconnected" | "none" | "parked" | "transmitting";
  /**
   * A globally unique identifier for the stored content of this communication.
   */
  messageId?: string;
  /**
   * The number of email messages sent by this participant.
   */
  messagesSent?: number;
  /**
   * Represents the time when an email was put into parked state. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  parkTime?: string;
  /**
   * The id of the peer communication corresponding to a matching leg for this communication.
   */
  peerId?: string;
  /**
   * The source provider for the email.
   */
  provider?: string;
  /**
   * Represents the queue settings for this media type.
   */
  queueMediaSettings?: ConversationQueueMediaSettings;
  /**
   * A globally unique identifier for the recording associated with this call.
   */
  recordingId?: string;
  /**
   * The UUID of the script to use.
   */
  scriptId?: string;
  /**
   * The time line of the participant's email, divided into activity segments.
   */
  segments?: Segment[];
  /**
   * Indicates if the inbound email was marked as spam.
   */
  spam?: boolean;
  /**
   * The timestamp the communication has when it is first put into an alerting state. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startAlertingTime?: string;
  /**
   * The timestamp the email was placed on hold in the cloud clock if the email is currently on hold. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startHoldTime?: string;
  /**
   * The connection state of this communication.
   * Allowed values: alerting, connected, disconnected, none, parked, transmitting
   */
  state?: "alerting" | "connected" | "disconnected" | "none" | "parked" | "transmitting";
  /**
   * The subject for the initial email that started this conversation.
   */
  subject?: string;
  /**
   * Call wrap up or disposition data.
   */
  wrapup?: Wrapup;
}

export interface EmailAddress {
  email?: string;
  name?: string;
}

export interface EmailCampaignSchedule {
  /**
   * Creation time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Last modified time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The Campaign that this email campaign schedule is for.
   */
  emailCampaign: DivisionedDomainEntityRef;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * A list of intervals during which to run the associated Campaign.
   */
  intervals: ScheduleInterval[];
  name?: string;
  /**
   * Recurring schedules of the campaign
   */
  recurrences?: Reoccurrence[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The time zone for this email campaign schedule. Defaults to UTC if empty or not provided. See here for a list of valid time zones https://www.iana.org/time-zones. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Required for updates, must match the version number of the most recent update
   */
  version?: number;
}

export interface EmailCampaignScheduleEntityListing {
  entities?: EmailCampaignSchedule[];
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

export interface EmailColumn {
  /**
   * The name of the email column.
   */
  columnName: string;
  /**
   * A column that indicates the timezone to use for a given contact when checking contactable times.
   */
  contactableTimeColumn?: string;
  /**
   * A name of the contactableTimeColumn
   */
  contactableTimeColumnName?: string;
  /**
   * Indicates the type of the email column. For example, 'work' or 'personal'.
   */
  type: string;
}

export interface EmailConfig {
  /**
   * The content template used to formulate the email to send to the contact.
   */
  contentTemplate?: DomainEntityRef;
  /**
   * The contact list columns specifying the email address(es) of the contact.
   */
  emailColumns: string[];
  /**
   * The email address that will be used as the sender of the email.
   */
  fromAddress: FromEmailAddress;
  /**
   * The email address from which any reply will be sent.
   */
  replyToAddress?: ReplyToEmailAddress;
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

export interface ErrorBody {
  code?: string;
  contextId?: string;
  details?: Detail[];
  entityId?: string;
  entityName?: string;
  errors?: ErrorBody[];
  limit?: Limit;
  message?: string;
  messageParams?: Record<string, string>;
  messageWithParams?: string;
  status?: number;
}

export interface ErrorInfo {
  code?: string;
  message?: string;
}

export interface Evaluation {
  agent?: User;
  agentHasRead?: boolean;
  /**
   * Team of the evaluation agent
   */
  agentTeam?: Team;
  /**
   * AI scoring details for the evaluation.
   * @readonly
   */
  aiScoring?: AiScoring;
  answers?: EvaluationScoringSet;
  /**
   * Set to false to unassign the evaluation. This cannot be set to false when assignee is also set.
   */
  assigned?: boolean;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  assignedDate?: string;
  assignee?: User;
  /**
   * Indicates whether an assignee is applicable for the evaluation. Set to false when assignee is not applicable.
   */
  assigneeApplicable?: boolean;
  /**
   * List of user authorized actions on evaluation. Possible values: assign, edit, editScore, editAgentSignoff, delete, release, viewAudit
   */
  authorizedActions?: string[];
  calibration?: Calibration;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  changedDate?: string;
  conversation?: ConversationReference;
  /**
   * Creation date of the conversation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  conversationDate?: string;
  /**
   * End date of conversation if it had completed before evaluation creation. Null if created before the conversation ended. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  conversationEndDate?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate?: string;
  /**
   * Date when the assignee was last changed. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateAssigneeChanged?: string;
  /**
   * Is true when the evaluation review was declined
   */
  declinedReview?: boolean;
  /**
   * The number of times this evaluation has been disputed
   * @readonly
   */
  disputeCount?: number;
  /**
   * Evaluation is assigned in the following division(s).
   */
  divisionIds?: string[];
  /**
   * The shared id for different versions of an evaluation
   */
  evaluationContextId?: string;
  /**
   * Evaluation form used for evaluation.
   */
  evaluationForm?: EvaluationForm;
  /**
   * The source that created the evaluation.
   * @readonly
   */
  evaluationSource?: EvaluationSource;
  evaluator?: User;
  /**
   * Is true when evaluation assistance didn't execute successfully
   */
  hasAssistanceFailed?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  isScoringIndex?: boolean;
  /**
   * List of different communication types used in conversation.
   */
  mediaType?: string[];
  name?: string;
  /**
   * Signifies if the evaluation is never to be released. This cannot be set true if release date is also set.
   */
  neverRelease?: boolean;
  queue?: Queue;
  /**
   * Is only true when the user making the request does not have sufficient permissions to see evaluation
   */
  redacted?: boolean;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  releaseDate?: string;
  /**
   * Is only true when evaluation is re-scored.
   */
  rescore?: boolean;
  /**
   * Only used for email evaluations. Will be null for all other evaluations.
   */
  resourceId?: string;
  /**
   * The type of resource. Only used for email evaluations. Will be null for evaluations on all other resources.
   * Allowed values: EMAIL
   */
  resourceType?: "EMAIL";
  /**
   * The previous evaluation version
   */
  retractedEvaluation?: EvaluationReference;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  revisionCreatedDate?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Allowed values: PENDING, INPROGRESS, FINISHED, INREVIEW, RETRACTED
   */
  status?: "PENDING" | "INPROGRESS" | "FINISHED" | "INREVIEW" | "RETRACTED";
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  submittedDate?: string;
  /**
   * Indicates whether the evaluation was submitted by a system
   * @readonly
   */
  systemSubmitted?: boolean;
  /**
   * The evaluation version number
   * @readonly
   */
  version?: number;
  /**
   * List of all versions of the evaluation
   * @readonly
   */
  versionHistory?: PagelessDomainEntityListingEvaluationVersion;
}

export interface EvaluationForm {
  /**
   * AI scoring settings for the evaluation form.
   * @readonly
   */
  aiScoring?: AiScoringSettings;
  contextId?: string;
  /**
   * The language dialect for this evaluation form. Supported dialects: ar, cs, da, de, en-US, es, fi, fr, fr-CA, he, hi, it, ja, ko, nl, no, pl, pt-BR, pt-PT, ru, sv, th, tr, uk, zh-CN, zh-TW
   */
  dialect?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: WritableStarrableDivision;
  /**
   * The type of the evaluation form. Automated forms cannot have disputesEnabled or revisionsEnabled set to true in evaluationSettings.
   * Allowed values: Traditional, Automated
   */
  evaluationFormType?: "Traditional" | "Automated";
  /**
   * Settings for evaluations associated with this form
   */
  evaluationSettings?: EvaluationSettings;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The name of the form's most recently published version
   */
  latestVersionFormName?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  modifiedDate?: string;
  /**
   * The evaluation form name
   */
  name: string;
  published?: boolean;
  /**
   * A list of the published versions of this form. Not populated by default, its availability depends on the endpoint. Use the 'expand=publishHistory' query parameter to retrieve this data where applicable (refer to the endpoint description to see if it is applicable).
   */
  publishedVersions?: DomainEntityListingEvaluationForm;
  /**
   * A list of question groups
   */
  questionGroups: EvaluationQuestionGroup[];
  /**
   * Is this form redacted
   */
  redacted?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface EvaluationQuestion {
  /**
   * Options from which to choose an answer for this question. Only used by Multiple Choice type questions.
   */
  answerOptions?: AnswerOption[];
  /**
   * Focus setting for automated scoring
   * Allowed values: FullInteraction, EvaluatedAgent
   */
  automatedScoringFocus?: "FullInteraction" | "EvaluatedAgent";
  commentsRequired?: boolean;
  /**
   * An identifier for this question that stays the same across versions of the form.
   * @readonly
   */
  contextId?: string;
  /**
   * The default selected answer for the question
   */
  defaultAnswer?: DefaultAnswer;
  helpText?: string;
  id?: string;
  isCritical?: boolean;
  isKill?: boolean;
  /**
   * Only used by Multiple Select type questions. A list of multiple choice questions representing selectable options.
   */
  multipleSelectOptionQuestions?: EvaluationQuestion[];
  naEnabled?: boolean;
  text?: string;
  /**
   * Allowed values: multipleChoiceQuestion, multipleSelectQuestion, freeTextQuestion, npsQuestion, readOnlyTextBlockQuestion
   */
  type?: "multipleChoiceQuestion" | "multipleSelectQuestion" | "freeTextQuestion" | "npsQuestion" | "readOnlyTextBlockQuestion";
  visibilityCondition?: VisibilityCondition;
}

export interface EvaluationQuestionGroup {
  /**
   * An identifier for this question group that stays the same across versions of the form.
   * @readonly
   */
  contextId?: string;
  /**
   * Default scoring settings for the questions within this question group.
   */
  defaultAnswersTo?: DefaultAnswersTo;
  defaultAnswersToHighest?: boolean;
  defaultAnswersToNA?: boolean;
  id?: string;
  manualWeight?: boolean;
  naEnabled?: boolean;
  name?: string;
  questions?: EvaluationQuestion[];
  type?: string;
  visibilityCondition?: VisibilityCondition;
  weight?: number;
}

export interface EvaluationQuestionGroupScore {
  /**
   * True when the evaluation is submitted with a question group that does not have any answers. Only allowed when naEnabled is true or if set by the system
   */
  markedNA?: boolean;
  /**
   * Maximum possible score of only the critical questions in the group
   */
  maxTotalCriticalScore?: number;
  /**
   * Maximum possible unweighted score of only the critical questions in the group
   */
  maxTotalCriticalScoreUnweighted?: number;
  /**
   * Maximum possible score of only the non critical questions in the group
   */
  maxTotalNonCriticalScore?: number;
  /**
   * Maximum possible unweighted score of only the non critical questions in the group
   */
  maxTotalNonCriticalScoreUnweighted?: number;
  /**
   * Maximum possible score of all questions in the group
   */
  maxTotalScore?: number;
  /**
   * Maximum possible unweighted score of all questions in the group
   */
  maxTotalScoreUnweighted?: number;
  questionGroupId?: string;
  questionScores?: EvaluationQuestionScore[];
  /**
   * If markedNA is true, systemMarkedNA indicates whether it was marked by a user or by the system due to visibility conditions. Always false if markedNA is false.
   */
  systemMarkedNA?: boolean;
  /**
   * Score of only the critical questions in the group
   */
  totalCriticalScore?: number;
  /**
   * Unweighted score of only the critical questions in the group
   */
  totalCriticalScoreUnweighted?: number;
  /**
   * Score of only the non critical questions in the group
   */
  totalNonCriticalScore?: number;
  /**
   * Unweighted score of only the non critical questions in the group
   */
  totalNonCriticalScoreUnweighted?: number;
  /**
   * Score of all questions in the group
   */
  totalScore?: number;
  /**
   * Unweighted score of all questions in the group
   */
  totalScoreUnweighted?: number;
}

export interface EvaluationQuestionScore {
  /**
   * Suggested AI answer
   * @readonly
   */
  aiAnswer?: AiAnswer;
  answerId?: string;
  /**
   * AnswerId found with evaluation assistance conditions
   */
  assistedAnswerId?: string;
  /**
   * Automated answer selected by the system
   * @readonly
   */
  automatedAnswer?: AutomatedAnswer;
  /**
   * Comments from the evaluator specific to this question
   */
  comments?: string;
  /**
   * Applicable only on fatal questions. Indicates that the answer selected was not the highest score available for the question
   */
  failedKillQuestion?: boolean;
  /**
   * True when the evaluation is submitted with a question that does not have an answer. Only allowed when naEnabled is true or if set by the system
   */
  markedNA?: boolean;
  /**
   * Only applicable to Multiple Select questions. Scores corresponding to the options of Multiple Select questions.
   */
  multipleSelectQuestionOptionScores?: EvaluationQuestionScore[];
  questionId?: string;
  /**
   * Unweighted score of the question
   */
  score?: number;
  /**
   * If markedNA is true, systemMarkedNA indicates whether it was marked by a user or by the system due to visibility conditions. Always false if markedNA is false.
   */
  systemMarkedNA?: boolean;
}

export interface EvaluationReference {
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

export interface EvaluationScoringSet {
  /**
   * Comments from the agent while reviewing evaluation results
   */
  agentComments?: string;
  /**
   * Indicates that at least one fatal question was answered without having the highest score available for the question
   */
  anyFailedKillQuestions?: boolean;
  /**
   * Overall comments from the evaluator
   */
  comments?: string;
  /**
   * Maximum total raw score for the critical questions. Raw score is the actual point values before applying weights or percentages.
   */
  maxTotalRawCriticalScore?: number;
  /**
   * Maximum total raw score for all questions. Raw score is the actual point values before applying weights or percentages.
   */
  maxTotalRawScore?: number;
  /**
   * Overall private comments from the evaluator
   */
  privateComments?: string;
  questionGroupScores?: EvaluationQuestionGroupScore[];
  /**
   * Score of only the critical questions
   */
  totalCriticalScore?: number;
  /**
   * Score of only the non-critical questions
   */
  totalNonCriticalScore?: number;
  /**
   * Score of all questions
   */
  totalScore?: number;
  /**
   * List of topics found within the conversation's transcripts
   */
  transcriptTopics?: TranscriptTopic[];
}

export interface EvaluationSettings {
  /**
   * The maximum number of disputes allowed for an evaluation.
   */
  disputesAllowedPerEvaluation?: number;
  /**
   * A list of assignees responsible for handling each dispute. This list size needs to be equal to disputesAllowedPerEvaluation.
   */
  disputesAssignees?: EvaluationSettingsAssignee[];
  /**
   * Whether disputes are allowed for evaluations. Does not apply for calibration evaluations.
   */
  disputesEnabled?: boolean;
  /**
   * Whether revisions are allowed for evaluations. When enabled, rescoring creates a new version of the evaluation and retracts the existing evaluation version. Does not apply for calibration evaluations.
   */
  revisionsEnabled?: boolean;
}

export interface EvaluationSettingsAssignee {
  /**
   * The assignee type. Valid values: Original, Individual, None
   * Allowed values: Original, Individual, None
   */
  type?: "Original" | "Individual" | "None";
  /**
   * The user the dispute should be assigned to
   */
  user?: UserReferenceWithName;
}

export interface EvaluationSource {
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
   * Type of the evaluation source.
   * Allowed values: Policy, User, Unknown, Program
   */
  type?: "Policy" | "User" | "Unknown" | "Program";
}

export interface EvaluationVersion {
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

export interface EventLog {
  /**
   * Allowed values: CALLBACK, CALL_RESTRICTION, CALL_RULE, CAMPAIGN, CAMPAIGN_RULE, CONTACT, CONTACT_LIST_FILTER, DIGITAL_RULE, DNC_LIST, ENTITY_LIMIT, IMPORT_ERROR, MESSAGE_RESTRICTION, MESSAGING_CAMPAIGN, IMPORT_TEMPLATE, ORGANIZATION_CONFIGURATION, SCHEDULE, MESSAGING_CAMPAIGN_SCHEDULE, EMAIL_CAMPAIGN_SCHEDULE, WHATSAPP_CAMPAIGN_SCHEDULE, RETENTION_POLICY
   */
  category?: string;
  correlationId?: string;
  errorEntity?: DomainEntityRef;
  eventMessage?: EventMessage;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Allowed values: INFO, WARNING, ERROR
   */
  level?: "INFO" | "WARNING" | "ERROR";
  name?: string;
  relatedEntity?: DomainEntityRef;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  timestamp?: string;
}

export interface EventMessage {
  /**
   * Allowed values: ACTIVE_CAMPAIGNS_LIMIT_EXCEEDED, AGENT_APPROACHING_ACTIVE_CAMPAIGNS_LIMIT, ALL_CAMPAIGNS_BLACKLISTED, ANOTHER_CAMPAIGN_STARTING, APPROACHING_CONTACT_LIMIT, APPROACHING_DNC_LIST_PHONE_NUMBER_LIMIT, APPROACHING_DNC_ORGANIZATION_PHONE_NUMBER_LIMIT, APPROACHING_ENTITY_LIMIT, AUTOMATIC_TIME_ZONE_ZIP_CODE_INVALID, CAMPAIGN_BLACKLISTED, CAMPAIGN_BUILD_CONTACT_QUEUE_ERROR, CAMPAIGN_CHECK_JOB_DUPLICATE, CAMPAIGN_CONTENT_TEMPLATE_SUBSTITUTION_MISMATCH, CAMPAIGN_CALLS_PER_AGENT_LOW, CAMPAIGN_EMAIL_BODY_CHARACTER_LIMIT_EXCEEDED, CAMPAIGN_EMAIL_SUBJECT_CHARACTER_LIMIT_EXCEEDED, CAMPAIGN_WHATSAPP_HEADER_VALUE_LIMIT_EXCEEDED, CAMPAIGN_WHATSAPP_BUTTON_URL_VALUE_LIMIT_EXCEEDED, CAMPAIGN_WHATSAPP_DYNAMIC_MEDIA_REQUIRED, CAMPAIGN_WHATSAPP_DYNAMIC_MEDIA_NOT_ALLOWED, CAMPAIGN_WHATSAPP_INVALID_DYNAMIC_MEDIA_URL, CAMPAIGN_WHATSAPP_INVALID_MEDIA, CAMPAIGN_INVALIDATED, CAMPAIGN_FORCE_STOPPED, CAMPAIGN_MESSAGE_CHARACTER_LIMIT_EXCEEDED, CAMPAIGN_START_ERROR, CAMPAIGN_RULE_START_ERROR, CAMPAIGN_RULE_QUEUE_ACTION_THROTTLED, CAMPAIGN_RULE_QUEUE_NOT_FOUND, OUTBOUND_BLENDING_QUEUE_LIMIT_EXCEEDED, CAMPAIGN_SCRIPT_STAGE_MISSING, CAMPAIGN_SET_DIALING_MODE_ERROR, CAMPAIGN_STOPPED, CAMPAIGN_STOPPED_AGENT_ACTIVE_LIMIT_EXCEEDED, CAMPAIGN_THROTTLED, CAMPAIGN_QUEUE_MEMBERS_LIMIT_EXCEEDED, CAMPAIGN_WEIGHT_ZERO, INVALID_CALLABLE_TIME_ZONE, CALLBACK_CREATION_INVALID_NUMBER, CALL_RULE_INVALID_CONTACT_COLUMN, CALL_RULE_MISSING_DATA_ACTION_INPUT, CALL_RULE_MISMATCH_TYPE, CALL_RULE_INVALID_OPERATOR, CALL_RULE_NO_DNC_LISTS_CONFIGURED, CALL_RULE_UPDATED_PHONE_COLUMN, CONTACT_LIST_FILTER_EVALUATION_FAILED, CONTACT_LIST_FILTER_INTERNAL_ERROR, CONTACT_COLUMNS_LIMIT_EXCEEDED, CONTACT_COLUMN_LENGTH_LIMIT_EXCEEDED, CONTACT_ID_LENGTH_LIMIT_EXCEEDED, CONTACT_DATUM_LENGTH_LIMIT_EXCEEDED, CONTACT_ZIP_CODE_COLUMN_VALUE_INVALID, DATA_ACTION_EXECUTION_FAILED, DATA_ACTION_AUTHENTICATION_FAILURE, DATA_ACTION_NOT_FOUND, DATA_ACTION_TOO_MANY_REQUESTS, DATA_ACTION_TOO_MANY_REQUESTS_REMOTE, ACTION_EXECUTION_FAILED, ACTION_EXECUTION_FAILED_INVALID_PARAMETER, DIGITAL_RULE_EVALUATION_FAILED, DIGITAL_RULE_INTERNAL_ERROR, DIGITAL_RULE_NO_DNC_LISTS_CONFIGURED, DIGITAL_RULE_UPDATED_CONTACT_ADDRESS, DIGITAL_RULE_SMS_PHONE_NUMBER_TYPE_MISMATCH, DIGITAL_RULE_ERROR_SKIPPED, DNC_AUTHENTICATION_FAILURE, EXCEEDED_CONTACT_LIMIT, EXCEEDED_DNC_RECORD_LIMIT, EXCEEDED_DNC_PHONE_NUMBER_LENGTH, INACTIVE_EDGES_FAILED_PLACE_CALLS, INACTIVE_EDGES_TURNED_CAMPAIGN_OFF, INVALID_AGENT, INVALID_EMAIL_ADDRESS, INVALID_PHONE_NUMBER, IMPORT_FAILED_TO_READ_HEADERS, IMPORT_COULD_NOT_PARSE_AN_ENTRY, IMPORT_CONTACT_DOES_NOT_MATCH_LIST_FORMAT, IMPORT_ENTRY_DOES_NOT_ALIGN_WITH_HEADERS, IMPORT_INVALID_CUSTOM_ID, IMPORT_INVALID_DATA, IMPORT_INVALID_EMAIL_ADDRESSES, IMPORT_INVALID_PHONE_NUMBERS, IMPORT_INVALID_EXPIRATION_DATE, IMPORT_EXPIRATION_DATE_EXCEEDS_MAX_DAYS, IMPORT_COLUMN_EXCEEDS_LENGTH_LIMIT, IMPORT_DATUM_EXCEEDS_LENGTH_LIMIT, IMPORT_MISSING_CUSTOM_ID, IMPORT_NO_COLUMNS_DEFINED, IMPORT_COLUMNS_DO_NOT_EXIST_ON_LIST, IMPORT_LIST_NO_LONGER_EXISTS, IMPORT_NO_LISTS_CREATED_NO_CONTACTS_MATCH_FILTER, IMPORT_TARGET_CONTACT_LIST_NAME_EXISTS, IMPORT_FAILED_CONTACT_ZIP_CODE_COLUMN_VALUE_INVALID, IMPORT_FAILED_CONTACT_DATA_GREATER_THAN_MAX_LENGTH, IMPORT_FAILED_CONTACT_DATA_NOT_WITHIN_MIN_MAX_RANGE, IMPORT_FAILED_CONTACT_DATA_INVALID_DATATYPE, IMPORT_TOO_MANY_COLUMNS, IMPORT_TOO_MANY_EXTRA_COLUMNS, IMPORT_INVALID_RETENTION_TYPE, IMPORT_INVALID_RETENTION_DAYS_MUST_BE_SET, IMPORT_INVALID_RETENTION_DAYS_MUST_NOT_BE_SET, IMPORT_INVALID_RETENTION_DAYS_MUST_BE_POSITIVE, IMPORT_INVALID_RETENTION_DAYS_EXCEEDS_LIMIT, IMPORT_INVALID_RETENTION_EXPIRATION_DATE_MUST_BE_SET, IMPORT_INVALID_RETENTION_EXPIRATION_DATE_MUST_NOT_BE_SET, IMPORT_INVALID_RETENTION_EXPIRATION_DATE_INVALID_FORMAT, IMPORT_INVALID_RETENTION_EXPIRATION_DATE_NO_SECONDS, IMPORT_INVALID_RETENTION_EXPIRATION_DATE_EXCEEDS_LIMIT, IMPORT_INVALID_RETENTION_MISSING_TYPE, IMPORT_INVALID_RETENTION_MISSING_PREFERRED_TIMEZONE, IMPORT_INVALID_RETENTION_EXPIRATION_IN_PAST, IMPORT_CONTACT_LIST_NAME_LENGTH_EXCEEDED, FAILED_TO_DELETE_CONTACT_LIST, RESOURCE_NOT_FOUND, INVALID_CONTACT_UPDATE, ORGANIZATION_HAS_NO_DOMAIN_SET, QUEUE_NOT_FOUND, RECYCLE_CAMPAIGN, SCHEDULED_CAMPAIGN_INVALID, SCHEDULE_UNKNOWN_ERROR, SMS_CONTENT_TEMPLATE_NOT_FOUND, RECURRING_SCHEDULE_NEXT_OCCURRENCE_FAILURE, RECURRING_SCHEDULE_ENDED, RECURRING_SCHEDULE_MISSED_OCCURRENCES, VERSION_CONFLICT
   */
  code?: string;
  documentationUri?: string;
  message?: string;
  messageParams?: Record<string, Record<string, unknown>>;
  messageWithParams?: string;
  resourceURIs?: string[];
}

export interface ExpansionCriterium {
  threshold?: number;
  /**
   * Allowed values: TIMEOUT_SECONDS
   */
  type?: "TIMEOUT_SECONDS";
}

export interface ExportUri {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  exportTimestamp?: string;
  uri?: string;
}

export interface FaxStatus {
  /**
   * Active page of the transmission.
   */
  activePage?: number;
  /**
   * Current signaling rate of transmission, baud rate.
   */
  baudRate?: number;
  /**
   * Number of bytes that have competed transmission.
   */
  bytesTransmitted?: number;
  /**
   * The fax direction, either "send" or "receive".
   */
  direction?: string;
  /**
   * Total number of expected pages, if known.
   */
  expectedPages?: number;
  /**
   * Number of line errors.
   */
  lineErrors?: number;
  /**
   * Number of lines that have completed transmission.
   */
  linesTransmitted?: number;
  /**
   * Number of page errors.
   */
  pageErrors?: number;
}

export interface FileSpecificationTemplate {
  /**
   * Columns specification
   */
  columnInformation?: Column[];
  /**
   * Creation time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Last modified time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * Kind of delimiter
   * Allowed values: Comma, Pipe, Colon, Tab, Semicolon, Custom
   */
  delimiter?: "Comma" | "Pipe" | "Colon" | "Tab" | "Semicolon" | "Custom";
  /**
   * Delimiter character, used only when delimiter="Custom"
   */
  delimiterValue?: string;
  /**
   * Description of the file specification template
   */
  description?: string;
  /**
   * File format
   * Allowed values: FixedLength, Delimited
   */
  format: "FixedLength" | "Delimited";
  /**
   * If true indicates that delimited file has a header row, which can provide column names
   */
  header?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The name of the File Specification template.
   */
  name: string;
  /**
   * Number of heading lines to be skipped
   */
  numberOfHeadingLinesSkipped?: number;
  /**
   * Number of trailing lines to be skipped
   */
  numberOfTrailingLinesSkipped?: number;
  /**
   * Preprocessing rules
   */
  preprocessingRules?: PreprocessingRule[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Required for updates, must match the version number of the most recent update
   */
  version?: number;
}

export interface FileSpecificationTemplateEntityListing {
  entities?: FileSpecificationTemplate[];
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

export interface FilterPreviewResponse {
  filteredContacts?: number;
  preview?: DialerContact[];
  totalContacts?: number;
}

export interface FromEmailAddress {
  /**
   * The OutboundDomain used for the email address.
   */
  domain: DomainEntityRef;
  /**
   * The friendly name of the email address.
   */
  friendlyName?: string;
  /**
   * The local part of the email address.
   */
  localPart?: string;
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

export interface ImportStatus {
  /**
   * number of records finished importing
   * @readonly
   */
  completedRecords: number;
  /**
   * if the import has failed, the reason for the failure
   * @readonly
   */
  failureReason?: string;
  /**
   * The prefix for the contact list name
   * @readonly
   */
  listNamePrefix?: string;
  /**
   * percentage of records finished importing
   * @readonly
   */
  percentComplete: number;
  /**
   * current status of the import
   * Allowed values: IN_PROGRESS, FAILED
   * @readonly
   */
  state: "IN_PROGRESS" | "FAILED";
  /**
   * The contact list Ids for target contact lists.
   * @readonly
   */
  targetContactListIds?: string[];
  /**
   * total number of records to be imported
   * @readonly
   */
  totalRecords: number;
}

export interface ImportTemplate {
  /**
   * ContactListFilter for this ImportTemplate.
   */
  contactListFilter?: DomainEntityRef;
  /**
   * ContactListTemplate for this ImportTemplate.
   */
  contactListTemplate: DomainEntityRef;
  /**
   * Custom value for the list name format, at least %N is required. Any character other than the specified tokens will be used as is. Available tokens: %N: ListNamePrefix; %P: Part number; %F: Filter name; %C: Column value; YYYY: year; MM: month; DD: day; hh: hour; mm: minute; ss: second.
   */
  customListNameFormatValue?: string;
  /**
   * Creation time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Last modified time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The status of the import process.
   * @readonly
   */
  importStatus?: ImportStatus;
  /**
   * The list name format for target ContactLists. When Custom is provided, customListNameFormatValue is required.
   * Allowed values: ListNamePrefix, ListNamePrefixMonthDayYear, ListNamePrefixMonthDayYearHourMinuteSecond, ListNamePrefixPart, ListNamePrefixMonthDayYearPart, ListNamePrefixMonthDayYearHourMinuteSecondPart, Custom
   */
  listNameFormat?: "ListNamePrefix" | "ListNamePrefixMonthDayYear" | "ListNamePrefixMonthDayYearHourMinuteSecond" | "ListNamePrefixPart" | "ListNamePrefixMonthDayYearPart" | "ListNamePrefixMonthDayYearHourMinuteSecondPart" | "Custom";
  /**
   * The name of the import template.
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * How to split contact records, required if useSplittingCriteria is true.
   */
  splittingInformation?: SplittingInformation;
  /**
   * Whether or not to use splitting criteria. Default is false.
   */
  useSplittingCriteria?: boolean;
  /**
   * Required for updates, must match the version number of the most recent update
   */
  version?: number;
}

export interface ImportTemplateEntityListing {
  entities?: ImportTemplate[];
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

export interface InternalMessage {
  /**
   * The timestamp when this communication was connected in the cloud clock. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  connectedTime?: string;
  /**
   * System defined string indicating what caused the communication to disconnect. Will be null until the communication disconnects.
   * Allowed values: client, system, peer, transfer
   */
  disconnectType?: "client" | "system" | "peer" | "transfer";
  /**
   * The timestamp when this communication disconnected from the conversation in the provider clock. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  disconnectedTime?: string;
  /**
   * Address for the participant on the sending side of the internal message communication.
   */
  fromAddress?: Address;
  /**
   * A globally unique identifier for this communication.
   */
  id?: string;
  /**
   * The initial connection state of this communication.
   * Allowed values: alerting, connected, disconnected
   */
  initialState?: "alerting" | "connected" | "disconnected";
  /**
   * The messages sent on this communication channel.
   */
  messages?: InternalMessageDetails[];
  /**
   * The id of the peer communication corresponding to a matching leg for this communication.
   */
  peerId?: string;
  /**
   * The source provider for the message.
   */
  provider?: string;
  /**
   * The time line of the participant's internal message, divided into activity segments.
   */
  segments?: Segment[];
  /**
   * The user ID for the participant on sending side of the internal message conversation.
   */
  sourceUserId?: string;
  /**
   * The timestamp the communication has when it is first put into an alerting state. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startAlertingTime?: string;
  /**
   * The connection state of this communication.
   * Allowed values: alerting, connected, disconnected
   */
  state?: "alerting" | "connected" | "disconnected";
  /**
   * The user ID for the participant on receiving side of the internal message conversation.
   */
  targetUserId?: string;
  /**
   * Address for the participant on receiving side of the internal message communication.
   */
  toAddress?: Address;
}

export interface InternalMessageDetails {
  /**
   * UUID identifying the internal message media.
   */
  messageId?: string;
  /**
   * The time when the message was sent or received. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  messageTime?: string;
}

export interface JourneyAction {
  /**
   * Details about the action map from the Journey System which triggered this action
   */
  actionMap: JourneyActionMap;
  /**
   * The ID of an action from the Journey System (an action is spawned from an actionMap)
   */
  id: string;
}

export interface JourneyActionMap {
  /**
   * The ID of the actionMap in the Journey System which triggered this action
   */
  id: string;
  /**
   * The version number of the actionMap in the Journey System at the time this action was triggered
   */
  version: number;
}

export interface JourneyContext {
  /**
   * A subset of the Journey System's customer data at a point-in-time (for external linkage and internal usage/context)
   */
  customer: JourneyCustomer;
  /**
   * A subset of the Journey System's tracked customer session data at a point-in-time (for external linkage and internal usage/context)
   */
  customerSession?: JourneyCustomerSession;
  /**
   * A subset of the Journey System's action data relevant to a part of a conversation (for external linkage and internal usage/context)
   */
  triggeringAction?: JourneyAction;
}

export interface JourneyCustomer {
  /**
   * An ID of a customer within the Journey System at a point-in-time.  Note that a customer entity can have multiple customerIds based on the stitching process.  Depending on the context within the PureCloud conversation, this may or may not be mutable.
   */
  id: string;
  /**
   * The type of the customerId within the Journey System (e.g. cookie).
   */
  idType: string;
}

export interface JourneyCustomerSession {
  /**
   * An ID of a Customer/User's session within the Journey System at a point-in-time
   */
  id: string;
  /**
   * The type of the Customer/User's session within the Journey System (e.g. web, app)
   */
  type: string;
}

export interface LastAttemptByColumnConditionSettings {
  /**
   * The name of the contact column to evaluate for Email.
   */
  emailColumnName?: string;
  /**
   * The operator to use when comparing values.
   * Allowed values: Before, After
   */
  operator: "Before" | "After";
  /**
   * The name of the contact column to evaluate for SMS.
   */
  smsColumnName?: string;
  /**
   * The period value to compare against the contact's data.
   */
  value: string;
  /**
   * The name of the contact column to evaluate for WhatsApp.
   */
  whatsAppColumnName?: string;
}

export interface LastAttemptOverallConditionSettings {
  /**
   * A list of media types to evaluate.
   */
  mediaTypes: string[];
  /**
   * The operator to use when comparing values.
   * Allowed values: Before, After
   */
  operator: "Before" | "After";
  /**
   * The period value to compare against the contact's data.
   */
  value: string;
}

export interface LastResultByColumnConditionSettings {
  /**
   * The name of the contact column to evaluate for Email.
   */
  emailColumnName?: string;
  /**
   * A list of wrapup code identifiers to match for Email.
   */
  emailWrapupCodes?: string[];
  /**
   * The name of the contact column to evaluate for SMS.
   */
  smsColumnName?: string;
  /**
   * A list of wrapup code identifiers to match for SMS.
   */
  smsWrapupCodes?: string[];
  /**
   * The name of the contact column to evaluate for WhatsApp.
   */
  whatsAppColumnName?: string;
  /**
   * A list of wrapup code identifiers to match for WhatsApp.
   */
  whatsAppWrapupCodes?: string[];
}

export interface LastResultOverallConditionSettings {
  /**
   * A list of wrapup code identifiers to match for Email.
   */
  emailWrapupCodes?: string[];
  /**
   * A list of wrapup code identifiers to match for SMS.
   */
  smsWrapupCodes?: string[];
  /**
   * A list of wrapup code identifiers to match for WhatsApp.
   */
  whatsAppWrapupCodes?: string[];
}

export interface Limit {
  key?: string;
  /**
   * Allowed values: agent.assistant, agentic.intent.classifier, agentic.virtual.agents, ai.inference, analytics.agents, analytics.alerting, analytics.data.extraction, analytics, analytics.realtime, analytics.reporting.settings, anomaly.detection, architect, audiohook, audiohook.monitor, audit, auth.api, authorization, automation.testing, bots, bots.voice, business.rules, callback, case.management, cobrowse, content.management, conversation, copilot, dataactions, datatables, directory, dsar, email, employee.engagement, event.orchestration, external.contacts, external.events.data.ingestion, gamification, gcv, gdpr, groups, guides, historical.adherence, infrastructureascode, integrations, intent.miner, internal.messaging, journey, knowledge, language.understanding, learning, limit.registry, marketplace, mcp.analytics.aggregates, mcp, media.communications, messaging, micro.frontend, multi.org, notifications, onboarding, organization.notice, outbound, platform.api, predictive.routing, presence, quality, recording, response.management, routing, scim, screen.monitoring, sda, search, secondary.automation.testing, skills, social.media, speech.and.text.analytics, speech.integration, supportability, task.management, telephony.configuration, usage, users, users.rules, video, voice.transcription, web.deployments, web.messaging, webchat, webhooks, workforce.management.adherence, workforce.management.agent.availability, workforce.management.forecast, workforce.management, workforce.management.scheduling.preferences, workforce.management.self.schedule, workforce.management.shift.trading, system
   */
  namespace?: string;
  value?: number;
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

export interface MarkContactAddressUncontactableActionSettings {
}

export interface MarkContactUncontactableActionSettings {
  /**
   * A list of media types to evaluate.
   */
  mediaTypes: string[];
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

export interface Message {
  /**
   * After-call work for the communication.
   */
  afterCallWork?: AfterCallWork;
  /**
   * Indicates if after-call work is required for a communication. Only used when the ACW Setting is Agent Requested.
   */
  afterCallWorkRequired?: boolean;
  /**
   * UUID of virtual agent assistant that provide suggestions to the agent participant during the conversation.
   */
  agentAssistantId?: string;
  /**
   * If true, the participant member is authenticated.
   */
  authenticated?: boolean;
  /**
   * The internal id representing the customer supplied sms integration message.
   */
  byoSmsIntegrationId?: string;
  /**
   * The timestamp when this communication was connected in the cloud clock. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  connectedTime?: string;
  /**
   * The direction of the message.
   * Allowed values: inbound, outbound
   */
  direction?: "inbound" | "outbound";
  /**
   * System defined string indicating what caused the communication to disconnect. Will be null until the communication disconnects.
   * Allowed values: endpoint, client, system, timeout, transfer, transfer.conference, transfer.consult, transfer.forward, transfer.noanswer, transfer.notavailable, transport.failure, error, peer, other, spam, uncallable, inactivity, session.expired, takeover
   */
  disconnectType?: string;
  /**
   * The timestamp when this communication disconnected from the conversation in the provider clock. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  disconnectedTime?: string;
  /**
   * Allowed values: AppleMessagesForBusiness, Discord, Email, Facebook, FacebookMessenger, Glassdoor, GoogleBusinessProfile, Instagram, KakaoTalk, Line, LinkedIn, MicrosoftTeams, MobileChat, Other, QQ, Reddit, ServiceNow, SFDC, SMS, Snapchat, Telegram, Threads, Trustpilot, Unspecified, Viber, WebChat, WeChat, Weibo, WhatsApp, X, Yelp, YouTube, Zendesk, OpenMessaging
   */
  engagementSource?: string;
  errorInfo?: ErrorBody;
  /**
   * Address and name data for a call endpoint.
   */
  fromAddress?: Address;
  /**
   * True if this call is held and the person on this side hears silence.
   */
  held?: boolean;
  /**
   * A globally unique identifier for this communication.
   */
  id?: string;
  /**
   * The initial connection state of this communication.
   * Allowed values: alerting, connected, parked, disconnected
   */
  initialState?: "alerting" | "connected" | "parked" | "disconnected";
  /**
   * A subset of the Journey System's data relevant to a part of a conversation (for external linkage and internal usage/context).
   */
  journeyContext?: JourneyContext;
  /**
   * The messages sent on this communication channel.
   */
  messages?: MessageDetails[];
  /**
   * Represents the time when an message was put into parked state. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  parkTime?: string;
  /**
   * The id of the peer communication corresponding to a matching leg for this communication.
   */
  peerId?: string;
  /**
   * The source provider for the message.
   */
  provider?: string;
  /**
   * Represents the queue settings for this media type.
   */
  queueMediaSettings?: ConversationQueueMediaSettings;
  /**
   * Indicates the country where the recipient is associated in ISO 3166-1 alpha-2 format.
   */
  recipientCountry?: string;
  /**
   * The type of the recipient. Eg: Provisioned phoneNumber is the recipient for sms message type.
   */
  recipientType?: string;
  /**
   * A globally unique identifier for the recording associated with this message.
   */
  recordingId?: string;
  /**
   * Represents the time when a parked message will resume. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  resumeTime?: string;
  /**
   * The UUID of the script to use.
   */
  scriptId?: string;
  /**
   * The time line of the participant's message, divided into activity segments.
   */
  segments?: Segment[];
  /**
   * The timestamp the communication has when it is first put into an alerting state. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startAlertingTime?: string;
  /**
   * The timestamp the message was placed on hold in the cloud clock if the message is currently on hold. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startHoldTime?: string;
  /**
   * The connection state of this communication.
   * Allowed values: alerting, connected, parked, disconnected
   */
  state?: "alerting" | "connected" | "parked" | "disconnected";
  /**
   * Address and name data for a call endpoint.
   */
  toAddress?: Address;
  /**
   * Indicates the type of message platform from which the message originated.
   * Allowed values: apple, facebook, instagram, kakao, line, linkedin, open, sms, telegram, twitter, webmessaging, whatsapp, unknown
   */
  type?: string;
  /**
   * Call wrap up or disposition data.
   */
  wrapup?: Wrapup;
}

export interface MessageDetails {
  /**
   * Provider specific error information for a communication.
   */
  errorInfo?: ErrorBody;
  /**
   * Deprecated: Use the API /api/v2/conversations/messages/{conversationId}/messages/{messageId} to get the associated media.
   */
  media?: MessageMedia[];
  /**
   * UUID identifying the message media.
   */
  messageId?: string;
  /**
   * Information that describes the content of the message, if any
   */
  messageMetadata?: ConversationMessageMetadata;
  /**
   * The message segment count, greater than 1 if the message content was split into multiple parts for this message type, e.g. SMS character limits.
   */
  messageSegmentCount?: number;
  /**
   * Indicates the delivery status of the message.
   * Allowed values: queued, sent, failed, received, delivery-success, delivery-failed, read, removed, published
   */
  messageStatus?: "queued" | "sent" | "failed" | "received" | "delivery-success" | "delivery-failed" | "read" | "removed" | "published";
  /**
   * The time when the message was sent or received. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  messageTime?: string;
  /**
   * A URI for this message entity.
   */
  messageURI?: string;
  /**
   * For social media messages, the visibility of the message in the originating social platform
   * Allowed values: private, public
   */
  socialVisibility?: "private" | "public";
  /**
   * Deprecated: This attribute is no longer used. Messages have not included associated stickers for a long time.
   */
  stickers?: MessageSticker[];
}

export interface MessageEvaluation {
  /**
   * The address (phone or email) that was wrapped up
   */
  contactAddress?: string;
  /**
   * The name of the contact column that was wrapped up
   */
  contactColumn?: string;
  /**
   * The type of message sent
   * Allowed values: Sms, Email, WhatsApp
   */
  messageType?: "Sms" | "Email" | "WhatsApp";
  /**
   * The time that the wrap-up was applied. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  timestamp?: string;
  /**
   * The id of the wrap-up code
   */
  wrapupCodeId?: string;
}

export interface MessageMedia {
  /**
   * The optional content length of the the media object, in bytes.
   */
  contentLengthBytes?: number;
  /**
   * The optional id of the the media object.
   */
  id?: string;
  /**
   * The optional internet media type of the the media object.  If null then the media type should be dictated by the url
   */
  mediaType?: string;
  /**
   * The optional name of the the media object.
   */
  name?: string;
  /**
   * The location of the media, useful for retrieving it
   */
  url?: string;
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

export interface MessageSticker {
  /**
   * The unique id of the the sticker object.
   */
  id?: string;
  /**
   * The location of the sticker, useful for retrieving it
   */
  url?: string;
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

export interface MessagingCampaign {
  /**
   * Whether this messaging campaign is always running
   */
  alwaysRunning?: boolean;
  /**
   * The callable time set for this messaging campaign.
   */
  callableTimeSet?: DomainEntityRef;
  /**
   * The current status of the messaging campaign. A messaging campaign may be turned 'on' or 'off'.
   * Allowed values: on, stopping, off, complete, invalid, forced_off, forced_stopping
   */
  campaignStatus?: "on" | "stopping" | "off" | "complete" | "invalid" | "forced_off" | "forced_stopping";
  /**
   * The contact list that this messaging campaign will send messages for.
   */
  contactList: DomainEntityRef;
  /**
   * The contact list filter to check before sending a message for this messaging campaign.
   */
  contactListFilters?: DomainEntityRef[];
  /**
   * The order in which to sort contacts for dialing, based on up to four columns.
   */
  contactSorts?: ContactSort[];
  /**
   * Creation time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Last modified time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The division this entity belongs to.
   */
  division?: DomainEntityRef;
  /**
   * The dnc lists to check before sending a message for this messaging campaign.
   */
  dncLists?: DomainEntityRef[];
  /**
   * Indicates (when true) that the campaign supports dynamic queueing of the contact list at the time of a request for contacts.
   */
  dynamicContactQueueingSettings?: DynamicContactQueueingSettings;
  /**
   * Configuration for this messaging campaign to send Email messages.
   */
  emailConfig?: EmailConfig;
  /**
   * A list of current error conditions associated with this messaging campaign.
   */
  errors?: RestErrorDetail[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * How many messages this messaging campaign will send per minute.
   */
  messagesPerMinute: number;
  name?: string;
  /**
   * Rule Sets to be applied while this campaign is sending messages
   */
  ruleSets?: DomainEntityRef[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Configuration for this messaging campaign to send SMS messages.
   */
  smsConfig?: SmsConfig;
  /**
   * Required for updates, must match the version number of the most recent update
   */
  version?: number;
  /**
   * Configuration for this messaging campaign to send WhatsApp messages.
   */
  whatsAppConfig?: WhatsAppConfig;
}

export interface MessagingCampaignDiagnostics {
  /**
   * Number of contacts that don't match filter. This is currently supported only for Campaigns with dynamic filter on.
   * @readonly
   */
  filteredOutContactsCount?: number;
  /**
   * Current number of time zone rescheduled messages on the campaign
   * @readonly
   */
  timeZoneRescheduledContactsCount?: number;
}

export interface MessagingCampaignDivisionView {
  /**
   * The division to which this entity belongs.
   */
  division?: Division;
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

export interface MessagingCampaignDivisionViewEntityListing {
  entities?: MessagingCampaignDivisionView[];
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

export interface MessagingCampaignEntityListing {
  entities?: MessagingCampaign[];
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

export interface MessagingCampaignSchedule {
  /**
   * Creation time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Last modified time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * A list of intervals during which to run the associated Campaign.
   */
  intervals: ScheduleInterval[];
  /**
   * The Campaign that this messaging campaign schedule is for.
   */
  messagingCampaign: DivisionedDomainEntityRef;
  name?: string;
  /**
   * Recurring schedules of the campaign
   */
  recurrences?: Reoccurrence[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The time zone for this messaging campaign schedule. Defaults to UTC if empty or not provided. See here for a list of valid time zones https://www.iana.org/time-zones. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Required for updates, must match the version number of the most recent update
   */
  version?: number;
}

export interface MessagingCampaignScheduleEntityListing {
  entities?: MessagingCampaignSchedule[];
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

export interface NextOccurrenceDetails {
  /**
   * The details for the next end occurrence for the recurrence.
   */
  endOccurrenceDetails?: OccurrenceDetails;
  /**
   * The details for the next start occurrence for the recurrence.
   */
  startOccurrenceDetails?: OccurrenceDetails;
}

export interface OAuthLastTokenIssued {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateIssued?: string;
}

export interface OccurrenceDetails {
  /**
   * The date of the next start or end occurrence for the recurrence as an ISO-8601 string
   */
  dateOfNextOccurrence?: string;
  /**
   * The number of start or end occurrences that have been processed for the recurrence.
   */
  numberOfOccurrences?: number;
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

export interface OutboundSettings {
  /**
   * The number of seconds used to determine if a call is abandoned
   */
  abandonSeconds?: number;
  /**
   * The settings for automatic time zone mapping. Note that changing these settings will change them for both voice and messaging campaigns.
   */
  automaticTimeZoneMapping?: AutomaticTimeZoneMappingSettings;
  /**
   * The denominator to be used in determining the compliance abandon rate
   * Allowed values: ALL_CALLS, CALLS_THAT_REACHED_QUEUE
   */
  complianceAbandonRateDenominator?: "ALL_CALLS" | "CALLS_THAT_REACHED_QUEUE";
  /**
   * The default number of days to retain newly created contact lists and contact list templates. Only applicable when retentionType is RetentionDays.
   */
  contactListDefaultRetentionDays?: number;
  /**
   * The default type of retention for newly created contact lists and contact list templates. Valid values: Never, Today, RetentionDays.
   * Allowed values: Never, Today, RetentionDays
   */
  contactListDefaultRetentionType?: "Never" | "Today" | "RetentionDays";
  /**
   * Creation time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Last modified time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The maximum number of calls that can be placed per agent on any campaign
   */
  maxCallsPerAgent?: number;
  /**
   * The maximum number of calls that can be placed per agent on any campaign with decimal precision
   */
  maxCallsPerAgentDecimal?: number;
  /**
   * The maximum number of calls that can be configured to be placed per agent on any campaign
   * @readonly
   */
  maxConfigurableCallsPerAgent?: number;
  /**
   * The maximum percentage of lines that should be used for Outbound, expressed as a decimal in the range [0.0, 1.0]
   */
  maxLineUtilization?: number;
  name?: string;
  /**
   * Whether or not to reschedule time-zone blocked contacts
   */
  rescheduleTimeZoneSkippedContacts?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The time zone for newly created lists' retention when option Today is used; for example, Africa/Abidjan. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Required for updates, must match the version number of the most recent update
   */
  version?: number;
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

export interface PagedSkillCombinationListing {
  entities?: SkillCombinationInfo[];
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  total?: number;
}

export interface PagelessDomainEntityListingEvaluationVersion {
  entities?: EvaluationVersion[];
  selfUri?: string;
  total?: number;
}

export interface ParticipantBasic {
  /**
   * The address for the this participant. For a phone call this will be the ANI.
   */
  address?: string;
  /**
   * Specifies how long the agent has to answer an interaction before being marked as not responding.
   */
  alertingTimeoutMs?: number;
  /**
   * The address for the this participant. For a phone call this will be the ANI.
   */
  ani?: string;
  /**
   * The ani-based name for this participant.
   */
  aniName?: string;
  /**
   * Additional participant attributes
   */
  attributes?: Record<string, string>;
  /**
   * If this participant barged in a participant's call, then this will be the id of the targeted participant.
   */
  bargedParticipantId?: string;
  callbacks?: CallbackBasic[];
  calls?: CallBasic[];
  chats?: ConversationChat[];
  /**
   * If this participant is a coach, then this will be the id of the participant that is being coached.
   */
  coachedParticipantId?: string;
  cobrowsesessions?: Cobrowsesession[];
  /**
   * The timestamp when this participant was connected to the conversation in the provider clock. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  connectedTime?: string;
  /**
   * If this participant is part of a consult transfer, then this will be the participant id of the participant being transferred.
   */
  consultParticipantId?: string;
  /**
   * Information on how a communication should be routed to an agent.
   */
  conversationRoutingData?: ConversationRoutingData;
  /**
   * The address for the this participant. For a phone call this will be the ANI.
   */
  dnis?: string;
  emails?: Email[];
  /**
   * The timestamp when this participant ended after-call work. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endAcwTime?: string;
  /**
   * The timestamp when this participant disconnected from the conversation in the provider clock. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endTime?: string;
  evaluations?: Evaluation[];
  /**
   * If this participant represents an external contact, then this will be the globally unique identifier for the external contact.
   */
  externalContactId?: string;
  /**
   * If this participant represents an external contact, then this will be the initial division for the external contact. This value will not be updated if the external contact is reassigned.
   */
  externalContactInitialDivisionId?: string;
  /**
   * If this participant represents an external org, then this will be the globally unique identifier for the external org.
   */
  externalOrganizationId?: string;
  /**
   * The reason specifying why participant flagged the conversation.
   * Allowed values: general
   */
  flaggedReason?: "general";
  /**
   * If present, group of users the participant represents.
   */
  groupId?: string;
  /**
   * A globally unique identifier for this conversation.
   */
  id?: string;
  internalMessages?: InternalMessage[];
  /**
   * An ISO 639 language code specifying the locale for this participant
   */
  locale?: string;
  /**
   * List of roles this participant's media has had on the conversation, ie monitor, coach, etc.
   */
  mediaRoles?: string[];
  messages?: Message[];
  /**
   * If this participant is a monitor, then this will be the id of the participant that is being monitored.
   */
  monitoredParticipantId?: string;
  /**
   * A human readable name identifying the participant.
   */
  name?: string;
  /**
   * A well known string that specifies the type of this participant.
   */
  participantType?: string;
  /**
   * A well known string that specifies the purpose of this participant.
   */
  purpose?: string;
  /**
   * If present, the queue id that the communication channel came in on.
   */
  queueId?: string;
  /**
   * If present, the queue name that the communication channel came in on.
   */
  queueName?: string;
  screenMonitorings?: ScreenMonitoring[];
  /**
   * The current screen recording state for this participant.
   * Allowed values: requested, active, paused, stopped, error, timeout
   */
  screenRecordingState?: "requested" | "active" | "paused" | "stopped" | "error" | "timeout";
  screenshares?: Screenshare[];
  socialExpressions?: SocialExpression[];
  /**
   * The timestamp when this participant started after-call work. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startAcwTime?: string;
  /**
   * The timestamp when this participant joined the conversation in the provider clock. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startTime?: string;
  /**
   * The team id that this participant is a member of when added to the conversation.
   */
  teamId?: string;
  /**
   * If this participant represents a user, then this will be the globally unique identifier for the user.
   */
  userId?: string;
  /**
   * If this participant represents a user, then this will be an URI that can be used to fetch the user.
   */
  userUri?: string;
  videos?: Video[];
  /**
   * Call wrap up or disposition data.
   */
  wrapup?: Wrapup;
  /**
   * This field controls how the UI prompts the agent for a wrapup.
   * Allowed values: mandatory, optional, agentRequested, timeout, forcedTimeout
   */
  wrapupPrompt?: "mandatory" | "optional" | "agentRequested" | "timeout" | "forcedTimeout";
  /**
   * True iff this participant is required to enter wrapup for this conversation.
   */
  wrapupRequired?: boolean;
  /**
   * The UI sets this field when the agent chooses to skip entering a wrapup for this participant.
   */
  wrapupSkipped?: boolean;
  /**
   * Specifies how long a timed ACW session will last.
   */
  wrapupTimeoutMs?: number;
}

export interface Pattern {
  /**
   * The day(s) of week the occurrence should be repeated. Required to set for Weekly pattern type. E.g. ["Monday", "Wednesday"]
   */
  daysOfWeek?: string[];
  /**
   * The interval of days between the occurrences for Daily pattern type, and weeks between the occurrences for Weekly
   */
  interval: number;
  /**
   * Pattern type (Daily/Weekly)
   * Allowed values: Daily, Weekly
   */
  type: "Daily" | "Weekly";
}

export interface PhoneColumn {
  /**
   * The name of the phone column.
   */
  columnName: string;
  /**
   * The type of the phone column. For example, 'cell' or 'home'.
   */
  type: string;
}

export interface PhoneNumberColumn {
  callableTimeColumnName?: string;
  columnName?: string;
  type?: string;
}

export interface PhoneNumberStatus {
  /**
   * Indicates whether or not a phone number is callable.
   */
  callable?: boolean;
}

export interface PreprocessingRule {
  /**
   * The regular expression to which file lines are to be matched.
   */
  find?: string;
  /**
   * Replaces all matching substrings in every line.
   */
  global?: boolean;
  /**
   * Enables case-insensitive matching
   */
  ignoreCase?: boolean;
  /**
   * The string to be substituted for each match.
   */
  replaceWith?: string;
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

export interface QuestionGroupSettings {
  /**
   * The context id of the question group in the form.
   */
  questionGroupContextId?: string;
  questionSettings?: QuestionSettings[];
}

export interface QuestionSettings {
  /**
   * The context id of the question in the group
   */
  questionContextId?: string;
  settings?: AiScoringSetting;
}

export interface Queue {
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
   * @readonly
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

export interface QueueEmailAddress {
  domain?: DomainEntityRef;
  route?: InboundRoute;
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

export interface QueueUtilizationDiagnostic {
  /**
   * The number of users active on the queue
   * @readonly
   */
  activeUsersInQueue?: number;
  /**
   * Identifier of the queue
   * @readonly
   */
  queue?: DomainEntityRef;
  /**
   * The number of users joined to the queue
   * @readonly
   */
  usersInQueue?: number;
  /**
   * The number of users in the queue currently not engaged
   * @readonly
   */
  usersNotUtilized?: number;
  /**
   * The number of users currently engaged in a campaign call
   * @readonly
   */
  usersOnACampaignCall?: number;
  /**
   * The number of users currently engaged in a communication that is not part of the campaign
   * @readonly
   */
  usersOnANonCampaignCall?: number;
  /**
   * The number of users whose station is homed to an edge different from the campaign
   * @readonly
   */
  usersOnDifferentEdgeGroup?: number;
  /**
   * The number of users with a status of on-queue
   * @readonly
   */
  usersOnQueue?: number;
  /**
   * The number of users in the queue with a station
   * @readonly
   */
  usersOnQueueWithStation?: number;
}

export interface Range {
  /**
   * The end date time of the last occurrence of the range as an ISO-8601 string. Required for EndDate range type.
   */
  end?: string;
  /**
   * The number of times the schedule will be repeated, e.g: 2. Required to set for Numbered range type.
   */
  numberOfOccurrences?: number;
  /**
   * Range type (NoEnd: without an end date. EndDate: with an end date. Numbered: with a specific number of occurrences)
   * Allowed values: NoEnd, EndDate, Numbered
   */
  type: "NoEnd" | "EndDate" | "Numbered";
}

export interface Reaction {
  /**
   * Parameter for this reaction. For transfer_flow, this would be the outbound flow id.
   */
  data?: string;
  /**
   * Name of the parameter for this reaction. For transfer_flow, this would be the outbound flow name.
   */
  name?: string;
  /**
   * The reaction to take for a given call analysis result.
   * Allowed values: hangup, transfer, transfer_flow, play_file
   */
  reactionType: "hangup" | "transfer" | "transfer_flow" | "play_file";
}

export interface RecallEntry {
  minutesBetweenAttempts?: number;
  nbrAttempts?: number;
}

export interface RecordersState {
  /**
   * Indicates the state of the adhoc recorder.
   * Allowed values: ACTIVE, PAUSED, NONE
   */
  adhocState?: "ACTIVE" | "PAUSED" | "NONE";
  /**
   * Indicates the state of the agent experience recorder.
   * Allowed values: ACTIVE, PAUSED, NONE
   */
  agentExperienceState?: "ACTIVE" | "PAUSED" | "NONE";
  /**
   * Indicates the state of the customer experience recorder.
   * Allowed values: ACTIVE, PAUSED, NONE
   */
  customerExperienceState?: "ACTIVE" | "PAUSED" | "NONE";
  /**
   * Indicates the state of the snippet recording.
   * Allowed values: ACTIVE, PAUSED, NONE
   */
  snippetState?: "ACTIVE" | "PAUSED" | "NONE";
}

export interface Reoccurrence {
  /**
   * Modifications to the original recurrence schedule (Exclusions/Inclusions)
   */
  alterations?: Alteration[];
  /**
   * The end date time of the initial occurrence as an ISO-8601 string in the format YYYY-MM-DDThh:mm:ss
   */
  end: string;
  id?: string;
  /**
   * The next occurrence details for the next start and end occurrences for the recurrence
   * @readonly
   */
  nextOccurrenceDetails?: NextOccurrenceDetails;
  /**
   * The schedule pattern e.g.: Daily/Weekly
   */
  pattern: Pattern;
  /**
   * The schedule range e.g.: EndDate/NoEnd/Numbered
   */
  range: Range;
  /**
   * The start date time of the initial occurrence as an ISO-8601 string in the format YYYY-MM-DDThh:mm:ss
   */
  start: string;
  /**
   * The time zone for the recurrence. The time zone of the recurrence is determined by prioritizing the recurrence's time zone if specified, then the schedule's time zone if set, and finally defaulting to UTC if neither defines a time zone. See here for a list of valid time zones https://www.iana.org/time-zones. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
}

export interface ReplyToEmailAddress {
  /**
   * The InboundDomain used for the email address.
   */
  domain: DomainEntityRef;
  /**
   * The InboundRoute used for the email address.
   */
  route: DomainEntityRef;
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

export interface ResponseSet {
  /**
   * Whether to enable answering machine detection
   */
  amdSpeechDistinguishEnabled?: boolean;
  /**
   * Whether to enable answering machine beep detection
   */
  beepDetectionEnabled?: boolean;
  /**
   * Creation time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Last modified time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Setting level of live speaker detection based on ringbacks
   * Allowed values: Disabled, Low, Medium, High
   */
  liveSpeakerDetectionMode?: "Disabled" | "Low" | "Medium" | "High";
  /**
   * The name of the ResponseSet.
   */
  name: string;
  /**
   * Map of disposition identifiers to reactions. For example: {"disposition.classification.callable.person": {"reactionType": "transfer"}}.
   */
  responses: Record<string, Reaction>;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Required for updates, must match the version number of the most recent update
   */
  version?: number;
}

export interface ResponseSetEntityListing {
  entities?: ResponseSet[];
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

export interface RestErrorDetail {
  /**
   * additional information regarding the error
   * @readonly
   */
  details?: string;
  /**
   * name of the error
   * @readonly
   */
  error: string;
  /**
   * parameters to be inserted into details.
   */
  userParams?: UserParam[];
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

export interface RuleSet {
  /**
   * A ContactList to provide user-interface suggestions for contact columns on relevant conditions and actions.
   */
  contactList?: DomainEntityRef;
  /**
   * Creation time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Last modified time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The name of the RuleSet.
   */
  name: string;
  /**
   * A Queue to provide user-interface suggestions for wrap-up codes on relevant conditions and actions.
   */
  queue?: DomainEntityRef;
  /**
   * The list of rules.
   */
  rules: DialerRule[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Required for updates, must match the version number of the most recent update
   */
  version?: number;
}

export interface RuleSetDiagnostic {
  /**
   * A campaign rule set
   * @readonly
   */
  ruleSet?: DomainEntityRef;
  /**
   * Diagnostic warnings for the rule set
   * @readonly
   */
  warnings?: string[];
}

export interface RuleSetEntityListing {
  entities?: RuleSet[];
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

export interface ScheduleInterval {
  /**
   * The scheduled end time as an ISO-8601 string, i.e. yyyy-MM-ddTHH:mm:ss.SSSZ
   */
  end: string;
  /**
   * The scheduled start time as an ISO-8601 string, i.e yyyy-MM-ddTHH:mm:ss.SSSZ
   */
  start: string;
}

export interface ScoredAgent {
  /**
   * The agent
   */
  agent?: DomainEntityRef;
  /**
   * Agent's score for the current conversation, from 0 - 100, higher being better
   */
  score?: number;
}

export interface ScreenMonitoring {
  /**
   * The timestamp when this communication was connected in the cloud clock. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  connectedTime?: string;
  /**
   * Number of Screen Monitoring sessions the targetUserId is involved in.
   */
  count?: number;
  /**
   * System defined string indicating what caused the communication to disconnect. Will be null until the communication disconnects.
   * Allowed values: system
   */
  disconnectType?: "system";
  /**
   * The timestamp when this communication disconnected from the conversation in the provider clock. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  disconnectedTime?: string;
  /**
   * A globally unique identifier for this communication.
   */
  id?: string;
  /**
   * The initial connection state of this communication.
   * Allowed values: none, connected, disconnected
   */
  initialState?: "none" | "connected" | "disconnected";
  /**
   * The screen monitoring type.
   * Allowed values: Unknown, AgentLevel, ConversationLevel
   */
  monitoringType?: "Unknown" | "AgentLevel" | "ConversationLevel";
  /**
   * The source provider of Screen Monitoring media.
   */
  provider?: string;
  /**
   * Screen Monitoring identifier unique to the sourceUserId-targetUserId pair.
   */
  screenMonitoring?: AddressableEntityRef;
  /**
   * The time line of the participant's Screen Monitoring media, divided into activity segments.
   */
  segments?: Segment[];
  /**
   * The connection state of this communication.
   * Allowed values: none, connected, disconnected
   */
  state?: "none" | "connected" | "disconnected";
  /**
   * The user participant who is being screen monitored.
   */
  targetUser?: AddressableEntityRef;
}

export interface Screenshare {
  /**
   * After-call work for the communication.
   */
  afterCallWork?: AfterCallWork;
  /**
   * Indicates if after-call work is required for a communication. Only used when the ACW Setting is Agent Requested.
   */
  afterCallWorkRequired?: boolean;
  /**
   * The timestamp when this communication was connected in the cloud clock. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  connectedTime?: string;
  /**
   * The room id context (xmpp jid) for the conference session.
   */
  context?: string;
  /**
   * System defined string indicating what caused the communication to disconnect. Will be null until the communication disconnects.
   * Allowed values: endpoint, client, system, timeout, transfer, transfer.conference, transfer.consult, transfer.forward, transfer.noanswer, transfer.notavailable, transport.failure, error, peer, other, spam, uncallable
   */
  disconnectType?: string;
  /**
   * The timestamp when this communication disconnected from the conversation in the provider clock. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  disconnectedTime?: string;
  /**
   * A globally unique identifier for this communication.
   */
  id?: string;
  /**
   * The initial connection state of this communication.
   * Allowed values: alerting, dialing, contacting, offering, connected, disconnected, terminated, none
   */
  initialState?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "none";
  /**
   * The number of peer participants from the perspective of the participant in the conference.
   */
  peerCount?: number;
  /**
   * The id of the peer communication corresponding to a matching leg for this communication.
   */
  peerId?: string;
  /**
   * The source provider for the screen share.
   */
  provider?: string;
  /**
   * The time line of the participant's call, divided into activity segments.
   */
  segments?: Segment[];
  /**
   * Indicates whether this participant is sharing their screen.
   */
  sharing?: boolean;
  /**
   * The timestamp the communication has when it is first put into an alerting state. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startAlertingTime?: string;
  /**
   * The connection state of this communication.
   * Allowed values: alerting, dialing, contacting, offering, connected, disconnected, terminated, none
   */
  state?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "none";
  /**
   * Call wrap up or disposition data.
   */
  wrapup?: Wrapup;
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

export interface Segment {
  /**
   * A description of the event that disconnected the segment
   */
  disconnectType?: string;
  /**
   * The timestamp when this segment ended. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endTime: string;
  /**
   * A description of the event that ended the segment.
   */
  howEnded?: string;
  /**
   * The timestamp when this segment began. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startTime: string;
  /**
   * The activity taking place for the participant in the segment.
   */
  type?: string;
}

export interface SequenceSchedule {
  /**
   * Creation time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Last modified time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * A list of intervals during which to run the associated CampaignSequence.
   */
  intervals: ScheduleInterval[];
  name?: string;
  /**
   * Recurring schedules of the campaign
   */
  recurrences?: Reoccurrence[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The CampaignSequence that this SequenceSchedule is for.
   */
  sequence: DomainEntityRef;
  /**
   * The time zone for this SequenceSchedule. Defaults to UTC if empty or not provided. See here for a list of valid time zones https://www.iana.org/time-zones. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Required for updates, must match the version number of the most recent update
   */
  version?: number;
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

export interface SetContentTemplateActionSettings {
  /**
   * A String containing the Email contentTemplateId.
   */
  emailContentTemplateId: string;
  /**
   * A String containing the SMS contentTemplateId.
   */
  smsContentTemplateId: string;
  /**
   * A string containing the WhatsApp contentTemplateId.
   */
  whatsAppContentTemplateId: string;
}

export interface SetSmsPhoneNumberActionSettings {
  /**
   * The string address for the sms phone number.
   */
  senderSmsPhoneNumber: string;
}

export interface SetWhatsAppIntegrationActionSettings {
  /**
   * The ID of the WhatsApp integration.
   */
  whatsAppIntegrationId: string;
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

export interface SkillCombinationInfo {
  /**
   * Number of remaining contacts in the contact queue for this skill combination
   * @readonly
   */
  remainingCount?: number;
  /**
   * A skill combination in the contact queue
   */
  skillCombination?: string[];
  /**
   * Number of total contacts in the contact queue for this skill combination
   * @readonly
   */
  totalCount?: number;
}

export interface SkillsToRemove {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface SmsConfig {
  /**
   * The content template used to formulate the message to send to the contact.
   */
  contentTemplate?: DomainEntityRef;
  /**
   * The Contact List column specifying the message to send to the contact.
   */
  messageColumn: string;
  /**
   * The Contact List column specifying the phone number to send a message to.
   */
  phoneColumn: string;
  /**
   * A reference to the SMS Phone Number that will be used as the sender of a message.
   */
  senderSmsPhoneNumber: SmsPhoneNumberRef;
}

export interface SmsPhoneNumberRef {
  /**
   * A phone number provisioned for SMS communications in E.164 format. E.g. +13175555555 or +34234234234
   */
  phoneNumber: string;
  selfUri?: string;
}

export interface SocialExpression {
  /**
   * After-call work for the communication.
   */
  afterCallWork?: AfterCallWork;
  /**
   * Indicates if after-call work is required for a communication. Only used when the ACW Setting is Agent Requested.
   */
  afterCallWorkRequired?: boolean;
  /**
   * The timestamp when this communication was connected in the cloud clock. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  connectedTime?: string;
  /**
   * System defined string indicating what caused the communication to disconnect. Will be null until the communication disconnects.
   * Allowed values: endpoint, client, system, timeout, transfer, transfer.conference, transfer.consult, transfer.forward, transfer.noanswer, transfer.notavailable, transport.failure, error, peer, other, spam, uncallable
   */
  disconnectType?: string;
  /**
   * The timestamp when this communication disconnected from the conversation in the provider clock. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  disconnectedTime?: string;
  /**
   * True if this call is held and the person on this side hears silence.
   */
  held?: boolean;
  /**
   * A globally unique identifier for this communication.
   */
  id?: string;
  /**
   * The id of the peer communication corresponding to a matching leg for this communication.
   */
  peerId?: string;
  /**
   * The text preview of the communication contents
   */
  previewText?: string;
  /**
   * The source provider for the social expression.
   */
  provider?: string;
  /**
   * A globally unique identifier for the recording associated with this chat.
   */
  recordingId?: string;
  /**
   * The UUID of the script to use.
   */
  scriptId?: string;
  /**
   * The time line of the participant's chat, divided into activity segments.
   */
  segments?: Segment[];
  /**
   * The social network of the communication
   */
  socialMediaHub?: string;
  /**
   * A globally unique identifier for the social media.
   */
  socialMediaId?: string;
  /**
   * The user name for the communication.
   */
  socialUserName?: string;
  /**
   * The timestamp the communication has when it is first put into an alerting state. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startAlertingTime?: string;
  /**
   * The timestamp the chat was placed on hold in the cloud clock if the chat is currently on hold. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startHoldTime?: string;
  /**
   * The connection state of this communication.
   * Allowed values: alerting, dialing, contacting, offering, connected, disconnected, terminated, none
   */
  state?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "none";
  /**
   * Call wrap up or disposition data.
   */
  wrapup?: Wrapup;
}

export interface SplittingInformation {
  /**
   * Whether to create remainder contact list
   */
  createRemainderContactList?: boolean;
  /**
   * The splitting criteria type
   * Allowed values: Percentage, Quantity, Column, Custom
   */
  criteria?: "Percentage" | "Quantity" | "Column" | "Custom";
  /**
   * The criteria value for the specified criteria type
   */
  criteriaValue?: string;
  /**
   * Whether to use waterfall rule
   */
  useWaterfallRule?: boolean;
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

export interface TemporalUnit {
  dateBased?: boolean;
  duration?: Duration;
  durationEstimated?: boolean;
  timeBased?: boolean;
}

export interface TimeAndDateSubCondition {
  /**
   * If true, includes year in date comparison for specificDate type. When false, only month and day are compared. Default is true. Only applicable for specificDate type.
   */
  includeYear?: boolean;
  /**
   * If true, inverts the result of evaluating this sub-condition. Default is false.
   */
  inverted?: boolean;
  /**
   * The operator to use for comparison.
   * Allowed values: EQUALS, LESS_THAN, LESS_THAN_EQUALS, GREATER_THAN, GREATER_THAN_EQUALS, CONTAINS, BEGINS_WITH, ENDS_WITH, BEFORE, AFTER, IN, BETWEEN
   */
  operator?: "EQUALS" | "LESS_THAN" | "LESS_THAN_EQUALS" | "GREATER_THAN" | "GREATER_THAN_EQUALS" | "CONTAINS" | "BEGINS_WITH" | "ENDS_WITH" | "BEFORE" | "AFTER" | "IN" | "BETWEEN";
  /**
   * A range of values for BETWEEN and IN operators. Format follows the same rules as 'thresholdValue'.
   */
  range?: TimeAndDateSubConditionRange;
  /**
   * Threshold value for BEFORE or AFTER operators. Format depends on type: timeOfDay: HH:mm, dayOfWeek: 1-7 (Monday-Sunday), dayOfMonth: 1-31 and/ or LAST_DAY, ODD_DAY, EVEN_DAY, specificDate: yyyy-MM-dd (if includeYear=true) or MM-dd (if includeYear=false). For single-value comparison, use a list with one element.
   */
  thresholdValue?: string;
  /**
   * The type of time/date sub-condition.
   * Allowed values: timeOfDay, dayOfWeek, dayOfMonth, specificDate
   */
  type?: "timeOfDay" | "dayOfWeek" | "dayOfMonth" | "specificDate";
}

export interface TimeAndDateSubConditionRange {
  /**
   * A set of values that the date/ time data should be in. Required for the IN operator. Format depends on type: dayOfWeek: 1-7 (Monday-Sunday), dayOfMonth: 1-31, and/ or LAST_DAY, ODD_DAY, EVEN_DAY,specificDate: yyyy-MM-dd (if includeYear=true) or MM-dd (if includeYear=false).
   */
  inSet?: string[];
  /**
   * The maximum value of the range. Required for the operator BETWEEN. Format follows the same rules as 'min'.
   */
  max?: string;
  /**
   * The minimum value of the range. Required for the operator BETWEEN. Format depends on type: timeOfDay: HH:mm, dayOfWeek: 1-7 (Monday-Sunday), dayOfMonth: 1-31, specificDate: yyyy-MM-dd (if includeYear=true) or MM-dd (if includeYear=false).
   */
  min?: string;
}

export interface TimeZoneMappingPreview {
  /**
   * The associated ContactList
   */
  contactList?: DomainEntityRef;
  /**
   * The total number of contacts in the contact list
   */
  contactListSize?: number;
  /**
   * The total number of contacts that will be dialed during the default window
   */
  contactsInDefaultWindow?: number;
  /**
   * The total number of contacts that mapped to a single time zone
   */
  contactsMappedToASingleZone?: number;
  /**
   * The total number of contacts that mapped to a single time zone and were mapped using the zip code column
   */
  contactsMappedToASingleZoneUsingZipCode?: number;
  /**
   * The total number of contacts that mapped to multiple time zones
   */
  contactsMappedToMultipleZones?: number;
  /**
   * The total number of contacts that mapped to multiple time zones and were mapped using the zip code column
   */
  contactsMappedToMultipleZonesUsingZipCode?: number;
  /**
   * The number of contacts per time zone that mapped to only that time zone and were mapped using the zip code column
   */
  contactsMappedUsingZipCode?: Record<string, number>;
  /**
   * The number of contacts per time zone that mapped to only that time zone
   */
  contactsPerTimeZone?: Record<string, number>;
}

export interface TopicDuration {
  /**
   * The total duration of the topic phrase within the conversation
   * @readonly
   */
  totalMilliseconds?: number;
}

export interface TopicOffset {
  /**
   * Count of characters before the topic
   * @readonly
   */
  characterCount?: number;
  /**
   * Count of words before the topic
   * @readonly
   */
  wordCount?: number;
}

export interface TranscriptTopic {
  /**
   * The detection confidence of the topic.
   * @readonly
   */
  confidence?: number;
  duration?: TopicDuration;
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
  /**
   * Location of the phrase
   * @readonly
   */
  offset?: TopicOffset;
  /**
   * Location of the phrase in the recording in milliseconds
   * @readonly
   */
  recordingLocation?: number;
  /**
   * The start time of the topic phrase.
   * @readonly
   */
  startTimeMilliseconds?: number;
  /**
   * The phrase which detected the topic.
   * @readonly
   */
  topicPhrase?: string;
  /**
   * The transcript phrase which detected the topic.
   * @readonly
   */
  transcriptPhrase?: string;
}

export interface UpdateContactColumnActionSettings {
  /**
   * A mapping of contact columns to their new values.
   */
  properties: Record<string, string>;
  /**
   * The type of update to make to the specified contact column(s).
   * Allowed values: Set, Increment, Decrement, CurrentTime
   */
  updateOption: "Set" | "Increment" | "Decrement" | "CurrentTime";
}

export interface UploadUrlResponse {
  /**
   * Required headers when uploading a file through PUT request to the URL
   * @readonly
   */
  headers?: Record<string, string>;
  /**
   * Key that identifies the file in the storage including the file name
   * @readonly
   */
  uploadKey?: string;
  /**
   * Presigned URL to PUT the file to
   * @readonly
   */
  url?: string;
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

export interface UserParam {
  key?: string;
  value?: string;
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

export interface UserReferenceWithName {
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

export interface Video {
  /**
   * After-call work for the communication.
   */
  afterCallWork?: AfterCallWork;
  /**
   * Indicates if after-call work is required for a communication. Only used when the ACW Setting is Agent Requested.
   */
  afterCallWorkRequired?: boolean;
  /**
   * Indicates whether this participant has muted their outgoing audio.
   */
  audioMuted?: boolean;
  /**
   * The timestamp when this communication was connected in the cloud clock. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  connectedTime?: string;
  /**
   * The room id context (xmpp jid) for the conference session.
   */
  context?: string;
  /**
   * System defined string indicating what caused the communication to disconnect. Will be null until the communication disconnects.
   * Allowed values: endpoint, client, system, timeout, transfer, transfer.conference, transfer.consult, transfer.forward, transfer.noanswer, transfer.notavailable, transport.failure, error, peer, other, spam, uncallable
   */
  disconnectType?: string;
  /**
   * The timestamp when this communication disconnected from the conversation in the provider clock. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  disconnectedTime?: string;
  /**
   * A globally unique identifier for this communication.
   */
  id?: string;
  /**
   * The initial connection state of this communication.
   * Allowed values: alerting, dialing, contacting, offering, connected, disconnected, terminated, none
   */
  initialState?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "none";
  /**
   * List of media stream ids
   */
  msids?: string[];
  /**
   * The number of peer participants from the perspective of the participant in the conference.
   */
  peerCount?: number;
  /**
   * The id of the peer communication corresponding to a matching leg for this communication.
   */
  peerId?: string;
  /**
   * The source provider for the video.
   */
  provider?: string;
  /**
   * Address and name data for a call endpoint.
   */
  self?: Address;
  /**
   * Indicates whether this participant is sharing their screen to the session.
   */
  sharingScreen?: boolean;
  /**
   * The timestamp the communication has when it is first put into an alerting state. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startAlertingTime?: string;
  /**
   * The connection state of this communication.
   * Allowed values: alerting, dialing, contacting, offering, connected, disconnected, terminated, none
   */
  state?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "none";
  /**
   * Indicates whether this participant has muted/paused their outgoing video.
   */
  videoMuted?: boolean;
  /**
   * Call wrap up or disposition data.
   */
  wrapup?: Wrapup;
}

export interface VisibilityCondition {
  /**
   * Allowed values: AND, OR
   */
  combiningOperation?: "AND" | "OR";
  /**
   * A list of strings, each representing the location in the form of the Answer Option to depend on. In the format of "/form/questionGroup/{questionGroupIndex}/question/{questionIndex}/answer/{answerIndex}" or, to assume the current question group, "../question/{questionIndex}/answer/{answerIndex}". Note: Indexes are zero-based
   */
  predicates?: Record<string, unknown>[];
}

export interface Voicemail {
  /**
   * The voicemail id
   */
  id?: string;
  /**
   * current state of the voicemail upload
   * Allowed values: pending, complete, failed, timeout, none
   */
  uploadStatus?: "pending" | "complete" | "failed" | "timeout" | "none";
}

export interface WhatsAppCampaignSchedule {
  /**
   * Creation time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Last modified time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * A list of intervals during which to run the associated Campaign.
   */
  intervals: ScheduleInterval[];
  name?: string;
  /**
   * Recurring schedules of the campaign
   */
  recurrences?: Reoccurrence[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The time zone for this WhatsApp campaign schedule. Defaults to UTC if empty or not provided. See here for a list of valid time zones https://www.iana.org/time-zones. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * Required for updates, must match the version number of the most recent update
   */
  version?: number;
  /**
   * The Campaign that this WhatsApp campaign schedule is for.
   */
  whatsAppCampaign: DivisionedDomainEntityRef;
}

export interface WhatsAppCampaignScheduleEntityListing {
  entities?: WhatsAppCampaignSchedule[];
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

export interface WhatsAppColumn {
  /**
   * The name of the whatsApp column.
   */
  columnName: string;
  /**
   * A column that indicates the timezone to use for a given contact when checking contactable times.
   */
  contactableTimeColumn?: string;
  /**
   * A name of the contactableTimeColumn
   */
  contactableTimeColumnName?: string;
  /**
   * Indicates the type of the whatsApp column. For example, 'work' or 'personal'.
   */
  type: string;
}

export interface WhatsAppConfig {
  /**
   * The content template used to formulate the WhatsApp message to send to the contact.
   */
  contentTemplate: DomainEntityRef;
  /**
   * The contact list columns specifying the WhatsApp address(es) of the contact.
   */
  whatsAppColumns: string[];
  /**
   * The WhatsApp integration used to send message to the contact.
   */
  whatsAppIntegration: AddressableEntityRef;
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

export interface WrapUpCodeMapping {
  /**
   * Creation time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Last modified time of the entity. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The default set of wrap-up flags. These will be used if there is no entry for a given wrap-up code in the mapping.
   */
  defaultSet?: string[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * A map from wrap-up code identifiers to a set of wrap-up flags.
   */
  mapping?: Record<string, string[]>;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Required for updates, must match the version number of the most recent update
   */
  version?: number;
}

export interface Wrapup {
  /**
   * The user configured wrap up code id.
   */
  code?: string;
  /**
   * The length of time in seconds that the agent spent doing after call work.
   */
  durationSeconds?: number;
  /**
   * The timestamp when the wrapup was finished. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endTime?: string;
  /**
   * The user configured wrap up code name.
   */
  name?: string;
  /**
   * Text entered by the agent to describe the call or disposition.
   */
  notes?: string;
  /**
   * Indicates if this is a pending save and should not require a code to be specified.  This allows someone to save some temporary wrapup that will be used later.
   */
  provisional?: boolean;
  /**
   * List of tags selected by the agent to describe the call or disposition.
   */
  tags?: string[];
}

export interface WritableDialerContact {
  /**
   * Indicates whether or not the contact can be called.
   */
  callable?: boolean;
  /**
   * The identifier of the contact list containing this contact.
   */
  contactListId: string;
  /**
   * A map of media types (Voice, SMS and Email) to ContactableStatus, which indicates if the contact can be contacted using the specified media type.
   */
  contactableStatus?: Record<string, ContactableStatus>;
  /**
   * An ordered map of the contact's columns and corresponding values.
   */
  data: Record<string, string>;
  /**
   * Timestamp for when the contact was added. Contacts added prior to 2023 September 1 may be missing this value. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The expiration date of the contact. Required when retentionType is DateExpiration. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateExpiration?: string;
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
  /**
   * A map of email records for the contact email columns.
   * @readonly
   */
  latestEmailEvaluations?: Record<string, MessageEvaluation>;
  /**
   * A map of SMS records for the contact phone columns.
   * @readonly
   */
  latestSmsEvaluations?: Record<string, MessageEvaluation>;
  /**
   * A map of whatsapp records for the contact whatsapp columns.
   */
  latestWhatsAppEvaluations?: Record<string, MessageEvaluation>;
  /**
   * A map of phone number columns to PhoneNumberStatuses, which indicate if the phone number is callable or not.
   */
  phoneNumberStatus?: Record<string, PhoneNumberStatus>;
  /**
   * The number of days to retain this contact. Required when retentionType is RetentionDays.
   */
  retentionDays?: number;
  /**
   * The type of retention for this contact. Valid values: Never, Today, RetentionDays, DateExpiration
   * Allowed values: Never, Today, RetentionDays, DateExpiration
   */
  retentionType?: "Never" | "Today" | "RetentionDays" | "DateExpiration";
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

export interface WritableStarrableDivision {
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

/** Options for {@link deleteOutboundAttemptlimit}. */
export interface deleteOutboundAttemptlimitOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOutboundAttemptlimit calls the DELETE /api/v2/outbound/attemptlimits/{attemptLimitsId} endpoint. Delete attempt limits
 */
export declare function deleteOutboundAttemptlimit(
  client: GenesysPKCEClient,
  attemptLimitsId: string,
  options?: deleteOutboundAttemptlimitOptions
): Promise<void>;

/** Options for {@link deleteOutboundCallabletimeset}. */
export interface deleteOutboundCallabletimesetOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOutboundCallabletimeset calls the DELETE /api/v2/outbound/callabletimesets/{callableTimeSetId} endpoint. Delete callable time set
 */
export declare function deleteOutboundCallabletimeset(
  client: GenesysPKCEClient,
  callableTimeSetId: string,
  options?: deleteOutboundCallabletimesetOptions
): Promise<void>;

/** Options for {@link deleteOutboundCallanalysisresponseset}. */
export interface deleteOutboundCallanalysisresponsesetOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOutboundCallanalysisresponseset calls the DELETE /api/v2/outbound/callanalysisresponsesets/{callAnalysisSetId} endpoint. Delete a dialer call analysis response set.
 */
export declare function deleteOutboundCallanalysisresponseset(
  client: GenesysPKCEClient,
  callAnalysisSetId: string,
  options?: deleteOutboundCallanalysisresponsesetOptions
): Promise<void>;

/** Options for {@link deleteOutboundCampaign}. */
export interface deleteOutboundCampaignOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOutboundCampaign calls the DELETE /api/v2/outbound/campaigns/{campaignId} endpoint. Delete a campaign.
 */
export declare function deleteOutboundCampaign(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: deleteOutboundCampaignOptions
): Promise<Campaign>;

/** Options for {@link deleteOutboundCampaignProgress}. */
export interface deleteOutboundCampaignProgressOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOutboundCampaignProgress calls the DELETE /api/v2/outbound/campaigns/{campaignId}/progress endpoint. Reset campaign progress and recycle the campaign
 */
export declare function deleteOutboundCampaignProgress(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: deleteOutboundCampaignProgressOptions
): Promise<void>;

/** Options for {@link deleteOutboundCampaignrule}. */
export interface deleteOutboundCampaignruleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOutboundCampaignrule calls the DELETE /api/v2/outbound/campaignrules/{campaignRuleId} endpoint. Delete Campaign Rule
 */
export declare function deleteOutboundCampaignrule(
  client: GenesysPKCEClient,
  campaignRuleId: string,
  options?: deleteOutboundCampaignruleOptions
): Promise<void>;

/** Options for {@link deleteOutboundContactlist}. */
export interface deleteOutboundContactlistOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOutboundContactlist calls the DELETE /api/v2/outbound/contactlists/{contactListId} endpoint. Delete a contact list.
 */
export declare function deleteOutboundContactlist(
  client: GenesysPKCEClient,
  contactListId: string,
  options?: deleteOutboundContactlistOptions
): Promise<void>;

/** Options for {@link deleteOutboundContactlistContact}. */
export interface deleteOutboundContactlistContactOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOutboundContactlistContact calls the DELETE /api/v2/outbound/contactlists/{contactListId}/contacts/{contactId} endpoint. Delete a contact.
 */
export declare function deleteOutboundContactlistContact(
  client: GenesysPKCEClient,
  contactListId: string,
  contactId: string,
  options?: deleteOutboundContactlistContactOptions
): Promise<void>;

/** Options for {@link deleteOutboundContactlistContacts}. */
export interface deleteOutboundContactlistContactsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOutboundContactlistContacts calls the DELETE /api/v2/outbound/contactlists/{contactListId}/contacts endpoint. Delete contacts from a contact list. Only contacts that are not in use by any campaign will be deleted
 */
export declare function deleteOutboundContactlistContacts(
  client: GenesysPKCEClient,
  contactListId: string,
  contactIds: string[],
  options?: deleteOutboundContactlistContactsOptions
): Promise<void>;

/** Options for {@link deleteOutboundContactlistfilter}. */
export interface deleteOutboundContactlistfilterOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOutboundContactlistfilter calls the DELETE /api/v2/outbound/contactlistfilters/{contactListFilterId} endpoint. Delete Contact List Filter
 */
export declare function deleteOutboundContactlistfilter(
  client: GenesysPKCEClient,
  contactListFilterId: string,
  options?: deleteOutboundContactlistfilterOptions
): Promise<void>;

/** Options for {@link deleteOutboundContactlists}. */
export interface deleteOutboundContactlistsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOutboundContactlists calls the DELETE /api/v2/outbound/contactlists endpoint. Delete multiple contact lists.
 */
export declare function deleteOutboundContactlists(
  client: GenesysPKCEClient,
  id: string[],
  options?: deleteOutboundContactlistsOptions
): Promise<void>;

/** Options for {@link deleteOutboundContactlisttemplate}. */
export interface deleteOutboundContactlisttemplateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOutboundContactlisttemplate calls the DELETE /api/v2/outbound/contactlisttemplates/{contactListTemplateId} endpoint. Delete Contact List Template
 */
export declare function deleteOutboundContactlisttemplate(
  client: GenesysPKCEClient,
  contactListTemplateId: string,
  options?: deleteOutboundContactlisttemplateOptions
): Promise<void>;

/** Options for {@link deleteOutboundContactlisttemplates}. */
export interface deleteOutboundContactlisttemplatesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOutboundContactlisttemplates calls the DELETE /api/v2/outbound/contactlisttemplates endpoint. Delete multiple contact list templates.
 */
export declare function deleteOutboundContactlisttemplates(
  client: GenesysPKCEClient,
  id: string[],
  options?: deleteOutboundContactlisttemplatesOptions
): Promise<void>;

/** Options for {@link deleteOutboundDigitalruleset}. */
export interface deleteOutboundDigitalrulesetOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOutboundDigitalruleset calls the DELETE /api/v2/outbound/digitalrulesets/{digitalRuleSetId} endpoint. Delete an Outbound Digital Rule Set
 */
export declare function deleteOutboundDigitalruleset(
  client: GenesysPKCEClient,
  digitalRuleSetId: string,
  options?: deleteOutboundDigitalrulesetOptions
): Promise<void>;

/** Options for {@link deleteOutboundDnclist}. */
export interface deleteOutboundDnclistOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOutboundDnclist calls the DELETE /api/v2/outbound/dnclists/{dncListId} endpoint. Delete dialer DNC list
 */
export declare function deleteOutboundDnclist(
  client: GenesysPKCEClient,
  dncListId: string,
  options?: deleteOutboundDnclistOptions
): Promise<void>;

/** Options for {@link deleteOutboundDnclistCustomexclusioncolumns}. */
export interface deleteOutboundDnclistCustomexclusioncolumnsOptions {
  /**
   * Set to true to only remove DNC entries that are expired
   * Default: false
   */
  expiredOnly?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOutboundDnclistCustomexclusioncolumns calls the DELETE /api/v2/outbound/dnclists/{dncListId}/customexclusioncolumns endpoint. Deletes all or expired custom exclusion column entries from a DNC list.
 * 
 * This operation is only for Internal DNC lists of custom exclusion column entries
 */
export declare function deleteOutboundDnclistCustomexclusioncolumns(
  client: GenesysPKCEClient,
  dncListId: string,
  options?: deleteOutboundDnclistCustomexclusioncolumnsOptions
): Promise<void>;

/** Options for {@link deleteOutboundDnclistEmailaddresses}. */
export interface deleteOutboundDnclistEmailaddressesOptions {
  /**
   * Set to true to only remove DNC entries that are expired
   * Default: false
   */
  expiredOnly?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOutboundDnclistEmailaddresses calls the DELETE /api/v2/outbound/dnclists/{dncListId}/emailaddresses endpoint. Deletes all or expired email addresses from a DNC list.
 * 
 * This operation is Only for Internal DNC lists of email addresses
 */
export declare function deleteOutboundDnclistEmailaddresses(
  client: GenesysPKCEClient,
  dncListId: string,
  options?: deleteOutboundDnclistEmailaddressesOptions
): Promise<void>;

/** Options for {@link deleteOutboundDnclistPhonenumbers}. */
export interface deleteOutboundDnclistPhonenumbersOptions {
  /**
   * Set to true to only remove DNC entries that are expired
   * Default: false
   */
  expiredOnly?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOutboundDnclistPhonenumbers calls the DELETE /api/v2/outbound/dnclists/{dncListId}/phonenumbers endpoint. Deletes all or expired phone numbers from a DNC list.
 * 
 * This operation is Only for Internal DNC lists of phone numbers
 */
export declare function deleteOutboundDnclistPhonenumbers(
  client: GenesysPKCEClient,
  dncListId: string,
  options?: deleteOutboundDnclistPhonenumbersOptions
): Promise<void>;

/** Options for {@link deleteOutboundDnclistWhatsappnumbers}. */
export interface deleteOutboundDnclistWhatsappnumbersOptions {
  /**
   * Set to true to only remove DNC whatsApp numbers that are expired
   * Default: false
   */
  expiredOnly?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOutboundDnclistWhatsappnumbers calls the DELETE /api/v2/outbound/dnclists/{dncListId}/whatsappnumbers endpoint. Deletes all or expired whatsApp numbers from a DNC list.
 * 
 * This operation is only for Internal DNC lists of whatsApp numbers
 */
export declare function deleteOutboundDnclistWhatsappnumbers(
  client: GenesysPKCEClient,
  dncListId: string,
  options?: deleteOutboundDnclistWhatsappnumbersOptions
): Promise<void>;

/** Options for {@link deleteOutboundFilespecificationtemplate}. */
export interface deleteOutboundFilespecificationtemplateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOutboundFilespecificationtemplate calls the DELETE /api/v2/outbound/filespecificationtemplates/{fileSpecificationTemplateId} endpoint. Delete File Specification Template
 */
export declare function deleteOutboundFilespecificationtemplate(
  client: GenesysPKCEClient,
  fileSpecificationTemplateId: string,
  options?: deleteOutboundFilespecificationtemplateOptions
): Promise<void>;

/** Options for {@link deleteOutboundFilespecificationtemplatesBulk}. */
export interface deleteOutboundFilespecificationtemplatesBulkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOutboundFilespecificationtemplatesBulk calls the DELETE /api/v2/outbound/filespecificationtemplates/bulk endpoint. Delete multiple file specification templates.
 */
export declare function deleteOutboundFilespecificationtemplatesBulk(
  client: GenesysPKCEClient,
  id: string[],
  options?: deleteOutboundFilespecificationtemplatesBulkOptions
): Promise<void>;

/** Options for {@link deleteOutboundImporttemplate}. */
export interface deleteOutboundImporttemplateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOutboundImporttemplate calls the DELETE /api/v2/outbound/importtemplates/{importTemplateId} endpoint. Delete Import Template
 */
export declare function deleteOutboundImporttemplate(
  client: GenesysPKCEClient,
  importTemplateId: string,
  options?: deleteOutboundImporttemplateOptions
): Promise<void>;

/** Options for {@link deleteOutboundImporttemplates}. */
export interface deleteOutboundImporttemplatesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOutboundImporttemplates calls the DELETE /api/v2/outbound/importtemplates endpoint. Delete multiple import templates.
 */
export declare function deleteOutboundImporttemplates(
  client: GenesysPKCEClient,
  id: string[],
  options?: deleteOutboundImporttemplatesOptions
): Promise<void>;

/** Options for {@link deleteOutboundMessagingcampaign}. */
export interface deleteOutboundMessagingcampaignOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOutboundMessagingcampaign calls the DELETE /api/v2/outbound/messagingcampaigns/{messagingCampaignId} endpoint. Delete an Outbound Messaging Campaign
 */
export declare function deleteOutboundMessagingcampaign(
  client: GenesysPKCEClient,
  messagingCampaignId: string,
  options?: deleteOutboundMessagingcampaignOptions
): Promise<MessagingCampaign>;

/** Options for {@link deleteOutboundMessagingcampaignProgress}. */
export interface deleteOutboundMessagingcampaignProgressOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOutboundMessagingcampaignProgress calls the DELETE /api/v2/outbound/messagingcampaigns/{messagingCampaignId}/progress endpoint. Reset messaging campaign progress and recycle the messaging campaign
 * 
 * Documented permissions are applicable based on campaign type.
 */
export declare function deleteOutboundMessagingcampaignProgress(
  client: GenesysPKCEClient,
  messagingCampaignId: string,
  options?: deleteOutboundMessagingcampaignProgressOptions
): Promise<void>;

/** Options for {@link deleteOutboundRuleset}. */
export interface deleteOutboundRulesetOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOutboundRuleset calls the DELETE /api/v2/outbound/rulesets/{ruleSetId} endpoint. Delete a Rule Set.
 */
export declare function deleteOutboundRuleset(
  client: GenesysPKCEClient,
  ruleSetId: string,
  options?: deleteOutboundRulesetOptions
): Promise<void>;

/** Options for {@link deleteOutboundSchedulesCampaign}. */
export interface deleteOutboundSchedulesCampaignOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOutboundSchedulesCampaign calls the DELETE /api/v2/outbound/schedules/campaigns/{campaignId} endpoint. Delete a dialer campaign schedule.
 */
export declare function deleteOutboundSchedulesCampaign(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: deleteOutboundSchedulesCampaignOptions
): Promise<void>;

/** Options for {@link deleteOutboundSchedulesEmailcampaign}. */
export interface deleteOutboundSchedulesEmailcampaignOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOutboundSchedulesEmailcampaign calls the DELETE /api/v2/outbound/schedules/emailcampaigns/{emailCampaignId} endpoint. Delete an email campaign schedule.
 */
export declare function deleteOutboundSchedulesEmailcampaign(
  client: GenesysPKCEClient,
  emailCampaignId: string,
  options?: deleteOutboundSchedulesEmailcampaignOptions
): Promise<void>;

/** Options for {@link deleteOutboundSchedulesMessagingcampaign}. */
export interface deleteOutboundSchedulesMessagingcampaignOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOutboundSchedulesMessagingcampaign calls the DELETE /api/v2/outbound/schedules/messagingcampaigns/{messagingCampaignId} endpoint. Delete a messaging campaign schedule.
 */
export declare function deleteOutboundSchedulesMessagingcampaign(
  client: GenesysPKCEClient,
  messagingCampaignId: string,
  options?: deleteOutboundSchedulesMessagingcampaignOptions
): Promise<void>;

/** Options for {@link deleteOutboundSchedulesSequence}. */
export interface deleteOutboundSchedulesSequenceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOutboundSchedulesSequence calls the DELETE /api/v2/outbound/schedules/sequences/{sequenceId} endpoint. Delete a dialer sequence schedule.
 */
export declare function deleteOutboundSchedulesSequence(
  client: GenesysPKCEClient,
  sequenceId: string,
  options?: deleteOutboundSchedulesSequenceOptions
): Promise<void>;

/** Options for {@link deleteOutboundSchedulesWhatsappcampaign}. */
export interface deleteOutboundSchedulesWhatsappcampaignOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOutboundSchedulesWhatsappcampaign calls the DELETE /api/v2/outbound/schedules/whatsappcampaigns/{whatsAppCampaignId} endpoint. Delete a WhatsApp campaign schedule.
 */
export declare function deleteOutboundSchedulesWhatsappcampaign(
  client: GenesysPKCEClient,
  whatsAppCampaignId: string,
  options?: deleteOutboundSchedulesWhatsappcampaignOptions
): Promise<void>;

/** Options for {@link deleteOutboundSequence}. */
export interface deleteOutboundSequenceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOutboundSequence calls the DELETE /api/v2/outbound/sequences/{sequenceId} endpoint. Delete a dialer campaign sequence.
 */
export declare function deleteOutboundSequence(
  client: GenesysPKCEClient,
  sequenceId: string,
  options?: deleteOutboundSequenceOptions
): Promise<void>;

/** Options for {@link getOutboundAttemptlimit}. */
export interface getOutboundAttemptlimitOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundAttemptlimit calls the GET /api/v2/outbound/attemptlimits/{attemptLimitsId} endpoint. Get attempt limits
 */
export declare function getOutboundAttemptlimit(
  client: GenesysPKCEClient,
  attemptLimitsId: string,
  options?: getOutboundAttemptlimitOptions
): Promise<AttemptLimits>;

/** Options for {@link getOutboundAttemptlimits}. */
export interface getOutboundAttemptlimitsOptions {
  /**
   * Page size. The max that will be returned is 100.
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Whether to return an empty page when there are no results for that page
   * Default: false
   */
  allowEmptyResult?: boolean;
  /**
   * Filter type
   * Allowed values: Equals, RegEx, Contains, Prefix, LessThan, LessThanEqualTo, GreaterThan, GreaterThanEqualTo, BeginsWith, EndsWith
   * Default: Prefix
   */
  filterType?: "Equals" | "RegEx" | "Contains" | "Prefix" | "LessThan" | "LessThanEqualTo" | "GreaterThan" | "GreaterThanEqualTo" | "BeginsWith" | "EndsWith";
  /**
   * Name
   */
  name?: string;
  /**
   * Sort by
   */
  sortBy?: string;
  /**
   * Sort order
   * Allowed values: ascending, descending
   * Default: a
   */
  sortOrder?: "ascending" | "descending";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundAttemptlimits calls the GET /api/v2/outbound/attemptlimits endpoint. Query attempt limits list
 */
export declare function getOutboundAttemptlimits(
  client: GenesysPKCEClient,
  options?: getOutboundAttemptlimitsOptions
): Promise<AttemptLimitsEntityListing>;

/**
 * getOutboundAttemptlimitsAllPages calls the GET /api/v2/outbound/attemptlimits endpoint for every page and returns all entities. Query attempt limits list
 */
export declare function getOutboundAttemptlimitsAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundAttemptlimitsOptions
): Promise<AttemptLimits[]>;

/** Options for {@link getOutboundCallabletimeset}. */
export interface getOutboundCallabletimesetOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundCallabletimeset calls the GET /api/v2/outbound/callabletimesets/{callableTimeSetId} endpoint. Get callable time set
 */
export declare function getOutboundCallabletimeset(
  client: GenesysPKCEClient,
  callableTimeSetId: string,
  options?: getOutboundCallabletimesetOptions
): Promise<CallableTimeSet>;

/** Options for {@link getOutboundCallabletimesets}. */
export interface getOutboundCallabletimesetsOptions {
  /**
   * Page size. The max that will be returned is 100.
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Whether to return an empty page when there are no results for that page
   * Default: false
   */
  allowEmptyResult?: boolean;
  /**
   * Filter type
   * Allowed values: Equals, RegEx, Contains, Prefix, LessThan, LessThanEqualTo, GreaterThan, GreaterThanEqualTo, BeginsWith, EndsWith
   * Default: Prefix
   */
  filterType?: "Equals" | "RegEx" | "Contains" | "Prefix" | "LessThan" | "LessThanEqualTo" | "GreaterThan" | "GreaterThanEqualTo" | "BeginsWith" | "EndsWith";
  /**
   * Name
   */
  name?: string;
  /**
   * Sort by
   */
  sortBy?: string;
  /**
   * Sort order
   * Allowed values: ascending, descending
   * Default: a
   */
  sortOrder?: "ascending" | "descending";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundCallabletimesets calls the GET /api/v2/outbound/callabletimesets endpoint. Query callable time set list
 */
export declare function getOutboundCallabletimesets(
  client: GenesysPKCEClient,
  options?: getOutboundCallabletimesetsOptions
): Promise<CallableTimeSetEntityListing>;

/**
 * getOutboundCallabletimesetsAllPages calls the GET /api/v2/outbound/callabletimesets endpoint for every page and returns all entities. Query callable time set list
 */
export declare function getOutboundCallabletimesetsAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundCallabletimesetsOptions
): Promise<CallableTimeSet[]>;

/** Options for {@link getOutboundCallanalysisresponseset}. */
export interface getOutboundCallanalysisresponsesetOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundCallanalysisresponseset calls the GET /api/v2/outbound/callanalysisresponsesets/{callAnalysisSetId} endpoint. Get a dialer call analysis response set.
 */
export declare function getOutboundCallanalysisresponseset(
  client: GenesysPKCEClient,
  callAnalysisSetId: string,
  options?: getOutboundCallanalysisresponsesetOptions
): Promise<ResponseSet>;

/** Options for {@link getOutboundCallanalysisresponsesets}. */
export interface getOutboundCallanalysisresponsesetsOptions {
  /**
   * Page size. The max that will be returned is 100.
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Whether to return an empty page when there are no results for that page
   * Default: false
   */
  allowEmptyResult?: boolean;
  /**
   * Filter type
   * Allowed values: Equals, RegEx, Contains, Prefix, LessThan, LessThanEqualTo, GreaterThan, GreaterThanEqualTo, BeginsWith, EndsWith
   * Default: Prefix
   */
  filterType?: "Equals" | "RegEx" | "Contains" | "Prefix" | "LessThan" | "LessThanEqualTo" | "GreaterThan" | "GreaterThanEqualTo" | "BeginsWith" | "EndsWith";
  /**
   * Name
   */
  name?: string;
  /**
   * Sort by
   */
  sortBy?: string;
  /**
   * Sort order
   * Allowed values: ascending, descending
   * Default: a
   */
  sortOrder?: "ascending" | "descending";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundCallanalysisresponsesets calls the GET /api/v2/outbound/callanalysisresponsesets endpoint. Query a list of dialer call analysis response sets.
 */
export declare function getOutboundCallanalysisresponsesets(
  client: GenesysPKCEClient,
  options?: getOutboundCallanalysisresponsesetsOptions
): Promise<ResponseSetEntityListing>;

/**
 * getOutboundCallanalysisresponsesetsAllPages calls the GET /api/v2/outbound/callanalysisresponsesets endpoint for every page and returns all entities. Query a list of dialer call analysis response sets.
 */
export declare function getOutboundCallanalysisresponsesetsAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundCallanalysisresponsesetsOptions
): Promise<ResponseSet[]>;

/** Options for {@link getOutboundCampaign}. */
export interface getOutboundCampaignOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundCampaign calls the GET /api/v2/outbound/campaigns/{campaignId} endpoint. Get dialer campaign.
 */
export declare function getOutboundCampaign(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: getOutboundCampaignOptions
): Promise<Campaign>;

/** Options for {@link getOutboundCampaignAgentownedmappingpreviewResults}. */
export interface getOutboundCampaignAgentownedmappingpreviewResultsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundCampaignAgentownedmappingpreviewResults calls the GET /api/v2/outbound/campaigns/{campaignId}/agentownedmappingpreview/results endpoint. Get a preview of how agents will be mapped to this campaign's contact list.
 */
export declare function getOutboundCampaignAgentownedmappingpreviewResults(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: getOutboundCampaignAgentownedmappingpreviewResultsOptions
): Promise<AgentOwnedMappingPreviewListing>;

/** Options for {@link getOutboundCampaignDiagnostics}. */
export interface getOutboundCampaignDiagnosticsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundCampaignDiagnostics calls the GET /api/v2/outbound/campaigns/{campaignId}/diagnostics endpoint. Get campaign diagnostics
 */
export declare function getOutboundCampaignDiagnostics(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: getOutboundCampaignDiagnosticsOptions
): Promise<CampaignDiagnostics>;

/** Options for {@link getOutboundCampaignInteractions}. */
export interface getOutboundCampaignInteractionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundCampaignInteractions calls the GET /api/v2/outbound/campaigns/{campaignId}/interactions endpoint. Get dialer campaign interactions.
 */
export declare function getOutboundCampaignInteractions(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: getOutboundCampaignInteractionsOptions
): Promise<CampaignInteractions>;

/** Options for {@link getOutboundCampaignLinedistribution}. */
export interface getOutboundCampaignLinedistributionOptions {
  /**
   * If true will return only active Campaigns
   * Default: true
   */
  includeOnlyActiveCampaigns?: boolean;
  /**
   * Edge group to be used in line distribution calculations instead of current Campaign's Edge Group. Campaign's Site and Edge Group are mutually exclusive.
   */
  edgeGroupId?: string;
  /**
   * Site to be used in line distribution calculations instead of current Campaign's Site.  Campaign's Site and Edge Group are mutually exclusive.
   */
  siteId?: string;
  /**
   * Enable usage of weight, this value overrides current Campaign's setting in line distribution calculations
   */
  useWeight?: boolean;
  /**
   * Relative weight to be used in line distribution calculations instead of current Campaign's relative weight
   */
  relativeWeight?: number;
  /**
   * The number of outbound lines to be used in line distribution calculations, instead of current Campaign's Outbound Lines Count
   */
  outboundLineCount?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundCampaignLinedistribution calls the GET /api/v2/outbound/campaigns/{campaignId}/linedistribution endpoint. Get line distribution information for campaigns using same Edge Group or Site as given campaign
 */
export declare function getOutboundCampaignLinedistribution(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: getOutboundCampaignLinedistributionOptions
): Promise<CampaignOutboundLinesDistribution>;

/** Options for {@link getOutboundCampaignProgress}. */
export interface getOutboundCampaignProgressOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundCampaignProgress calls the GET /api/v2/outbound/campaigns/{campaignId}/progress endpoint. Get campaign progress
 */
export declare function getOutboundCampaignProgress(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: getOutboundCampaignProgressOptions
): Promise<CampaignProgress>;

/** Options for {@link getOutboundCampaignSkillcombinations}. */
export interface getOutboundCampaignSkillcombinationsOptions {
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
 * getOutboundCampaignSkillcombinations calls the GET /api/v2/outbound/campaigns/{campaignId}/skillcombinations endpoint. Get the remaining and total contact count for each skill combination in a skills campaign
 */
export declare function getOutboundCampaignSkillcombinations(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: getOutboundCampaignSkillcombinationsOptions
): Promise<PagedSkillCombinationListing>;

/**
 * getOutboundCampaignSkillcombinationsAllPages calls the GET /api/v2/outbound/campaigns/{campaignId}/skillcombinations endpoint for every page and returns all entities. Get the remaining and total contact count for each skill combination in a skills campaign
 */
export declare function getOutboundCampaignSkillcombinationsAllPages(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: getOutboundCampaignSkillcombinationsOptions
): Promise<SkillCombinationInfo[]>;

/** Options for {@link getOutboundCampaignStats}. */
export interface getOutboundCampaignStatsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundCampaignStats calls the GET /api/v2/outbound/campaigns/{campaignId}/stats endpoint. Get statistics about a Dialer Campaign
 */
export declare function getOutboundCampaignStats(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: getOutboundCampaignStatsOptions
): Promise<CampaignStats>;

/** Options for {@link getOutboundCampaignrule}. */
export interface getOutboundCampaignruleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundCampaignrule calls the GET /api/v2/outbound/campaignrules/{campaignRuleId} endpoint. Get Campaign Rule
 */
export declare function getOutboundCampaignrule(
  client: GenesysPKCEClient,
  campaignRuleId: string,
  options?: getOutboundCampaignruleOptions
): Promise<CampaignRule>;

/** Options for {@link getOutboundCampaignrules}. */
export interface getOutboundCampaignrulesOptions {
  /**
   * Page size. The max that will be returned is 100.
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Whether to return an empty page when there are no results for that page
   * Default: false
   */
  allowEmptyResult?: boolean;
  /**
   * Filter type
   * Allowed values: Equals, RegEx, Contains, Prefix, LessThan, LessThanEqualTo, GreaterThan, GreaterThanEqualTo, BeginsWith, EndsWith
   * Default: Prefix
   */
  filterType?: "Equals" | "RegEx" | "Contains" | "Prefix" | "LessThan" | "LessThanEqualTo" | "GreaterThan" | "GreaterThanEqualTo" | "BeginsWith" | "EndsWith";
  /**
   * Name
   */
  name?: string;
  /**
   * Sort by
   */
  sortBy?: string;
  /**
   * Sort order
   * Allowed values: ascending, descending
   * Default: a
   */
  sortOrder?: "ascending" | "descending";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundCampaignrules calls the GET /api/v2/outbound/campaignrules endpoint. Query Campaign Rule list
 */
export declare function getOutboundCampaignrules(
  client: GenesysPKCEClient,
  options?: getOutboundCampaignrulesOptions
): Promise<CampaignRuleEntityListing>;

/**
 * getOutboundCampaignrulesAllPages calls the GET /api/v2/outbound/campaignrules endpoint for every page and returns all entities. Query Campaign Rule list
 */
export declare function getOutboundCampaignrulesAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundCampaignrulesOptions
): Promise<CampaignRule[]>;

/** Options for {@link getOutboundCampaigns}. */
export interface getOutboundCampaignsOptions {
  /**
   * Page size. The max that will be returned is 100.
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Filter type
   * Allowed values: Equals, RegEx, Contains, Prefix, LessThan, LessThanEqualTo, GreaterThan, GreaterThanEqualTo, BeginsWith, EndsWith
   * Default: Prefix
   */
  filterType?: "Equals" | "RegEx" | "Contains" | "Prefix" | "LessThan" | "LessThanEqualTo" | "GreaterThan" | "GreaterThanEqualTo" | "BeginsWith" | "EndsWith";
  /**
   * Name
   */
  name?: string;
  /**
   * id
   */
  id?: string[];
  /**
   * Contact List ID
   */
  contactListId?: string;
  /**
   * DNC list ID
   */
  dncListIds?: string;
  /**
   * Distribution queue ID
   */
  distributionQueueId?: string;
  /**
   * Edge group ID
   */
  edgeGroupId?: string;
  /**
   * Call analysis response set ID
   */
  callAnalysisResponseSetId?: string;
  /**
   * Division ID(s)
   */
  divisionId?: string[];
  /**
   * Sort by
   */
  sortBy?: string;
  /**
   * Sort order
   * Allowed values: ascending, descending
   * Default: a
   */
  sortOrder?: "ascending" | "descending";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundCampaigns calls the GET /api/v2/outbound/campaigns endpoint. Query a list of dialer campaigns.
 */
export declare function getOutboundCampaigns(
  client: GenesysPKCEClient,
  options?: getOutboundCampaignsOptions
): Promise<CampaignEntityListing>;

/**
 * getOutboundCampaignsAllPages calls the GET /api/v2/outbound/campaigns endpoint for every page and returns all entities. Query a list of dialer campaigns.
 */
export declare function getOutboundCampaignsAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundCampaignsOptions
): Promise<Campaign[]>;

/** Options for {@link getOutboundCampaignsAll}. */
export interface getOutboundCampaignsAllOptions {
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
   * Campaign ID(s)
   */
  id?: string[];
  /**
   * Campaign name(s)
   */
  name?: string;
  /**
   * Division ID(s)
   */
  divisionId?: string[];
  /**
   * Media type(s)
   * Allowed values: email, sms, voice, whatsapp
   */
  mediaType?: ("email" | "sms" | "voice" | "whatsapp")[];
  /**
   * Sort order
   * Allowed values: ascending, descending
   * Default: a
   */
  sortOrder?: "ascending" | "descending";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundCampaignsAll calls the GET /api/v2/outbound/campaigns/all endpoint. Query across all types of campaigns by division
 */
export declare function getOutboundCampaignsAll(
  client: GenesysPKCEClient,
  options?: getOutboundCampaignsAllOptions
): Promise<CommonCampaignEntityListing>;

/**
 * getOutboundCampaignsAllAllPages calls the GET /api/v2/outbound/campaigns/all endpoint for every page and returns all entities. Query across all types of campaigns by division
 */
export declare function getOutboundCampaignsAllAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundCampaignsAllOptions
): Promise<CommonCampaign[]>;

/** Options for {@link getOutboundCampaignsAllDivisionviews}. */
export interface getOutboundCampaignsAllDivisionviewsOptions {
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
   * Campaign ID(s)
   */
  id?: string[];
  /**
   * Campaign name(s)
   */
  name?: string;
  /**
   * Division ID(s)
   */
  divisionId?: string[];
  /**
   * Media type(s)
   * Allowed values: email, sms, voice, whatsapp
   */
  mediaType?: ("email" | "sms" | "voice" | "whatsapp")[];
  /**
   * Sort order
   * Allowed values: ascending, descending
   * Default: a
   */
  sortOrder?: "ascending" | "descending";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundCampaignsAllDivisionviews calls the GET /api/v2/outbound/campaigns/all/divisionviews endpoint. Query across all types of campaigns
 */
export declare function getOutboundCampaignsAllDivisionviews(
  client: GenesysPKCEClient,
  options?: getOutboundCampaignsAllDivisionviewsOptions
): Promise<CommonCampaignDivisionViewEntityListing>;

/**
 * getOutboundCampaignsAllDivisionviewsAllPages calls the GET /api/v2/outbound/campaigns/all/divisionviews endpoint for every page and returns all entities. Query across all types of campaigns
 */
export declare function getOutboundCampaignsAllDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundCampaignsAllDivisionviewsOptions
): Promise<CommonCampaignDivisionView[]>;

/** Options for {@link getOutboundCampaignsDivisionview}. */
export interface getOutboundCampaignsDivisionviewOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundCampaignsDivisionview calls the GET /api/v2/outbound/campaigns/divisionviews/{campaignId} endpoint. Get a basic Campaign information object
 * 
 * This returns a simplified version of a Campaign, consisting of name and division.
 */
export declare function getOutboundCampaignsDivisionview(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: getOutboundCampaignsDivisionviewOptions
): Promise<CampaignDivisionView>;

/** Options for {@link getOutboundCampaignsDivisionviews}. */
export interface getOutboundCampaignsDivisionviewsOptions {
  /**
   * Page size. The max that will be returned is 100.
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Filter type
   * Allowed values: Equals, RegEx, Contains, Prefix, LessThan, LessThanEqualTo, GreaterThan, GreaterThanEqualTo, BeginsWith, EndsWith
   * Default: Prefix
   */
  filterType?: "Equals" | "RegEx" | "Contains" | "Prefix" | "LessThan" | "LessThanEqualTo" | "GreaterThan" | "GreaterThanEqualTo" | "BeginsWith" | "EndsWith";
  /**
   * Name
   */
  name?: string;
  /**
   * id
   */
  id?: string[];
  /**
   * Sort by
   */
  sortBy?: string;
  /**
   * Sort order
   * Allowed values: ascending, descending
   * Default: a
   */
  sortOrder?: "ascending" | "descending";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundCampaignsDivisionviews calls the GET /api/v2/outbound/campaigns/divisionviews endpoint. Query a list of basic Campaign information objects
 * 
 * This returns a simplified version of a Campaign, consisting of name and division.
 */
export declare function getOutboundCampaignsDivisionviews(
  client: GenesysPKCEClient,
  options?: getOutboundCampaignsDivisionviewsOptions
): Promise<CampaignDivisionViewListing>;

/**
 * getOutboundCampaignsDivisionviewsAllPages calls the GET /api/v2/outbound/campaigns/divisionviews endpoint for every page and returns all entities. Query a list of basic Campaign information objects
 * 
 * This returns a simplified version of a Campaign, consisting of name and division.
 */
export declare function getOutboundCampaignsDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundCampaignsDivisionviewsOptions
): Promise<CampaignDivisionView[]>;

/** Options for {@link getOutboundContactlist}. */
export interface getOutboundContactlistOptions {
  /**
   * Import status
   * Default: false
   */
  includeImportStatus?: boolean;
  /**
   * Include size
   * Default: false
   */
  includeSize?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundContactlist calls the GET /api/v2/outbound/contactlists/{contactListId} endpoint. Get a dialer contact list.
 */
export declare function getOutboundContactlist(
  client: GenesysPKCEClient,
  contactListId: string,
  options?: getOutboundContactlistOptions
): Promise<ContactList>;

/** Options for {@link getOutboundContactlistContact}. */
export interface getOutboundContactlistContactOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundContactlistContact calls the GET /api/v2/outbound/contactlists/{contactListId}/contacts/{contactId} endpoint. Get a contact.
 */
export declare function getOutboundContactlistContact(
  client: GenesysPKCEClient,
  contactListId: string,
  contactId: string,
  options?: getOutboundContactlistContactOptions
): Promise<DialerContact>;

/** Options for {@link getOutboundContactlistContactsBulkJob}. */
export interface getOutboundContactlistContactsBulkJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundContactlistContactsBulkJob calls the GET /api/v2/outbound/contactlists/{contactListId}/contacts/bulk/jobs/{jobId} endpoint. Get bulk operation job.
 */
export declare function getOutboundContactlistContactsBulkJob(
  client: GenesysPKCEClient,
  contactListId: string,
  jobId: string,
  options?: getOutboundContactlistContactsBulkJobOptions
): Promise<ContactsBulkOperationJob>;

/** Options for {@link getOutboundContactlistContactsBulkJobs}. */
export interface getOutboundContactlistContactsBulkJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundContactlistContactsBulkJobs calls the GET /api/v2/outbound/contactlists/{contactListId}/contacts/bulk/jobs endpoint. Get 10 most recent bulk operation jobs associated with contact list.
 */
export declare function getOutboundContactlistContactsBulkJobs(
  client: GenesysPKCEClient,
  contactListId: string,
  options?: getOutboundContactlistContactsBulkJobsOptions
): Promise<ContactsBulkOperationJobListing>;

/** Options for {@link getOutboundContactlistExport}. */
export interface getOutboundContactlistExportOptions {
  /**
   * Redirect to download uri
   * Default: false
   */
  download?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundContactlistExport calls the GET /api/v2/outbound/contactlists/{contactListId}/export endpoint. Get the URI of a contact list export.
 */
export declare function getOutboundContactlistExport(
  client: GenesysPKCEClient,
  contactListId: string,
  options?: getOutboundContactlistExportOptions
): Promise<ExportUri>;

/** Options for {@link getOutboundContactlistImportstatus}. */
export interface getOutboundContactlistImportstatusOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundContactlistImportstatus calls the GET /api/v2/outbound/contactlists/{contactListId}/importstatus endpoint. Get dialer contactList import status.
 */
export declare function getOutboundContactlistImportstatus(
  client: GenesysPKCEClient,
  contactListId: string,
  options?: getOutboundContactlistImportstatusOptions
): Promise<ImportStatus>;

/** Options for {@link getOutboundContactlistTimezonemappingpreview}. */
export interface getOutboundContactlistTimezonemappingpreviewOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundContactlistTimezonemappingpreview calls the GET /api/v2/outbound/contactlists/{contactListId}/timezonemappingpreview endpoint. Preview the result of applying Automatic Time Zone Mapping to a contact list
 */
export declare function getOutboundContactlistTimezonemappingpreview(
  client: GenesysPKCEClient,
  contactListId: string,
  options?: getOutboundContactlistTimezonemappingpreviewOptions
): Promise<TimeZoneMappingPreview>;

/** Options for {@link getOutboundContactlistfilter}. */
export interface getOutboundContactlistfilterOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundContactlistfilter calls the GET /api/v2/outbound/contactlistfilters/{contactListFilterId} endpoint. Get Contact list filter
 */
export declare function getOutboundContactlistfilter(
  client: GenesysPKCEClient,
  contactListFilterId: string,
  options?: getOutboundContactlistfilterOptions
): Promise<ContactListFilter>;

/** Options for {@link getOutboundContactlistfilters}. */
export interface getOutboundContactlistfiltersOptions {
  /**
   * Page size. The max that will be returned is 100.
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Whether to return an empty page when there are no results for that page
   * Default: false
   */
  allowEmptyResult?: boolean;
  /**
   * Filter type
   * Allowed values: Equals, RegEx, Contains, Prefix, LessThan, LessThanEqualTo, GreaterThan, GreaterThanEqualTo, BeginsWith, EndsWith
   * Default: Prefix
   */
  filterType?: "Equals" | "RegEx" | "Contains" | "Prefix" | "LessThan" | "LessThanEqualTo" | "GreaterThan" | "GreaterThanEqualTo" | "BeginsWith" | "EndsWith";
  /**
   * Name
   */
  name?: string;
  /**
   * Sort by
   */
  sortBy?: string;
  /**
   * Sort order
   * Allowed values: ascending, descending
   * Default: a
   */
  sortOrder?: "ascending" | "descending";
  /**
   * Contact List ID
   */
  contactListId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundContactlistfilters calls the GET /api/v2/outbound/contactlistfilters endpoint. Query Contact list filters
 */
export declare function getOutboundContactlistfilters(
  client: GenesysPKCEClient,
  options?: getOutboundContactlistfiltersOptions
): Promise<ContactListFilterEntityListing>;

/**
 * getOutboundContactlistfiltersAllPages calls the GET /api/v2/outbound/contactlistfilters endpoint for every page and returns all entities. Query Contact list filters
 */
export declare function getOutboundContactlistfiltersAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundContactlistfiltersOptions
): Promise<ContactListFilter[]>;

/** Options for {@link getOutboundContactlists}. */
export interface getOutboundContactlistsOptions {
  /**
   * Include import status
   * Default: false
   */
  includeImportStatus?: boolean;
  /**
   * Include size
   * Default: false
   */
  includeSize?: boolean;
  /**
   * Page size. The max that will be returned is 100.
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Whether to return an empty page when there are no results for that page
   * Default: false
   */
  allowEmptyResult?: boolean;
  /**
   * Filter type
   * Allowed values: Equals, RegEx, Contains, Prefix, LessThan, LessThanEqualTo, GreaterThan, GreaterThanEqualTo, BeginsWith, EndsWith
   * Default: Prefix
   */
  filterType?: "Equals" | "RegEx" | "Contains" | "Prefix" | "LessThan" | "LessThanEqualTo" | "GreaterThan" | "GreaterThanEqualTo" | "BeginsWith" | "EndsWith";
  /**
   * Name
   */
  name?: string;
  /**
   * id
   */
  id?: string[];
  /**
   * Division ID(s)
   */
  divisionId?: string[];
  /**
   * Filter by time zone
   */
  timeZone?: string;
  /**
   * Filter by expiration date. Supports filter type prefixes, e.g. greaterthan:2025-01-01T00:00:00Z. Multiple values narrow the range. See https://developer.genesys.cloud/routing/outbound/filter-type
   */
  dateExpiration?: string[];
  /**
   * Sort by
   */
  sortBy?: string;
  /**
   * Sort order
   * Allowed values: ascending, descending
   * Default: a
   */
  sortOrder?: "ascending" | "descending";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundContactlists calls the GET /api/v2/outbound/contactlists endpoint. Query a list of contact lists.
 * 
 * Any ContactList field can be used as a query parameter to filter results. Multiple values can be specified for a field, and filter type prefixes can be used inline. Example: dateCreated=greaterthan:2025-01-01T00:00:00.000Z&dateCreated=lessthan:2027-01-01T00:00:00.000Z. See https://developer.genesys.cloud/routing/outbound/filter-type for available filter types.
 */
export declare function getOutboundContactlists(
  client: GenesysPKCEClient,
  options?: getOutboundContactlistsOptions
): Promise<ContactListEntityListing>;

/**
 * getOutboundContactlistsAllPages calls the GET /api/v2/outbound/contactlists endpoint for every page and returns all entities. Query a list of contact lists.
 * 
 * Any ContactList field can be used as a query parameter to filter results. Multiple values can be specified for a field, and filter type prefixes can be used inline. Example: dateCreated=greaterthan:2025-01-01T00:00:00.000Z&dateCreated=lessthan:2027-01-01T00:00:00.000Z. See https://developer.genesys.cloud/routing/outbound/filter-type for available filter types.
 */
export declare function getOutboundContactlistsAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundContactlistsOptions
): Promise<ContactList[]>;

/** Options for {@link getOutboundContactlistsDivisionview}. */
export interface getOutboundContactlistsDivisionviewOptions {
  /**
   * Include import status
   * Default: false
   */
  includeImportStatus?: boolean;
  /**
   * Include size
   * Default: false
   */
  includeSize?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundContactlistsDivisionview calls the GET /api/v2/outbound/contactlists/divisionviews/{contactListId} endpoint. Get a basic ContactList information object
 * 
 * This returns a simplified version of a ContactList, consisting of the name, division, column names, phone columns, import status, and size.
 */
export declare function getOutboundContactlistsDivisionview(
  client: GenesysPKCEClient,
  contactListId: string,
  options?: getOutboundContactlistsDivisionviewOptions
): Promise<ContactListDivisionView>;

/** Options for {@link getOutboundContactlistsDivisionviews}. */
export interface getOutboundContactlistsDivisionviewsOptions {
  /**
   * Include import status
   * Default: false
   */
  includeImportStatus?: boolean;
  /**
   * Include size
   * Default: false
   */
  includeSize?: boolean;
  /**
   * Page size. The max that will be returned is 100.
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Filter type
   * Allowed values: Equals, RegEx, Contains, Prefix, LessThan, LessThanEqualTo, GreaterThan, GreaterThanEqualTo, BeginsWith, EndsWith
   * Default: Prefix
   */
  filterType?: "Equals" | "RegEx" | "Contains" | "Prefix" | "LessThan" | "LessThanEqualTo" | "GreaterThan" | "GreaterThanEqualTo" | "BeginsWith" | "EndsWith";
  /**
   * Name
   */
  name?: string;
  /**
   * id
   */
  id?: string[];
  /**
   * Sort by
   */
  sortBy?: string;
  /**
   * Sort order
   * Allowed values: ascending, descending
   * Default: a
   */
  sortOrder?: "ascending" | "descending";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundContactlistsDivisionviews calls the GET /api/v2/outbound/contactlists/divisionviews endpoint. Query a list of simplified contact list objects.
 * 
 * This return a simplified version of contact lists, consisting of the name, division, column names, phone columns, import status, and size.
 */
export declare function getOutboundContactlistsDivisionviews(
  client: GenesysPKCEClient,
  options?: getOutboundContactlistsDivisionviewsOptions
): Promise<ContactListDivisionViewListing>;

/**
 * getOutboundContactlistsDivisionviewsAllPages calls the GET /api/v2/outbound/contactlists/divisionviews endpoint for every page and returns all entities. Query a list of simplified contact list objects.
 * 
 * This return a simplified version of contact lists, consisting of the name, division, column names, phone columns, import status, and size.
 */
export declare function getOutboundContactlistsDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundContactlistsDivisionviewsOptions
): Promise<ContactListDivisionView[]>;

/** Options for {@link getOutboundContactlisttemplate}. */
export interface getOutboundContactlisttemplateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundContactlisttemplate calls the GET /api/v2/outbound/contactlisttemplates/{contactListTemplateId} endpoint. Get Contact List Template
 */
export declare function getOutboundContactlisttemplate(
  client: GenesysPKCEClient,
  contactListTemplateId: string,
  options?: getOutboundContactlisttemplateOptions
): Promise<ContactListTemplate>;

/** Options for {@link getOutboundContactlisttemplates}. */
export interface getOutboundContactlisttemplatesOptions {
  /**
   * Page size. The max that will be returned is 100.
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Whether to return an empty page when there are no results for that page
   * Default: false
   */
  allowEmptyResult?: boolean;
  /**
   * Filter type
   * Allowed values: Equals, RegEx, Contains, Prefix, LessThan, LessThanEqualTo, GreaterThan, GreaterThanEqualTo, BeginsWith, EndsWith
   * Default: Prefix
   */
  filterType?: "Equals" | "RegEx" | "Contains" | "Prefix" | "LessThan" | "LessThanEqualTo" | "GreaterThan" | "GreaterThanEqualTo" | "BeginsWith" | "EndsWith";
  /**
   * Name
   */
  name?: string;
  /**
   * Filter by time zone
   */
  timeZone?: string;
  /**
   * Sort by
   */
  sortBy?: string;
  /**
   * Sort order
   * Allowed values: ascending, descending
   * Default: a
   */
  sortOrder?: "ascending" | "descending";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundContactlisttemplates calls the GET /api/v2/outbound/contactlisttemplates endpoint. Query a list of contact list templates
 */
export declare function getOutboundContactlisttemplates(
  client: GenesysPKCEClient,
  options?: getOutboundContactlisttemplatesOptions
): Promise<ContactListTemplateEntityListing>;

/**
 * getOutboundContactlisttemplatesAllPages calls the GET /api/v2/outbound/contactlisttemplates endpoint for every page and returns all entities. Query a list of contact list templates
 */
export declare function getOutboundContactlisttemplatesAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundContactlisttemplatesOptions
): Promise<ContactListTemplate[]>;

/** Options for {@link getOutboundDiagnosticsCampaignCurrentstate}. */
export interface getOutboundDiagnosticsCampaignCurrentstateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundDiagnosticsCampaignCurrentstate calls the GET /api/v2/outbound/diagnostics/campaigns/{campaignId}/currentstate endpoint. Get current state for a campaign
 */
export declare function getOutboundDiagnosticsCampaignCurrentstate(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: getOutboundDiagnosticsCampaignCurrentstateOptions
): Promise<CampaignDiagnosticCurrentState>;

/** Options for {@link getOutboundDiagnosticsCampaignSummary}. */
export interface getOutboundDiagnosticsCampaignSummaryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundDiagnosticsCampaignSummary calls the GET /api/v2/outbound/diagnostics/campaigns/{campaignId}/summary endpoint. Get diagnostic summary for a single campaign
 */
export declare function getOutboundDiagnosticsCampaignSummary(
  client: GenesysPKCEClient,
  campaignId: string,
  start: string,
  end: string,
  options?: getOutboundDiagnosticsCampaignSummaryOptions
): Promise<CampaignDiagnosticSummary>;

/** Options for {@link getOutboundDigitalruleset}. */
export interface getOutboundDigitalrulesetOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundDigitalruleset calls the GET /api/v2/outbound/digitalrulesets/{digitalRuleSetId} endpoint. Get an Outbound Digital Rule Set
 */
export declare function getOutboundDigitalruleset(
  client: GenesysPKCEClient,
  digitalRuleSetId: string,
  options?: getOutboundDigitalrulesetOptions
): Promise<DigitalRuleSet>;

/** Options for {@link getOutboundDigitalrulesets}. */
export interface getOutboundDigitalrulesetsOptions {
  /**
   * Page size. The max that will be returned is 100.
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * The field to sort by
   * Allowed values: name
   * Default: name
   */
  sortBy?: "name";
  /**
   * The direction to sort
   * Allowed values: ascending, descending
   * Default: ascending
   */
  sortOrder?: "ascending" | "descending";
  /**
   * Name
   */
  name?: string;
  /**
   * A list of digital rule set ids to bulk fetch
   */
  id?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundDigitalrulesets calls the GET /api/v2/outbound/digitalrulesets endpoint. Query a list of Outbound Digital Rule Sets
 */
export declare function getOutboundDigitalrulesets(
  client: GenesysPKCEClient,
  options?: getOutboundDigitalrulesetsOptions
): Promise<DigitalRuleSetEntityListing>;

/**
 * getOutboundDigitalrulesetsAllPages calls the GET /api/v2/outbound/digitalrulesets endpoint for every page and returns all entities. Query a list of Outbound Digital Rule Sets
 */
export declare function getOutboundDigitalrulesetsAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundDigitalrulesetsOptions
): Promise<DigitalRuleSet[]>;

/** Options for {@link getOutboundDnclist}. */
export interface getOutboundDnclistOptions {
  /**
   * Import status
   * Default: false
   */
  includeImportStatus?: boolean;
  /**
   * Include size
   * Default: false
   */
  includeSize?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundDnclist calls the GET /api/v2/outbound/dnclists/{dncListId} endpoint. Get dialer DNC list
 */
export declare function getOutboundDnclist(
  client: GenesysPKCEClient,
  dncListId: string,
  options?: getOutboundDnclistOptions
): Promise<DncList>;

/** Options for {@link getOutboundDnclistExport}. */
export interface getOutboundDnclistExportOptions {
  /**
   * Redirect to download uri
   * Default: false
   */
  download?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundDnclistExport calls the GET /api/v2/outbound/dnclists/{dncListId}/export endpoint. Get the URI of a DNC list export.
 */
export declare function getOutboundDnclistExport(
  client: GenesysPKCEClient,
  dncListId: string,
  options?: getOutboundDnclistExportOptions
): Promise<ExportUri>;

/** Options for {@link getOutboundDnclistImportstatus}. */
export interface getOutboundDnclistImportstatusOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundDnclistImportstatus calls the GET /api/v2/outbound/dnclists/{dncListId}/importstatus endpoint. Get dialer dncList import status.
 */
export declare function getOutboundDnclistImportstatus(
  client: GenesysPKCEClient,
  dncListId: string,
  options?: getOutboundDnclistImportstatusOptions
): Promise<ImportStatus>;

/** Options for {@link getOutboundDnclists}. */
export interface getOutboundDnclistsOptions {
  /**
   * Import status
   * Default: false
   */
  includeImportStatus?: boolean;
  /**
   * Include size
   * Default: false
   */
  includeSize?: boolean;
  /**
   * Page size. The max that will be returned is 100.
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Whether to return an empty page when there are no results for that page
   * Default: false
   */
  allowEmptyResult?: boolean;
  /**
   * Filter type
   * Allowed values: Equals, RegEx, Contains, Prefix, LessThan, LessThanEqualTo, GreaterThan, GreaterThanEqualTo, BeginsWith, EndsWith
   * Default: Prefix
   */
  filterType?: "Equals" | "RegEx" | "Contains" | "Prefix" | "LessThan" | "LessThanEqualTo" | "GreaterThan" | "GreaterThanEqualTo" | "BeginsWith" | "EndsWith";
  /**
   * Name
   */
  name?: string;
  /**
   * DncSourceType
   * Allowed values: rds, rds_custom, dnc.com, gryphon
   */
  dncSourceType?: "rds" | "rds_custom" | "dnc.com" | "gryphon";
  /**
   * Division ID(s)
   */
  divisionId?: string[];
  /**
   * Sort by
   */
  sortBy?: string;
  /**
   * Sort order
   * Allowed values: ascending, descending
   */
  sortOrder?: "ascending" | "descending";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundDnclists calls the GET /api/v2/outbound/dnclists endpoint. Query dialer DNC lists
 */
export declare function getOutboundDnclists(
  client: GenesysPKCEClient,
  options?: getOutboundDnclistsOptions
): Promise<DncListEntityListing>;

/**
 * getOutboundDnclistsAllPages calls the GET /api/v2/outbound/dnclists endpoint for every page and returns all entities. Query dialer DNC lists
 */
export declare function getOutboundDnclistsAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundDnclistsOptions
): Promise<DncList[]>;

/** Options for {@link getOutboundDnclistsDivisionview}. */
export interface getOutboundDnclistsDivisionviewOptions {
  /**
   * Include import status
   * Default: false
   */
  includeImportStatus?: boolean;
  /**
   * Include size
   * Default: false
   */
  includeSize?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundDnclistsDivisionview calls the GET /api/v2/outbound/dnclists/divisionviews/{dncListId} endpoint. Get a basic DncList information object
 * 
 * This returns a simplified version of a DncList, consisting of the name, division, import status, and size.
 */
export declare function getOutboundDnclistsDivisionview(
  client: GenesysPKCEClient,
  dncListId: string,
  options?: getOutboundDnclistsDivisionviewOptions
): Promise<DncListDivisionView>;

/** Options for {@link getOutboundDnclistsDivisionviews}. */
export interface getOutboundDnclistsDivisionviewsOptions {
  /**
   * Include import status
   * Default: false
   */
  includeImportStatus?: boolean;
  /**
   * Include size
   * Default: false
   */
  includeSize?: boolean;
  /**
   * Page size. The max that will be returned is 100.
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Filter type
   * Allowed values: Equals, RegEx, Contains, Prefix, LessThan, LessThanEqualTo, GreaterThan, GreaterThanEqualTo, BeginsWith, EndsWith
   * Default: Prefix
   */
  filterType?: "Equals" | "RegEx" | "Contains" | "Prefix" | "LessThan" | "LessThanEqualTo" | "GreaterThan" | "GreaterThanEqualTo" | "BeginsWith" | "EndsWith";
  /**
   * Name
   */
  name?: string;
  /**
   * DncSourceType
   * Allowed values: rds, rds_custom, dnc.com, gryphon
   */
  dncSourceType?: "rds" | "rds_custom" | "dnc.com" | "gryphon";
  /**
   * id
   */
  id?: string[];
  /**
   * Sort by
   */
  sortBy?: string;
  /**
   * Sort order
   * Allowed values: ascending, descending
   * Default: a
   */
  sortOrder?: "ascending" | "descending";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundDnclistsDivisionviews calls the GET /api/v2/outbound/dnclists/divisionviews endpoint. Query a list of simplified dnc list objects.
 * 
 * This return a simplified version of dnc lists, consisting of the name, division, import status, and size.
 */
export declare function getOutboundDnclistsDivisionviews(
  client: GenesysPKCEClient,
  options?: getOutboundDnclistsDivisionviewsOptions
): Promise<DncListDivisionViewListing>;

/**
 * getOutboundDnclistsDivisionviewsAllPages calls the GET /api/v2/outbound/dnclists/divisionviews endpoint for every page and returns all entities. Query a list of simplified dnc list objects.
 * 
 * This return a simplified version of dnc lists, consisting of the name, division, import status, and size.
 */
export declare function getOutboundDnclistsDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundDnclistsDivisionviewsOptions
): Promise<DncListDivisionView[]>;

/** Options for {@link getOutboundEvent}. */
export interface getOutboundEventOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundEvent calls the GET /api/v2/outbound/events/{eventId} endpoint. Get Dialer Event
 */
export declare function getOutboundEvent(
  client: GenesysPKCEClient,
  eventId: string,
  options?: getOutboundEventOptions
): Promise<EventLog>;

/** Options for {@link getOutboundEvents}. */
export interface getOutboundEventsOptions {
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
   * Filter type
   * Allowed values: Equals, RegEx, Contains, Prefix, LessThan, LessThanEqualTo, GreaterThan, GreaterThanEqualTo, BeginsWith, EndsWith
   * Default: Prefix
   */
  filterType?: "Equals" | "RegEx" | "Contains" | "Prefix" | "LessThan" | "LessThanEqualTo" | "GreaterThan" | "GreaterThanEqualTo" | "BeginsWith" | "EndsWith";
  /**
   * Category
   */
  category?: string;
  /**
   * Level
   */
  level?: string;
  /**
   * Sort by
   */
  sortBy?: string;
  /**
   * Sort order
   * Allowed values: ascending, descending
   * Default: a
   */
  sortOrder?: "ascending" | "descending";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundEvents calls the GET /api/v2/outbound/events endpoint. Query Event Logs
 */
export declare function getOutboundEvents(
  client: GenesysPKCEClient,
  options?: getOutboundEventsOptions
): Promise<DialerEventEntityListing>;

/**
 * getOutboundEventsAllPages calls the GET /api/v2/outbound/events endpoint for every page and returns all entities. Query Event Logs
 */
export declare function getOutboundEventsAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundEventsOptions
): Promise<EventLog[]>;

/** Options for {@link getOutboundFilespecificationtemplate}. */
export interface getOutboundFilespecificationtemplateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundFilespecificationtemplate calls the GET /api/v2/outbound/filespecificationtemplates/{fileSpecificationTemplateId} endpoint. Get File Specification Template
 */
export declare function getOutboundFilespecificationtemplate(
  client: GenesysPKCEClient,
  fileSpecificationTemplateId: string,
  options?: getOutboundFilespecificationtemplateOptions
): Promise<FileSpecificationTemplate>;

/** Options for {@link getOutboundFilespecificationtemplates}. */
export interface getOutboundFilespecificationtemplatesOptions {
  /**
   * Page size. The max that will be returned is 100.
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Whether to return an empty page when there are no results for that page
   * Default: false
   */
  allowEmptyResult?: boolean;
  /**
   * Filter type
   * Allowed values: Equals, RegEx, Contains, Prefix, LessThan, LessThanEqualTo, GreaterThan, GreaterThanEqualTo, BeginsWith, EndsWith
   * Default: Prefix
   */
  filterType?: "Equals" | "RegEx" | "Contains" | "Prefix" | "LessThan" | "LessThanEqualTo" | "GreaterThan" | "GreaterThanEqualTo" | "BeginsWith" | "EndsWith";
  /**
   * Name
   */
  name?: string;
  /**
   * Sort by
   */
  sortBy?: string;
  /**
   * Sort order
   * Allowed values: ascending, descending
   * Default: a
   */
  sortOrder?: "ascending" | "descending";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundFilespecificationtemplates calls the GET /api/v2/outbound/filespecificationtemplates endpoint. Query File Specification Templates
 */
export declare function getOutboundFilespecificationtemplates(
  client: GenesysPKCEClient,
  options?: getOutboundFilespecificationtemplatesOptions
): Promise<FileSpecificationTemplateEntityListing>;

/**
 * getOutboundFilespecificationtemplatesAllPages calls the GET /api/v2/outbound/filespecificationtemplates endpoint for every page and returns all entities. Query File Specification Templates
 */
export declare function getOutboundFilespecificationtemplatesAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundFilespecificationtemplatesOptions
): Promise<FileSpecificationTemplate[]>;

/** Options for {@link getOutboundImporttemplate}. */
export interface getOutboundImporttemplateOptions {
  /**
   * Import status
   * Default: false
   */
  includeImportStatus?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundImporttemplate calls the GET /api/v2/outbound/importtemplates/{importTemplateId} endpoint. Get Import Template
 */
export declare function getOutboundImporttemplate(
  client: GenesysPKCEClient,
  importTemplateId: string,
  options?: getOutboundImporttemplateOptions
): Promise<ImportTemplate>;

/** Options for {@link getOutboundImporttemplateImportstatus}. */
export interface getOutboundImporttemplateImportstatusOptions {
  /**
   * listNamePrefix
   */
  listNamePrefix?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundImporttemplateImportstatus calls the GET /api/v2/outbound/importtemplates/{importTemplateId}/importstatus endpoint. Get the import status for an import template.
 */
export declare function getOutboundImporttemplateImportstatus(
  client: GenesysPKCEClient,
  importTemplateId: string,
  options?: getOutboundImporttemplateImportstatusOptions
): Promise<ImportStatus>;

/** Options for {@link getOutboundImporttemplates}. */
export interface getOutboundImporttemplatesOptions {
  /**
   * Import status
   * Default: false
   */
  includeImportStatus?: boolean;
  /**
   * Page size. The max that will be returned is 100.
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Whether to return an empty page when there are no results for that page
   * Default: false
   */
  allowEmptyResult?: boolean;
  /**
   * Filter type
   * Allowed values: Equals, RegEx, Contains, Prefix, LessThan, LessThanEqualTo, GreaterThan, GreaterThanEqualTo, BeginsWith, EndsWith
   * Default: Prefix
   */
  filterType?: "Equals" | "RegEx" | "Contains" | "Prefix" | "LessThan" | "LessThanEqualTo" | "GreaterThan" | "GreaterThanEqualTo" | "BeginsWith" | "EndsWith";
  /**
   * Name
   */
  name?: string;
  /**
   * Sort by
   */
  sortBy?: string;
  /**
   * Sort order
   * Allowed values: ascending, descending
   * Default: a
   */
  sortOrder?: "ascending" | "descending";
  /**
   * Contact List Template ID
   */
  contactListTemplateId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundImporttemplates calls the GET /api/v2/outbound/importtemplates endpoint. Query Import Templates
 */
export declare function getOutboundImporttemplates(
  client: GenesysPKCEClient,
  options?: getOutboundImporttemplatesOptions
): Promise<ImportTemplateEntityListing>;

/**
 * getOutboundImporttemplatesAllPages calls the GET /api/v2/outbound/importtemplates endpoint for every page and returns all entities. Query Import Templates
 */
export declare function getOutboundImporttemplatesAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundImporttemplatesOptions
): Promise<ImportTemplate[]>;

/** Options for {@link getOutboundMessagingcampaign}. */
export interface getOutboundMessagingcampaignOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundMessagingcampaign calls the GET /api/v2/outbound/messagingcampaigns/{messagingCampaignId} endpoint. Get an Outbound Messaging Campaign
 */
export declare function getOutboundMessagingcampaign(
  client: GenesysPKCEClient,
  messagingCampaignId: string,
  options?: getOutboundMessagingcampaignOptions
): Promise<MessagingCampaign>;

/** Options for {@link getOutboundMessagingcampaignDiagnostics}. */
export interface getOutboundMessagingcampaignDiagnosticsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundMessagingcampaignDiagnostics calls the GET /api/v2/outbound/messagingcampaigns/{messagingCampaignId}/diagnostics endpoint. Get messaging campaign diagnostics
 */
export declare function getOutboundMessagingcampaignDiagnostics(
  client: GenesysPKCEClient,
  messagingCampaignId: string,
  options?: getOutboundMessagingcampaignDiagnosticsOptions
): Promise<MessagingCampaignDiagnostics>;

/** Options for {@link getOutboundMessagingcampaignProgress}. */
export interface getOutboundMessagingcampaignProgressOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundMessagingcampaignProgress calls the GET /api/v2/outbound/messagingcampaigns/{messagingCampaignId}/progress endpoint. Get messaging campaign's progress
 */
export declare function getOutboundMessagingcampaignProgress(
  client: GenesysPKCEClient,
  messagingCampaignId: string,
  options?: getOutboundMessagingcampaignProgressOptions
): Promise<CampaignProgress>;

/** Options for {@link getOutboundMessagingcampaigns}. */
export interface getOutboundMessagingcampaignsOptions {
  /**
   * Page size. The max that will be returned is 100.
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * The field to sort by
   * Allowed values: campaignStatus, name, type
   * Default: name
   */
  sortBy?: "campaignStatus" | "name" | "type";
  /**
   * The direction to sort
   * Allowed values: ascending, descending
   * Default: ascending
   */
  sortOrder?: "ascending" | "descending";
  /**
   * Name
   */
  name?: string;
  /**
   * Contact List ID
   */
  contactListId?: string;
  /**
   * Division ID(s)
   */
  divisionId?: string[];
  /**
   * Campaign Type
   * Allowed values: EMAIL, SMS, WHATSAPP
   */
  type?: "EMAIL" | "SMS" | "WHATSAPP";
  /**
   * Sender SMS Phone Number
   */
  senderSmsPhoneNumber?: string;
  /**
   * A list of messaging campaign ids to bulk fetch
   */
  id?: string[];
  /**
   * Content template ID
   */
  contentTemplateId?: string;
  /**
   * Campaign Status
   * Allowed values: on, stopping, off, complete, invalid, forced_off, forced_stopping
   */
  campaignStatus?: "on" | "stopping" | "off" | "complete" | "invalid" | "forced_off" | "forced_stopping";
  /**
   * Ruleset ID(s)
   */
  ruleSetIds?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundMessagingcampaigns calls the GET /api/v2/outbound/messagingcampaigns endpoint. Query a list of Messaging Campaigns
 */
export declare function getOutboundMessagingcampaigns(
  client: GenesysPKCEClient,
  options?: getOutboundMessagingcampaignsOptions
): Promise<MessagingCampaignEntityListing>;

/**
 * getOutboundMessagingcampaignsAllPages calls the GET /api/v2/outbound/messagingcampaigns endpoint for every page and returns all entities. Query a list of Messaging Campaigns
 */
export declare function getOutboundMessagingcampaignsAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundMessagingcampaignsOptions
): Promise<MessagingCampaign[]>;

/** Options for {@link getOutboundMessagingcampaignsDivisionview}. */
export interface getOutboundMessagingcampaignsDivisionviewOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundMessagingcampaignsDivisionview calls the GET /api/v2/outbound/messagingcampaigns/divisionviews/{messagingCampaignId} endpoint. Get a basic Messaging Campaign information object
 * 
 * This returns a simplified version of a Messaging Campaign, consisting of id, name, and division.
 */
export declare function getOutboundMessagingcampaignsDivisionview(
  client: GenesysPKCEClient,
  messagingCampaignId: string,
  options?: getOutboundMessagingcampaignsDivisionviewOptions
): Promise<MessagingCampaignDivisionView>;

/** Options for {@link getOutboundMessagingcampaignsDivisionviews}. */
export interface getOutboundMessagingcampaignsDivisionviewsOptions {
  /**
   * Page size. The max that will be returned is 100.
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * The direction to sort
   * Allowed values: ascending, descending
   * Default: a
   */
  sortOrder?: "ascending" | "descending";
  /**
   * Name
   */
  name?: string;
  /**
   * Campaign Type
   * Allowed values: EMAIL, SMS, WHATSAPP
   */
  type?: "EMAIL" | "SMS" | "WHATSAPP";
  /**
   * id
   */
  id?: string[];
  /**
   * Sender SMS Phone Number
   */
  senderSmsPhoneNumber?: string;
  /**
   * Content template ID
   */
  contentTemplateId?: string;
  /**
   * Campaign Status
   * Allowed values: on, stopping, off, complete, invalid, forced_off, forced_stopping
   */
  campaignStatus?: "on" | "stopping" | "off" | "complete" | "invalid" | "forced_off" | "forced_stopping";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundMessagingcampaignsDivisionviews calls the GET /api/v2/outbound/messagingcampaigns/divisionviews endpoint. Query a list of basic Messaging Campaign information objects
 * 
 * This returns a listing of simplified Messaging Campaigns, each consisting of id, name, and division.
 */
export declare function getOutboundMessagingcampaignsDivisionviews(
  client: GenesysPKCEClient,
  options?: getOutboundMessagingcampaignsDivisionviewsOptions
): Promise<MessagingCampaignDivisionViewEntityListing>;

/**
 * getOutboundMessagingcampaignsDivisionviewsAllPages calls the GET /api/v2/outbound/messagingcampaigns/divisionviews endpoint for every page and returns all entities. Query a list of basic Messaging Campaign information objects
 * 
 * This returns a listing of simplified Messaging Campaigns, each consisting of id, name, and division.
 */
export declare function getOutboundMessagingcampaignsDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundMessagingcampaignsDivisionviewsOptions
): Promise<MessagingCampaignDivisionView[]>;

/** Options for {@link getOutboundRuleset}. */
export interface getOutboundRulesetOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundRuleset calls the GET /api/v2/outbound/rulesets/{ruleSetId} endpoint. Get a Rule Set by ID.
 */
export declare function getOutboundRuleset(
  client: GenesysPKCEClient,
  ruleSetId: string,
  options?: getOutboundRulesetOptions
): Promise<RuleSet>;

/** Options for {@link getOutboundRulesets}. */
export interface getOutboundRulesetsOptions {
  /**
   * Page size. The max that will be returned is 100.
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Whether to return an empty page when there are no results for that page
   * Default: false
   */
  allowEmptyResult?: boolean;
  /**
   * Filter type
   * Allowed values: Equals, RegEx, Contains, Prefix, LessThan, LessThanEqualTo, GreaterThan, GreaterThanEqualTo, BeginsWith, EndsWith
   * Default: Prefix
   */
  filterType?: "Equals" | "RegEx" | "Contains" | "Prefix" | "LessThan" | "LessThanEqualTo" | "GreaterThan" | "GreaterThanEqualTo" | "BeginsWith" | "EndsWith";
  /**
   * Name
   */
  name?: string;
  /**
   * Sort by
   */
  sortBy?: string;
  /**
   * Sort order
   * Allowed values: ascending, descending
   * Default: a
   */
  sortOrder?: "ascending" | "descending";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundRulesets calls the GET /api/v2/outbound/rulesets endpoint. Query a list of Rule Sets.
 */
export declare function getOutboundRulesets(
  client: GenesysPKCEClient,
  options?: getOutboundRulesetsOptions
): Promise<RuleSetEntityListing>;

/**
 * getOutboundRulesetsAllPages calls the GET /api/v2/outbound/rulesets endpoint for every page and returns all entities. Query a list of Rule Sets.
 */
export declare function getOutboundRulesetsAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundRulesetsOptions
): Promise<RuleSet[]>;

/** Options for {@link getOutboundSchedulesCampaign}. */
export interface getOutboundSchedulesCampaignOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundSchedulesCampaign calls the GET /api/v2/outbound/schedules/campaigns/{campaignId} endpoint. Get a dialer campaign schedule.
 */
export declare function getOutboundSchedulesCampaign(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: getOutboundSchedulesCampaignOptions
): Promise<CampaignSchedule>;

/** Options for {@link getOutboundSchedulesCampaigns}. */
export interface getOutboundSchedulesCampaignsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundSchedulesCampaigns calls the GET /api/v2/outbound/schedules/campaigns endpoint. Query for a list of dialer campaign schedules.
 */
export declare function getOutboundSchedulesCampaigns(
  client: GenesysPKCEClient,
  options?: getOutboundSchedulesCampaignsOptions
): Promise<CampaignSchedule[]>;

/** Options for {@link getOutboundSchedulesEmailcampaign}. */
export interface getOutboundSchedulesEmailcampaignOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundSchedulesEmailcampaign calls the GET /api/v2/outbound/schedules/emailcampaigns/{emailCampaignId} endpoint. Get an email campaign schedule.
 */
export declare function getOutboundSchedulesEmailcampaign(
  client: GenesysPKCEClient,
  emailCampaignId: string,
  options?: getOutboundSchedulesEmailcampaignOptions
): Promise<EmailCampaignSchedule>;

/** Options for {@link getOutboundSchedulesEmailcampaigns}. */
export interface getOutboundSchedulesEmailcampaignsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundSchedulesEmailcampaigns calls the GET /api/v2/outbound/schedules/emailcampaigns endpoint. Query for a list of email campaign schedules.
 */
export declare function getOutboundSchedulesEmailcampaigns(
  client: GenesysPKCEClient,
  options?: getOutboundSchedulesEmailcampaignsOptions
): Promise<EmailCampaignScheduleEntityListing>;

/** Options for {@link getOutboundSchedulesMessagingcampaign}. */
export interface getOutboundSchedulesMessagingcampaignOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundSchedulesMessagingcampaign calls the GET /api/v2/outbound/schedules/messagingcampaigns/{messagingCampaignId} endpoint. Get a messaging campaign schedule.
 */
export declare function getOutboundSchedulesMessagingcampaign(
  client: GenesysPKCEClient,
  messagingCampaignId: string,
  options?: getOutboundSchedulesMessagingcampaignOptions
): Promise<MessagingCampaignSchedule>;

/** Options for {@link getOutboundSchedulesMessagingcampaigns}. */
export interface getOutboundSchedulesMessagingcampaignsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundSchedulesMessagingcampaigns calls the GET /api/v2/outbound/schedules/messagingcampaigns endpoint. Query for a list of messaging campaign schedules.
 */
export declare function getOutboundSchedulesMessagingcampaigns(
  client: GenesysPKCEClient,
  options?: getOutboundSchedulesMessagingcampaignsOptions
): Promise<MessagingCampaignScheduleEntityListing>;

/** Options for {@link getOutboundSchedulesSequence}. */
export interface getOutboundSchedulesSequenceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundSchedulesSequence calls the GET /api/v2/outbound/schedules/sequences/{sequenceId} endpoint. Get a dialer sequence schedule.
 */
export declare function getOutboundSchedulesSequence(
  client: GenesysPKCEClient,
  sequenceId: string,
  options?: getOutboundSchedulesSequenceOptions
): Promise<SequenceSchedule>;

/** Options for {@link getOutboundSchedulesSequences}. */
export interface getOutboundSchedulesSequencesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundSchedulesSequences calls the GET /api/v2/outbound/schedules/sequences endpoint. Query for a list of dialer sequence schedules.
 */
export declare function getOutboundSchedulesSequences(
  client: GenesysPKCEClient,
  options?: getOutboundSchedulesSequencesOptions
): Promise<SequenceSchedule[]>;

/** Options for {@link getOutboundSchedulesWhatsappcampaign}. */
export interface getOutboundSchedulesWhatsappcampaignOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundSchedulesWhatsappcampaign calls the GET /api/v2/outbound/schedules/whatsappcampaigns/{whatsAppCampaignId} endpoint. Get a WhatsApp campaign schedule.
 */
export declare function getOutboundSchedulesWhatsappcampaign(
  client: GenesysPKCEClient,
  whatsAppCampaignId: string,
  options?: getOutboundSchedulesWhatsappcampaignOptions
): Promise<WhatsAppCampaignSchedule>;

/** Options for {@link getOutboundSchedulesWhatsappcampaigns}. */
export interface getOutboundSchedulesWhatsappcampaignsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundSchedulesWhatsappcampaigns calls the GET /api/v2/outbound/schedules/whatsappcampaigns endpoint. Query for a list of WhatsApp campaign schedules.
 */
export declare function getOutboundSchedulesWhatsappcampaigns(
  client: GenesysPKCEClient,
  options?: getOutboundSchedulesWhatsappcampaignsOptions
): Promise<WhatsAppCampaignScheduleEntityListing>;

/** Options for {@link getOutboundSequence}. */
export interface getOutboundSequenceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundSequence calls the GET /api/v2/outbound/sequences/{sequenceId} endpoint. Get a dialer campaign sequence.
 */
export declare function getOutboundSequence(
  client: GenesysPKCEClient,
  sequenceId: string,
  options?: getOutboundSequenceOptions
): Promise<CampaignSequence>;

/** Options for {@link getOutboundSequences}. */
export interface getOutboundSequencesOptions {
  /**
   * Page size. The max that will be returned is 100.
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Whether to return an empty page when there are no results for that page
   * Default: false
   */
  allowEmptyResult?: boolean;
  /**
   * Filter type
   * Allowed values: Equals, RegEx, Contains, Prefix, LessThan, LessThanEqualTo, GreaterThan, GreaterThanEqualTo, BeginsWith, EndsWith
   * Default: Prefix
   */
  filterType?: "Equals" | "RegEx" | "Contains" | "Prefix" | "LessThan" | "LessThanEqualTo" | "GreaterThan" | "GreaterThanEqualTo" | "BeginsWith" | "EndsWith";
  /**
   * Name
   */
  name?: string;
  /**
   * Sort by
   */
  sortBy?: string;
  /**
   * Sort order
   * Allowed values: ascending, descending
   * Default: a
   */
  sortOrder?: "ascending" | "descending";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundSequences calls the GET /api/v2/outbound/sequences endpoint. Query a list of dialer campaign sequences.
 */
export declare function getOutboundSequences(
  client: GenesysPKCEClient,
  options?: getOutboundSequencesOptions
): Promise<CampaignSequenceEntityListing>;

/**
 * getOutboundSequencesAllPages calls the GET /api/v2/outbound/sequences endpoint for every page and returns all entities. Query a list of dialer campaign sequences.
 */
export declare function getOutboundSequencesAllPages(
  client: GenesysPKCEClient,
  options?: getOutboundSequencesOptions
): Promise<CampaignSequence[]>;

/** Options for {@link getOutboundSettings}. */
export interface getOutboundSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundSettings calls the GET /api/v2/outbound/settings endpoint. Get the outbound settings for this organization
 */
export declare function getOutboundSettings(
  client: GenesysPKCEClient,
  options?: getOutboundSettingsOptions
): Promise<OutboundSettings>;

/** Options for {@link getOutboundWrapupcodemappings}. */
export interface getOutboundWrapupcodemappingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOutboundWrapupcodemappings calls the GET /api/v2/outbound/wrapupcodemappings endpoint. Get the Dialer wrap up code mapping.
 */
export declare function getOutboundWrapupcodemappings(
  client: GenesysPKCEClient,
  options?: getOutboundWrapupcodemappingsOptions
): Promise<WrapUpCodeMapping>;

/** Options for {@link patchOutboundCampaign}. */
export interface patchOutboundCampaignOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchOutboundCampaign calls the PATCH /api/v2/outbound/campaigns/{campaignId} endpoint. Update a campaign.
 */
export declare function patchOutboundCampaign(
  client: GenesysPKCEClient,
  campaignId: string,
  body: CampaignPatchRequest,
  options?: patchOutboundCampaignOptions
): Promise<void>;

/** Options for {@link patchOutboundDnclistCustomexclusioncolumns}. */
export interface patchOutboundDnclistCustomexclusioncolumnsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchOutboundDnclistCustomexclusioncolumns calls the PATCH /api/v2/outbound/dnclists/{dncListId}/customexclusioncolumns endpoint. Add entries to or delete entries from a DNC list.
 * 
 * Only Internal DNC lists may be deleted from
 */
export declare function patchOutboundDnclistCustomexclusioncolumns(
  client: GenesysPKCEClient,
  dncListId: string,
  body: DncPatchCustomExclusionColumnsRequest,
  options?: patchOutboundDnclistCustomexclusioncolumnsOptions
): Promise<void>;

/** Options for {@link patchOutboundDnclistEmailaddresses}. */
export interface patchOutboundDnclistEmailaddressesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchOutboundDnclistEmailaddresses calls the PATCH /api/v2/outbound/dnclists/{dncListId}/emailaddresses endpoint. Add emails to or Delete emails from a DNC list.
 * 
 * Only Internal DNC lists may be added to or deleted from
 */
export declare function patchOutboundDnclistEmailaddresses(
  client: GenesysPKCEClient,
  dncListId: string,
  body: DncPatchEmailsRequest,
  options?: patchOutboundDnclistEmailaddressesOptions
): Promise<void>;

/** Options for {@link patchOutboundDnclistPhonenumbers}. */
export interface patchOutboundDnclistPhonenumbersOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchOutboundDnclistPhonenumbers calls the PATCH /api/v2/outbound/dnclists/{dncListId}/phonenumbers endpoint. Add numbers to or delete numbers from a DNC list.
 * 
 * Only Internal DNC lists may be added to deleted from
 */
export declare function patchOutboundDnclistPhonenumbers(
  client: GenesysPKCEClient,
  dncListId: string,
  body: DncPatchPhoneNumbersRequest,
  options?: patchOutboundDnclistPhonenumbersOptions
): Promise<void>;

/** Options for {@link patchOutboundDnclistWhatsappnumbers}. */
export interface patchOutboundDnclistWhatsappnumbersOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchOutboundDnclistWhatsappnumbers calls the PATCH /api/v2/outbound/dnclists/{dncListId}/whatsappnumbers endpoint. Add entries to or delete entries from a DNC list.
 * 
 * Only Internal DNC lists may be deleted from
 */
export declare function patchOutboundDnclistWhatsappnumbers(
  client: GenesysPKCEClient,
  dncListId: string,
  body: DncPatchWhatsAppNumbersRequest,
  options?: patchOutboundDnclistWhatsappnumbersOptions
): Promise<void>;

/** Options for {@link patchOutboundSettings}. */
export interface patchOutboundSettingsOptions {
  /**
   * Use maxCallsPerAgent with decimal precision
   * Allowed values: true, false
   */
  useMaxCallsPerAgentDecimal?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchOutboundSettings calls the PATCH /api/v2/outbound/settings endpoint. Update the outbound settings for this organization
 */
export declare function patchOutboundSettings(
  client: GenesysPKCEClient,
  body: OutboundSettings,
  options?: patchOutboundSettingsOptions
): Promise<void>;

/** Options for {@link postOutboundAttemptlimits}. */
export interface postOutboundAttemptlimitsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundAttemptlimits calls the POST /api/v2/outbound/attemptlimits endpoint. Create attempt limits
 */
export declare function postOutboundAttemptlimits(
  client: GenesysPKCEClient,
  body: AttemptLimits,
  options?: postOutboundAttemptlimitsOptions
): Promise<AttemptLimits>;

/** Options for {@link postOutboundCallabletimesets}. */
export interface postOutboundCallabletimesetsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundCallabletimesets calls the POST /api/v2/outbound/callabletimesets endpoint. Create callable time set
 */
export declare function postOutboundCallabletimesets(
  client: GenesysPKCEClient,
  body: CallableTimeSet,
  options?: postOutboundCallabletimesetsOptions
): Promise<CallableTimeSet>;

/** Options for {@link postOutboundCallanalysisresponsesets}. */
export interface postOutboundCallanalysisresponsesetsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundCallanalysisresponsesets calls the POST /api/v2/outbound/callanalysisresponsesets endpoint. Create a dialer call analysis response set.
 */
export declare function postOutboundCallanalysisresponsesets(
  client: GenesysPKCEClient,
  body: ResponseSet,
  options?: postOutboundCallanalysisresponsesetsOptions
): Promise<ResponseSet>;

/** Options for {@link postOutboundCampaignAgentownedmappingpreview}. */
export interface postOutboundCampaignAgentownedmappingpreviewOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundCampaignAgentownedmappingpreview calls the POST /api/v2/outbound/campaigns/{campaignId}/agentownedmappingpreview endpoint. Initiate request for a preview of how agents will be mapped to this campaign's contact list.
 */
export declare function postOutboundCampaignAgentownedmappingpreview(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: postOutboundCampaignAgentownedmappingpreviewOptions
): Promise<Empty>;

/** Options for {@link postOutboundCampaignCallbackSchedule}. */
export interface postOutboundCampaignCallbackScheduleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundCampaignCallbackSchedule calls the POST /api/v2/outbound/campaigns/{campaignId}/callback/schedule endpoint. Schedule a Callback for a Dialer Campaign (Deprecated)
 * 
 * This endpoint is deprecated and may have unexpected results. Please use "/conversations/{conversationId}/participants/{participantId}/callbacks instead."
 * @deprecated
 */
export declare function postOutboundCampaignCallbackSchedule(
  client: GenesysPKCEClient,
  campaignId: string,
  body: ContactCallbackRequest,
  options?: postOutboundCampaignCallbackScheduleOptions
): Promise<ContactCallbackRequest>;

/** Options for {@link postOutboundCampaignStart}. */
export interface postOutboundCampaignStartOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundCampaignStart calls the POST /api/v2/outbound/campaigns/{campaignId}/start endpoint. Start the campaign
 */
export declare function postOutboundCampaignStart(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: postOutboundCampaignStartOptions
): Promise<void>;

/** Options for {@link postOutboundCampaignStop}. */
export interface postOutboundCampaignStopOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundCampaignStop calls the POST /api/v2/outbound/campaigns/{campaignId}/stop endpoint. Stop the campaign
 */
export declare function postOutboundCampaignStop(
  client: GenesysPKCEClient,
  campaignId: string,
  options?: postOutboundCampaignStopOptions
): Promise<void>;

/** Options for {@link postOutboundCampaignrules}. */
export interface postOutboundCampaignrulesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundCampaignrules calls the POST /api/v2/outbound/campaignrules endpoint. Create Campaign Rule
 */
export declare function postOutboundCampaignrules(
  client: GenesysPKCEClient,
  body: CampaignRule,
  options?: postOutboundCampaignrulesOptions
): Promise<CampaignRule>;

/** Options for {@link postOutboundCampaigns}. */
export interface postOutboundCampaignsOptions {
  /**
   * Use maxCallsPerAgent with decimal precision
   * Allowed values: true, false
   */
  useMaxCallsPerAgentDecimal?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundCampaigns calls the POST /api/v2/outbound/campaigns endpoint. Create a campaign.
 */
export declare function postOutboundCampaigns(
  client: GenesysPKCEClient,
  body: Campaign,
  options?: postOutboundCampaignsOptions
): Promise<Campaign>;

/** Options for {@link postOutboundCampaignsPerformanceQuery}. */
export interface postOutboundCampaignsPerformanceQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundCampaignsPerformanceQuery calls the POST /api/v2/outbound/campaigns/performance/query endpoint. Get performance data for a list of campaigns
 */
export declare function postOutboundCampaignsPerformanceQuery(
  client: GenesysPKCEClient,
  body: string[],
  options?: postOutboundCampaignsPerformanceQueryOptions
): Promise<CampaignPerformanceDataListing>;

/** Options for {@link postOutboundCampaignsProgress}. */
export interface postOutboundCampaignsProgressOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundCampaignsProgress calls the POST /api/v2/outbound/campaigns/progress endpoint. Get progress for a list of campaigns
 */
export declare function postOutboundCampaignsProgress(
  client: GenesysPKCEClient,
  body: string[],
  options?: postOutboundCampaignsProgressOptions
): Promise<CampaignProgress[]>;

/** Options for {@link postOutboundContactlistClear}. */
export interface postOutboundContactlistClearOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundContactlistClear calls the POST /api/v2/outbound/contactlists/{contactListId}/clear endpoint. Deletes all contacts out of a list. All outstanding recalls or rule-scheduled callbacks for non-preview campaigns configured with the contactlist will be cancelled.
 */
export declare function postOutboundContactlistClear(
  client: GenesysPKCEClient,
  contactListId: string,
  options?: postOutboundContactlistClearOptions
): Promise<void>;

/** Options for {@link postOutboundContactlistContacts}. */
export interface postOutboundContactlistContactsOptions {
  /**
   * Contact priority. True means the contact(s) will be dialed next; false means the contact will go to the end of the contact queue.
   */
  priority?: boolean;
  /**
   * Clear system data. True means the system columns (attempts, callable status, etc) stored on the contact will be cleared if the contact already exists; false means they won't.
   */
  clearSystemData?: boolean;
  /**
   * Do not queue. True means that updated contacts will not have their positions in the queue altered, so contacts that have already been dialed will not be redialed. For new contacts, this parameter has no effect; False means that updated contacts will be re-queued, according to the 'priority' parameter.
   */
  doNotQueue?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundContactlistContacts calls the POST /api/v2/outbound/contactlists/{contactListId}/contacts endpoint. Add contacts to a contact list.
 */
export declare function postOutboundContactlistContacts(
  client: GenesysPKCEClient,
  contactListId: string,
  body: WritableDialerContact[],
  options?: postOutboundContactlistContactsOptions
): Promise<DialerContact[]>;

/** Options for {@link postOutboundContactlistContactsBulk}. */
export interface postOutboundContactlistContactsBulkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundContactlistContactsBulk calls the POST /api/v2/outbound/contactlists/{contactListId}/contacts/bulk endpoint. Get contacts from a contact list.
 */
export declare function postOutboundContactlistContactsBulk(
  client: GenesysPKCEClient,
  contactListId: string,
  body: string[],
  options?: postOutboundContactlistContactsBulkOptions
): Promise<DialerContact[]>;

/** Options for {@link postOutboundContactlistContactsBulkRemove}. */
export interface postOutboundContactlistContactsBulkRemoveOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundContactlistContactsBulkRemove calls the POST /api/v2/outbound/contactlists/{contactListId}/contacts/bulk/remove endpoint. Start an async job to delete contacts using a filter.
 */
export declare function postOutboundContactlistContactsBulkRemove(
  client: GenesysPKCEClient,
  contactListId: string,
  body: ContactBulkSearchParameters,
  options?: postOutboundContactlistContactsBulkRemoveOptions
): Promise<ContactsBulkOperationJob>;

/** Options for {@link postOutboundContactlistContactsBulkUpdate}. */
export interface postOutboundContactlistContactsBulkUpdateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundContactlistContactsBulkUpdate calls the POST /api/v2/outbound/contactlists/{contactListId}/contacts/bulk/update endpoint. Start an async job to bulk edit contacts.
 */
export declare function postOutboundContactlistContactsBulkUpdate(
  client: GenesysPKCEClient,
  contactListId: string,
  body: ContactBulkEditRequest,
  options?: postOutboundContactlistContactsBulkUpdateOptions
): Promise<ContactsBulkOperationJob>;

/** Options for {@link postOutboundContactlistContactsSearch}. */
export interface postOutboundContactlistContactsSearchOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundContactlistContactsSearch calls the POST /api/v2/outbound/contactlists/{contactListId}/contacts/search endpoint. Query contacts from a contact list.
 */
export declare function postOutboundContactlistContactsSearch(
  client: GenesysPKCEClient,
  contactListId: string,
  body: ContactListingRequest,
  options?: postOutboundContactlistContactsSearchOptions
): Promise<ContactListingResponse>;

/** Options for {@link postOutboundContactlistContactsSearchCounts}. */
export interface postOutboundContactlistContactsSearchCountsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundContactlistContactsSearchCounts calls the POST /api/v2/outbound/contactlists/{contactListId}/contacts/search/counts endpoint. Count contacts from a contact list matching filter criteria.
 */
export declare function postOutboundContactlistContactsSearchCounts(
  client: GenesysPKCEClient,
  contactListId: string,
  body: ContactSearchCountRequest,
  options?: postOutboundContactlistContactsSearchCountsOptions
): Promise<ContactSearchCountResponse>;

/** Options for {@link postOutboundContactlistExport}. */
export interface postOutboundContactlistExportOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundContactlistExport calls the POST /api/v2/outbound/contactlists/{contactListId}/export endpoint. Initiate the export of a contact list.
 * 
 * Returns 200 if received OK.
 */
export declare function postOutboundContactlistExport(
  client: GenesysPKCEClient,
  contactListId: string,
  body: ContactsExportRequest,
  options?: postOutboundContactlistExportOptions
): Promise<DomainEntityRef>;

/** Options for {@link postOutboundContactlistfilters}. */
export interface postOutboundContactlistfiltersOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundContactlistfilters calls the POST /api/v2/outbound/contactlistfilters endpoint. Create Contact List Filter
 */
export declare function postOutboundContactlistfilters(
  client: GenesysPKCEClient,
  body: ContactListFilter,
  options?: postOutboundContactlistfiltersOptions
): Promise<ContactListFilter>;

/** Options for {@link postOutboundContactlistfiltersBulkRetrieve}. */
export interface postOutboundContactlistfiltersBulkRetrieveOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundContactlistfiltersBulkRetrieve calls the POST /api/v2/outbound/contactlistfilters/bulk/retrieve endpoint. Retrieve multiple contact list filters
 */
export declare function postOutboundContactlistfiltersBulkRetrieve(
  client: GenesysPKCEClient,
  body: ContactListFilterBulkRetrieveBody,
  options?: postOutboundContactlistfiltersBulkRetrieveOptions
): Promise<ContactListFilterEntityListing>;

/** Options for {@link postOutboundContactlistfiltersPreview}. */
export interface postOutboundContactlistfiltersPreviewOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundContactlistfiltersPreview calls the POST /api/v2/outbound/contactlistfilters/preview endpoint. Get a preview of the output of a contact list filter
 */
export declare function postOutboundContactlistfiltersPreview(
  client: GenesysPKCEClient,
  body: ContactListFilter,
  options?: postOutboundContactlistfiltersPreviewOptions
): Promise<FilterPreviewResponse>;

/** Options for {@link postOutboundContactlists}. */
export interface postOutboundContactlistsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundContactlists calls the POST /api/v2/outbound/contactlists endpoint. Create a contact List.
 */
export declare function postOutboundContactlists(
  client: GenesysPKCEClient,
  body: ContactList,
  options?: postOutboundContactlistsOptions
): Promise<ContactList>;

/** Options for {@link postOutboundContactlistsBulkUpdate}. */
export interface postOutboundContactlistsBulkUpdateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundContactlistsBulkUpdate calls the POST /api/v2/outbound/contactlists/bulk/update endpoint. Bulk update contact lists.
 * 
 * A maximum of 100 contact lists can be updated per request.
 */
export declare function postOutboundContactlistsBulkUpdate(
  client: GenesysPKCEClient,
  body: ContactListsBulkEditRequest,
  options?: postOutboundContactlistsBulkUpdateOptions
): Promise<ContactListsBulkEditResponse>;

/** Options for {@link postOutboundContactlistsUploads}. */
export interface postOutboundContactlistsUploadsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundContactlistsUploads calls the POST /api/v2/outbound/contactlists/uploads endpoint. Generate presigned upload URL for contact list.
 */
export declare function postOutboundContactlistsUploads(
  client: GenesysPKCEClient,
  body: ContactListUploadUrlRequest,
  options?: postOutboundContactlistsUploadsOptions
): Promise<UploadUrlResponse>;

/** Options for {@link postOutboundContactlisttemplates}. */
export interface postOutboundContactlisttemplatesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundContactlisttemplates calls the POST /api/v2/outbound/contactlisttemplates endpoint. Create Contact List Template
 */
export declare function postOutboundContactlisttemplates(
  client: GenesysPKCEClient,
  body: ContactListTemplate,
  options?: postOutboundContactlisttemplatesOptions
): Promise<ContactListTemplate>;

/** Options for {@link postOutboundContactlisttemplatesBulkAdd}. */
export interface postOutboundContactlisttemplatesBulkAddOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundContactlisttemplatesBulkAdd calls the POST /api/v2/outbound/contactlisttemplates/bulk/add endpoint. Add multiple contact list templates
 */
export declare function postOutboundContactlisttemplatesBulkAdd(
  client: GenesysPKCEClient,
  body: ContactListTemplate[],
  options?: postOutboundContactlisttemplatesBulkAddOptions
): Promise<ContactListTemplateEntityListing>;

/** Options for {@link postOutboundContactlisttemplatesBulkRetrieve}. */
export interface postOutboundContactlisttemplatesBulkRetrieveOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundContactlisttemplatesBulkRetrieve calls the POST /api/v2/outbound/contactlisttemplates/bulk/retrieve endpoint. Get multiple contact list templates
 */
export declare function postOutboundContactlisttemplatesBulkRetrieve(
  client: GenesysPKCEClient,
  body: ContactListTemplateBulkRetrieveBody,
  options?: postOutboundContactlisttemplatesBulkRetrieveOptions
): Promise<ContactListTemplateEntityListing>;

/** Options for {@link postOutboundConversationDnc}. */
export interface postOutboundConversationDncOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundConversationDnc calls the POST /api/v2/outbound/conversations/{conversationId}/dnc endpoint. Add phone numbers to a Dialer DNC list.
 */
export declare function postOutboundConversationDnc(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: postOutboundConversationDncOptions
): Promise<void>;

/** Options for {@link postOutboundDiagnosticsCampaignsCurrentstateBulk}. */
export interface postOutboundDiagnosticsCampaignsCurrentstateBulkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundDiagnosticsCampaignsCurrentstateBulk calls the POST /api/v2/outbound/diagnostics/campaigns/currentstate/bulk endpoint. Get current state for multiple campaigns
 */
export declare function postOutboundDiagnosticsCampaignsCurrentstateBulk(
  client: GenesysPKCEClient,
  body: CampaignDiagnosticCurrentStateBulkRetrieveBody,
  options?: postOutboundDiagnosticsCampaignsCurrentstateBulkOptions
): Promise<CampaignDiagnosticCurrentStateEntityListing>;

/** Options for {@link postOutboundDigitalrulesets}. */
export interface postOutboundDigitalrulesetsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundDigitalrulesets calls the POST /api/v2/outbound/digitalrulesets endpoint. Create an Outbound Digital Rule Set
 */
export declare function postOutboundDigitalrulesets(
  client: GenesysPKCEClient,
  body: DigitalRuleSet,
  options?: postOutboundDigitalrulesetsOptions
): Promise<DigitalRuleSet>;

/** Options for {@link postOutboundDnclistEmailaddresses}. */
export interface postOutboundDnclistEmailaddressesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundDnclistEmailaddresses calls the POST /api/v2/outbound/dnclists/{dncListId}/emailaddresses endpoint. Add email addresses to a DNC list.
 * 
 * Only Internal DNC lists may be appended to
 */
export declare function postOutboundDnclistEmailaddresses(
  client: GenesysPKCEClient,
  dncListId: string,
  body: string[],
  options?: postOutboundDnclistEmailaddressesOptions
): Promise<void>;

/** Options for {@link postOutboundDnclistExport}. */
export interface postOutboundDnclistExportOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundDnclistExport calls the POST /api/v2/outbound/dnclists/{dncListId}/export endpoint. Initiate the export of a dnc list.
 * 
 * Returns 200 if received OK.
 */
export declare function postOutboundDnclistExport(
  client: GenesysPKCEClient,
  dncListId: string,
  options?: postOutboundDnclistExportOptions
): Promise<DomainEntityRef>;

/** Options for {@link postOutboundDnclistPhonenumbers}. */
export interface postOutboundDnclistPhonenumbersOptions {
  /**
   * Expiration date for DNC phone numbers in yyyy-MM-ddTHH:mmZ format
   */
  expirationDateTime?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundDnclistPhonenumbers calls the POST /api/v2/outbound/dnclists/{dncListId}/phonenumbers endpoint. Add phone numbers to a DNC list.
 * 
 * Only Internal DNC lists may be appended to
 */
export declare function postOutboundDnclistPhonenumbers(
  client: GenesysPKCEClient,
  dncListId: string,
  body: string[],
  options?: postOutboundDnclistPhonenumbersOptions
): Promise<void>;

/** Options for {@link postOutboundDnclists}. */
export interface postOutboundDnclistsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundDnclists calls the POST /api/v2/outbound/dnclists endpoint. Create dialer DNC list
 */
export declare function postOutboundDnclists(
  client: GenesysPKCEClient,
  body: DncListCreate,
  options?: postOutboundDnclistsOptions
): Promise<DncList>;

/** Options for {@link postOutboundDnclistsUploads}. */
export interface postOutboundDnclistsUploadsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundDnclistsUploads calls the POST /api/v2/outbound/dnclists/uploads endpoint. Generate presigned upload URL for dnc list.
 */
export declare function postOutboundDnclistsUploads(
  client: GenesysPKCEClient,
  body: DNCListUploadUrlRequest,
  options?: postOutboundDnclistsUploadsOptions
): Promise<UploadUrlResponse>;

/** Options for {@link postOutboundFilespecificationtemplates}. */
export interface postOutboundFilespecificationtemplatesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundFilespecificationtemplates calls the POST /api/v2/outbound/filespecificationtemplates endpoint. Create File Specification Template
 */
export declare function postOutboundFilespecificationtemplates(
  client: GenesysPKCEClient,
  body: FileSpecificationTemplate,
  options?: postOutboundFilespecificationtemplatesOptions
): Promise<FileSpecificationTemplate>;

/** Options for {@link postOutboundImporttemplates}. */
export interface postOutboundImporttemplatesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundImporttemplates calls the POST /api/v2/outbound/importtemplates endpoint. Create Import Template
 */
export declare function postOutboundImporttemplates(
  client: GenesysPKCEClient,
  body: ImportTemplate,
  options?: postOutboundImporttemplatesOptions
): Promise<ImportTemplate>;

/** Options for {@link postOutboundImporttemplatesBulkAdd}. */
export interface postOutboundImporttemplatesBulkAddOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundImporttemplatesBulkAdd calls the POST /api/v2/outbound/importtemplates/bulk/add endpoint. Add multiple import templates
 */
export declare function postOutboundImporttemplatesBulkAdd(
  client: GenesysPKCEClient,
  body: ImportTemplate[],
  options?: postOutboundImporttemplatesBulkAddOptions
): Promise<ImportTemplateEntityListing>;

/** Options for {@link postOutboundMessagingcampaignStart}. */
export interface postOutboundMessagingcampaignStartOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundMessagingcampaignStart calls the POST /api/v2/outbound/messagingcampaigns/{messagingCampaignId}/start endpoint. Start the campaign
 * 
 * Documented permissions are applicable based on campaign type.
 */
export declare function postOutboundMessagingcampaignStart(
  client: GenesysPKCEClient,
  messagingCampaignId: string,
  options?: postOutboundMessagingcampaignStartOptions
): Promise<void>;

/** Options for {@link postOutboundMessagingcampaignStop}. */
export interface postOutboundMessagingcampaignStopOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundMessagingcampaignStop calls the POST /api/v2/outbound/messagingcampaigns/{messagingCampaignId}/stop endpoint. Stop the campaign
 * 
 * Documented permissions are applicable based on campaign type.
 */
export declare function postOutboundMessagingcampaignStop(
  client: GenesysPKCEClient,
  messagingCampaignId: string,
  options?: postOutboundMessagingcampaignStopOptions
): Promise<void>;

/** Options for {@link postOutboundMessagingcampaigns}. */
export interface postOutboundMessagingcampaignsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundMessagingcampaigns calls the POST /api/v2/outbound/messagingcampaigns endpoint. Create a Messaging Campaign
 */
export declare function postOutboundMessagingcampaigns(
  client: GenesysPKCEClient,
  body: MessagingCampaign,
  options?: postOutboundMessagingcampaignsOptions
): Promise<MessagingCampaign>;

/** Options for {@link postOutboundMessagingcampaignsProgress}. */
export interface postOutboundMessagingcampaignsProgressOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundMessagingcampaignsProgress calls the POST /api/v2/outbound/messagingcampaigns/progress endpoint. Get progress for a list of messaging campaigns
 */
export declare function postOutboundMessagingcampaignsProgress(
  client: GenesysPKCEClient,
  body: string[],
  options?: postOutboundMessagingcampaignsProgressOptions
): Promise<CampaignProgress[]>;

/** Options for {@link postOutboundRulesets}. */
export interface postOutboundRulesetsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundRulesets calls the POST /api/v2/outbound/rulesets endpoint. Create a Rule Set.
 */
export declare function postOutboundRulesets(
  client: GenesysPKCEClient,
  body: RuleSet,
  options?: postOutboundRulesetsOptions
): Promise<RuleSet>;

/** Options for {@link postOutboundSequences}. */
export interface postOutboundSequencesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOutboundSequences calls the POST /api/v2/outbound/sequences endpoint. Create a new campaign sequence.
 */
export declare function postOutboundSequences(
  client: GenesysPKCEClient,
  body: CampaignSequence,
  options?: postOutboundSequencesOptions
): Promise<CampaignSequence>;

/** Options for {@link putOutboundAttemptlimit}. */
export interface putOutboundAttemptlimitOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOutboundAttemptlimit calls the PUT /api/v2/outbound/attemptlimits/{attemptLimitsId} endpoint. Update attempt limits
 */
export declare function putOutboundAttemptlimit(
  client: GenesysPKCEClient,
  attemptLimitsId: string,
  body: AttemptLimits,
  options?: putOutboundAttemptlimitOptions
): Promise<AttemptLimits>;

/** Options for {@link putOutboundCallabletimeset}. */
export interface putOutboundCallabletimesetOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOutboundCallabletimeset calls the PUT /api/v2/outbound/callabletimesets/{callableTimeSetId} endpoint. Update callable time set
 */
export declare function putOutboundCallabletimeset(
  client: GenesysPKCEClient,
  callableTimeSetId: string,
  body: CallableTimeSet,
  options?: putOutboundCallabletimesetOptions
): Promise<CallableTimeSet>;

/** Options for {@link putOutboundCallanalysisresponseset}. */
export interface putOutboundCallanalysisresponsesetOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOutboundCallanalysisresponseset calls the PUT /api/v2/outbound/callanalysisresponsesets/{callAnalysisSetId} endpoint. Update a dialer call analysis response set.
 */
export declare function putOutboundCallanalysisresponseset(
  client: GenesysPKCEClient,
  callAnalysisSetId: string,
  body: ResponseSet,
  options?: putOutboundCallanalysisresponsesetOptions
): Promise<ResponseSet>;

/** Options for {@link putOutboundCampaign}. */
export interface putOutboundCampaignOptions {
  /**
   * Use maxCallsPerAgent with decimal precision
   * Allowed values: true, false
   */
  useMaxCallsPerAgentDecimal?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOutboundCampaign calls the PUT /api/v2/outbound/campaigns/{campaignId} endpoint. Update a campaign.
 */
export declare function putOutboundCampaign(
  client: GenesysPKCEClient,
  campaignId: string,
  body: Campaign,
  options?: putOutboundCampaignOptions
): Promise<Campaign>;

/** Options for {@link putOutboundCampaignAgent}. */
export interface putOutboundCampaignAgentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOutboundCampaignAgent calls the PUT /api/v2/outbound/campaigns/{campaignId}/agents/{userId} endpoint. Send notification that an agent's state changed
 * 
 * New agent state.
 */
export declare function putOutboundCampaignAgent(
  client: GenesysPKCEClient,
  campaignId: string,
  userId: string,
  body: Agent,
  options?: putOutboundCampaignAgentOptions
): Promise<string>;

/** Options for {@link putOutboundCampaignrule}. */
export interface putOutboundCampaignruleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOutboundCampaignrule calls the PUT /api/v2/outbound/campaignrules/{campaignRuleId} endpoint. Update Campaign Rule
 */
export declare function putOutboundCampaignrule(
  client: GenesysPKCEClient,
  campaignRuleId: string,
  body: CampaignRule,
  options?: putOutboundCampaignruleOptions
): Promise<CampaignRule>;

/** Options for {@link putOutboundContactlist}. */
export interface putOutboundContactlistOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOutboundContactlist calls the PUT /api/v2/outbound/contactlists/{contactListId} endpoint. Update a contact list.
 */
export declare function putOutboundContactlist(
  client: GenesysPKCEClient,
  contactListId: string,
  body: ContactList,
  options?: putOutboundContactlistOptions
): Promise<ContactList>;

/** Options for {@link putOutboundContactlistContact}. */
export interface putOutboundContactlistContactOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOutboundContactlistContact calls the PUT /api/v2/outbound/contactlists/{contactListId}/contacts/{contactId} endpoint. Update a contact.
 */
export declare function putOutboundContactlistContact(
  client: GenesysPKCEClient,
  contactListId: string,
  contactId: string,
  body: DialerContact,
  options?: putOutboundContactlistContactOptions
): Promise<DialerContact>;

/** Options for {@link putOutboundContactlistfilter}. */
export interface putOutboundContactlistfilterOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOutboundContactlistfilter calls the PUT /api/v2/outbound/contactlistfilters/{contactListFilterId} endpoint. Update Contact List Filter
 */
export declare function putOutboundContactlistfilter(
  client: GenesysPKCEClient,
  contactListFilterId: string,
  body: ContactListFilter,
  options?: putOutboundContactlistfilterOptions
): Promise<ContactListFilter>;

/** Options for {@link putOutboundContactlisttemplate}. */
export interface putOutboundContactlisttemplateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOutboundContactlisttemplate calls the PUT /api/v2/outbound/contactlisttemplates/{contactListTemplateId} endpoint. Update a contact list template.
 */
export declare function putOutboundContactlisttemplate(
  client: GenesysPKCEClient,
  contactListTemplateId: string,
  body: ContactListTemplate,
  options?: putOutboundContactlisttemplateOptions
): Promise<ContactListTemplate>;

/** Options for {@link putOutboundDigitalruleset}. */
export interface putOutboundDigitalrulesetOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOutboundDigitalruleset calls the PUT /api/v2/outbound/digitalrulesets/{digitalRuleSetId} endpoint. Update an Outbound Digital Rule Set
 */
export declare function putOutboundDigitalruleset(
  client: GenesysPKCEClient,
  digitalRuleSetId: string,
  body: DigitalRuleSet,
  options?: putOutboundDigitalrulesetOptions
): Promise<DigitalRuleSet>;

/** Options for {@link putOutboundDnclist}. */
export interface putOutboundDnclistOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOutboundDnclist calls the PUT /api/v2/outbound/dnclists/{dncListId} endpoint. Update dialer DNC list
 */
export declare function putOutboundDnclist(
  client: GenesysPKCEClient,
  dncListId: string,
  body: DncList,
  options?: putOutboundDnclistOptions
): Promise<DncList>;

/** Options for {@link putOutboundFilespecificationtemplate}. */
export interface putOutboundFilespecificationtemplateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOutboundFilespecificationtemplate calls the PUT /api/v2/outbound/filespecificationtemplates/{fileSpecificationTemplateId} endpoint. Update File Specification Template
 */
export declare function putOutboundFilespecificationtemplate(
  client: GenesysPKCEClient,
  fileSpecificationTemplateId: string,
  body: FileSpecificationTemplate,
  options?: putOutboundFilespecificationtemplateOptions
): Promise<FileSpecificationTemplate>;

/** Options for {@link putOutboundImporttemplate}. */
export interface putOutboundImporttemplateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOutboundImporttemplate calls the PUT /api/v2/outbound/importtemplates/{importTemplateId} endpoint. Update Import Template
 */
export declare function putOutboundImporttemplate(
  client: GenesysPKCEClient,
  importTemplateId: string,
  body: ImportTemplate,
  options?: putOutboundImporttemplateOptions
): Promise<ImportTemplate>;

/** Options for {@link putOutboundMessagingcampaign}. */
export interface putOutboundMessagingcampaignOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOutboundMessagingcampaign calls the PUT /api/v2/outbound/messagingcampaigns/{messagingCampaignId} endpoint. Update an Outbound Messaging Campaign
 */
export declare function putOutboundMessagingcampaign(
  client: GenesysPKCEClient,
  messagingCampaignId: string,
  body: MessagingCampaign,
  options?: putOutboundMessagingcampaignOptions
): Promise<MessagingCampaign>;

/** Options for {@link putOutboundRuleset}. */
export interface putOutboundRulesetOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOutboundRuleset calls the PUT /api/v2/outbound/rulesets/{ruleSetId} endpoint. Update a Rule Set.
 */
export declare function putOutboundRuleset(
  client: GenesysPKCEClient,
  ruleSetId: string,
  body: RuleSet,
  options?: putOutboundRulesetOptions
): Promise<RuleSet>;

/** Options for {@link putOutboundSchedulesCampaign}. */
export interface putOutboundSchedulesCampaignOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOutboundSchedulesCampaign calls the PUT /api/v2/outbound/schedules/campaigns/{campaignId} endpoint. Update a new campaign schedule.
 */
export declare function putOutboundSchedulesCampaign(
  client: GenesysPKCEClient,
  campaignId: string,
  body: CampaignSchedule,
  options?: putOutboundSchedulesCampaignOptions
): Promise<CampaignSchedule>;

/** Options for {@link putOutboundSchedulesEmailcampaign}. */
export interface putOutboundSchedulesEmailcampaignOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOutboundSchedulesEmailcampaign calls the PUT /api/v2/outbound/schedules/emailcampaigns/{emailCampaignId} endpoint. Update an email campaign schedule.
 */
export declare function putOutboundSchedulesEmailcampaign(
  client: GenesysPKCEClient,
  emailCampaignId: string,
  body: EmailCampaignSchedule,
  options?: putOutboundSchedulesEmailcampaignOptions
): Promise<EmailCampaignSchedule>;

/** Options for {@link putOutboundSchedulesMessagingcampaign}. */
export interface putOutboundSchedulesMessagingcampaignOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOutboundSchedulesMessagingcampaign calls the PUT /api/v2/outbound/schedules/messagingcampaigns/{messagingCampaignId} endpoint. Update a new messaging campaign schedule.
 */
export declare function putOutboundSchedulesMessagingcampaign(
  client: GenesysPKCEClient,
  messagingCampaignId: string,
  body: MessagingCampaignSchedule,
  options?: putOutboundSchedulesMessagingcampaignOptions
): Promise<MessagingCampaignSchedule>;

/** Options for {@link putOutboundSchedulesSequence}. */
export interface putOutboundSchedulesSequenceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOutboundSchedulesSequence calls the PUT /api/v2/outbound/schedules/sequences/{sequenceId} endpoint. Update a new sequence schedule.
 */
export declare function putOutboundSchedulesSequence(
  client: GenesysPKCEClient,
  sequenceId: string,
  body: SequenceSchedule,
  options?: putOutboundSchedulesSequenceOptions
): Promise<SequenceSchedule>;

/** Options for {@link putOutboundSchedulesWhatsappcampaign}. */
export interface putOutboundSchedulesWhatsappcampaignOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOutboundSchedulesWhatsappcampaign calls the PUT /api/v2/outbound/schedules/whatsappcampaigns/{whatsAppCampaignId} endpoint. Update a WhatsApp campaign schedule.
 */
export declare function putOutboundSchedulesWhatsappcampaign(
  client: GenesysPKCEClient,
  whatsAppCampaignId: string,
  body: WhatsAppCampaignSchedule,
  options?: putOutboundSchedulesWhatsappcampaignOptions
): Promise<WhatsAppCampaignSchedule>;

/** Options for {@link putOutboundSequence}. */
export interface putOutboundSequenceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOutboundSequence calls the PUT /api/v2/outbound/sequences/{sequenceId} endpoint. Update a new campaign sequence.
 */
export declare function putOutboundSequence(
  client: GenesysPKCEClient,
  sequenceId: string,
  body: CampaignSequence,
  options?: putOutboundSequenceOptions
): Promise<CampaignSequence>;

/** Options for {@link putOutboundWrapupcodemappings}. */
export interface putOutboundWrapupcodemappingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOutboundWrapupcodemappings calls the PUT /api/v2/outbound/wrapupcodemappings endpoint. Update the Dialer wrap up code mapping.
 */
export declare function putOutboundWrapupcodemappings(
  client: GenesysPKCEClient,
  body: WrapUpCodeMapping,
  options?: putOutboundWrapupcodemappingsOptions
): Promise<WrapUpCodeMapping>;

