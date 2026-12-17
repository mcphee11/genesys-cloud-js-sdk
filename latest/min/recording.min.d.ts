import type { GenesysPKCEClient } from './client.min.js';

export interface AcknowledgeScreenRecordingRequest {
  conversationId?: string;
  participantJid?: string;
  roomId?: string;
}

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

export interface Annotation {
  /**
   * Duration of annotation (milliseconds).
   */
  absoluteDurationMs?: number;
  /**
   * Offset of annotation (milliseconds) from start of recording (after removing the cumulative duration of all pauses).
   */
  absoluteLocation?: number;
  /**
   * List of annotations
   * @readonly
   */
  annotations?: Annotation[];
  /**
   * Text of annotation. Maximum character limit is 500.
   */
  description?: string;
  /**
   * Duration of annotation in milliseconds.
   */
  durationMs?: number;
  /**
   * Annotation id. All pause annotations on a recording will share an ID value, bookmark annotations will have unique IDs, and hold annotations will have randomly generated UUIDs (i.e. the ID will change at each request).
   */
  id?: string;
  /**
   * Offset of annotation in milliseconds.
   */
  location?: number;
  name?: string;
  /**
   * Offset of annotation (milliseconds) from start of the recording before removing the cumulative duration of all pauses before this annotation
   * @readonly
   */
  realtimeLocation?: number;
  /**
   * Reason for a pause annotation. Valid values: Hold,SecurePause,FlowOrQueue,Pause
   * Allowed values: Hold, SecurePause, FlowOrQueue, Pause
   * @readonly
   */
  reason?: "Hold" | "SecurePause" | "FlowOrQueue" | "Pause";
  /**
   * Duration of annotation (milliseconds), adjusted for any recording cuts.
   */
  recordingDurationMs?: number;
  /**
   * Offset of annotation (milliseconds) from start of recording, adjusted for any recording cuts
   */
  recordingLocation?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  type?: string;
  /**
   * User that created this annotation (if any).
   */
  user?: User;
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

export interface AppleOpaqueId {
  /**
   * Max: 255 characters. Leading and trailing whitespace stripped.
   */
  value?: string;
}

export interface ArchiveRetention {
  days?: number;
  /**
   * Allowed values: CLOUDARCHIVE
   */
  storageMedium?: "CLOUDARCHIVE";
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

export interface AsyncConversationQuery {
  /**
   * Filters that target conversation-level data
   */
  conversationFilters?: ConversationDetailQueryFilter[];
  /**
   * Filters that target evaluations
   */
  evaluationFilters?: EvaluationDetailQueryFilter[];
  /**
   * Specifies the date and time range of data being queried. Results will include all conversations that had activity during the interval. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Specify number of results to be returned
   */
  limit?: number;
  /**
   * Sort the result set in ascending/descending order. Default is ascending
   * Allowed values: asc, desc, unordered
   */
  order?: "asc" | "desc" | "unordered";
  /**
   * Specify which data element within the result set to use for sorting. The options  to use as a basis for sorting the results: conversationStart, segmentStart, and segmentEnd. If not specified, the default is conversationStart
   * Allowed values: conversationStart, conversationEnd, segmentStart, segmentEnd
   */
  orderBy?: "conversationStart" | "conversationEnd" | "segmentStart" | "segmentEnd";
  /**
   * Filters that target resolutions
   */
  resolutionFilters?: ResolutionDetailQueryFilter[];
  /**
   * Filters that target individual segments within a conversation
   */
  segmentFilters?: SegmentDetailQueryFilter[];
  /**
   * Add a filter to only include conversations that started after the beginning of the interval start date (UTC)
   */
  startOfDayIntervalMatching?: boolean;
  /**
   * Filters that target surveys
   */
  surveyFilters?: SurveyDetailQueryFilter[];
}

export interface BatchDownloadJobResult {
  /**
   * Content type of this result
   */
  contentType?: string;
  /**
   * Conversation id of the result
   */
  conversationId?: string;
  /**
   * An error message, in case of failed processing will indicate the cause of the failure
   */
  errorMsg?: string;
  /**
   * Recording id of the result
   */
  recordingId?: string;
  /**
   * URL of results... HTTP GET from this location to download results for this item
   */
  resultUrl?: string;
}

export interface BatchDownloadJobStatusResult {
  /**
   * Current number of error results.
   */
  errorCount?: number;
  /**
   * Number of results expected when job is completed, this includes both success and error results. This number could change as recordings are being discovered and processed.
   */
  expectedResultCount?: number;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * JobId returned when job was initially submitted.
   */
  jobId?: string;
  /**
   * Current number of results available, this includes both success and error results.
   */
  resultCount?: number;
  /**
   * Current set of results for the job.
   */
  results?: BatchDownloadJobResult[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Current status of the job. A job is considered completed when all the submitted requests have been processed and fulfilled.
   * Allowed values: InProgress, Completed
   */
  status?: "InProgress" | "Completed";
}

export interface BatchDownloadJobSubmission {
  /**
   * List of up to 100 items requested
   */
  batchDownloadRequestList: BatchDownloadRequest[];
}

export interface BatchDownloadJobSubmissionResult {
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

export interface BatchDownloadRequest {
  /**
   * Conversation id requested
   */
  conversationId?: string;
  /**
   * Recording id requested, optional.  Leave null for all recordings on the conversation
   */
  recordingId?: string;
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

export interface ButtonResponse {
  /**
   * Button response message type that captures QuickReply , Cards and Carousel.This is used  as label for Card selection
   * Allowed values: QuickReply, Card, Carousel
   */
  messageType?: "QuickReply" | "Card" | "Carousel";
  /**
   * Reference to the ID of the original message (e.g., list picker) this button response is replying to.
   */
  originatingMessageId?: string;
  /**
   * Content of the textback payload after clicking a button
   */
  payload?: string;
  /**
   * Text to show inside the Button reply. This is also used as the response text after clicking on the Button.
   */
  text?: string;
  /**
   * Button response type that captures Button and QuickReply type responses
   * Allowed values: Button, QuickReply, DatePicker, ListPicker, Form
   */
  type?: "Button" | "QuickReply" | "DatePicker" | "ListPicker" | "Form";
}

export interface CalibrationAssignment {
  calibrator?: User;
  evaluationForm?: EvaluationForm;
  evaluators?: User[];
  expertEvaluator?: User;
}

export interface CallMediaPolicy {
  /**
   * Actions applied when specified conditions are met
   */
  actions?: PolicyActions;
  /**
   * Conditions for when actions should be applied
   */
  conditions?: CallMediaPolicyConditions;
}

export interface CallMediaPolicyConditions {
  dateRanges?: string[];
  directions?: string[];
  duration?: DurationCondition;
  forQueues?: Queue[];
  /**
   * List of users to apply this policy to. Each user object can include the 'id' field containing the user's unique identifier. Example: [{"id":"<userId>"}].
   */
  forUsers?: PolicyUser[];
  languages?: Language[];
  /**
   * Teams to match conversations against
   */
  teams?: Team[];
  timeAllowed?: TimeAllowed;
  wrapupCodes?: WrapupCode[];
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

export interface Card {
  /**
   * List of possible action objects.
   */
  actions?: CardAction[];
  /**
   * The default action to be taken.
   */
  defaultAction?: CardAction;
  /**
   * Text to show in the description.
   */
  description?: string;
  /**
   * Text to show in the title.
   */
  title?: string;
  /**
   * URL of an image.
   */
  url?: string;
}

/**
 * A card action that a user can take.
 */
export interface CardAction {
  /**
   * Indicates if the card option is selected by end customer.
   */
  isSelected?: boolean;
  /**
   * Content of the textback payload after clicking a button.
   */
  payload?: string;
  /**
   * The response text from the button click.
   */
  text?: string;
  /**
   * Describes the type of action.
   * Allowed values: Link, Postback
   */
  type?: "Link" | "Postback";
  /**
   * The location of the image file associated with action.
   */
  url?: string;
}

export interface Chat {
  jabberId?: string;
}

export interface ChatMediaPolicy {
  /**
   * Actions applied when specified conditions are met
   */
  actions?: PolicyActions;
  /**
   * Conditions for when actions should be applied
   */
  conditions?: ChatMediaPolicyConditions;
}

export interface ChatMediaPolicyConditions {
  dateRanges?: string[];
  duration?: DurationCondition;
  forQueues?: Queue[];
  /**
   * List of users to apply this policy to. Each user object can include the 'id' field containing the user's unique identifier. Example: [{"id":"<userId>"}].
   */
  forUsers?: PolicyUser[];
  languages?: Language[];
  /**
   * Teams to match conversations against
   */
  teams?: Team[];
  timeAllowed?: TimeAllowed;
  wrapupCodes?: WrapupCode[];
}

export interface ChatMessage {
  /**
   * The message body
   */
  body?: string;
  /**
   * Type of the message body (v2 chats only)
   * Allowed values: STANDARD, ACTIVITY, TYPING, NOTICE, MEMBERJOIN, MEMBERLEAVE, MEDIAREQUEST
   */
  bodyType?: "STANDARD" | "ACTIVITY" | "TYPING" | "NOTICE" | "MEMBERJOIN" | "MEMBERLEAVE" | "MEDIAREQUEST";
  /**
   * The interaction id (if available)
   */
  chat?: string;
  /**
   * The message sender
   */
  from?: string;
  id?: string;
  /**
   * The message id
   */
  message?: string;
  /**
   * Participant purpose of sender (v2 chats only)
   */
  participantPurpose?: string;
  /**
   * Communication of sender (v2 chats only)
   */
  senderCommunicationId?: string;
  /**
   * The message recipient
   */
  to?: string;
  type?: string;
  /**
   * The user information for the sender (if available)
   */
  user?: ChatMessageUser;
  utc?: string;
}

export interface ChatMessageUser {
  displayName?: string;
  id?: string;
  images?: Image[];
  name?: string;
  username?: string;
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

export interface ContactAddress {
  /**
   * Max: 200 characters. Leading and trailing whitespace stripped.
   */
  address1?: string;
  /**
   * Max: 200 characters. Leading and trailing whitespace stripped.
   */
  address2?: string;
  /**
   * Max: 100 characters. Leading and trailing whitespace stripped.
   */
  city?: string;
  /**
   * Max: 25 characters. Leading and trailing whitespace stripped.
   */
  countryCode?: string;
  /**
   * Max: 25 characters. Leading and trailing whitespace stripped.
   */
  postalCode?: string;
  /**
   * Max: 50 characters. Leading and trailing whitespace stripped.
   */
  state?: string;
}

export interface ContactAddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface ContactIdentifier {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: WritableStarrableDivision;
  /**
   * The External Source ID of the identifier
   */
  externalSource?: ExternalSource;
  /**
   * The portfolio id associated with the identifier. Only applicable to identifiers of type SocialWhatsappBsuid.
   */
  portfolioId?: string;
  /**
   * The type of this identifier
   * Allowed values: SocialLine, SocialFacebook, SocialTwitter, SocialWhatsapp, SocialInstagram, SocialWhatsappBsuid, AppleOpaqueId, Email, Phone, Cookie, ExternalId, SocialInstagramHandle
   */
  type: "SocialLine" | "SocialFacebook" | "SocialTwitter" | "SocialWhatsapp" | "SocialInstagram" | "SocialWhatsappBsuid" | "AppleOpaqueId" | "Email" | "Phone" | "Cookie" | "ExternalId" | "SocialInstagramHandle";
  /**
   * The string value of the identifier. Will vary in syntax by type. Max: 255 characters. Leading and trailing whitespace stripped.
   */
  value: string;
}

/**
 * ReceivedReplyMessage content object.
 */
export interface ConversationContentReceivedReplyMessage {
  /**
   * Text to show on the button label.
   */
  buttonLabel?: string;
  /**
   * Text to show in the header.
   */
  header?: string;
  /**
   * URL of an image.
   */
  imageUrl?: string;
  /**
   * Text to show in the subtitle.
   */
  subtitle?: string;
  /**
   * Text to show in the title.
   */
  title?: string;
}

export interface ConversationDeletionProtectionQuery {
  /**
   * This is a list of ConversationIds. The list cannot exceed 100 conversationids.
   */
  conversationIds: string[];
}

export interface ConversationDetailQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: ConversationDetailQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface ConversationDetailQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: ConversationDetailQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: ConversationDetailQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface ConversationDetailQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: accessAttribute, conversationEnd, conversationId, conversationInitiator, conversationStart, customerParticipation, divisionId, externalTag, mediaStatsMinConversationMos, originatingDirection, originatingSocialMediaPublic
   */
  dimension?: "accessAttribute" | "conversationEnd" | "conversationId" | "conversationInitiator" | "conversationStart" | "customerParticipation" | "divisionId" | "externalTag" | "mediaStatsMinConversationMos" | "originatingDirection" | "originatingSocialMediaPublic";
  /**
   * Left hand side for metric predicates
   * Allowed values: nAgentDeclined, nAlertExpired, nBlindTransferred, nBotInteractions, nCallbackAttempts, nCallbackOverSla, nCallbackScheduled, nCfcOffered, nCobrowseSessions, nConnected, nConsult, nConsultTransferred, nConversations, nError, nFlow, nFlowMilestone, nFlowOutcome, nFlowOutcomeFailed, nOffered, nOutbound, nOutboundAbandoned, nOutboundAttempted, nOutboundConnected, nOverSla, nStateTransitionError, nTakeover, nTransferred, oAudioMessageCount, oExternalAudioMessageCount, oExternalMediaCount, oFlowMilestone, oMediaCount, oMessageCount, oMessageSegmentCount, oMessageTurn, oSkillExpressionApplications, tAbandon, tAcd, tActiveCallback, tActiveCallbackComplete, tActiveVideo, tAcw, tAgentResponseTime, tAgentVideoConnected, tAlert, tAnswered, tAverageAgentResponseTime, tAverageCustomerResponseTime, tBarging, tCallbackAbandon, tCallbackConnect, tCallbackNotReached, tCallbackVirtualWait, tCfcAbandon, tCfcAcd, tCfcAnswered, tCfcFlowOut, tCoaching, tCoachingComplete, tConnected, tContacting, tConversationDuration, tDialing, tFirstConnect, tFirstDial, tFirstEngagement, tFirstResponse, tFlow, tFlowDisconnect, tFlowExit, tFlowOut, tFlowOutcome, tHandle, tHeld, tHeldComplete, tIvr, tMonitoring, tMonitoringComplete, tNotResponding, tPark, tParkComplete, tScreenMonitoring, tShortAbandon, tSnippetRecord, tTalk, tTalkComplete, tTransmitting, tUserResponseTime, tVoicemail
   */
  metric?: string;
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for dimension or metric predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension or metric predicates
   */
  value?: string;
}

/**
 * A CoBrowse event.
 */
export interface ConversationEventCoBrowse {
  /**
   * The CoBrowse session ID.
   */
  sessionId?: string;
  /**
   * The CoBrowse session join token.
   */
  sessionJoinToken?: string;
  /**
   * Describes the type of CoBrowse event.
   * Allowed values: Offering, OfferingExpired, OfferingAccepted, OfferingRejected
   */
  type: "Offering" | "OfferingExpired" | "OfferingAccepted" | "OfferingRejected";
}

/**
 * A Presence event.
 */
export interface ConversationEventPresence {
  /**
   * A sign in prompt message for when the authenticate event is received.
   */
  receivedMessage?: ConversationContentReceivedReplyMessage;
  /**
   * A reply message on authentication success.
   */
  replyMessage?: ConversationContentReceivedReplyMessage;
  /**
   * Describes the type of Presence event.
   * Allowed values: Join, Disconnect, Clear, SignIn, SessionExpired, Authenticate, AuthenticateFailure, AuthenticateCancel
   */
  type: "Join" | "Disconnect" | "Clear" | "SignIn" | "SessionExpired" | "Authenticate" | "AuthenticateFailure" | "AuthenticateCancel";
}

/**
 * A Typing event.
 */
export interface ConversationEventTyping {
  /**
   * The duration of the Typing event in milliseconds.
   */
  duration?: number;
  /**
   * Describes the type of Typing event.
   * Allowed values: On
   */
  type: "On";
}

/**
 * A Video event.
 */
export interface ConversationEventVideo {
  /**
   * The Video offering JWT token.
   */
  jwt?: string;
  /**
   * The Video offering ID.
   */
  offeringId?: string;
  /**
   * Describes the type of Video event.
   * Allowed values: Offering, OfferingExpired, OfferingAccepted, OfferingRejected
   */
  type: "Offering" | "OfferingExpired" | "OfferingAccepted" | "OfferingRejected";
}

/**
 * Message event element.  Examples include: system messages, typing indicators, cobrowse offerings.
 */
export interface ConversationMessageEvent {
  /**
   * CoBrowse event.
   */
  coBrowse?: ConversationEventCoBrowse;
  /**
   * Type of this event element
   * Allowed values: CoBrowse, Typing, Presence, Video, Unknown
   */
  eventType: "CoBrowse" | "Typing" | "Presence" | "Video" | "Unknown";
  /**
   * Presence event.
   */
  presence?: ConversationEventPresence;
  /**
   * Typing event.
   */
  typing?: ConversationEventTyping;
  /**
   * Video event.
   */
  video?: ConversationEventVideo;
}

export interface ConversationReference {
  id?: string;
  selfUri?: string;
}

export interface CrossPlatformCallMediaPolicy {
  /**
   * Actions applied when specified conditions are met
   */
  actions?: CrossPlatformPolicyActions;
  /**
   * Conditions for when actions should be applied
   */
  conditions?: CallMediaPolicyConditions;
}

export interface CrossPlatformChatMediaPolicy {
  /**
   * Actions applied when specified conditions are met
   */
  actions?: CrossPlatformPolicyActions;
  /**
   * Conditions for when actions should be applied
   */
  conditions?: ChatMediaPolicyConditions;
}

export interface CrossPlatformEmailMediaPolicy {
  /**
   * Actions applied when specified conditions are met
   */
  actions?: CrossPlatformPolicyActions;
  /**
   * Conditions for when actions should be applied
   */
  conditions?: EmailMediaPolicyConditions;
}

export interface CrossPlatformMediaPolicies {
  /**
   * Conditions and actions for calls
   */
  callPolicy?: CrossPlatformCallMediaPolicy;
  /**
   * Conditions and actions for chats
   */
  chatPolicy?: CrossPlatformChatMediaPolicy;
  /**
   * Conditions and actions for emails
   */
  emailPolicy?: CrossPlatformEmailMediaPolicy;
  /**
   * Conditions and actions for messages
   */
  messagePolicy?: CrossPlatformMessageMediaPolicy;
}

export interface CrossPlatformMessageMediaPolicy {
  /**
   * Actions applied when specified conditions are met
   */
  actions?: CrossPlatformPolicyActions;
  /**
   * Conditions for when actions should be applied
   */
  conditions?: MessageMediaPolicyConditions;
}

export interface CrossPlatformPolicy {
  /**
   * Actions
   */
  actions?: CrossPlatformPolicyActions;
  /**
   * Conditions
   */
  conditions?: PolicyConditions;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate?: string;
  description?: string;
  enabled?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Conditions and actions per media type
   */
  mediaPolicies?: CrossPlatformMediaPolicies;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  modifiedDate?: string;
  name?: string;
  order?: number;
  policyErrors?: PolicyErrors;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface CrossPlatformPolicyActions {
  /**
   * true to delete the recording associated with the conversation regardless of the values of retainRecording or deleteRecording. Default = false
   */
  alwaysDelete?: boolean;
  assignCalibrations?: CalibrationAssignment[];
  assignEvaluations?: EvaluationAssignment[];
  assignMeteredAssignmentByAgent?: MeteredAssignmentByAgent[];
  assignMeteredEvaluations?: MeteredEvaluationAssignment[];
  /**
   * true to delete the recording associated with the conversation. If retainRecording = true, this will be ignored. Default = false
   */
  deleteRecording?: boolean;
  /**
   * Policy action for exporting recordings using an integration to 3rd party s3.
   */
  integrationExport?: IntegrationExport;
  /**
   * true to retain the recording associated with the conversation. Default = true
   */
  retainRecording?: boolean;
  retentionDuration?: RetentionDuration;
}

export interface CrossPlatformPolicyCreate {
  /**
   * Actions
   */
  actions?: CrossPlatformPolicyActions;
  /**
   * Conditions
   */
  conditions?: PolicyConditions;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate?: string;
  description?: string;
  enabled?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Conditions and actions per media type
   */
  mediaPolicies?: CrossPlatformMediaPolicies;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  modifiedDate?: string;
  /**
   * The policy name.
   */
  name: string;
  order?: number;
  policyErrors?: PolicyErrors;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface CrossPlatformPolicyUpdate {
  enabled?: boolean;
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

export interface DatePicker {
  /**
   * An array of available times objects.
   */
  datePickerAvailableDateTimes: DatePickerAvailableDateTime[];
  /**
   * Selected date response from end customer. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateSelected?: string;
  /**
   * Optional unique identifier to help map component replies to form messages where multiple DatePickers can be present.
   */
  id?: string;
  /**
   * Text to show in the description.
   */
  subtitle?: string;
  /**
   * Text to show in the title.
   */
  title?: string;
}

export interface DatePickerAvailableDateTime {
  /**
   * The date and times of the event being scheduled. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateTime?: string;
  /**
   * The duration of the scheduling event in seconds.
   */
  duration?: number;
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

export interface DeleteRetention {
  days?: number;
}

export interface Detail {
  entityId?: string;
  entityName?: string;
  errorCode?: string;
  fieldName?: string;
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

export interface DurationCondition {
  /**
   * How the range was entered: Between, Over or Under. It describes the range for display and does not change which conversations match; durationTarget, durationOperator and durationRange decide that.
   * Allowed values: Between, Over, Under
   */
  durationMode?: "Between" | "Over" | "Under";
  /**
   * Comparison operator, one of >, <, >=, <=, == or !=. Required when durationTarget is DURATION, and must not be set when durationTarget is DURATION_RANGE.
   */
  durationOperator?: string;
  /**
   * Duration in milliseconds. For DURATION this is a single value, for example 60000. For DURATION_RANGE this is a start and end separated by a slash, for example 60000/120000, where the start is inclusive, the end is inclusive and the start is less than the end.
   */
  durationRange?: string;
  /**
   * Whether durationRange holds a single duration to compare using durationOperator (DURATION), or a start/end range (DURATION_RANGE).
   * Allowed values: DURATION, DURATION_RANGE
   */
  durationTarget?: "DURATION" | "DURATION_RANGE";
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

export interface EmailAttachment {
  attachmentId?: string;
  contentLength?: number;
  contentPath?: string;
  contentType?: string;
  name?: string;
}

export interface EmailMediaPolicy {
  /**
   * Actions applied when specified conditions are met
   */
  actions?: PolicyActions;
  /**
   * Conditions for when actions should be applied
   */
  conditions?: EmailMediaPolicyConditions;
}

export interface EmailMediaPolicyConditions {
  /**
   * Allowed values: YES, NO
   */
  customerParticipation?: "YES" | "NO";
  dateRanges?: string[];
  forQueues?: Queue[];
  /**
   * List of users to apply this policy to. Each user object can include the 'id' field containing the user's unique identifier. Example: [{"id":"<userId>"}].
   */
  forUsers?: PolicyUser[];
  languages?: Language[];
  /**
   * Teams to match conversations against
   */
  teams?: Team[];
  timeAllowed?: TimeAllowed;
  wrapupCodes?: WrapupCode[];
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

export interface EncryptionKey {
  /**
   * create date of the key pair. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createDate?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Key type used in this configuration
   * Allowed values: KmsSymmetric, LocalKeyManager, Native, None
   */
  keyConfigurationType?: "KmsSymmetric" | "LocalKeyManager" | "Native" | "None";
  /**
   * key data summary (base 64 encoded public key)
   */
  keydataSummary?: string;
  /**
   * ARN of internal key to be wrapped by AWS KMS Symmetric key
   */
  kmsKeyArn?: string;
  /**
   * Local configuration
   */
  localEncryptionConfiguration?: LocalEncryptionConfiguration;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * user that requested generation of public key
   */
  user?: User;
}

export interface EncryptionKeyEntityListing {
  entities?: EncryptionKey[];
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

export interface Endpoint {
  count?: number;
  /**
   * The ID of the user that created the resource.
   * @readonly
   */
  createdBy?: string;
  /**
   * The application that created the resource.
   * @readonly
   */
  createdByApp?: string;
  /**
   * The date the resource was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The date of the last modification to the resource. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The resource's description.
   */
  description?: string;
  dids?: string[];
  /**
   * The division to which this entity belongs.
   */
  division?: Division;
  enabled?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The ID of the user that last modified the resource.
   * @readonly
   */
  modifiedBy?: string;
  /**
   * The application that last modified the resource.
   * @readonly
   */
  modifiedByApp?: string;
  /**
   * Name
   */
  name: string;
  properties?: Record<string, Record<string, unknown>>;
  /**
   * Schema
   */
  schema: DomainEntityRef;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  site?: DomainEntityRef;
  /**
   * Indicates if the resource is active, inactive, or deleted.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * The current version of the resource.
   */
  version?: number;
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

export interface EvaluationAssignment {
  evaluationForm?: EvaluationForm;
  user?: User;
}

export interface EvaluationDetailQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: EvaluationDetailQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface EvaluationDetailQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: EvaluationDetailQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: EvaluationDetailQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface EvaluationDetailQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: assigneeApplicable, assigneeId, calibrationId, contextId, deleted, evaluationId, evaluationStatus, evaluatorId, eventTime, formId, formName, queueId, released, rescored, systemSubmitted, userId
   */
  dimension?: string;
  /**
   * Left hand side for metric predicates
   * Allowed values: oTotalCriticalScore, oTotalScore
   */
  metric?: "oTotalCriticalScore" | "oTotalScore";
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for dimension or metric predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension or metric predicates
   */
  value?: string;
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

export interface ExecuteRecordingJobsQuery {
  /**
   * The desired state for the job to be set to.
   * Allowed values: PROCESSING
   */
  state: "PROCESSING";
}

export interface ExpansionCriterium {
  threshold?: number;
  /**
   * Allowed values: TIMEOUT_SECONDS
   */
  type?: "TIMEOUT_SECONDS";
}

export interface ExternalContact {
  address?: ContactAddress;
  /**
   * User information for an Apple account. Max: 10 ids
   */
  appleOpaqueIds?: AppleOpaqueId[];
  /**
   * The contact at the head of the merge tree. If null, this contact is not a part of any merge.
   * @readonly
   */
  canonicalContact?: ContactAddressableEntityRef;
  cellPhone?: PhoneNumber;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createDate?: string;
  /**
   * Custom fields defined in the schema referenced by schemaId and schemaVersion.
   */
  customFields?: Record<string, Record<string, unknown>>;
  /**
   * The division to which this entity belongs.
   */
  division?: WritableStarrableDivision;
  /**
   * Links to the sources of data (e.g. one source might be a CRM) that contributed data to this record.  Read-only, and only populated when requested via expand param.
   * @readonly
   */
  externalDataSources?: ExternalDataSource[];
  /**
   * A list of external identifiers that identify this contact in an external system. Max: 10 ids
   */
  externalIds?: ExternalId[];
  externalOrganization?: ExternalOrganization;
  /**
   * A string that identifies an external system-of-record resource that may have more detailed information on the contact. Should be a valid URL (including the http/https protocol, port, and path [if any]). Leading and trailing whitespace stripped. Max 1000 characters.
   */
  externalSystemUrl?: string;
  /**
   * User information for a Facebook account
   */
  facebookId?: FacebookId;
  /**
   * The first name of the contact. Max: 1000 characters. Leading and trailing whitespace stripped.
   */
  firstName?: string;
  homePhone?: PhoneNumber;
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
  /**
   * Identifiers claimed by this contact
   */
  identifiers?: ContactIdentifier[];
  /**
   * User information for an Instagram account
   */
  instagramId?: InstagramId;
  /**
   * The last name of the contact. Max: 1000 characters. Leading and trailing whitespace stripped.
   */
  lastName?: string;
  lineId?: LineId;
  /**
   * (Deprecated: use mergedTo and mergedFrom instead) Information about the merge history of this contact. If null, this contact is not a part of any merge.
   * @readonly
   */
  mergeOperation?: MergeOperation;
  /**
   * The set of all contacts that are a part of the merge tree. If null, this contact is not a part of any merge.
   * @readonly
   */
  mergeSet?: ContactAddressableEntityRef[];
  /**
   * The input contacts from the merge operation.
   * @readonly
   */
  mergedFrom?: ContactAddressableEntityRef[];
  /**
   * The output contact from the merge operation.
   * @readonly
   */
  mergedTo?: ContactAddressableEntityRef;
  /**
   * The middle name of the contact. Max: 1000 characters. Leading and trailing whitespace stripped.
   */
  middleName?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  modifyDate?: string;
  /**
   * The other email of the contact. Max: 256 characters. Leading and trailing whitespace stripped. Valid email format
   */
  otherEmail?: string;
  otherPhone?: PhoneNumber;
  /**
   * The personal email of the contact. Max: 256 characters. Leading and trailing whitespace stripped. Valid email format
   */
  personalEmail?: string;
  /**
   * The salutation of the contact. Max: 1000 characters. Leading and trailing whitespace stripped.
   */
  salutation?: string;
  /**
   * The schema defining custom fields for this contact
   */
  schema?: DataSchema;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  surveyOptOut?: boolean;
  /**
   * The title of the contact. Max: 1000 characters. Leading and trailing whitespace stripped.
   */
  title?: string;
  /**
   * User information for a Twitter account
   */
  twitterId?: TwitterId;
  /**
   * The type of contact
   * Allowed values: Ephemeral, Identified, Curated
   * @readonly
   */
  type?: "Ephemeral" | "Identified" | "Curated";
  /**
   * User information for a WhatsApp account
   */
  whatsAppId?: WhatsAppId;
  /**
   * The work email of the contact. Max: 256 characters. Leading and trailing whitespace stripped. Valid email format
   */
  workEmail?: string;
  workPhone?: PhoneNumber;
}

/**
 * Describes a link to a record in an external system that contributed data to a Relate record
 */
export interface ExternalDataSource {
  /**
   * The platform that was the source of the data.  Example: a CRM like SALESFORCE.
   * Allowed values: SALESFORCE
   */
  platform?: "SALESFORCE";
  /**
   * An URL that links to the source record that contributed data to the associated entity.
   */
  url?: string;
}

export interface ExternalId {
  /**
   * The external source of the identifier. Max: 255 characters. Leading and trailing whitespace stripped.
   */
  externalSource: ExternalSource;
  /**
   * The string value of the identifier. Max: 255 characters. Leading and trailing whitespace stripped.
   */
  value: string;
}

export interface ExternalOrganization {
  address?: ContactAddress;
  companyType?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createDate?: string;
  /**
   * Custom fields defined in the schema referenced by schemaId and schemaVersion.
   */
  customFields?: Record<string, Record<string, unknown>>;
  /**
   * The division to which this entity belongs.
   */
  division?: WritableStarrableDivision;
  employeeCount?: number;
  /**
   * Links to the sources of data (e.g. one source might be a CRM) that contributed data to this record.  Read-only, and only populated when requested via expand param.
   * @readonly
   */
  externalDataSources?: ExternalDataSource[];
  /**
   * A list of external identifiers that identify this External Organization in an external system. Max 10 items.
   */
  externalIds?: ExternalId[];
  /**
   * A string that identifies an external system-of-record resource that may have more detailed information on the organization. It should be a valid URL (including the http/https protocol, port, and path [if any]). The value is automatically trimmed of any leading and trailing whitespace.
   */
  externalSystemUrl?: string;
  faxNumber?: PhoneNumber;
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
  /**
   * Identifiers claimed by this external org
   */
  identifiers?: ExternalOrganizationIdentifier[];
  industry?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  modifyDate?: string;
  /**
   * The name of the company. Max: 1000 characters. Leading and trailing whitespace stripped.
   */
  name: string;
  phoneNumber?: PhoneNumber;
  revenue?: number;
  /**
   * The schema defining custom fields for this contact
   */
  schema?: DataSchema;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  tags?: string[];
  tickers?: Ticker[];
  trustor?: Trustor;
  twitterId?: TwitterId;
  websites?: string[];
}

export interface ExternalOrganizationIdentifier {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: WritableStarrableDivision;
  /**
   * The External Source ID of the identifier
   */
  externalSource?: ExternalSource;
  /**
   * The type of this identifier
   * Allowed values: ExternalId
   */
  type: "ExternalId";
  /**
   * The string value of the identifier. Will vary in syntax by type. Max: 255 characters.
   */
  value: string;
}

export interface ExternalSource {
  active?: boolean;
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
  linkConfiguration?: LinkConfiguration;
  /**
   * The name of the external source. Must be unique. Max: 200 characters. Leading and trailing whitespace stripped.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

/**
 * User information for a Facebook user interacting with a page or app
 */
export interface FacebookId {
  /**
   * The displayName of this person's Facebook account. Roughly translates to user.first_name + ' ' + user.last_name in the Facebook API. Max: 100 characters.
   */
  displayName?: string;
  /**
   * The set of scopedIds that this person has. Each scopedId is specific to a page or app that the user interacts with. Max: 1 Id
   */
  ids: FacebookScopedId[];
}

/**
 * Scoped ID for a Facebook user interacting with a page or app
 */
export interface FacebookScopedId {
  /**
   * The unique page/app-specific scopedId for the user. Max: 255 characters.
   */
  scopedId: string;
}

export interface FailedDeleteProtectionUpdate {
  conversation?: ConversationReference;
  errorCode?: string;
  errorMessage?: string;
}

export interface FailedRecordingEntityListing {
  entities?: RecordingJobFailedRecording[];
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

export interface InitiateScreenRecording {
  archiveRetention?: ArchiveRetention;
  deleteRetention?: DeleteRetention;
  recordACW?: boolean;
}

/**
 * User information for an Instagram account
 */
export interface InstagramId {
  /**
   * The displayName of the person who owns this Instagram account. Max: 100 characters.
   */
  displayName?: string;
  /**
   * The handle of the person who owns this Instagram account. Max: 100 characters.
   */
  handle?: string;
  /**
   * The set of scopedIds that this person has. Each scopedId is specific to an Instagram page or app that the user interacts with. Max 1 id.
   */
  ids: InstagramScopedId[];
}

/**
 * Scoped ID for an Instagram user interacting with a page or app
 */
export interface InstagramScopedId {
  /**
   * The unique page/app-specific scopedId for the user. Max: 255 characters. Leading and trailing whitespace stripped.
   */
  scopedId: string;
}

export interface IntegrationExport {
  /**
   * The aws-s3-recording-bulk-actions-integration that the policy uses for exports.
   */
  integration: DomainEntityRef;
  /**
   * True if the policy should export screen recordings in addition to the other conversation media. Default = true
   */
  shouldExportScreenRecordings?: boolean;
}

export interface InteractiveApplication {
  /**
   * The name of the message app.
   */
  name?: string;
  /**
   * Contains the data that is sent to the message app.
   */
  url?: string;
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

export interface KeyRotationSchedule {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * Value to set schedule to
   * Allowed values: DISABLED, DAILY, WEEKLY, MONTHLY, YEARLY
   */
  period: "DISABLED" | "DAILY" | "WEEKLY" | "MONTHLY" | "YEARLY";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface Language {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The language name.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Allowed values: active, inactive, deleted
   */
  state?: "active" | "inactive" | "deleted";
  version?: string;
}

export interface Limit {
  key?: string;
  /**
   * Allowed values: agent.assistant, agentic.intent.classifier, agentic.virtual.agents, ai.inference, analytics.agents, analytics.alerting, analytics.data.extraction, analytics, analytics.realtime, analytics.reporting.settings, anomaly.detection, architect, audiohook, audiohook.monitor, audit, auth.api, authorization, automation.testing, bots, bots.voice, business.rules, callback, case.management, cobrowse, content.management, conversation, copilot, dataactions, datatables, directory, dsar, email, employee.engagement, event.orchestration, external.contacts, external.events.data.ingestion, gamification, gcv, gdpr, groups, guides, historical.adherence, infrastructureascode, integrations, intent.miner, internal.messaging, journey, knowledge, language.understanding, learning, limit.registry, marketplace, mcp.analytics.aggregates, mcp, media.communications, messaging, micro.frontend, multi.org, notifications, onboarding, organization.notice, outbound, platform.api, predictive.routing, presence, quality, recording, response.management, routing, scim, screen.monitoring, sda, search, secondary.automation.testing, skills, social.media, speech.and.text.analytics, speech.integration, supportability, task.management, telephony.configuration, usage, users, users.rules, video, voice.transcription, web.deployments, web.messaging, webchat, webhooks, workforce.management.adherence, workforce.management.agent.availability, workforce.management.forecast, workforce.management, workforce.management.scheduling.preferences, workforce.management.self.schedule, workforce.management.shift.trading, system
   */
  namespace?: string;
  value?: number;
}

/**
 * User information for a Line account
 */
export interface LineId {
  /**
   * The displayName of this person's account in Line. Max: 100 characters.
   */
  displayName?: string;
  /**
   * The set of Line userIds that this person has. Each userId is specific to the Line channel that the user interacts with. Max 1 Id.
   */
  ids: LineUserId[];
}

/**
 * Channel-specific User ID for Line accounts
 */
export interface LineUserId {
  /**
   * The unique channel-specific userId for the user. Max: 255 characters.
   */
  userId: string;
}

export interface LinkConfiguration {
  /**
   * Should be a valid URL (including the http/https protocol, port, and path [if any]). Leading and trailing whitespace stripped. Max 400 characters.
   */
  uriTemplate: string;
}

export interface ListPicker {
  /**
   * Text to show in the header.
   */
  header?: string;
  /**
   * Optional unique identifier to help map component replies to form messages where multiple List Pickers can be present.
   */
  id?: string;
  /**
   * An array of sections in the List Picker.
   */
  sections: ListPickerSection[];
  /**
   * Text to show in the description.
   */
  subtitle?: string;
  /**
   * Text to show in the title.
   */
  title?: string;
}

export interface ListPickerItem {
  /**
   * Unique identifier for the list picker item
   */
  id: string;
  /**
   * Whether the item is selected.
   */
  selected: boolean;
  /**
   * Additional text providing more details about the item.
   */
  subtitle?: string;
  /**
   * The main text displayed for the item.
   */
  title: string;
}

export interface ListPickerSection {
  /**
   * List of items to choose from in the section
   */
  items: ListPickerItem[];
  /**
   * Whether multiple items can be selected in this section.
   */
  multipleSelection: boolean;
  /**
   * Required title for the section.
   */
  title: string;
}

export interface LocalEncryptionConfiguration {
  /**
   * The api id for Hawk Authentication.
   */
  apiId: string;
  /**
   * The api shared symmetric key used for hawk authentication
   */
  apiKey: string;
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
   * The url for decryption. This must specify the path to where Purecloud can requests decryption
   */
  url: string;
}

export interface LocalEncryptionKeyRequest {
  /**
   * The local configuration id that contains metadata on private local service
   */
  configId: string;
  /**
   * The key pair id from the local service.
   */
  keypairId: string;
  /**
   * Base 64 encoded public key, generated by the local service.
   */
  publicKey: string;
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

export interface ManageDeleteProtectionResult {
  /**
   * List of failed delete protection status updates
   */
  failedUpdates?: FailedDeleteProtectionUpdate[];
}

export interface MediaPolicies {
  /**
   * Conditions and actions for calls
   */
  callPolicy?: CallMediaPolicy;
  /**
   * Conditions and actions for chats
   */
  chatPolicy?: ChatMediaPolicy;
  /**
   * Conditions and actions for emails
   */
  emailPolicy?: EmailMediaPolicy;
  /**
   * Conditions and actions for messages
   */
  messagePolicy?: MessageMediaPolicy;
}

export interface MediaResult {
  mediaUri?: string;
  waveformData?: number[];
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

export interface MergeOperation {
  /**
   * The contact created as a result of the merge operation
   * @readonly
   */
  resultingContact?: AddressableEntityRef;
  /**
   * The source contact for the merge operation
   * @readonly
   */
  sourceContact?: AddressableEntityRef;
  /**
   * The target contact for the merge operation
   * @readonly
   */
  targetContact?: AddressableEntityRef;
}

export interface MessageMediaAttachment {
  /**
   * The optional content length of the the media object, in bytes.
   */
  contentLength?: number;
  /**
   * A globally unique identifier for the media object.
   */
  id?: string;
  /**
   * The optional internet media type of the the media object.If null then the media type should be dictated by the url.
   * Allowed values: image/png, image/jpeg, image/gif
   */
  mediaType?: "image/png" | "image/jpeg" | "image/gif";
  /**
   * The name of the media object.
   */
  name?: string;
  /**
   * The location of the media, useful for retrieving it
   */
  url?: string;
}

export interface MessageMediaPolicy {
  /**
   * Actions applied when specified conditions are met
   */
  actions?: PolicyActions;
  /**
   * Conditions for when actions should be applied
   */
  conditions?: MessageMediaPolicyConditions;
}

export interface MessageMediaPolicyConditions {
  /**
   * Allowed values: YES, NO
   */
  customerParticipation?: "YES" | "NO";
  dateRanges?: string[];
  forQueues?: Queue[];
  /**
   * List of users to apply this policy to. Each user object can include the 'id' field containing the user's unique identifier. Example: [{"id":"<userId>"}].
   */
  forUsers?: PolicyUser[];
  languages?: Language[];
  /**
   * Teams to match conversations against
   */
  teams?: Team[];
  timeAllowed?: TimeAllowed;
  wrapupCodes?: WrapupCode[];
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

export interface MessageStickerAttachment {
  /**
   * A globally unique identifier for the media object.
   */
  id?: string;
  /**
   * The location of the media, useful for retrieving it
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

export interface MeteredAssignmentByAgent {
  /**
   * Only create evaluations for conversations where the agent's connected time satisfies this duration condition. Connected time runs from when the agent connected until the conversation ended, excluding alerting, dialing and wrap-up.
   */
  agentConnectedTimeCriteria?: DurationCondition;
  evaluationContextId?: string;
  evaluationForm?: EvaluationForm;
  evaluators?: User[];
  maxNumberEvaluations?: number;
  /**
   * Minimum number of evaluations to create when percentage sampling is used.
   */
  minimum?: number;
  /**
   * Percentage of eligible conversations to sample for evaluation, from 0.00 to 100.00. If 0.00 or not set, percentage sampling is not used and maxNumberEvaluations applies.
   */
  percentage?: number;
  timeInterval?: TimeInterval;
  timeZone?: string;
}

export interface MeteredEvaluationAssignment {
  assignToActiveUser?: boolean;
  evaluationContextId?: string;
  evaluationForm?: EvaluationForm;
  evaluators?: User[];
  maxNumberEvaluations?: number;
  timeInterval?: TimeInterval;
}

export interface NumericRange {
  /**
   * Greater than
   */
  gt?: number;
  /**
   * Greater than or equal to
   */
  gte?: number;
  /**
   * Less than
   */
  lt?: number;
  /**
   * Less than or equal to
   */
  lte?: number;
}

export interface OAuthLastTokenIssued {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateIssued?: string;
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

export interface OrphanRecording {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdTime?: string;
  /**
   * Allowed values: ARCHIVED, AVAILABLE, DELETED, RESTORED, RESTORING, UPLOADING
   */
  fileState?: "ARCHIVED" | "AVAILABLE" | "DELETED" | "RESTORED" | "RESTORING" | "UPLOADING";
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  mediaSizeBytes?: number;
  mediaSubject?: string;
  /**
   * Allowed values: Trunk, Station, Consult, Screen, Snippet, Video
   */
  mediaSubtype?: "Trunk" | "Station" | "Consult" | "Screen" | "Snippet" | "Video";
  /**
   * Allowed values: CALL, CHAT, EMAIL, SCREEN
   */
  mediaType?: "CALL" | "CHAT" | "EMAIL" | "SCREEN";
  name?: string;
  /**
   * The status of the orphaned recording's conversation.
   * Allowed values: NO_CONVERSATION, UNKNOWN_CONVERSATION, CONVERSATION_NOT_COMPLETE, CONVERSATION_NOT_EVALUATED, EVALUATED
   */
  orphanStatus?: "NO_CONVERSATION" | "UNKNOWN_CONVERSATION" | "CONVERSATION_NOT_COMPLETE" | "CONVERSATION_NOT_EVALUATED" | "EVALUATED";
  providerEndpoint?: Endpoint;
  /**
   * Allowed values: EDGE, CHAT, EMAIL, SCREEN_RECORDING, PUREENGAGE, PURECONNECT
   */
  providerType?: "EDGE" | "CHAT" | "EMAIL" | "SCREEN_RECORDING" | "PUREENGAGE" | "PURECONNECT";
  recording?: Recording;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  recoveredTime?: string;
  /**
   * Allowed values: af-south-1, ap-east-1, ap-northeast-1, ap-northeast-2, ap-northeast-3, ap-south-1, ap-southeast-1, ap-southeast-2, ap-southeast-3, ca-central-1, eu-central-1, eu-central-2, eu-west-1, eu-west-2, eu-west-3, me-central-1, mx-central-1, sa-east-1, us-east-1, us-west-2
   */
  region?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * An identifier used during recovery operations by the supplying hybrid platform to track back and determine which interaction this recording is associated with
   */
  sourceOrphaningId?: string;
}

export interface OrphanRecordingListing {
  entities?: OrphanRecording[];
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

export interface OrphanUpdateRequest {
  /**
   * The orphan recording's archive date. Must be greater than 1 day from now if set. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  archiveDate?: string;
  /**
   * A conversation Id that this orphan's recording is to be attached to. If not present, the conversationId will be deduced from the recording media.
   */
  conversationId?: string;
  /**
   * The orphan recording's delete date. Must be greater than archiveDate and exportDate if set, otherwise one day from now. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  deleteDate?: string;
  /**
   * The orphan recording's export date. Must be greater than 1 day from now if set. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  exportDate?: string;
  /**
   * IntegrationId to access AWS S3 bucket for export. This field is required if exportDate is set.
   */
  integrationId?: string;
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

export interface PaymentLineItem {
  /**
   * The display name for the item.
   */
  name?: string;
  /**
   * The price of the item.
   */
  price?: number;
}

export interface PaymentRequest {
  /**
   * The merchant's two-letter ISO 3166 country code.
   */
  countryCode?: string;
  /**
   * The three-letter ISO 4217 currency code for the payment.
   */
  currencyCode?: string;
  /**
   * The items that make up the order.
   */
  lineItems?: PaymentLineItem[];
  /**
   * The total price of the order.
   */
  orderTotal: number;
  /**
   * The payment platform being used (e.g. Apple Pay)
   * Allowed values: ApplePay
   */
  paymentPlatform?: "ApplePay";
  /**
   * The available shipping options.
   */
  shippingOptions?: PaymentLineItem[];
}

export interface PaymentResponse {
  /**
   * The reason the payment request failed.
   */
  failureReason?: string;
  /**
   * Reference to the ID of the original payment request message this response is for.
   */
  originatingMessageId?: string;
  /**
   * The status of the payment transaction.
   * Allowed values: Completed, Failed
   */
  paymentStatus?: "Completed" | "Failed";
}

export interface PhoneNumber {
  /**
   * Whether this phone number can accept SMS messages.
   */
  acceptsSMS?: boolean;
  /**
   * The detected country code from the provided phone number. This field is not user-writeable and will only be set when the provided phone number could be read as E164. Max: 4 characters.
   */
  countryCode?: string;
  /**
   * The displayed form of the phone number string. Users should input the phone number in this field, but it will be altered by the API on write. If the phone number can be read as E164, the value will be replaced with international formatted-version of the number. If the number cannot be read as E164, the value will be preserved as-is. In both cases, the provided input string will be copied to the userInput field. Max: 512 characters.
   */
  display?: string;
  /**
   * The E164-formatted form of the provided phone number. This field is not user-writeable and will only be set when the provided phone number could be read as E164.
   */
  e164?: string;
  /**
   * An optional extension for the provided phone number.
   */
  extension?: number;
  /**
   * The country code that will be used for E164 conversion of a provided phone number. If the country code is omitted from the provided phone number, the country code provided in this field will be used during the E164 conversion attempt. If this field is left empty, the default country code for any provided phone number that does not explicitly include a country code is assumed to be +1 (North America).
   */
  normalizationCountryCode?: string;
  /**
   * The user-inputted phone number string that was provided to the display field on write. This field is not user-writeable and will always be set by the system.
   */
  userInput?: string;
}

export interface Policy {
  /**
   * Actions
   */
  actions?: PolicyActions;
  /**
   * Conditions
   */
  conditions?: PolicyConditions;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate?: string;
  description?: string;
  enabled?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Conditions and actions per media type
   */
  mediaPolicies?: MediaPolicies;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  modifiedDate?: string;
  name?: string;
  order?: number;
  policyErrors?: PolicyErrors;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface PolicyActions {
  /**
   * true to delete the recording associated with the conversation regardless of the values of retainRecording or deleteRecording. Default = false
   */
  alwaysDelete?: boolean;
  assignCalibrations?: CalibrationAssignment[];
  assignEvaluations?: EvaluationAssignment[];
  assignMeteredAssignmentByAgent?: MeteredAssignmentByAgent[];
  assignMeteredEvaluations?: MeteredEvaluationAssignment[];
  assignSurveys?: SurveyAssignment[];
  /**
   * true to delete the recording associated with the conversation. If retainRecording = true, this will be ignored. Default = false
   */
  deleteRecording?: boolean;
  initiateScreenRecording?: InitiateScreenRecording;
  /**
   * Policy action for exporting recordings using an integration to 3rd party s3.
   */
  integrationExport?: IntegrationExport;
  /**
   * true to retain the recording associated with the conversation. Default = true
   */
  retainRecording?: boolean;
  retentionDuration?: RetentionDuration;
}

export interface PolicyConditions {
  /**
   * This condition is to filter out conversation with and without customer participation.
   * Allowed values: YES, NO
   */
  customerParticipation?: "YES" | "NO";
  dateRanges?: string[];
  directions?: string[];
  duration?: DurationCondition;
  forQueues?: Queue[];
  /**
   * List of users to apply this policy to. Each user object can include the 'id' field containing the user's unique identifier. Example: [{"id":"<userId>"}].
   */
  forUsers?: PolicyUser[];
  mediaTypes?: string[];
  /**
   * Teams to match conversations against
   */
  teams?: Team[];
  timeAllowed?: TimeAllowed;
  wrapupCodes?: WrapupCode[];
}

export interface PolicyCreate {
  /**
   * Actions
   */
  actions?: PolicyActions;
  /**
   * Conditions
   */
  conditions?: PolicyConditions;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate?: string;
  description?: string;
  enabled?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Conditions and actions per media type
   */
  mediaPolicies?: MediaPolicies;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  modifiedDate?: string;
  /**
   * The policy name.
   */
  name: string;
  order?: number;
  policyErrors?: PolicyErrors;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface PolicyEntityListing {
  entities?: Policy[];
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

export interface PolicyErrorMessage {
  correlationId?: string;
  errorCode?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  insertDate?: string;
  statusCode?: number;
  userMessage?: Record<string, unknown>;
  userParams?: UserParam[];
  userParamsMessage?: string;
}

export interface PolicyErrors {
  policyErrorMessages?: PolicyErrorMessage[];
}

export interface PolicyUpdate {
  enabled?: boolean;
}

export interface PolicyUser {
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
   * User ID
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

export interface PublishedSurveyFormReference {
  /**
   * The context id of this form.
   */
  contextId?: string;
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

export interface QuickReply {
  /**
   * Specifies the type of action that is triggered upon clicking the quick reply. Currently, the only supported action is "Message" which sends a message using the quick reply text.
   * Allowed values: Message
   */
  action?: "Message";
  /**
   * Indicates if the quick reply option is selected by end customer
   */
  isSelected?: boolean;
  /**
   * Content of the textback payload after clicking a quick reply
   */
  payload?: string;
  /**
   * Text to show inside the quick reply. This is also used as the response text after clicking on the quick reply.
   */
  text?: string;
  /**
   * The location of the image file associated with quick reply
   */
  url?: string;
}

export interface ReceivedReplyMessage {
  /**
   * Text to show in the subtitle.
   */
  subtitle?: string;
  /**
   * Text to show in the title.
   */
  title?: string;
}

export interface Recording {
  actualTranscodeTimeMs?: number;
  /**
   * Annotations that belong to the recording.
   */
  annotations?: Annotation[];
  /**
   * The date the recording will be archived. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  archiveDate?: string;
  /**
   * The type of archive medium used. Example: CloudArchive
   * Allowed values: CLOUDARCHIVE
   */
  archiveMedium?: "CLOUDARCHIVE";
  /**
   * List of associated conversation IDs
   */
  associatedConversationIds?: string[];
  conversationId?: string;
  /**
   * The creation time of the recording. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  creationTime?: string;
  /**
   * The date the recording will be deleted. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  deleteDate?: string;
  /**
   * Represents an email transcript
   */
  emailTranscript?: RecordingEmailMessage[];
  /**
   * The end time of the recording. Null when there is no playable media.
   */
  endTime?: string;
  estimatedTranscodeTimeMs?: number;
  /**
   * The date the recording will be exported. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  exportDate?: string;
  /**
   * The date the recording was exported. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  exportedDate?: string;
  /**
   * Represents the current file state for a recording. Examples: Uploading, Archived, etc
   * Allowed values: ARCHIVED, AVAILABLE, DELETED, RESTORED, RESTORING, UPLOADING, ERROR
   */
  fileState?: "ARCHIVED" | "AVAILABLE" | "DELETED" | "RESTORED" | "RESTORING" | "UPLOADING" | "ERROR";
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * How many archive restorations the organization is allowed to have. Deprecated - Always returns 10000 since the restoration limit is no longer enforced.
   */
  maxAllowedRestorationsForOrg?: number;
  /**
   * The media type of the recording. This could be audio, chat, messaging, email, or screen.
   */
  media?: string;
  /**
   * The media subject of the recording.
   */
  mediaSubject?: string;
  /**
   * The media subtype of the recording.
   * Allowed values: Trunk, Station, Consult, Screen, Snippet, Video
   */
  mediaSubtype?: "Trunk" | "Station" | "Consult" | "Screen" | "Snippet" | "Video";
  /**
   * The different mediaUris for the recording. Null when there is no playable media.
   */
  mediaUris?: Record<string, MediaResult>;
  /**
   * Represents a messaging transcript
   */
  messagingTranscript?: RecordingMessagingMessage[];
  name?: string;
  /**
   * The start time of the full recording, before any segment access restrictions are applied. Null when there is no playable media. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  originalRecordingStartTime?: string;
  /**
   * Duration of transcoded media in milliseconds
   */
  outputDurationMs?: number;
  /**
   * Size of transcoded media in bytes. 0 if there is no transcoded media.
   */
  outputSizeInBytes?: number;
  path?: string;
  /**
   * Status of a recording that cannot be returned because of an error
   * Allowed values: EMAIL_TRANSCRIPT_TOO_LARGE
   */
  recordingErrorStatus?: "EMAIL_TRANSCRIPT_TOO_LARGE";
  /**
   * Role of the file recording. It can be either customer_experience or adhoc.
   * Allowed values: CUSTOMER_EXPERIENCE, ADHOC
   */
  recordingFileRole?: "CUSTOMER_EXPERIENCE" | "ADHOC";
  /**
   * The remaining archive restorations the organization has. Deprecated - Always returns 10000 since the restoration limit is no longer enforced.
   */
  remainingRestorationsAllowedForOrg?: number;
  /**
   * The amount of time a restored recording will remain restored before being archived again. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  restoreExpirationTime?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The session id represents an external resource id, such as email, call, chat, etc
   */
  sessionId?: string;
  /**
   * The start time of the recording. Null when there is no playable media.
   */
  startTime?: string;
  /**
   * Represents a chat transcript
   */
  transcript?: ChatMessage[];
  /**
   * The users participating in the conversation
   */
  users?: User[];
}

export interface RecordingAttachment {
  /**
   * Suggested file name for attachment.
   */
  fileName?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The type of attachment this instance represents.
   * Allowed values: Image, Video, Audio, File, Link
   */
  mediaType?: "Image" | "Video" | "Audio" | "File" | "Link";
  /**
   * Attachment mime type.
   */
  mime?: string;
  /**
   * Text associated with attachment such as an image caption.
   */
  text?: string;
  /**
   * URL of the attachment.
   */
  url?: string;
}

/**
 * Story object.
 */
export interface RecordingContentStory {
  /**
   * ID of the ephemeral story being replied to.
   */
  replyToId?: string;
  /**
   * Type of ephemeral story attachment.
   * Allowed values: Mention, Reply
   */
  type?: "Mention" | "Reply";
  /**
   * URL to the ephemeral story.
   */
  url?: string;
}

export interface RecordingEmailMessage {
  attachments?: EmailAttachment[];
  bcc?: EmailAddress[];
  cc?: EmailAddress[];
  from?: EmailAddress;
  htmlBody?: string;
  id?: string;
  /**
   * Indicates the address to which the author of the message suggests that replies be sent
   */
  replyTo?: EmailAddress;
  subject?: string;
  textBody?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  time?: string;
  to?: EmailAddress[];
}

export interface RecordingEncryptionConfiguration {
  /**
   * The api id for Hawk Authentication. Null if keyConfigurationType is KmsSymmetric
   */
  apiId?: string;
  /**
   * The api shared symmetric key used for hawk authentication. Null if keyConfigurationType is KmsSymmetric
   */
  apiKey?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Type should be LocalKeyManager or KmsSymmetric when create or update Key configurations; 'Native' for disabling configuration.
   * Allowed values: KmsSymmetric, LocalKeyManager, Native, None
   */
  keyConfigurationType: "KmsSymmetric" | "LocalKeyManager" | "Native" | "None";
  /**
   * The error message related to the configuration
   */
  lastError?: ErrorBody;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * When keyConfigurationType is LocalKeyManager, this should be the url for decryption and must specify the path to where GenesysCloud can requests decryption. When keyConfigurationType is KmsSymmetric, this should be the arn to the key alias for the master key
   */
  url: string;
}

export interface RecordingEncryptionConfigurationListing {
  entities?: RecordingEncryptionConfiguration[];
  selfUri?: string;
  total?: number;
}

export interface RecordingForm {
  /**
   * The id of the canned response which was used to create the form.
   */
  cannedResponseId?: string;
  /**
   * Form pages.
   */
  formPages?: RecordingFormPage[];
  /**
   * The introduction component, used to give an intro into what the form entails.
   */
  introduction?: RecordingIntroduction;
  /**
   * Reference to the id of the original message.
   */
  originatingMessageId?: string;
  /**
   * Defines the initial prompt message structure containing title and subtitle fields that are displayed to the end user when a form requires completion.
   */
  receivedMessage?: ReceivedReplyMessage;
  /**
   * The reply message after the user has filled out the form received.
   */
  replyMessage?: ReceivedReplyMessage;
  /**
   * Content of the payload included in the Form response.
   */
  response?: RecordingFormResponseComponent[];
}

export interface RecordingFormPage {
  /**
   * Page components in this form page.
   */
  pageComponents?: RecordingFormPageComponent[];
  /**
   * Text to show in the subtitle.
   */
  subtitle?: string;
  /**
   * Text to show in the title.
   */
  title?: string;
}

export interface RecordingFormPageComponent {
  /**
   * Date Picker content.
   */
  datePicker?: DatePicker;
  /**
   * Type of this form component element.
   * Allowed values: ListPicker, DatePicker, WheelPicker, Input
   */
  formComponentType?: "ListPicker" | "DatePicker" | "WheelPicker" | "Input";
  /**
   * Input content.
   */
  input?: RecordingInput;
  /**
   * List Picker content.
   */
  listPicker?: ListPicker;
  /**
   * Wheel Picker content.
   */
  wheelPicker?: RecordingWheelPicker;
}

export interface RecordingFormResponseComponent {
  /**
   * The content object capturing component response from the original message.
   */
  component?: RecordingFormResponseContent;
  /**
   * The id of the component in the original message.
   */
  id?: string;
}

export interface RecordingFormResponseContent {
  /**
   * Button response content.
   */
  buttonResponse?: ButtonResponse;
  /**
   * Type of this content element.
   * Allowed values: ButtonResponse
   */
  contentType?: "ButtonResponse";
}

export interface RecordingInput {
  /**
   * Unique identifier for the input.
   */
  id?: string;
  /**
   * Text response from end customer.
   */
  responseText?: string;
  /**
   * Additional text providing more details about the input field(s).
   */
  subtitle?: string;
  /**
   * The main text displayed for the input field(s).
   */
  title?: string;
}

export interface RecordingIntroduction {
  /**
   * Text to show in the subtitle.
   */
  subtitle?: string;
  /**
   * Text to show in the title.
   */
  title?: string;
}

export interface RecordingJob {
  /**
   * Date when the job was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Error occurred during the job execution
   * @readonly
   */
  errorMessage?: string;
  /**
   * Get IDs of recordings that the bulk job failed for
   * @readonly
   */
  failedRecordings?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Progress in percentage based on the number of recordings
   * @readonly
   */
  percentProgress?: number;
  /**
   * Original query of the job.
   * @readonly
   */
  recordingJobsQuery?: RecordingJobsQuery;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The current state of the job.
   * Allowed values: FULFILLED, PENDING, READY, PROCESSING, CANCELLED, FAILED
   */
  state: "FULFILLED" | "PENDING" | "READY" | "PROCESSING" | "CANCELLED" | "FAILED";
  /**
   * Total number of conversations affected.
   * @readonly
   */
  totalConversations?: number;
  /**
   * Total number of recordings that the bulk job failed to process.
   * @readonly
   */
  totalFailedRecordings?: number;
  /**
   * Total number of recordings have been processed.
   * @readonly
   */
  totalProcessedRecordings?: number;
  /**
   * Total number of recordings affected.
   * @readonly
   */
  totalRecordings?: number;
  /**
   * Total number of recordings that have been skipped.
   * @readonly
   */
  totalSkippedRecordings?: number;
  /**
   * Details of the user created the job
   * @readonly
   */
  user?: AddressableEntityRef;
}

export interface RecordingJobEntityListing {
  entities?: RecordingJob[];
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

export interface RecordingJobFailedRecording {
  /**
   * Conversation
   * @readonly
   */
  conversation?: AddressableEntityRef;
  /**
   * Recording
   * @readonly
   */
  recording?: AddressableEntityRef;
}

export interface RecordingJobsQuery {
  /**
   * Operation to perform bulk task. If the operation will cause the delete date of a recording to be older than the export date, the export date will be adjusted to the delete date.
   * Allowed values: ARCHIVE, DELETE, EXPORT
   */
  action: "ARCHIVE" | "DELETE" | "EXPORT";
  /**
   * The number of days after each recording's creation date when the action will be performed. If screenRecordingActionAge is also provided, this value is only used for non-screen recordings. Otherwise this value is used for all recordings.
   */
  actionAge?: number;
  /**
   * The date when the action will be performed. If screenRecordingActionDate is also provided, this value is only used for non-screen recordings. Otherwise this value is used for all recordings. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  actionDate?: string;
  /**
   * As an alternative to conversationQuery, specify the date and time range of conversations that are older than 5 years to query.Results will include all conversations that had activity during the interval. This is supported only when querying for conversations older than 5 years;conversationQuery must not be provided when this is provided. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss.Interval duration must not exceed 6 months. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  agedConversationInterval?: string;
  /**
   * For DELETE action, setting this to true will clear any pending exports for recordings. This field is only used for DELETE action. Default value = false
   */
  clearExport?: boolean;
  /**
   * Conversation Query. Note: After the recording is created, it might take up to 48 hours for the recording to be included in the submitted job query.  This result depends on the analytics data lake job completion. See also: https://developer.genesys.cloud/analyticsdatamanagement/analytics/jobs/conversation-details-job#data-availability.
   */
  conversationQuery?: AsyncConversationQuery;
  /**
   * Whether to include policy-based recordings for the action, default value = true
   */
  includePolicyBasedRecordings?: boolean;
  /**
   * Whether to include recordings with PCI DSS and/or PII data, default value = false
   */
  includeRecordingsWithSensitiveData?: boolean;
  /**
   * Whether to include Screen recordings for the action, default value = true
   */
  includeScreenRecordings?: boolean;
  /**
   * Whether to include snippet recordings for the action, default value = true
   */
  includeSnippetRecordings?: boolean;
  /**
   * IntegrationId to Access AWS S3 bucket for bulk recording exports. This field is required and used only for EXPORT action.
   */
  integrationId?: string;
  /**
   * The number of days after each screen recording's creation date when the action will be performed. If this is provided then includeScreenRecordings must be true.
   */
  screenRecordingActionAge?: number;
  /**
   * The date when the action will be performed for screen recordings. If this is provided then includeScreenRecordings must be true. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  screenRecordingActionDate?: string;
}

export interface RecordingLocation {
  /**
   * Location postal address.
   */
  address?: string;
  /**
   * Latitude of the location.
   */
  latitude?: number;
  /**
   * Longitude of the location.
   */
  longitude?: number;
  /**
   * Location name.
   */
  text?: string;
  /**
   * URL of the Location.
   */
  url?: string;
}

export interface RecordingMessageReceipt {
  /**
   * The id of the message receipt. Message receipts will have the same ID as the message they reference.
   */
  id?: string;
  /**
   * List of reasons for a message receipt that indicates the message has failed. Only used with Failed status.
   */
  reasons?: RecordingMessageReceiptReason[];
  /**
   * Original time of the event (receipt). Example: delivery receipt time, read receipt time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  receiptTime?: string;
  /**
   * The message receipt status
   * Allowed values: Sent, Delivered, Read, Failed, Published, Removed, Modified
   */
  status?: "Sent" | "Delivered" | "Read" | "Failed" | "Published" | "Removed" | "Modified";
}

export interface RecordingMessageReceiptReason {
  /**
   * The reason code for the failed message receipt
   * Allowed values: MessageExpired, RateLimited, MessageNotAllowed, GeneralError, UnsupportedMessage, UnknownMessage, InvalidMessageStructure, InvalidDestination, ServerError, MediaTypeNotAllowed, InvalidMediaContentLength, RecipientOptedOut, DataFiltered
   */
  code?: string;
  /**
   * Description of the reason for the failed message receipt
   */
  message?: string;
}

export interface RecordingMessagingMessage {
  /**
   * Button Response selected by user for this message.
   */
  buttonResponse?: ButtonResponse;
  /**
   * List of Button Response selected by user for this message.
   */
  buttonResponses?: ButtonResponse[];
  /**
   * List of cards offered for this message
   */
  cards?: Card[];
  /**
   * Indicates the content type for this message
   * Allowed values: QuickReply, Story, Card, Carousel, Attachment, Location, Notification, GenericTemplate, ListTemplate, Postback, Reactions, Mention, ButtonResponse, DatePicker, ListPicker, InteractiveApplication, PaymentRequest, PaymentResponse, Form, RichLink, RoadsideAssistance, NotificationResponse
   */
  contentType?: string;
  /**
   * DatePicker content object.
   */
  datePicker?: DatePicker;
  /**
   * List of event elements
   */
  events?: ConversationMessageEvent[];
  /**
   * Form content.
   */
  form?: RecordingForm;
  /**
   * The message sender session id.
   */
  from?: string;
  /**
   * The PureCloud external contact sender details.
   */
  fromExternalContact?: ExternalContact;
  /**
   * The user who sent this message.
   */
  fromUser?: User;
  /**
   * A globally unique identifier for this communication.
   */
  id?: string;
  /**
   * InteractiveApplication content.
   */
  interactiveApplication?: InteractiveApplication;
  /**
   * ListPicker content object.
   */
  listPicker?: ListPicker;
  /**
   * List of media objects attached  with this message.
   */
  messageMediaAttachments?: MessageMediaAttachment[];
  /**
   * List of message receipts
   */
  messageReceipts?: RecordingMessageReceipt[];
  /**
   * List of message stickers attached with this message.
   */
  messageStickerAttachments?: MessageStickerAttachment[];
  /**
   * The content of this message.
   */
  messageText?: string;
  /**
   * Notification Response content.
   */
  notificationResponse?: RecordingNotificationResponse;
  /**
   * Template notification content.
   */
  notificationTemplate?: RecordingNotificationTemplate;
  /**
   * A globally unique identifier for the participant on this communication.
   */
  participantId?: string;
  /**
   * Payment request content.
   */
  paymentRequest?: PaymentRequest;
  /**
   * Payment response content.
   */
  paymentResponse?: PaymentResponse;
  /**
   * A well known string that specifies the purpose or type of the participant on this communication.
   */
  purpose?: string;
  /**
   * A globally unique identifier for the queue involved in this communication.
   */
  queue?: AddressableEntityRef;
  /**
   * List of quick reply options offered with this message.
   */
  quickReplies?: QuickReply[];
  /**
   * Rich Link content.
   */
  richLink?: RichLink;
  /**
   * Roadside Assistance content.
   */
  roadsideAssistance?: RecordingRoadsideAssistance;
  /**
   * For social media messages, the visibility of the message in the originating social platform
   * Allowed values: Public, Private
   */
  socialVisibility?: "Public" | "Private";
  /**
   * Status of the message
   */
  status?: string;
  /**
   * Ephemeral story content.
   */
  story?: RecordingContentStory;
  /**
   * The time when the message was sent. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  timestamp?: string;
  /**
   * The message recipient.
   */
  to?: string;
  /**
   * A globally unique identifier for the workflow involved in this communication.
   */
  workflow?: AddressableEntityRef;
}

export interface RecordingMetadata {
  /**
   * Annotations that belong to the recording. Populated when recording filestate is AVAILABLE.
   */
  annotations?: Annotation[];
  /**
   * The date the recording will be archived. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  archiveDate?: string;
  /**
   * The type of archive medium used. Example: CloudArchive
   * Allowed values: CLOUDARCHIVE
   */
  archiveMedium?: "CLOUDARCHIVE";
  conversationId?: string;
  /**
   * The date the recording will be deleted. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  deleteDate?: string;
  endTime?: string;
  /**
   * The date the recording will be exported. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  exportDate?: string;
  /**
   * The date the recording was exported. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  exportedDate?: string;
  /**
   * Represents the current file state for a recording. Examples: Uploading, Archived, etc
   * Allowed values: ARCHIVED, AVAILABLE, DELETED, RESTORED, RESTORING, UPLOADING, ERROR
   */
  fileState?: "ARCHIVED" | "AVAILABLE" | "DELETED" | "RESTORED" | "RESTORING" | "UPLOADING" | "ERROR";
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * How many archive restorations the organization is allowed to have. Deprecated - Always returns 10000 since the restoration limit is no longer enforced.
   */
  maxAllowedRestorationsForOrg?: number;
  /**
   * The type of media that the recording is. At the moment that could be audio, chat, email, or message.
   */
  media?: string;
  /**
   * The recording media subject.
   */
  mediaSubject?: string;
  /**
   * The recording media subtype.
   * Allowed values: Trunk, Station, Consult, Screen, Snippet, Video
   */
  mediaSubtype?: "Trunk" | "Station" | "Consult" | "Screen" | "Snippet" | "Video";
  name?: string;
  path?: string;
  /**
   * The region the source recording is stored in
   * Allowed values: af-south-1, ap-east-1, ap-northeast-1, ap-northeast-2, ap-northeast-3, ap-south-1, ap-southeast-1, ap-southeast-2, ap-southeast-3, ca-central-1, eu-central-1, eu-central-2, eu-west-1, eu-west-2, eu-west-3, me-central-1, mx-central-1, sa-east-1, us-east-1, us-west-2
   */
  region?: string;
  /**
   * The remaining archive restorations the organization has. Deprecated - Always returns 10000 since the restoration limit is no longer enforced.
   */
  remainingRestorationsAllowedForOrg?: number;
  /**
   * The amount of time a restored recording will remain restored before being archived again. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  restoreExpirationTime?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The session id represents an external resource id, such as email, call, chat, etc
   */
  sessionId?: string;
  /**
   * The start time of the recording for screen recordings. Null for other types.
   */
  startTime?: string;
}

export interface RecordingNotificationResponse {
  /**
   * The status of the notification response.
   * Allowed values: Accepted, Declined
   */
  notificationStatus?: "Accepted" | "Declined";
  /**
   * The localized display text of the user's response (e.g. "Yes").
   */
  notificationText?: string;
  /**
   * Reference to the ID of the original outbound notification message this response is for (e.g. the Apple requestIdentifier).
   */
  originatingMessageId?: string;
  /**
   * The business context reference associated with the notification (e.g. order ID, case ID). May be empty if the provider does not return it.
   */
  referenceId?: string;
}

export interface RecordingNotificationTemplate {
  /**
   * The template body.
   */
  body?: RecordingTemplateBody;
  /**
   * Template buttons
   */
  buttons?: RecordingTemplateButton[];
  /**
   * The template carousel
   */
  carousel?: RecordingTemplateCarousel;
  /**
   * The template footer.
   */
  footer?: RecordingTemplateFooter;
  /**
   * The template header.
   */
  header?: RecordingTemplateHeader;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Template language.
   */
  language?: string;
}

export interface RecordingRetention {
  /**
   * The date the recording will be archived. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  archiveDate?: string;
  /**
   * The type of archive medium used. Example: CloudArchive
   * Allowed values: CLOUDARCHIVE
   */
  archiveMedium?: "CLOUDARCHIVE";
  conversationId?: string;
  /**
   * The creation time of the recording. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  creationTime?: string;
  /**
   * The date the recording will be deleted. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  deleteDate?: string;
  /**
   * The date the recording will be exported. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  exportDate?: string;
  /**
   * The date the recording was exported. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  exportedDate?: string;
  recordingId?: string;
}

export interface RecordingRetentionCursorEntityListing {
  entities?: RecordingRetention[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface RecordingRoadsideAssistance {
  /**
   * If the user provided their own phone number.
   */
  isDevicePhoneNumber?: boolean;
  /**
   * User Location object.
   */
  location?: RecordingLocation;
  /**
   * The counter of the message.
   */
  messageNumber?: number;
  /**
   * Phone number the user provided.
   */
  phoneNumber?: string;
  /**
   * The Roadside Assistance message text.
   */
  text?: string;
}

export interface RecordingSettings {
  /**
   * Whether hierarchy access control using the Reports To management chain is enabled for the organization
   */
  hierarchyAccessControlEnabled?: boolean;
  /**
   * Upper limit that maxSimultaneousStreams can be configured
   */
  maxConfigurableScreenRecordingStreams?: number;
  /**
   * Maximum number of simultaneous screen recording streams
   */
  maxSimultaneousStreams?: number;
  /**
   * The duration in minutes for which the generated URL for recording batch download remains valid.The default duration is set to 60 minutes, with a minimum allowable duration of 2 minutes and a maximum of 60 minutes.
   */
  recordingBatchDownloadUrlTtl?: number;
  /**
   * The duration in minutes for which the generated URL for recording playback remains valid.The default duration is set to 60 minutes, with a minimum allowable duration of 2 minutes and a maximum of 60 minutes.
   */
  recordingPlaybackUrlTtl?: number;
  /**
   * Store call recordings in the region where they are intended to be recorded, otherwise in the organization's home region
   */
  regionalRecordingStorageEnabled?: boolean;
  /**
   * Whether to stop recording in conference when only external participants remain
   */
  stopRecordingWhenOnlyExternalParticipants?: boolean;
}

export interface RecordingTemplateBody {
  /**
   * Template parameters for placeholders in template.
   */
  text?: string;
}

export interface RecordingTemplateButton {
  /**
   * Index of the button in the list.
   */
  index?: number;
  /**
   * Indicates if the button is selected by end customer.
   */
  isSelected?: boolean;
  /**
   * Button phone number.
   */
  phoneNumber?: string;
  /**
   * Button text message.
   */
  text?: string;
  /**
   * Specifies the type of the button.
   * Allowed values: QuickReply, PhoneNumber, Url
   */
  type?: "QuickReply" | "PhoneNumber" | "Url";
  /**
   * Button URL link.
   */
  url?: string;
}

export interface RecordingTemplateCard {
  /**
   * The template body.
   */
  body?: RecordingTemplateBody;
  /**
   * Template buttons.
   */
  buttons?: RecordingTemplateButton[];
  /**
   * The template header.
   */
  header?: RecordingTemplateHeader;
}

export interface RecordingTemplateCarousel {
  /**
   * An array of template card objects.
   */
  cards?: RecordingTemplateCard[];
}

export interface RecordingTemplateFooter {
  /**
   * Footer text.
   */
  text?: string;
}

export interface RecordingTemplateHeader {
  /**
   * Media template header image.
   */
  media?: RecordingAttachment;
  /**
   * Header text.
   */
  text?: string;
  /**
   * Template header type.
   * Allowed values: Text, Media
   */
  type?: "Text" | "Media";
}

export interface RecordingUploadReport {
  /**
   * The report id.
   */
  id?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * For COMPLETED tasks, the signed url to download the report.
   */
  signedUrl?: string;
  /**
   * The current status of the upload report.
   * Allowed values: InProgress, Completed, Failed
   */
  state?: "InProgress" | "Completed" | "Failed";
}

export interface RecordingUploadReportRequest {
  /**
   * Report will include uploads since this date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateSince: string;
  /**
   * Report will include uploads with this status
   * Allowed values: Pending, Success, Failure, WaitForConversation
   */
  uploadStatus?: "Pending" | "Success" | "Failure" | "WaitForConversation";
}

export interface RecordingWheelPicker {
  /**
   * Optional unique identifier to help map component replies to form messages where multiple Wheel Pickers can be present.
   */
  id?: string;
  /**
   * An array of options in the Wheel Picker.
   */
  items?: RecordingWheelPickerItem[];
}

export interface RecordingWheelPickerItem {
  /**
   * Unique identifier for the wheel picker item.
   */
  id?: string;
  /**
   * Indicates if the item is selected by end customer.
   */
  isSelected?: boolean;
  /**
   * The main text displayed for the item.
   */
  title?: string;
  /**
   * The value of the item
   */
  value?: string;
}

export interface ResolutionDetailQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: ResolutionDetailQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface ResolutionDetailQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: ResolutionDetailQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: ResolutionDetailQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface ResolutionDetailQueryPredicate {
  /**
   * Left hand side for metric predicates
   * Allowed values: nNextContactAvoided
   */
  metric?: "nNextContactAvoided";
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for metric predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for metric predicates
   */
  value?: string;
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

export interface RetentionDuration {
  archiveRetention?: ArchiveRetention;
  deleteRetention?: DeleteRetention;
}

export interface RichLink {
  /**
   * Footer text for the Rich Link.
   */
  footer?: string;
  /**
   * Header for the Rich Link.
   */
  header?: RichLinkHeader;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Text for the body of the Rich Link.
   */
  text?: string;
  /**
   * Url for the Rich Link.
   */
  url?: string;
  /**
   * Label for the URL of the Rich link.
   */
  urlLabel?: string;
}

export interface RichLinkHeader {
  /**
   * Describes the Rich Link header type.
   * Allowed values: Text, Image, File, Video
   */
  type?: "Text" | "Image" | "File" | "Video";
  /**
   * Rich Link header URL.
   */
  url?: string;
  /**
   * Rich Link header text value.
   */
  value?: string;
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

export interface ScreenRecordingActiveSessions {
  /**
   * Current concurrent active screen recordings count for organization
   */
  count?: number;
}

export interface ScreenRecordingMetaData {
  main?: boolean;
  mediaId?: string;
  originX?: number;
  originY?: number;
  primary?: boolean;
  screenId?: string;
  trackId?: string;
}

export interface ScreenRecordingMetaDataRequest {
  metaData?: ScreenRecordingMetaData[];
  participantJid?: string;
  roomId?: string;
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

export interface SegmentDetailQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: SegmentDetailQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface SegmentDetailQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: SegmentDetailQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: SegmentDetailQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface SegmentDetailQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: addressFrom, addressTo, agentAssistantId, agentOwned, ani, authenticated, bargedParticipantId, callbackNumber, callbackScheduledTime, canonicalExternalContactId, cleared, coachedParticipantId, conference, deliveryPushed, deliveryStatus, destinationAddress, destinationConversationId, detectedSpeechEnd, detectedSpeechStart, direction, disconnectType, dnis, edgeId, engagementSource, errorCode, exitReason, extendedDeliveryStatus, externalContactId, externalOrganizationId, flaggedReason, flowId, flowName, flowOutType, flowOutcome, flowOutcomeId, flowOutcomeValue, flowVersion, groupId, journeyActionId, journeyActionMapId, journeyCustomerId, journeyCustomerIdType, journeyCustomerSessionId, mediaCount, mediaType, messageType, monitoredParticipantId, outboundCampaignId, outboundContactId, outboundContactListId, participantName, protocolCallId, provider, purpose, queueId, recording, remote, remoteNameDisplayable, requestedLanguageId, requestedRouting, requestedRoutingSkillId, scoredAgentId, screenMonitoredUserId, screenRecording, scriptId, segmentEnd, segmentType, sessionDnis, sipResponseCode, skillExpressionId, snippetRecording, subject, teamId, transferTargetAddress, transferTargetName, transferType, usedRouting, userId, wrapUpCode, wrapUpNote
   */
  dimension?: string;
  /**
   * Left hand side for metric predicates
   * Allowed values: tSegmentDuration
   */
  metric?: "tSegmentDuration";
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Left hand side for property predicates
   */
  property?: string;
  /**
   * Left hand side for property predicates
   * Allowed values: bool, integer, real, date, string, uuid
   */
  propertyType?: "bool" | "integer" | "real" | "date" | "string" | "uuid";
  /**
   * Right hand side for dimension, metric, or property predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension, metric, or property predicates
   */
  value?: string;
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

export interface SnippetRecordingSettings {
  /**
   * The number of days after a snippet recording has ended before it is archived. Use -1 to never archive, or a positive number
   */
  daysToArchive?: number;
  /**
   * The number of days after a snippet recording has ended before it is deleted. Use -1 to retain indefinitely, or a positive number
   */
  daysToDelete?: number;
  /**
   * The aws-s3-recording-bulk-actions-integration used for snippet recording exports.
   */
  exportIntegration?: DomainEntityRef;
}

export interface StarrableDivision {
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

export interface SurveyAssignment {
  /**
   * The URI reference to the flow associated with this survey.
   */
  flow?: DomainEntityRef;
  /**
   * An ISO 8601 repeated interval consisting of the number of repetitions, the start datetime, and the interval (e.g. R2/2018-03-01T13:00:00Z/P1M10DT2H30M). Total duration must not exceed 90 days.
   */
  inviteTimeInterval?: string;
  /**
   * Validated email domain, required
   */
  sendingDomain: string;
  /**
   * User together with sendingDomain used to send email, null to use no-reply
   */
  sendingUser?: string;
  /**
   * The survey form used for this survey.
   */
  surveyForm?: PublishedSurveyFormReference;
  /**
   * If true, the survey invitation send time will be calculated using the threading timeline. If false or unspecified, a fixed 72-hour delay will be used. Default is false for new policies.
   */
  useThreadingTimelineForSendTime?: boolean;
}

export interface SurveyDetailQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: SurveyDetailQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface SurveyDetailQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: SurveyDetailQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: SurveyDetailQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface SurveyDetailQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: eventTime, queueId, surveyCompletedDate, surveyFormContextId, surveyFormId, surveyId, surveyPartialResponse, surveyPromoterScore, surveyStatus, surveyType, userId
   */
  dimension?: "eventTime" | "queueId" | "surveyCompletedDate" | "surveyFormContextId" | "surveyFormId" | "surveyId" | "surveyPartialResponse" | "surveyPromoterScore" | "surveyStatus" | "surveyType" | "userId";
  /**
   * Left hand side for metric predicates
   * Allowed values: oSurveyTotalScore
   */
  metric?: "oSurveyTotalScore";
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for dimension or metric predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension or metric predicates
   */
  value?: string;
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

export interface Ticker {
  /**
   * The exchange for this ticker symbol. Examples: NYSE, FTSE, NASDAQ, etc.
   */
  exchange: string;
  /**
   * The ticker symbol for this organization. Example: ININ, AAPL, MSFT, etc.
   */
  symbol: string;
}

export interface TimeAllowed {
  empty?: boolean;
  timeSlots?: TimeSlot[];
  timeZoneId?: string;
}

export interface TimeInterval {
  days?: number;
  hours?: number;
  months?: number;
  weeks?: number;
}

export interface TimeSlot {
  /**
   * Day for this time slot, Monday = 1 ... Sunday = 7
   */
  day?: number;
  /**
   * start time in xx:xx:xx.xxx format
   */
  startTime?: string;
  /**
   * stop time in xx:xx:xx.xxx format
   */
  stopTime?: string;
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

/**
 * User information for a twitter account. Either id OR screenName (or both) must be present
 */
export interface TwitterId {
  /**
   * twitter user.id_str. Max: 255 characters
   */
  id?: string;
  /**
   * twitter user.name. Max: 255 characters
   */
  name?: string;
  /**
   * url of user's twitter profile
   * @readonly
   */
  profileUrl?: string;
  /**
   * twitter user.screen_name. Max: 255 characters. Must match pattern: ^@?[A-Za-z0-9_]+$
   */
  screenName?: string;
  /**
   * whether this data has been verified using the twitter API
   * @readonly
   */
  verified?: boolean;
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

/**
 * A WhatsAppBusinessScopedId record
 */
export interface WhatsAppBusinessScopedId {
  /**
   * The Whatsapp Business Scoped Id associated with a WhatsApp User.
   */
  bsuid: string;
  /**
   * True if this is a parent BSUID, false if it is a regular BSUID.
   */
  parent?: boolean;
  /**
   * The portfolio id associated with the WhatsApp bsuid.
   */
  portfolioId?: string;
}

/**
 * User information for a WhatsApp account
 */
export interface WhatsAppId {
  /**
   * The displayName of this person's account in WhatsApp. Max: 100 characters.
   */
  displayName?: string;
  /**
   * The phone number associated with this WhatsApp account. Requires 'E164 without a leading plus' phone number.
   */
  phoneNumber: PhoneNumber;
  /**
   * The username of the account.
   */
  username?: string;
  /**
   * The set of Whatsapp Business Scoped Ids that this contact is associated with.
   */
  whatsAppBusinessScopedIds?: WhatsAppBusinessScopedId[];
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

export interface WrapupCode {
  /**
   * The ID of the user that created the wrap-up code.
   */
  createdBy?: string;
  /**
   * Date when the wrap-up code was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Date when the wrap-up code was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The wrap-up code description.
   */
  description?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: StarrableDivision;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The ID of the user that modified the wrap-up code.
   */
  modifiedBy?: string;
  /**
   * The wrap-up code name.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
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

/** Options for {@link deleteConversationRecordingAnnotation}. */
export interface deleteConversationRecordingAnnotationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteConversationRecordingAnnotation calls the DELETE /api/v2/conversations/{conversationId}/recordings/{recordingId}/annotations/{annotationId} endpoint. Delete annotation
 */
export declare function deleteConversationRecordingAnnotation(
  client: GenesysPKCEClient,
  conversationId: string,
  recordingId: string,
  annotationId: string,
  options?: deleteConversationRecordingAnnotationOptions
): Promise<void>;

/** Options for {@link deleteOrphanrecording}. */
export interface deleteOrphanrecordingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOrphanrecording calls the DELETE /api/v2/orphanrecordings/{orphanId} endpoint. Deletes a single orphan recording
 */
export declare function deleteOrphanrecording(
  client: GenesysPKCEClient,
  orphanId: string,
  options?: deleteOrphanrecordingOptions
): Promise<OrphanRecording>;

/** Options for {@link deleteRecordingCrossplatformMediaretentionpolicies}. */
export interface deleteRecordingCrossplatformMediaretentionpoliciesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteRecordingCrossplatformMediaretentionpolicies calls the DELETE /api/v2/recording/crossplatform/mediaretentionpolicies endpoint. Delete media retention policies
 * 
 * Bulk delete of media retention policies, this will only delete the polices that match the ids specified in the query param.
 */
export declare function deleteRecordingCrossplatformMediaretentionpolicies(
  client: GenesysPKCEClient,
  ids: string,
  options?: deleteRecordingCrossplatformMediaretentionpoliciesOptions
): Promise<void>;

/** Options for {@link deleteRecordingCrossplatformMediaretentionpolicy}. */
export interface deleteRecordingCrossplatformMediaretentionpolicyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteRecordingCrossplatformMediaretentionpolicy calls the DELETE /api/v2/recording/crossplatform/mediaretentionpolicies/{policyId} endpoint. Delete a media retention policy
 */
export declare function deleteRecordingCrossplatformMediaretentionpolicy(
  client: GenesysPKCEClient,
  policyId: string,
  options?: deleteRecordingCrossplatformMediaretentionpolicyOptions
): Promise<void>;

/** Options for {@link deleteRecordingJob}. */
export interface deleteRecordingJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteRecordingJob calls the DELETE /api/v2/recording/jobs/{jobId} endpoint. Delete the recording bulk job
 */
export declare function deleteRecordingJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: deleteRecordingJobOptions
): Promise<void>;

/** Options for {@link deleteRecordingMediaretentionpolicies}. */
export interface deleteRecordingMediaretentionpoliciesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteRecordingMediaretentionpolicies calls the DELETE /api/v2/recording/mediaretentionpolicies endpoint. Delete media retention policies
 * 
 * Bulk delete of media retention policies, this will only delete the polices that match the ids specified in the query param.
 */
export declare function deleteRecordingMediaretentionpolicies(
  client: GenesysPKCEClient,
  ids: string,
  options?: deleteRecordingMediaretentionpoliciesOptions
): Promise<void>;

/** Options for {@link deleteRecordingMediaretentionpolicy}. */
export interface deleteRecordingMediaretentionpolicyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteRecordingMediaretentionpolicy calls the DELETE /api/v2/recording/mediaretentionpolicies/{policyId} endpoint. Delete a media retention policy
 */
export declare function deleteRecordingMediaretentionpolicy(
  client: GenesysPKCEClient,
  policyId: string,
  options?: deleteRecordingMediaretentionpolicyOptions
): Promise<void>;

/** Options for {@link getConversationRecording}. */
export interface getConversationRecordingOptions {
  /**
   * The desired media format. Valid values:WAV,WEBM,WAV_ULAW,OGG_VORBIS,OGG_OPUS,MP3,NONE
   * Allowed values: WAV, WEBM, WAV_ULAW, OGG_VORBIS, OGG_OPUS, MP3, NONE
   * Default: WEBM
   */
  formatId?: "WAV" | "WEBM" | "WAV_ULAW" | "OGG_VORBIS" | "OGG_OPUS" | "MP3" | "NONE";
  /**
   * The desired media format when downloading an email recording. Valid values:EML,NONE
   * Allowed values: EML, NONE
   * Default: EML
   */
  emailFormatId?: "EML" | "NONE";
  /**
   * The desired media format when downloading a chat recording. Valid values:ZIP,NONE
   * Allowed values: ZIP, NONE
   * Default: ZIP
   */
  chatFormatId?: "ZIP" | "NONE";
  /**
   * The desired media format when downloading a message recording. Valid values:ZIP,NONE
   * Allowed values: ZIP, NONE
   * Default: ZIP
   */
  messageFormatId?: "ZIP" | "NONE";
  /**
   * requesting a download format of the recording. Valid values:true,false
   * Allowed values: true, false
   * Default: false
   */
  download?: boolean;
  /**
   * the name of the downloaded fileName
   */
  fileName?: string;
  /**
   * The locale for the requested file when downloading or for redacting sensitive information in requested files, as an ISO 639-1 code
   */
  locale?: string;
  /**
   * All acceptable media formats. Overrides formatId. Valid values:WAV,WEBM,WAV_ULAW,OGG_VORBIS,OGG_OPUS,MP3
   */
  mediaFormats?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationRecording calls the GET /api/v2/conversations/{conversationId}/recordings/{recordingId} endpoint. Gets a specific recording.
 * 
 * Bookmark annotations will be excluded if recording:annotation:view permission is missing. If the recording:recording:viewSensitiveData permission is missing and the organization has sensitive data redaction enabled, recordings with sensitive data will be redacted.
 */
export declare function getConversationRecording(
  client: GenesysPKCEClient,
  conversationId: string,
  recordingId: string,
  options?: getConversationRecordingOptions
): Promise<Recording>;

/** Options for {@link getConversationRecordingAnnotation}. */
export interface getConversationRecordingAnnotationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationRecordingAnnotation calls the GET /api/v2/conversations/{conversationId}/recordings/{recordingId}/annotations/{annotationId} endpoint. Get annotation
 */
export declare function getConversationRecordingAnnotation(
  client: GenesysPKCEClient,
  conversationId: string,
  recordingId: string,
  annotationId: string,
  options?: getConversationRecordingAnnotationOptions
): Promise<Annotation>;

/** Options for {@link getConversationRecordingAnnotations}. */
export interface getConversationRecordingAnnotationsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationRecordingAnnotations calls the GET /api/v2/conversations/{conversationId}/recordings/{recordingId}/annotations endpoint. Get annotations for recording
 */
export declare function getConversationRecordingAnnotations(
  client: GenesysPKCEClient,
  conversationId: string,
  recordingId: string,
  options?: getConversationRecordingAnnotationsOptions
): Promise<Annotation[]>;

/** Options for {@link getConversationRecordingmetadata}. */
export interface getConversationRecordingmetadataOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationRecordingmetadata calls the GET /api/v2/conversations/{conversationId}/recordingmetadata endpoint. Get recording metadata for a conversation. Does not return playable media nor system annotations. Bookmark annotations will be excluded if either recording:recording:view or recording:annotation:view permission is missing.
 */
export declare function getConversationRecordingmetadata(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationRecordingmetadataOptions
): Promise<RecordingMetadata[]>;

/** Options for {@link getConversationRecordingmetadataRecordingId}. */
export interface getConversationRecordingmetadataRecordingIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationRecordingmetadataRecordingId calls the GET /api/v2/conversations/{conversationId}/recordingmetadata/{recordingId} endpoint. Get metadata for a specific recording. Does not return playable media. Bookmark annotations will be excluded if either recording:recording:view or recording:annotation:view permission is missing.
 */
export declare function getConversationRecordingmetadataRecordingId(
  client: GenesysPKCEClient,
  conversationId: string,
  recordingId: string,
  options?: getConversationRecordingmetadataRecordingIdOptions
): Promise<RecordingMetadata>;

/** Options for {@link getConversationRecordings}. */
export interface getConversationRecordingsOptions {
  /**
   * The maximum number of milliseconds to wait for the recording to be ready. Must be a positive value.
   * Default: 5000
   */
  maxWaitMs?: number;
  /**
   * The desired media format. Valid values:WAV,WEBM,WAV_ULAW,OGG_VORBIS,OGG_OPUS,MP3,NONE.
   * Allowed values: WAV, WEBM, WAV_ULAW, OGG_VORBIS, OGG_OPUS, MP3, NONE
   * Default: WEBM
   */
  formatId?: "WAV" | "WEBM" | "WAV_ULAW" | "OGG_VORBIS" | "OGG_OPUS" | "MP3" | "NONE";
  /**
   * All acceptable media formats. Overrides formatId. Valid values:WAV,WEBM,WAV_ULAW,OGG_VORBIS,OGG_OPUS,MP3.
   */
  mediaFormats?: string[];
  /**
   * The locale used for redacting sensitive information in requested files, as an ISO 639-1 code
   */
  locale?: string;
  /**
   * Include applicable Secure Pause annotations from all audio recordings to all screen recordings
   * Default: false
   */
  includePauseAnnotationsForScreenRecordings?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationRecordings calls the GET /api/v2/conversations/{conversationId}/recordings endpoint. Get all of a Conversation's Recordings.
 * 
 * Bookmark annotations will be excluded if recording:annotation:view permission is missing. If the recording:recording:viewSensitiveData permission is missing and the organization has sensitive data redaction enabled, recordings with sensitive data will be redacted.
 */
export declare function getConversationRecordings(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationRecordingsOptions
): Promise<Recording[]>;

/** Options for {@link getOrphanrecording}. */
export interface getOrphanrecordingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOrphanrecording calls the GET /api/v2/orphanrecordings/{orphanId} endpoint. Gets a single orphan recording
 */
export declare function getOrphanrecording(
  client: GenesysPKCEClient,
  orphanId: string,
  options?: getOrphanrecordingOptions
): Promise<OrphanRecording>;

/** Options for {@link getOrphanrecordingMedia}. */
export interface getOrphanrecordingMediaOptions {
  /**
   * The desired media format.
   * Allowed values: WAV, WEBM, WAV_ULAW, OGG_VORBIS, OGG_OPUS, MP3, NONE
   * Default: WEBM
   */
  formatId?: "WAV" | "WEBM" | "WAV_ULAW" | "OGG_VORBIS" | "OGG_OPUS" | "MP3" | "NONE";
  /**
   * The desired media format when downloading an email recording.
   * Allowed values: EML, NONE
   * Default: EML
   */
  emailFormatId?: "EML" | "NONE";
  /**
   * The desired media format when downloading a chat recording.
   * Allowed values: ZIP, NONE
   * Default: ZIP
   */
  chatFormatId?: "ZIP" | "NONE";
  /**
   * The desired media format when downloading a message recording.
   * Allowed values: ZIP, NONE
   * Default: ZIP
   */
  messageFormatId?: "ZIP" | "NONE";
  /**
   * requesting a download format of the recording
   * Allowed values: true, false
   * Default: false
   */
  download?: boolean;
  /**
   * the name of the downloaded fileName
   */
  fileName?: string;
  /**
   * The locale for the requested file when downloading, as an ISO 639-1 code
   */
  locale?: string;
  /**
   * All acceptable media formats. Overrides formatId. Valid values:WAV,WEBM,WAV_ULAW,OGG_VORBIS,OGG_OPUS,MP3
   */
  mediaFormats?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOrphanrecordingMedia calls the GET /api/v2/orphanrecordings/{orphanId}/media endpoint. Gets the media of a single orphan recording
 * 
 * A 202 response means the orphaned media is currently transcoding and will be available shortly.A 200 response denotes the transcoded orphan media is available now and is contained in the response body.
 */
export declare function getOrphanrecordingMedia(
  client: GenesysPKCEClient,
  orphanId: string,
  options?: getOrphanrecordingMediaOptions
): Promise<Recording>;

/** Options for {@link getOrphanrecordings}. */
export interface getOrphanrecordingsOptions {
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
   * Filter resulting orphans by whether the conversation is known. False returns all orphans for the organization, capped at 500 results.
   * Default: false
   */
  hasConversation?: boolean;
  /**
   * Filter resulting orphans based on their media type
   * Allowed values: Call, Screen
   */
  media?: "Call" | "Screen";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOrphanrecordings calls the GET /api/v2/orphanrecordings endpoint. Gets all orphan recordings. When querying without 'hasConversation = true', the results are capped at 500 orphan recordings
 */
export declare function getOrphanrecordings(
  client: GenesysPKCEClient,
  options?: getOrphanrecordingsOptions
): Promise<OrphanRecordingListing>;

/**
 * getOrphanrecordingsAllPages calls the GET /api/v2/orphanrecordings endpoint for every page and returns all entities. Gets all orphan recordings. When querying without 'hasConversation = true', the results are capped at 500 orphan recordings
 */
export declare function getOrphanrecordingsAllPages(
  client: GenesysPKCEClient,
  options?: getOrphanrecordingsOptions
): Promise<OrphanRecording[]>;

/** Options for {@link getRecordingBatchrequest}. */
export interface getRecordingBatchrequestOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRecordingBatchrequest calls the GET /api/v2/recording/batchrequests/{jobId} endpoint. Get the status and results for a batch request job, only the user that submitted the job may retrieve results. Each result may contain either a URL to a recording or an error; additionally, a recording could be associated with multiple results.
 */
export declare function getRecordingBatchrequest(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getRecordingBatchrequestOptions
): Promise<BatchDownloadJobStatusResult>;

/** Options for {@link getRecordingCrossplatformMediaretentionpolicies}. */
export interface getRecordingCrossplatformMediaretentionpoliciesOptions {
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
   * the policy name - used for filtering results in searches.
   */
  name?: string;
  /**
   * checks to see if policy is enabled - use enabled = true or enabled = false
   */
  enabled?: boolean;
  /**
   * provides a less verbose response of policy lists.
   * Default: false
   */
  summary?: boolean;
  /**
   * provides a way to fetch all policies with errors or policies that do not have errors
   */
  hasErrors?: boolean;
  /**
   * provides a way to fetch all policies with any actions having deleteDays exceeding the provided value
   */
  deleteDaysThreshold?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRecordingCrossplatformMediaretentionpolicies calls the GET /api/v2/recording/crossplatform/mediaretentionpolicies endpoint. Gets media retention policy list with query options to filter on name and enabled.
 * 
 * for a less verbose response, add summary=true to this endpoint
 */
export declare function getRecordingCrossplatformMediaretentionpolicies(
  client: GenesysPKCEClient,
  options?: getRecordingCrossplatformMediaretentionpoliciesOptions
): Promise<PolicyEntityListing>;

/**
 * getRecordingCrossplatformMediaretentionpoliciesAllPages calls the GET /api/v2/recording/crossplatform/mediaretentionpolicies endpoint for every page and returns all entities. Gets media retention policy list with query options to filter on name and enabled.
 * 
 * for a less verbose response, add summary=true to this endpoint
 */
export declare function getRecordingCrossplatformMediaretentionpoliciesAllPages(
  client: GenesysPKCEClient,
  options?: getRecordingCrossplatformMediaretentionpoliciesOptions
): Promise<Policy[]>;

/** Options for {@link getRecordingCrossplatformMediaretentionpolicy}. */
export interface getRecordingCrossplatformMediaretentionpolicyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRecordingCrossplatformMediaretentionpolicy calls the GET /api/v2/recording/crossplatform/mediaretentionpolicies/{policyId} endpoint. Get a media retention policy
 */
export declare function getRecordingCrossplatformMediaretentionpolicy(
  client: GenesysPKCEClient,
  policyId: string,
  options?: getRecordingCrossplatformMediaretentionpolicyOptions
): Promise<CrossPlatformPolicy>;

/** Options for {@link getRecordingJob}. */
export interface getRecordingJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRecordingJob calls the GET /api/v2/recording/jobs/{jobId} endpoint. Get the status of the job associated with the job id.
 */
export declare function getRecordingJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getRecordingJobOptions
): Promise<RecordingJob>;

/** Options for {@link getRecordingJobFailedrecordings}. */
export interface getRecordingJobFailedrecordingsOptions {
  /**
   * Page size. Maximum is 100.
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * If false, cursor will be used to locate the page instead of pageNumber. It is recommended to set it to false for improved performance.
   */
  includeTotal?: boolean;
  /**
   * Indicates where to resume query results (not required for first page)
   */
  cursor?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRecordingJobFailedrecordings calls the GET /api/v2/recording/jobs/{jobId}/failedrecordings endpoint. Get IDs of recordings that the bulk job failed for
 */
export declare function getRecordingJobFailedrecordings(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getRecordingJobFailedrecordingsOptions
): Promise<FailedRecordingEntityListing>;

/**
 * getRecordingJobFailedrecordingsAllPages calls the GET /api/v2/recording/jobs/{jobId}/failedrecordings endpoint for every page and returns all entities. Get IDs of recordings that the bulk job failed for
 */
export declare function getRecordingJobFailedrecordingsAllPages(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getRecordingJobFailedrecordingsOptions
): Promise<RecordingJobFailedRecording[]>;

/** Options for {@link getRecordingJobs}. */
export interface getRecordingJobsOptions {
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
   * Sort by
   * Allowed values: userId, dateCreated
   * Default: userId
   */
  sortBy?: "userId" | "dateCreated";
  /**
   * Filter by state
   * Allowed values: FULFILLED, PENDING, READY, PROCESSING, CANCELLED, FAILED
   */
  state?: "FULFILLED" | "PENDING" | "READY" | "PROCESSING" | "CANCELLED" | "FAILED";
  /**
   * Show only my jobs
   */
  showOnlyMyJobs?: boolean;
  /**
   * Job Type (Can be left empty for both)
   * Allowed values: ARCHIVE, DELETE, EXPORT
   */
  jobType?: "ARCHIVE" | "DELETE" | "EXPORT";
  /**
   * If false, cursor will be used to locate the page instead of pageNumber. It is recommended to set it to false for improved performance.
   */
  includeTotal?: boolean;
  /**
   * Indicates where to resume query results (not required for first page)
   */
  cursor?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRecordingJobs calls the GET /api/v2/recording/jobs endpoint. Get the status of all jobs within the user's organization
 */
export declare function getRecordingJobs(
  client: GenesysPKCEClient,
  options?: getRecordingJobsOptions
): Promise<RecordingJobEntityListing>;

/**
 * getRecordingJobsAllPages calls the GET /api/v2/recording/jobs endpoint for every page and returns all entities. Get the status of all jobs within the user's organization
 */
export declare function getRecordingJobsAllPages(
  client: GenesysPKCEClient,
  options?: getRecordingJobsOptions
): Promise<RecordingJob[]>;

/** Options for {@link getRecordingKeyconfiguration}. */
export interface getRecordingKeyconfigurationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRecordingKeyconfiguration calls the GET /api/v2/recording/keyconfigurations/{keyConfigurationId} endpoint. Get the encryption key configurations
 */
export declare function getRecordingKeyconfiguration(
  client: GenesysPKCEClient,
  keyConfigurationId: string,
  options?: getRecordingKeyconfigurationOptions
): Promise<RecordingEncryptionConfiguration>;

/** Options for {@link getRecordingKeyconfigurations}. */
export interface getRecordingKeyconfigurationsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRecordingKeyconfigurations calls the GET /api/v2/recording/keyconfigurations endpoint. Get a list of key configurations data
 */
export declare function getRecordingKeyconfigurations(
  client: GenesysPKCEClient,
  options?: getRecordingKeyconfigurationsOptions
): Promise<RecordingEncryptionConfigurationListing>;

/** Options for {@link getRecordingMediaretentionpolicies}. */
export interface getRecordingMediaretentionpoliciesOptions {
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
   * the policy name - used for filtering results in searches.
   */
  name?: string;
  /**
   * checks to see if policy is enabled - use enabled = true or enabled = false
   */
  enabled?: boolean;
  /**
   * provides a less verbose response of policy lists.
   * Default: false
   */
  summary?: boolean;
  /**
   * provides a way to fetch all policies with errors or policies that do not have errors
   */
  hasErrors?: boolean;
  /**
   * provides a way to fetch all policies with any actions having deleteDays exceeding the provided value
   */
  deleteDaysThreshold?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRecordingMediaretentionpolicies calls the GET /api/v2/recording/mediaretentionpolicies endpoint. Gets media retention policy list with query options to filter on name and enabled.
 * 
 * for a less verbose response, add summary=true to this endpoint
 */
export declare function getRecordingMediaretentionpolicies(
  client: GenesysPKCEClient,
  options?: getRecordingMediaretentionpoliciesOptions
): Promise<PolicyEntityListing>;

/**
 * getRecordingMediaretentionpoliciesAllPages calls the GET /api/v2/recording/mediaretentionpolicies endpoint for every page and returns all entities. Gets media retention policy list with query options to filter on name and enabled.
 * 
 * for a less verbose response, add summary=true to this endpoint
 */
export declare function getRecordingMediaretentionpoliciesAllPages(
  client: GenesysPKCEClient,
  options?: getRecordingMediaretentionpoliciesOptions
): Promise<Policy[]>;

/** Options for {@link getRecordingMediaretentionpolicy}. */
export interface getRecordingMediaretentionpolicyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRecordingMediaretentionpolicy calls the GET /api/v2/recording/mediaretentionpolicies/{policyId} endpoint. Get a media retention policy
 */
export declare function getRecordingMediaretentionpolicy(
  client: GenesysPKCEClient,
  policyId: string,
  options?: getRecordingMediaretentionpolicyOptions
): Promise<Policy>;

/** Options for {@link getRecordingRecordingkeys}. */
export interface getRecordingRecordingkeysOptions {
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
 * getRecordingRecordingkeys calls the GET /api/v2/recording/recordingkeys endpoint. Get encryption key list
 */
export declare function getRecordingRecordingkeys(
  client: GenesysPKCEClient,
  options?: getRecordingRecordingkeysOptions
): Promise<EncryptionKeyEntityListing>;

/**
 * getRecordingRecordingkeysAllPages calls the GET /api/v2/recording/recordingkeys endpoint for every page and returns all entities. Get encryption key list
 */
export declare function getRecordingRecordingkeysAllPages(
  client: GenesysPKCEClient,
  options?: getRecordingRecordingkeysOptions
): Promise<EncryptionKey[]>;

/** Options for {@link getRecordingRecordingkeysRotationschedule}. */
export interface getRecordingRecordingkeysRotationscheduleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRecordingRecordingkeysRotationschedule calls the GET /api/v2/recording/recordingkeys/rotationschedule endpoint. Get key rotation schedule
 */
export declare function getRecordingRecordingkeysRotationschedule(
  client: GenesysPKCEClient,
  options?: getRecordingRecordingkeysRotationscheduleOptions
): Promise<KeyRotationSchedule>;

/** Options for {@link getRecordingSettings}. */
export interface getRecordingSettingsOptions {
  /**
   * If no settings are found, a new one is created with default values
   * Default: false
   */
  createDefault?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRecordingSettings calls the GET /api/v2/recording/settings endpoint. Get the Recording Settings for the Organization
 */
export declare function getRecordingSettings(
  client: GenesysPKCEClient,
  options?: getRecordingSettingsOptions
): Promise<RecordingSettings>;

/** Options for {@link getRecordingSnippetsSettings}. */
export interface getRecordingSnippetsSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRecordingSnippetsSettings calls the GET /api/v2/recording/snippets/settings endpoint. Get the Snippet Recording Settings for the Organization
 */
export declare function getRecordingSnippetsSettings(
  client: GenesysPKCEClient,
  options?: getRecordingSnippetsSettingsOptions
): Promise<SnippetRecordingSettings>;

/** Options for {@link getRecordingUploadsReport}. */
export interface getRecordingUploadsReportOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRecordingUploadsReport calls the GET /api/v2/recording/uploads/reports/{reportId} endpoint. Get the status of a recording upload status report
 */
export declare function getRecordingUploadsReport(
  client: GenesysPKCEClient,
  reportId: string,
  options?: getRecordingUploadsReportOptions
): Promise<RecordingUploadReport>;

/** Options for {@link getRecordingsRetentionQuery}. */
export interface getRecordingsRetentionQueryOptions {
  /**
   * Indicates where to resume query results (not required for first page)
   */
  cursor?: string;
  /**
   * Page size. Maximum is 500.
   * Default: 25
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRecordingsRetentionQuery calls the GET /api/v2/recordings/retention/query endpoint. Query for recording retention data
 */
export declare function getRecordingsRetentionQuery(
  client: GenesysPKCEClient,
  retentionThresholdDays: number,
  options?: getRecordingsRetentionQueryOptions
): Promise<RecordingRetentionCursorEntityListing>;

/** Options for {@link getRecordingsScreensessionsDetails}. */
export interface getRecordingsScreensessionsDetailsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getRecordingsScreensessionsDetails calls the GET /api/v2/recordings/screensessions/details endpoint. Retrieves an object containing the total number of concurrent active screen recordings
 */
export declare function getRecordingsScreensessionsDetails(
  client: GenesysPKCEClient,
  options?: getRecordingsScreensessionsDetailsOptions
): Promise<ScreenRecordingActiveSessions>;

/** Options for {@link patchRecordingCrossplatformMediaretentionpolicy}. */
export interface patchRecordingCrossplatformMediaretentionpolicyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchRecordingCrossplatformMediaretentionpolicy calls the PATCH /api/v2/recording/crossplatform/mediaretentionpolicies/{policyId} endpoint. Patch a media retention policy
 */
export declare function patchRecordingCrossplatformMediaretentionpolicy(
  client: GenesysPKCEClient,
  policyId: string,
  body: CrossPlatformPolicyUpdate,
  options?: patchRecordingCrossplatformMediaretentionpolicyOptions
): Promise<CrossPlatformPolicy>;

/** Options for {@link patchRecordingMediaretentionpolicy}. */
export interface patchRecordingMediaretentionpolicyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchRecordingMediaretentionpolicy calls the PATCH /api/v2/recording/mediaretentionpolicies/{policyId} endpoint. Patch a media retention policy
 */
export declare function patchRecordingMediaretentionpolicy(
  client: GenesysPKCEClient,
  policyId: string,
  body: PolicyUpdate,
  options?: patchRecordingMediaretentionpolicyOptions
): Promise<Policy>;

/** Options for {@link postConversationRecordingAnnotations}. */
export interface postConversationRecordingAnnotationsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationRecordingAnnotations calls the POST /api/v2/conversations/{conversationId}/recordings/{recordingId}/annotations endpoint. Create annotation
 * 
 * If the annotation does not exist on the recording, it is created. If it already exists, it is updated. The recording:annotation:add permission is required for creates, and recording:annotation:edit is required for updates.
 */
export declare function postConversationRecordingAnnotations(
  client: GenesysPKCEClient,
  conversationId: string,
  recordingId: string,
  body: Annotation,
  options?: postConversationRecordingAnnotationsOptions
): Promise<Annotation>;

/** Options for {@link postRecordingBatchrequests}. */
export interface postRecordingBatchrequestsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRecordingBatchrequests calls the POST /api/v2/recording/batchrequests endpoint. Submit a batch download request for recordings. Recordings in response will be in their original format/codec - configured in the Trunk configuration. If the recording:recording:viewSensitiveData permission is missing and the organization has sensitive data redaction enabled, recordings with sensitive data will be excluded from the batch download.
 */
export declare function postRecordingBatchrequests(
  client: GenesysPKCEClient,
  body: BatchDownloadJobSubmission,
  options?: postRecordingBatchrequestsOptions
): Promise<BatchDownloadJobSubmissionResult>;

/** Options for {@link postRecordingCrossplatformMediaretentionpolicies}. */
export interface postRecordingCrossplatformMediaretentionpoliciesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRecordingCrossplatformMediaretentionpolicies calls the POST /api/v2/recording/crossplatform/mediaretentionpolicies endpoint. Create media retention policy
 * 
 * Policy does not work retroactively
 */
export declare function postRecordingCrossplatformMediaretentionpolicies(
  client: GenesysPKCEClient,
  body: CrossPlatformPolicyCreate,
  options?: postRecordingCrossplatformMediaretentionpoliciesOptions
): Promise<CrossPlatformPolicy>;

/** Options for {@link postRecordingJobs}. */
export interface postRecordingJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRecordingJobs calls the POST /api/v2/recording/jobs endpoint. Create a recording bulk job.
 * 
 * Each organization can run up to a maximum of two concurrent jobs that are either in pending or processing state. Furthermore, the recording:recording:viewSensitiveData permission is required to access recordings with PCI DSS and/or PII data when redaction is enabled for their organization. If the requester does not have that permission and includeRecordingsWithSensitiveData is set to true, then their request will be rejected. It is recommended to query over smaller time periods so your request does not time out.
 */
export declare function postRecordingJobs(
  client: GenesysPKCEClient,
  body: RecordingJobsQuery,
  options?: postRecordingJobsOptions
): Promise<RecordingJob>;

/** Options for {@link postRecordingKeyconfigurations}. */
export interface postRecordingKeyconfigurationsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRecordingKeyconfigurations calls the POST /api/v2/recording/keyconfigurations endpoint. Setup configurations for encryption key creation
 */
export declare function postRecordingKeyconfigurations(
  client: GenesysPKCEClient,
  body: RecordingEncryptionConfiguration,
  options?: postRecordingKeyconfigurationsOptions
): Promise<RecordingEncryptionConfiguration>;

/** Options for {@link postRecordingKeyconfigurationsValidate}. */
export interface postRecordingKeyconfigurationsValidateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRecordingKeyconfigurationsValidate calls the POST /api/v2/recording/keyconfigurations/validate endpoint. Validate encryption key configurations without saving it
 */
export declare function postRecordingKeyconfigurationsValidate(
  client: GenesysPKCEClient,
  body: RecordingEncryptionConfiguration,
  options?: postRecordingKeyconfigurationsValidateOptions
): Promise<RecordingEncryptionConfiguration>;

/** Options for {@link postRecordingLocalkeys}. */
export interface postRecordingLocalkeysOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRecordingLocalkeys calls the POST /api/v2/recording/localkeys endpoint. create a local key management recording key
 */
export declare function postRecordingLocalkeys(
  client: GenesysPKCEClient,
  body: LocalEncryptionKeyRequest,
  options?: postRecordingLocalkeysOptions
): Promise<EncryptionKey>;

/** Options for {@link postRecordingMediaretentionpolicies}. */
export interface postRecordingMediaretentionpoliciesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRecordingMediaretentionpolicies calls the POST /api/v2/recording/mediaretentionpolicies endpoint. Create media retention policy
 * 
 * Policy does not work retroactively
 */
export declare function postRecordingMediaretentionpolicies(
  client: GenesysPKCEClient,
  body: PolicyCreate,
  options?: postRecordingMediaretentionpoliciesOptions
): Promise<Policy>;

/** Options for {@link postRecordingRecordingkeys}. */
export interface postRecordingRecordingkeysOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRecordingRecordingkeys calls the POST /api/v2/recording/recordingkeys endpoint. Create encryption key
 */
export declare function postRecordingRecordingkeys(
  client: GenesysPKCEClient,
  options?: postRecordingRecordingkeysOptions
): Promise<EncryptionKey>;

/** Options for {@link postRecordingUploadsReports}. */
export interface postRecordingUploadsReportsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRecordingUploadsReports calls the POST /api/v2/recording/uploads/reports endpoint. Creates a recording upload status report
 */
export declare function postRecordingUploadsReports(
  client: GenesysPKCEClient,
  body: RecordingUploadReportRequest,
  options?: postRecordingUploadsReportsOptions
): Promise<RecordingUploadReport>;

/** Options for {@link postRecordingsDeletionprotection}. */
export interface postRecordingsDeletionprotectionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRecordingsDeletionprotection calls the POST /api/v2/recordings/deletionprotection endpoint. Get a list of conversations with protected recordings
 */
export declare function postRecordingsDeletionprotection(
  client: GenesysPKCEClient,
  body: ConversationDeletionProtectionQuery,
  options?: postRecordingsDeletionprotectionOptions
): Promise<AddressableEntityRef[]>;

/** Options for {@link postRecordingsScreensessionsAcknowledge}. */
export interface postRecordingsScreensessionsAcknowledgeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRecordingsScreensessionsAcknowledge calls the POST /api/v2/recordings/screensessions/acknowledge endpoint. Acknowledge a screen recording.
 */
export declare function postRecordingsScreensessionsAcknowledge(
  client: GenesysPKCEClient,
  body: AcknowledgeScreenRecordingRequest,
  options?: postRecordingsScreensessionsAcknowledgeOptions
): Promise<void>;

/** Options for {@link postRecordingsScreensessionsMetadata}. */
export interface postRecordingsScreensessionsMetadataOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postRecordingsScreensessionsMetadata calls the POST /api/v2/recordings/screensessions/metadata endpoint. Provide meta-data a screen recording.
 */
export declare function postRecordingsScreensessionsMetadata(
  client: GenesysPKCEClient,
  body: ScreenRecordingMetaDataRequest,
  options?: postRecordingsScreensessionsMetadataOptions
): Promise<void>;

/** Options for {@link putConversationRecording}. */
export interface putConversationRecordingOptions {
  /**
   * Whether to clear the pending export for the recording
   */
  clearExport?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putConversationRecording calls the PUT /api/v2/conversations/{conversationId}/recordings/{recordingId} endpoint. Updates the retention records on a recording.
 * 
 * Currently supports updating and removing both archive and delete dates for eligible recordings. A request to change the archival date of an archived recording will result in a restoration of the recording until the new date set. Required permissions depend on the operation: view (recording, screenRecording, or snippetRecording) is always required; editRetention is required when updating retention dates except for restoration; restore is required when restoring an archived recording.
 */
export declare function putConversationRecording(
  client: GenesysPKCEClient,
  conversationId: string,
  recordingId: string,
  body: Recording,
  options?: putConversationRecordingOptions
): Promise<Recording>;

/** Options for {@link putConversationRecordingAnnotation}. */
export interface putConversationRecordingAnnotationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putConversationRecordingAnnotation calls the PUT /api/v2/conversations/{conversationId}/recordings/{recordingId}/annotations/{annotationId} endpoint. Update annotation
 * 
 * If the annotation does not exist on the recording, it is created. If it already exists, it is updated. The recording:annotation:add permission is required for creates, and recording:annotation:edit is required for updates.
 */
export declare function putConversationRecordingAnnotation(
  client: GenesysPKCEClient,
  conversationId: string,
  recordingId: string,
  annotationId: string,
  body: Annotation,
  options?: putConversationRecordingAnnotationOptions
): Promise<Annotation>;

/** Options for {@link putOrphanrecording}. */
export interface putOrphanrecordingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOrphanrecording calls the PUT /api/v2/orphanrecordings/{orphanId} endpoint. Updates an orphan recording to a regular recording with retention values
 * 
 * If this operation is successful the orphan will no longer exist. It will be replaced by the resulting recording in the response. This replacement recording is accessible by the normal Recording api.
 */
export declare function putOrphanrecording(
  client: GenesysPKCEClient,
  orphanId: string,
  body: OrphanUpdateRequest,
  options?: putOrphanrecordingOptions
): Promise<Recording>;

/** Options for {@link putRecordingCrossplatformMediaretentionpolicy}. */
export interface putRecordingCrossplatformMediaretentionpolicyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putRecordingCrossplatformMediaretentionpolicy calls the PUT /api/v2/recording/crossplatform/mediaretentionpolicies/{policyId} endpoint. Update a media retention policy
 * 
 * Policy does not work retroactively
 */
export declare function putRecordingCrossplatformMediaretentionpolicy(
  client: GenesysPKCEClient,
  policyId: string,
  body: CrossPlatformPolicy,
  options?: putRecordingCrossplatformMediaretentionpolicyOptions
): Promise<CrossPlatformPolicy>;

/** Options for {@link putRecordingJob}. */
export interface putRecordingJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putRecordingJob calls the PUT /api/v2/recording/jobs/{jobId} endpoint. Execute the recording bulk job.
 * 
 * Each organization can run up to a maximum of two concurrent jobs that are either in pending or processing state. A job must be executed by the same user whom originally created the job.  In addition, the user must have permission to update the recording's retention.
 */
export declare function putRecordingJob(
  client: GenesysPKCEClient,
  jobId: string,
  body: ExecuteRecordingJobsQuery,
  options?: putRecordingJobOptions
): Promise<RecordingJob>;

/** Options for {@link putRecordingKeyconfiguration}. */
export interface putRecordingKeyconfigurationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putRecordingKeyconfiguration calls the PUT /api/v2/recording/keyconfigurations/{keyConfigurationId} endpoint. Update the encryption key configurations
 */
export declare function putRecordingKeyconfiguration(
  client: GenesysPKCEClient,
  keyConfigurationId: string,
  body: RecordingEncryptionConfiguration,
  options?: putRecordingKeyconfigurationOptions
): Promise<RecordingEncryptionConfiguration>;

/** Options for {@link putRecordingMediaretentionpolicy}. */
export interface putRecordingMediaretentionpolicyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putRecordingMediaretentionpolicy calls the PUT /api/v2/recording/mediaretentionpolicies/{policyId} endpoint. Update a media retention policy
 * 
 * Policy does not work retroactively. In the conditions.forUsers section, each user object can include the 'id' field containing the user's unique identifier. Example: [{"id":"<userId>"}].
 */
export declare function putRecordingMediaretentionpolicy(
  client: GenesysPKCEClient,
  policyId: string,
  body: Policy,
  options?: putRecordingMediaretentionpolicyOptions
): Promise<Policy>;

/** Options for {@link putRecordingRecordingkeysRotationschedule}. */
export interface putRecordingRecordingkeysRotationscheduleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putRecordingRecordingkeysRotationschedule calls the PUT /api/v2/recording/recordingkeys/rotationschedule endpoint. Update key rotation schedule
 */
export declare function putRecordingRecordingkeysRotationschedule(
  client: GenesysPKCEClient,
  body: KeyRotationSchedule,
  options?: putRecordingRecordingkeysRotationscheduleOptions
): Promise<KeyRotationSchedule>;

/** Options for {@link putRecordingSettings}. */
export interface putRecordingSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putRecordingSettings calls the PUT /api/v2/recording/settings endpoint. Update the Recording Settings for the Organization
 */
export declare function putRecordingSettings(
  client: GenesysPKCEClient,
  body: RecordingSettings,
  options?: putRecordingSettingsOptions
): Promise<RecordingSettings>;

/** Options for {@link putRecordingSnippetsSettings}. */
export interface putRecordingSnippetsSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putRecordingSnippetsSettings calls the PUT /api/v2/recording/snippets/settings endpoint. Update the Snippet Recording Settings for the Organization
 */
export declare function putRecordingSnippetsSettings(
  client: GenesysPKCEClient,
  body: SnippetRecordingSettings,
  options?: putRecordingSnippetsSettingsOptions
): Promise<SnippetRecordingSettings>;

/** Options for {@link putRecordingsDeletionprotection}. */
export interface putRecordingsDeletionprotectionOptions {
  /**
   * Check for apply, uncheck for revoke (each action requires the respective permission)
   * Default: true
   */
  protect?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putRecordingsDeletionprotection calls the PUT /api/v2/recordings/deletionprotection endpoint. Apply or revoke recording protection for conversations
 */
export declare function putRecordingsDeletionprotection(
  client: GenesysPKCEClient,
  body: ConversationDeletionProtectionQuery,
  options?: putRecordingsDeletionprotectionOptions
): Promise<ManageDeleteProtectionResult>;

