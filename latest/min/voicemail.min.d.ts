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

export interface Call {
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

export interface Callback {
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

export interface Conversation {
  /**
   * The address of the conversation as seen from an external participant. For phone calls this will be the DNIS for inbound calls and the ANI for outbound calls. For other media types this will be the address of the destination participant for inbound and the address of the initiating participant for outbound.
   */
  address?: string;
  /**
   * A list of conversations to merge into this conversation to create a conference. This field is null except when being used to create a conference.
   */
  conversationIds?: string[];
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
  /**
   * If this is a conference conversation, then this field indicates the maximum number of participants allowed to participant in the conference.
   */
  maxParticipants?: number;
  name?: string;
  /**
   * The list of all participants in the conversation.
   */
  participants: Participant[];
  /**
   * The list of the most recent 20 transfer commands applied to this conversation.
   */
  recentTransfers?: TransferResponse[];
  /**
   * On update, 'paused' initiates a secure pause, 'active' resumes any paused recordings; otherwise indicates state of conversation recording.
   * Allowed values: ACTIVE, PAUSED, NONE
   */
  recordingState?: "ACTIVE" | "PAUSED" | "NONE";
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
   * On update, 'disconnected' will disconnect the conversation. No other values are valid. When reading conversations, this field will never have a value present.
   * Allowed values: alerting, dialing, contacting, offering, connected, disconnected, terminated, converting, uploading, transmitting, parked, none
   */
  state?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "converting" | "uploading" | "transmitting" | "parked" | "none";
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

/**
 * Used to copy a VoicemailMessage to either a User or a Group
 */
export interface CopyVoicemailMessage {
  /**
   * The id of the Group to copy the VoicemailMessage to
   */
  groupId?: string;
  /**
   * The id of the User to copy the VoicemailMessage to
   */
  userId?: string;
  /**
   * The id of the VoicemailMessage to copy
   */
  voicemailMessageId: string;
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

export interface ExpansionCriterium {
  threshold?: number;
  /**
   * Allowed values: TIMEOUT_SECONDS
   */
  type?: "TIMEOUT_SECONDS";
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

export interface GroupEmailPolicy {
  emailGroup?: boolean;
  emailMembers?: boolean;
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

export interface OAuthLastTokenIssued {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateIssued?: string;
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

export interface PINConfiguration {
  maximumLength?: number;
  minimumLength?: number;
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

export interface PagelessDomainEntityListingEvaluationVersion {
  entities?: EvaluationVersion[];
  selfUri?: string;
  total?: number;
}

export interface Participant {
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
  callbacks?: Callback[];
  calls?: Call[];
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

export interface PhoneNumberColumn {
  callableTimeColumnName?: string;
  columnName?: string;
  type?: string;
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

export interface TransferDestination {
  /**
   * The destination address if the command destination is an endpoint.
   */
  address?: string;
  /**
   * The id of the user if the command destination is a user.
   */
  userId?: string;
}

export interface TransferInitiator {
  /**
   * The id of the user who initiated the command if it was initiated by a user.
   */
  userId?: string;
}

export interface TransferResponse {
  /**
   * The date/time that this command was issued. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateIssued?: string;
  /**
   * The destination of the command.
   */
  destination?: TransferDestination;
  /**
   * The id of the command.
   */
  id?: string;
  /**
   * The initiator of the command.
   */
  initiator?: TransferInitiator;
  /**
   * The user or entity that modified the command.
   */
  modifiedBy?: TransferResponseModifiedBy;
  /**
   * The state of the command.
   * Allowed values: Pending, Active, Complete, Canceled, Failed, Timeout, Unknown
   */
  state?: "Pending" | "Active" | "Complete" | "Canceled" | "Failed" | "Timeout" | "Unknown";
  /**
   * The type of transfer to perform.
   * Allowed values: Attended, Unattended
   */
  transferType?: "Attended" | "Unattended";
}

export interface TransferResponseModifiedBy {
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

export interface VoicemailCopyRecord {
  /**
   * The date when the voicemail was copied. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  date?: string;
  /**
   * The group that the voicemail message was copied to/from
   * @readonly
   */
  group?: Group;
  /**
   * The user that the voicemail message was copied to/from
   * @readonly
   */
  user?: User;
}

export interface VoicemailGroupPolicy {
  /**
   * Removes any PII from group emails. This is overridden by the analogous organization configuration value. This is always true if HIPAA is enabled or unknown for an organization.
   */
  disableEmailPii?: boolean;
  /**
   * The email policy for the group
   */
  emailPolicy?: GroupEmailPolicy;
  /**
   * Whether voicemail is enabled for the group
   */
  enabled?: boolean;
  /**
   * The group associated with the policy
   * @readonly
   */
  group?: Group;
  /**
   * Specifies if the members in this group should be contacted randomly, in a specific order, or by round-robin.
   * Allowed values: RANDOM, ROUND_ROBIN, SEQUENTIAL
   */
  groupAlertType?: "RANDOM" | "ROUND_ROBIN" | "SEQUENTIAL";
  /**
   * Whether to include the voicemail transcription in a group notification email
   */
  includeEmailTranscriptions?: boolean;
  /**
   * Whether the group phone number should be included in users' caller id lists
   */
  includeGroupNumberInUserCallerIdLists?: boolean;
  /**
   * The prompt to use when connecting a user to a Group Ring call
   */
  interactiveResponsePromptId?: string;
  /**
   * Whether user should be prompted with a confirmation prompt when connecting to a Group Ring call
   */
  interactiveResponseRequired?: boolean;
  /**
   * The language preference for the group.  Used for group voicemail transcription
   */
  languagePreference?: string;
  name?: string;
  /**
   * A fallback group to contact when all of the members in this group did not answer the call.
   */
  overflowGroupId?: string;
  /**
   * How many seconds to ring before rotating to the next member in the group
   */
  rotateCallsSecs?: number;
  /**
   * Whether email notifications are sent to group members when a new voicemail is received
   */
  sendEmailNotifications?: boolean;
  /**
   * How many rotations to go through
   */
  stopRingingAfterRotations?: number;
}

export interface VoicemailMailboxInfo {
  /**
   * The date of the oldest voicemail message. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  createdDate?: string;
  /**
   * The total number of voicemail messages marked as deleted
   * @readonly
   */
  deletedCount?: number;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The date of the most recent voicemail message. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  modifiedDate?: string;
  /**
   * The date of the most recent read voicemail message. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  newestReadDate?: string;
  /**
   * The date of the most recent unread voicemail message. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  newestUnreadDate?: string;
  /**
   * The date of the most oldest read voicemail message. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  oldestReadDate?: string;
  /**
   * The date of the most oldest unread voicemail message. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  oldestUnreadDate?: string;
  /**
   * The owner type of the voicemail mailbox
   * Allowed values: User, Group, Queue
   * @readonly
   */
  ownerType?: "User" | "Group" | "Queue";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The total number of voicemail messages
   * @readonly
   */
  totalCount?: number;
  /**
   * The total number of voicemail messages marked as unread
   * @readonly
   */
  unreadCount?: number;
  /**
   * The total number of bytes for all voicemail message audio recordings
   * @readonly
   */
  usageSizeBytes?: number;
}

export interface VoicemailMediaInfo {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  mediaFileUri?: string;
  mediaImageUri?: string;
  waveformData?: number[];
}

export interface VoicemailMessage {
  /**
   * The voicemail message's audio recording duration in seconds
   * @readonly
   */
  audioRecordingDurationSeconds?: number;
  /**
   * The voicemail message's audio recording size in bytes
   * @readonly
   */
  audioRecordingSizeBytes?: number;
  /**
   * The caller address
   * @readonly
   */
  callerAddress?: string;
  /**
   * Optionally the name of the caller that left the voicemail message if the caller was a known user
   * @readonly
   */
  callerName?: string;
  /**
   * Optionally the user that left the voicemail message if the caller was a known user
   * @readonly
   */
  callerUser?: User;
  /**
   * The conversation that the voicemail message is associated with
   * @readonly
   */
  conversation?: Conversation;
  /**
   * Represents where this voicemail message was copied from
   * @readonly
   */
  copiedFrom?: VoicemailCopyRecord;
  /**
   * Represents where this voicemail has been copied to
   * @readonly
   */
  copiedTo?: VoicemailCopyRecord[];
  /**
   * The date the voicemail message was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  createdDate?: string;
  /**
   * The retention policy for this voicemail when deleted is set to true
   */
  deleteRetentionPolicy?: VoicemailRetentionPolicy;
  /**
   * Whether the voicemail message has been marked as deleted
   */
  deleted?: boolean;
  /**
   * The date the voicemail message deleted property was set to true. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  deletedDate?: string;
  /**
   * The group that the voicemail message belongs to or null which means the voicemail message belongs to a user or queue
   * @readonly
   */
  group?: Group;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The date the voicemail message was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  modifiedDate?: string;
  /**
   * An optional note
   */
  note?: string;
  /**
   * The queue that the voicemail message belongs to or null which means the voicemail message belongs to a user or group
   * @readonly
   */
  queue?: Queue;
  /**
   * Whether the voicemail message is marked as read
   */
  read?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The transcription of the voicemail's audio
   * @readonly
   */
  transcription?: string;
  /**
   * The user that the voicemail message belongs to or null which means the voicemail message belongs to a group or queue
   * @readonly
   */
  user?: User;
}

export interface VoicemailMessageEntityListing {
  entities?: VoicemailMessage[];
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

export interface VoicemailOrganizationPolicy {
  /**
   * The organization's default number of seconds to ring a user's phone before a call is transferred to voicemail
   */
  alertTimeoutSeconds?: number;
  /**
   * Removes any PII from emails. This overrides any analogous group configuration value. This is always true if HIPAA is enabled or unknown for an organization.
   */
  disableEmailPii?: boolean;
  /**
   * Whether voicemail is enabled for this organization
   * @readonly
   */
  enabled?: boolean;
  /**
   * Whether to include the voicemail transcription in the notification email
   */
  includeEmailTranscriptions?: boolean;
  /**
   * Whether user should be prompted with a confirmation prompt when connecting to a Group Ring call
   */
  interactiveResponseRequired?: boolean;
  /**
   * Default value for the maximum length of time in seconds of a recorded voicemail
   */
  maximumRecordingTimeSeconds?: number;
  /**
   * The date the policy was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  modifiedDate?: string;
  /**
   * The configuration for user PINs to access their voicemail from a phone
   */
  pinConfiguration?: PINConfiguration;
  /**
   * If this is true, a PIN is required when accessing a user's voicemail from a phone.
   */
  pinRequired?: boolean;
  /**
   * Whether email notifications are sent for new voicemails in the organization. If false, new voicemail email notifications are not be sent for the organization overriding any user or group setting.
   */
  sendEmailNotifications?: boolean;
  /**
   * The extension for voicemail retrieval.  The default value is *86.
   */
  voicemailExtension?: string;
}

/**
 * Governs how the voicemail is retained
 */
export interface VoicemailRetentionPolicy {
  /**
   * If retentionPolicyType == RETAIN_WITH_TTL, then this value represents the number of days for the TTL
   */
  numberOfDays?: number;
  /**
   * The retention policy type
   * Allowed values: RETAIN_INDEFINITELY, RETAIN_WITH_TTL, IMMEDIATE_DELETE
   */
  voicemailRetentionPolicyType?: "RETAIN_INDEFINITELY" | "RETAIN_WITH_TTL" | "IMMEDIATE_DELETE";
}

export interface VoicemailSearchCriteria {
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
  group?: VoicemailSearchCriteria[];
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
   * Allowed values: EXACT, STARTS_WITH, CONTAINS, REGEX, TERM, TERMS, REQUIRED_FIELDS, MATCH_ALL, DATE_RANGE
   */
  type: "EXACT" | "STARTS_WITH" | "CONTAINS" | "REGEX" | "TERM" | "TERMS" | "REQUIRED_FIELDS" | "MATCH_ALL" | "DATE_RANGE";
  /**
   * A value for the search to match against
   */
  value?: string;
  /**
   * A list of values for the search to match against
   */
  values?: string[];
}

export interface VoicemailSearchRequest {
  /**
   * Provides more details about a specified resource
   */
  expand?: string[];
  /**
   * The page of resources you want to retrieve
   */
  pageNumber?: number;
  /**
   * The number of results per page
   */
  pageSize?: number;
  query?: VoicemailSearchCriteria[];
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

export interface VoicemailUserPolicy {
  /**
   * The number of seconds to ring the user's phone before a call is transfered to voicemail
   */
  alertTimeoutSeconds?: number;
  /**
   * Whether the user has voicemail enabled
   * @readonly
   */
  enabled?: boolean;
  /**
   * The date the policy was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  modifiedDate?: string;
  /**
   * The user's PIN to access their voicemail. This property is only used for updates and never provided otherwise to ensure security
   */
  pin?: string;
  /**
   * Whether email notifications are sent to the user when a new voicemail is received
   */
  sendEmailNotifications?: boolean;
}

export interface VoicemailsSearchResponse {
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
  results: VoicemailMessage[];
  /**
   * The total number of results found
   */
  total: number;
  /**
   * Resource types the search was performed against
   */
  types: string[];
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

/** Options for {@link deleteVoicemailMessage}. */
export interface deleteVoicemailMessageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteVoicemailMessage calls the DELETE /api/v2/voicemail/messages/{messageId} endpoint. Delete a voicemail message.
 * 
 * A user voicemail can only be deleted by its associated user. A group voicemail can only be deleted by a user that is a member of the group. A queue voicemail can only be deleted by a user with the acd voicemail delete permission.
 */
export declare function deleteVoicemailMessage(
  client: GenesysPKCEClient,
  messageId: string,
  options?: deleteVoicemailMessageOptions
): Promise<void>;

/** Options for {@link deleteVoicemailMessages}. */
export interface deleteVoicemailMessagesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteVoicemailMessages calls the DELETE /api/v2/voicemail/messages endpoint. Delete all voicemail messages
 */
export declare function deleteVoicemailMessages(
  client: GenesysPKCEClient,
  options?: deleteVoicemailMessagesOptions
): Promise<void>;

/** Options for {@link getVoicemailGroupMailbox}. */
export interface getVoicemailGroupMailboxOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getVoicemailGroupMailbox calls the GET /api/v2/voicemail/groups/{groupId}/mailbox endpoint. Get the group's mailbox information
 */
export declare function getVoicemailGroupMailbox(
  client: GenesysPKCEClient,
  groupId: string,
  options?: getVoicemailGroupMailboxOptions
): Promise<VoicemailMailboxInfo>;

/** Options for {@link getVoicemailGroupMessages}. */
export interface getVoicemailGroupMessagesOptions {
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
 * getVoicemailGroupMessages calls the GET /api/v2/voicemail/groups/{groupId}/messages endpoint. List voicemail messages
 */
export declare function getVoicemailGroupMessages(
  client: GenesysPKCEClient,
  groupId: string,
  options?: getVoicemailGroupMessagesOptions
): Promise<VoicemailMessageEntityListing>;

/**
 * getVoicemailGroupMessagesAllPages calls the GET /api/v2/voicemail/groups/{groupId}/messages endpoint for every page and returns all entities. List voicemail messages
 */
export declare function getVoicemailGroupMessagesAllPages(
  client: GenesysPKCEClient,
  groupId: string,
  options?: getVoicemailGroupMessagesOptions
): Promise<VoicemailMessage[]>;

/** Options for {@link getVoicemailGroupPolicy}. */
export interface getVoicemailGroupPolicyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getVoicemailGroupPolicy calls the GET /api/v2/voicemail/groups/{groupId}/policy endpoint. Get a group's voicemail policy
 */
export declare function getVoicemailGroupPolicy(
  client: GenesysPKCEClient,
  groupId: string,
  options?: getVoicemailGroupPolicyOptions
): Promise<VoicemailGroupPolicy>;

/** Options for {@link getVoicemailMailbox}. */
export interface getVoicemailMailboxOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getVoicemailMailbox calls the GET /api/v2/voicemail/mailbox endpoint. Get the current user's mailbox information
 */
export declare function getVoicemailMailbox(
  client: GenesysPKCEClient,
  options?: getVoicemailMailboxOptions
): Promise<VoicemailMailboxInfo>;

/** Options for {@link getVoicemailMeMailbox}. */
export interface getVoicemailMeMailboxOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getVoicemailMeMailbox calls the GET /api/v2/voicemail/me/mailbox endpoint. Get the current user's mailbox information
 */
export declare function getVoicemailMeMailbox(
  client: GenesysPKCEClient,
  options?: getVoicemailMeMailboxOptions
): Promise<VoicemailMailboxInfo>;

/** Options for {@link getVoicemailMeMessages}. */
export interface getVoicemailMeMessagesOptions {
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
 * getVoicemailMeMessages calls the GET /api/v2/voicemail/me/messages endpoint. List voicemail messages
 */
export declare function getVoicemailMeMessages(
  client: GenesysPKCEClient,
  options?: getVoicemailMeMessagesOptions
): Promise<VoicemailMessageEntityListing>;

/**
 * getVoicemailMeMessagesAllPages calls the GET /api/v2/voicemail/me/messages endpoint for every page and returns all entities. List voicemail messages
 */
export declare function getVoicemailMeMessagesAllPages(
  client: GenesysPKCEClient,
  options?: getVoicemailMeMessagesOptions
): Promise<VoicemailMessage[]>;

/** Options for {@link getVoicemailMePolicy}. */
export interface getVoicemailMePolicyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getVoicemailMePolicy calls the GET /api/v2/voicemail/me/policy endpoint. Get the current user's voicemail policy
 */
export declare function getVoicemailMePolicy(
  client: GenesysPKCEClient,
  options?: getVoicemailMePolicyOptions
): Promise<VoicemailUserPolicy>;

/** Options for {@link getVoicemailMessage}. */
export interface getVoicemailMessageOptions {
  /**
   * If the caller is a known user, which fields, if any, to expand
   * Allowed values: callerUser.routingStatus, callerUser.primaryPresence, callerUser.conversationSummary, callerUser.outOfOffice, callerUser.geolocation, conversations, transcription
   */
  expand?: ("callerUser.routingStatus" | "callerUser.primaryPresence" | "callerUser.conversationSummary" | "callerUser.outOfOffice" | "callerUser.geolocation" | "conversations" | "transcription")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getVoicemailMessage calls the GET /api/v2/voicemail/messages/{messageId} endpoint. Get a voicemail message
 */
export declare function getVoicemailMessage(
  client: GenesysPKCEClient,
  messageId: string,
  options?: getVoicemailMessageOptions
): Promise<VoicemailMessage>;

/** Options for {@link getVoicemailMessageMedia}. */
export interface getVoicemailMessageMediaOptions {
  /**
   * The desired media format.
   * Allowed values: WAV, WEBM, WAV_ULAW, OGG_VORBIS, OGG_OPUS, MP3, NONE
   * Default: WEBM
   */
  formatId?: "WAV" | "WEBM" | "WAV_ULAW" | "OGG_VORBIS" | "OGG_OPUS" | "MP3" | "NONE";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getVoicemailMessageMedia calls the GET /api/v2/voicemail/messages/{messageId}/media endpoint. Get media playback URI for this voicemail message
 * 
 * API should migrate to use GET api/v2/voicemail/messages/{messageId}/downloads
 */
export declare function getVoicemailMessageMedia(
  client: GenesysPKCEClient,
  messageId: string,
  options?: getVoicemailMessageMediaOptions
): Promise<VoicemailMediaInfo>;

/** Options for {@link getVoicemailMessages}. */
export interface getVoicemailMessagesOptions {
  /**
   * An optional comma separated list of VoicemailMessage ids
   */
  ids?: string;
  /**
   * If the caller is a known user, which fields, if any, to expand
   * Allowed values: callerUser.routingStatus, callerUser.primaryPresence, callerUser.conversationSummary, callerUser.outOfOffice, callerUser.geolocation, conversations, transcription
   */
  expand?: ("callerUser.routingStatus" | "callerUser.primaryPresence" | "callerUser.conversationSummary" | "callerUser.outOfOffice" | "callerUser.geolocation" | "conversations" | "transcription")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getVoicemailMessages calls the GET /api/v2/voicemail/messages endpoint. List voicemail messages
 */
export declare function getVoicemailMessages(
  client: GenesysPKCEClient,
  options?: getVoicemailMessagesOptions
): Promise<VoicemailMessageEntityListing>;

/** Options for {@link getVoicemailPolicy}. */
export interface getVoicemailPolicyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getVoicemailPolicy calls the GET /api/v2/voicemail/policy endpoint. Get a policy
 */
export declare function getVoicemailPolicy(
  client: GenesysPKCEClient,
  options?: getVoicemailPolicyOptions
): Promise<VoicemailOrganizationPolicy>;

/** Options for {@link getVoicemailQueueMessages}. */
export interface getVoicemailQueueMessagesOptions {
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
 * getVoicemailQueueMessages calls the GET /api/v2/voicemail/queues/{queueId}/messages endpoint. List voicemail messages
 */
export declare function getVoicemailQueueMessages(
  client: GenesysPKCEClient,
  queueId: string,
  options?: getVoicemailQueueMessagesOptions
): Promise<VoicemailMessageEntityListing>;

/**
 * getVoicemailQueueMessagesAllPages calls the GET /api/v2/voicemail/queues/{queueId}/messages endpoint for every page and returns all entities. List voicemail messages
 */
export declare function getVoicemailQueueMessagesAllPages(
  client: GenesysPKCEClient,
  queueId: string,
  options?: getVoicemailQueueMessagesOptions
): Promise<VoicemailMessage[]>;

/** Options for {@link getVoicemailSearch}. */
export interface getVoicemailSearchOptions {
  /**
   * expand
   */
  expand?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getVoicemailSearch calls the GET /api/v2/voicemail/search endpoint. Search voicemails using the q64 value returned from a previous search
 */
export declare function getVoicemailSearch(
  client: GenesysPKCEClient,
  q64: string,
  options?: getVoicemailSearchOptions
): Promise<VoicemailsSearchResponse>;

/** Options for {@link getVoicemailUserMailbox}. */
export interface getVoicemailUserMailboxOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getVoicemailUserMailbox calls the GET /api/v2/voicemail/users/{userId}/mailbox endpoint. Get a user's mailbox information
 */
export declare function getVoicemailUserMailbox(
  client: GenesysPKCEClient,
  userId: string,
  options?: getVoicemailUserMailboxOptions
): Promise<VoicemailMailboxInfo>;

/** Options for {@link getVoicemailUserMessages}. */
export interface getVoicemailUserMessagesOptions {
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
 * getVoicemailUserMessages calls the GET /api/v2/voicemail/users/{userId}/messages endpoint. List voicemail messages
 */
export declare function getVoicemailUserMessages(
  client: GenesysPKCEClient,
  userId: string,
  options?: getVoicemailUserMessagesOptions
): Promise<VoicemailMessageEntityListing>;

/**
 * getVoicemailUserMessagesAllPages calls the GET /api/v2/voicemail/users/{userId}/messages endpoint for every page and returns all entities. List voicemail messages
 */
export declare function getVoicemailUserMessagesAllPages(
  client: GenesysPKCEClient,
  userId: string,
  options?: getVoicemailUserMessagesOptions
): Promise<VoicemailMessage[]>;

/** Options for {@link getVoicemailUserpolicy}. */
export interface getVoicemailUserpolicyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getVoicemailUserpolicy calls the GET /api/v2/voicemail/userpolicies/{userId} endpoint. Get a user's voicemail policy
 */
export declare function getVoicemailUserpolicy(
  client: GenesysPKCEClient,
  userId: string,
  options?: getVoicemailUserpolicyOptions
): Promise<VoicemailUserPolicy>;

/** Options for {@link patchVoicemailGroupPolicy}. */
export interface patchVoicemailGroupPolicyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchVoicemailGroupPolicy calls the PATCH /api/v2/voicemail/groups/{groupId}/policy endpoint. Update a group's voicemail policy
 */
export declare function patchVoicemailGroupPolicy(
  client: GenesysPKCEClient,
  groupId: string,
  body: VoicemailGroupPolicy,
  options?: patchVoicemailGroupPolicyOptions
): Promise<VoicemailGroupPolicy>;

/** Options for {@link patchVoicemailMePolicy}. */
export interface patchVoicemailMePolicyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchVoicemailMePolicy calls the PATCH /api/v2/voicemail/me/policy endpoint. Update the current user's voicemail policy
 */
export declare function patchVoicemailMePolicy(
  client: GenesysPKCEClient,
  body: VoicemailUserPolicy,
  options?: patchVoicemailMePolicyOptions
): Promise<VoicemailUserPolicy>;

/** Options for {@link patchVoicemailMessage}. */
export interface patchVoicemailMessageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchVoicemailMessage calls the PATCH /api/v2/voicemail/messages/{messageId} endpoint. Update a voicemail message
 * 
 * A user voicemail can only be modified by its associated user. A group voicemail can only be modified by a user that is a member of the group. A queue voicemail can only be modified by a participant of the conversation the voicemail is associated with.
 */
export declare function patchVoicemailMessage(
  client: GenesysPKCEClient,
  messageId: string,
  body: VoicemailMessage,
  options?: patchVoicemailMessageOptions
): Promise<VoicemailMessage>;

/** Options for {@link patchVoicemailUserpolicy}. */
export interface patchVoicemailUserpolicyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchVoicemailUserpolicy calls the PATCH /api/v2/voicemail/userpolicies/{userId} endpoint. Update a user's voicemail policy
 */
export declare function patchVoicemailUserpolicy(
  client: GenesysPKCEClient,
  userId: string,
  body: VoicemailUserPolicy,
  options?: patchVoicemailUserpolicyOptions
): Promise<VoicemailUserPolicy>;

/** Options for {@link postVoicemailMessages}. */
export interface postVoicemailMessagesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postVoicemailMessages calls the POST /api/v2/voicemail/messages endpoint. Copy a voicemail message to a user or group
 */
export declare function postVoicemailMessages(
  client: GenesysPKCEClient,
  body: CopyVoicemailMessage,
  options?: postVoicemailMessagesOptions
): Promise<VoicemailMessage>;

/** Options for {@link postVoicemailSearch}. */
export interface postVoicemailSearchOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postVoicemailSearch calls the POST /api/v2/voicemail/search endpoint. Search voicemails
 */
export declare function postVoicemailSearch(
  client: GenesysPKCEClient,
  body: VoicemailSearchRequest,
  options?: postVoicemailSearchOptions
): Promise<VoicemailsSearchResponse>;

/** Options for {@link putVoicemailMessage}. */
export interface putVoicemailMessageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putVoicemailMessage calls the PUT /api/v2/voicemail/messages/{messageId} endpoint. Update a voicemail message
 * 
 * A user voicemail can only be modified by its associated user. A group voicemail can only be modified by a user that is a member of the group. A queue voicemail can only be modified by a participant of the conversation the voicemail is associated with.
 */
export declare function putVoicemailMessage(
  client: GenesysPKCEClient,
  messageId: string,
  body: VoicemailMessage,
  options?: putVoicemailMessageOptions
): Promise<VoicemailMessage>;

/** Options for {@link putVoicemailPolicy}. */
export interface putVoicemailPolicyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putVoicemailPolicy calls the PUT /api/v2/voicemail/policy endpoint. Update a policy
 */
export declare function putVoicemailPolicy(
  client: GenesysPKCEClient,
  body: VoicemailOrganizationPolicy,
  options?: putVoicemailPolicyOptions
): Promise<VoicemailOrganizationPolicy>;

/** Options for {@link putVoicemailUserpolicy}. */
export interface putVoicemailUserpolicyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putVoicemailUserpolicy calls the PUT /api/v2/voicemail/userpolicies/{userId} endpoint. Update a user's voicemail policy
 */
export declare function putVoicemailUserpolicy(
  client: GenesysPKCEClient,
  userId: string,
  body: VoicemailUserPolicy,
  options?: putVoicemailUserpolicyOptions
): Promise<VoicemailUserPolicy>;

