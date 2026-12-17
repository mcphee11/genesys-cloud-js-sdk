import type { GenesysPKCEClient } from './client.min.js';

export interface Actions {
  skillsToRemove?: SkillsToRemove[];
}

export interface ActivationTrigger {
  /**
   * The intent ID if checklist was triggered by an intent.
   */
  intentId?: string;
  /**
   * The intent name if checklist was triggered by an intent.
   */
  intentName?: string;
  /**
   * Date when the checklist was triggered. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  triggerDate?: string;
  /**
   * Trigger type that activated this checklist.
   * Allowed values: Intent, ConversationStart, Sentiment, ConversationTransfer, ConsultJoin
   */
  triggerType?: "Intent" | "ConversationStart" | "Sentiment" | "ConversationTransfer" | "ConsultJoin";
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

export interface AdditionalMessage {
  /**
   * The media ids associated with the text message. See https://developer.genesys.cloud/api/rest/v2/conversations/messaging-media-upload for example usage.
   */
  mediaIds?: string[];
  /**
   * Pre-defined message templates for structured communications. Supports various template types including WhatsApp business messaging template and form
   */
  messagingTemplate?: SendMessagingTemplateRequest;
  /**
   * The body of the text message.  Maximum character counts are: SMS - 765 characters, other channels - 2000 characters.
   */
  textBody: string;
}

export interface AdditionalSocialMediaMessage {
  /**
   * The ID of the message to which this request is replying.
   */
  inReplyToMessageId: string;
  /**
   * The media ids associated with the text message. See https://developer.genesys.cloud/api/rest/v2/conversations/messaging-media-upload for example usage.
   */
  mediaIds?: string[];
  /**
   * The body of the text message.  Maximum character count is 2000 characters.
   */
  textBody?: string;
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

export interface AfterCallWorkUpdate {
  /**
   * Indicates whether or not after-call work must be completed for the communication. Can only be updated for connected communications.
   */
  afterCallWorkRequired: boolean;
}

export interface AgentAction {
  /**
   * The agent action taken on a checklist item.
   * Allowed values: Ticked, Unticked
   */
  agentAction: "Ticked" | "Unticked";
  /**
   * ID of the checklist item.
   */
  id: string;
  /**
   * Name of the checklist item.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface AgentActionPayload {
  /**
   * Boolean flag to indicate if the agent action is in ACW stage.
   */
  afterCallWork?: boolean;
  /**
   * The list of checklist items and the agent action taken on each one of them.
   */
  checklistItems: AgentAction[];
}

export interface AgentChecklistInfo {
  /**
   * List of individual Checklist Items.
   */
  checklistItems: ChecklistItem[];
  /**
   * ID of the checklist.
   */
  id: string;
  /**
   * Name of the checklist.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface AgentChecklistResponse {
  /**
   * List of triggers that activated this checklist.
   */
  activationTriggers?: ActivationTrigger[];
  /**
   * Agent ID.
   */
  agentId?: string;
  /**
   * Assistant ID.
   */
  assistantId?: string;
  /**
   * List of individual Checklist Items.
   */
  checklistItems: ChecklistItem[];
  /**
   * Direction of the conversation.
   * Allowed values: Inbound, Outbound
   */
  direction?: "Inbound" | "Outbound";
  /**
   * Error code when success is false.
   */
  errorCode?: string;
  /**
   * Error message when success is false.
   */
  errorMessage?: string;
  /**
   * Date when the checklist was finalized. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  evaluationFinalizedDate?: string;
  /**
   * Date when the checklist was finalized with ACW. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  evaluationFinalizedWithAcwDate?: string;
  /**
   * Date when the checklist was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  evaluationLastModifiedDate?: string;
  /**
   * Date when the checklist evaluation began. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  evaluationStartDate?: string;
  /**
   * Exit reason provided at the time of finalizing the checklist.
   */
  exitReason?: string;
  /**
   * ID of the checklist.
   */
  id: string;
  /**
   * Language associated with the checklist.
   */
  language: string;
  /**
   * Media type.
   * Allowed values: Voice, Message, Email
   */
  mediaType?: "Voice" | "Message" | "Email";
  /**
   * Name of the checklist.
   */
  name: string;
  /**
   * Participant ID.
   */
  participantId?: string;
  /**
   * Whether this checklist session is a preview. Preview sessions use shorter TTL and do not publish runtime events.
   */
  preview?: boolean;
  /**
   * Queue ID.
   */
  queueId?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The evaluation status of the checklist.
   * Allowed values: EvaluationStarted, EvaluationInProgress, EvaluationFinalized, EvaluationFinalizedWithAcw
   */
  status: "EvaluationStarted" | "EvaluationInProgress" | "EvaluationFinalized" | "EvaluationFinalizedWithAcw";
  /**
   * Whether activation succeeded for this checklist (bulk activation). Omitted for non-bulk responses.
   */
  success?: boolean;
}

export interface AgentChecklistResponseList {
  entities?: AgentChecklistResponse[];
  nextUri?: string;
  previousUri?: string;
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

export interface AgentlessEmailSendRequestDto {
  /**
   * The identifier of the conversation. This must be an email interaction.
   */
  conversationId?: string;
  /**
   * The sender of the message.
   */
  fromAddress: EmailAddress;
  /**
   * The Content of the message, in HTML. Links, images and styles are allowed
   */
  htmlBody?: string;
  /**
   * The address to use for reply.
   */
  replyToAddress?: EmailAddress;
  /**
   * The type of email domain used to send the agentless message.
   * Allowed values: Outbound
   */
  senderType: "Outbound";
  /**
   * The subject of the message.
   */
  subject?: string;
  /**
   * The Content of the message, in plain text.
   */
  textBody?: string;
  /**
   * The recipient of the message. We currently support one recipient only.
   */
  toAddresses: EmailAddress[];
}

export interface AgentlessEmailSendResponseDto {
  /**
   * The identifier of the conversation.
   */
  conversationId: string;
  /**
   * The message creation timestamp. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated: string;
  /**
   * The sender of the message.
   */
  fromAddress: EmailAddress;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The address to use for reply.
   */
  replyToAddress?: EmailAddress;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The identifier of the external participant of the given conversation.
   * Allowed values: Outbound
   */
  senderType: "Outbound";
  /**
   * The subject of the message.
   */
  subject?: string;
  /**
   * The recipient of the message. We currently support one recipient only.
   */
  toAddresses: EmailAddress[];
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

export interface AppleAuthentication {
  /**
   * The Apple Messages for Business OAuth client id.
   */
  oauthClientId?: string;
  /**
   * The Apple Messages for Business OAuth client secret.
   */
  oauthClientSecret?: string;
  /**
   * The Apple Messages for Business OAuth scope.
   */
  oauthScope?: string;
  /**
   * The Apple Messages for Business token URL.
   */
  oauthTokenUrl?: string;
}

export interface AppleIMessageApp {
  /**
   * Application ID.
   */
  applicationId: string;
  /**
   * Application Name.
   */
  applicationName: string;
  /**
   * Bundle ID.
   */
  bundleId: string;
}

export interface AppleIdentityResolutionConfig {
  /**
   * The division to use when performing identity resolution.
   */
  division?: WritableStarrableDivision;
  /**
   * Whether the channel should resolve identities
   */
  resolveIdentities: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface AppleIntegration {
  /**
   * The Apple Messages for Business authentication setting.
   */
  appleAuthentication?: AppleAuthentication;
  /**
   * Interactive Application (iMessage App) Settings.
   */
  appleIMessageApp?: AppleIMessageApp;
  /**
   * Apple Pay settings.
   */
  applePay?: ApplePay;
  /**
   * The name of the business.
   */
  businessName?: string;
  /**
   * Error information returned, if createStatus is set to Error
   * @readonly
   */
  createError?: ErrorBody;
  /**
   * Status of asynchronous create operation
   * Allowed values: Initiated, Completed, Error
   * @readonly
   */
  createStatus?: "Initiated" | "Completed" | "Error";
  /**
   * User reference that created this Integration
   */
  createdBy?: DomainEntityRef;
  /**
   * Date this Integration was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Date this Integration was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * A unique integration Id.
   * @readonly
   */
  id: string;
  /**
   * The configuration to control identity resolution.
   * @readonly
   */
  identityResolution?: AppleIdentityResolutionConfig;
  /**
   * The url of the businesses logo.
   */
  logoUrl?: string;
  /**
   * The Apple Messages for Business Id for the Apple messaging integration.
   */
  messagesForBusinessId: string;
  messagingSetting?: MessagingSettingReference;
  /**
   * User reference that last modified this Integration
   */
  modifiedBy?: DomainEntityRef;
  /**
   * The name of the Apple messaging integration.
   */
  name: string;
  /**
   * The recipient associated to the Apple messaging Integration. This recipient is used to associate a flow to an integration
   * @readonly
   */
  recipient?: DomainEntityRef;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the Apple Integration
   */
  status?: string;
  /**
   * Defines the SupportedContent profile configured for an integration
   */
  supportedContent?: SupportedContentReference;
}

export interface AppleIntegrationEntityListing {
  entities?: AppleIntegration[];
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

export interface AppleIntegrationRequest {
  /**
   * The Apple Messages for Business authentication setting.
   */
  appleAuthentication?: AppleAuthentication;
  /**
   * Interactive Application (iMessage App) Settings.
   */
  appleIMessageApp?: AppleIMessageApp;
  /**
   * Apple Pay settings.
   */
  applePay?: ApplePay;
  /**
   * The name of the business.
   */
  businessName?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The url of the businesses logo.
   */
  logoUrl?: string;
  /**
   * The Apple Messages for Business Id for the Apple messaging integration.
   */
  messagesForBusinessId: string;
  /**
   * Defines the message settings to be applied for this integration
   */
  messagingSetting?: MessagingSettingRequestReference;
  /**
   * The name of the Apple messaging integration.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Defines the SupportedContent profile configured for an integration
   */
  supportedContent?: SupportedContentReference;
}

export interface AppleIntegrationUpdateRequest {
  /**
   * The Apple Messages for Business authentication setting.
   */
  appleAuthentication?: AppleAuthentication;
  /**
   * Interactive Application (iMessage App) Settings.
   */
  appleIMessageApp?: AppleIMessageApp;
  /**
   * Apple Pay settings.
   */
  applePay?: ApplePay;
  /**
   * The name of the business.
   */
  businessName?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The url of the businesses logo.
   */
  logoUrl?: string;
  /**
   * Defines the message settings to be applied for this integration
   */
  messagingSetting?: MessagingSettingRequestReference;
  /**
   * The name of the Apple messaging integration.
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Defines the SupportedContent profile configured for an integration
   */
  supportedContent?: SupportedContentReference;
}

export interface AppleOpaqueId {
  /**
   * Max: 255 characters. Leading and trailing whitespace stripped.
   */
  value?: string;
}

export interface ApplePay {
  /**
   * The domain name associated with the merchant account.
   */
  domainName: string;
  /**
   * The url opened in a web browser if the customers device is unable to make payments using Apple Pay.
   */
  fallbackUrl?: string;
  /**
   * The stores merchant identifier.
   */
  merchantId: string;
  /**
   * The url called after completing the order to update the order information in your system
   */
  orderTrackingUrl?: string;
  /**
   * The payment capabilities supported by the merchant.
   */
  paymentCapabilities: string[];
  /**
   * The Genesys credentialId the payment certificates are stored under.
   */
  paymentCertificateCredentialId: string;
  /**
   * The url used to process payments.
   */
  paymentGatewayUrl: string;
  /**
   * The url called when the customer changes their payment method.
   */
  paymentMethodUpdateUrl?: string;
  /**
   * The url called when the customer changes their shipping address information.
   */
  shippingContactUpdateUrl?: string;
  /**
   * The url called when the customer changes the shipping method.
   */
  shippingMethodUpdateUrl?: string;
  /**
   * The name of the store.
   */
  storeName: string;
  /**
   * The payment networks supported by the merchant.
   */
  supportedPaymentNetworks: string[];
}

export interface ArrayNode {
}

export interface Article {
  /**
   * Value between 0 and 1. 1 corresponds to very confident, 0 to not confident at all.
   * @readonly
   */
  confidence?: number;
  /**
   * A map that contains custom metadata about the article answer.
   * @readonly
   */
  metadata?: Record<string, MetadataAttribute>;
  /**
   * This contains snippets of text from the article matching the query.
   * @readonly
   */
  snippets?: string[];
  /**
   * The article title.
   * @readonly
   */
  title?: string;
  /**
   * The URI for the article.
   * @readonly
   */
  uri?: string;
  /**
   * Variations of the Article.
   * @readonly
   */
  variations?: AddressableEntityRef[];
  /**
   * The version of the Article.
   * @readonly
   */
  version?: AddressableEntityRef;
}

export interface AssignedWrapupCode {
  /**
   * The user configured wrap up code id.
   */
  code?: string;
  /**
   * The duration in seconds of the wrap-up segment.
   */
  durationSeconds?: number;
  /**
   * The timestamp when the wrap-up segment ended. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endTime?: string;
  /**
   * Text entered by the agent to describe the call or disposition.
   */
  notes?: string;
  /**
   * List of tags selected by the agent to describe the call or disposition.
   */
  tags?: string[];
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

export interface BulkCallbackDisconnectRequest {
  /**
   * The list of requests to disconnect callbacks in bulk
   */
  callbackDisconnectIdentifiers: CallbackDisconnectIdentifier[];
}

export interface BulkCallbackPatchRequest {
  /**
   * The list of requests to update callbacks in bulk
   */
  patchCallbackRequests: PatchCallbackRequest[];
}

export interface BulkCallbackPatchResponse {
  /**
   * The number of errors from the bulk operation.
   */
  errorCount?: number;
  /**
   * An index of where the errors are in the listing.
   */
  errorIndexes?: number[];
  /**
   * A list of the results from the bulk operation.
   */
  results?: BulkResult[];
}

export interface BulkError {
  /**
   * Error code of the bulk operation result.
   */
  code?: string;
  /**
   * Error message of the bulk operation result.
   */
  message?: string;
}

export interface BulkResult {
  /**
   * The result of the operation if it succeeded.
   */
  entity?: Record<string, unknown>;
  /**
   * Error details if the operation failed.
   */
  error?: BulkError;
}

export interface Bullseye {
  /**
   * The bullseye rings configured for this queue.
   */
  rings?: Ring[];
}

/**
 * Defines an external media that has been ingested and cached by Genesys Cloud for conversation messaging
 */
export interface CachedMediaItem {
  /**
   * The content length of the media represented by the URL, in bytes.
   * @readonly
   */
  contentLengthBytes?: number;
  /**
   * The date the cached item was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The date the cached item expires and will be removed from the cache. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateExpires?: string;
  /**
   * A URL to fetch the cached media
   * @readonly
   */
  downloadUrl?: string;
  /**
   * The unique identifier for the cached media.
   * @readonly
   */
  id?: string;
  /**
   * The media type for the URL
   * @readonly
   */
  mediaType?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The URL that represents the external media that has been cached
   * @readonly
   */
  url?: string;
}

export interface CachedMediaItemEntityListing {
  entities?: CachedMediaItem[];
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

export interface CallCommand {
  /**
   * The phone number to dial for this call.
   */
  callNumber: string;
  /**
   * For a dialer preview or scheduled callback, the phone column associated with the phone number
   */
  phoneColumn?: string;
}

export interface CallConversation {
  /**
   * Identifiers of divisions associated with this conversation.
   */
  divisions?: ConversationDivisionMembership[];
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
   * The list of other media channels involved in the conversation.
   */
  otherMediaUris?: string[];
  /**
   * The list of participants involved in the conversation.
   */
  participants?: CallMediaParticipant[];
  /**
   * The list of the most recent 20 transfer commands applied to this conversation.
   */
  recentTransfers?: TransferResponse[];
  /**
   * Allowed values: none, active, paused
   */
  recordingState?: "none" | "active" | "paused";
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
   * An optional label that categorizes the conversation.  Max-utilization settings can be configured at a per-label level
   */
  utilizationLabelId?: string;
}

export interface CallConversationEntityListing {
  entities?: CallConversation[];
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

export interface CallHistoryConversation {
  /**
   * The direction of the call relating to the current user
   * Allowed values: inbound, outbound
   */
  direction?: "inbound" | "outbound";
  /**
   * Did this conversation have a cobrowse session
   */
  hadCobrowse?: boolean;
  /**
   * Did this conversation have a screen share session
   */
  hadScreenShare?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Did the user not answer this conversation
   */
  missedCall?: boolean;
  name?: string;
  /**
   * The list of participants involved in the conversation.
   */
  participants?: CallHistoryParticipant[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The time the user joined the conversation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startTime?: string;
  /**
   * Was this conversation a callback
   */
  wasCallback?: boolean;
  /**
   * Was this conversation a conference
   */
  wasConference?: boolean;
  /**
   * Was this conversation associated with an outbound campaign
   */
  wasOutboundCampaign?: boolean;
  /**
   * Did the call end in the current user's voicemail
   */
  wentToVoicemail?: boolean;
}

export interface CallHistoryConversationEntityListing {
  entities?: CallHistoryConversation[];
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

export interface CallHistoryParticipant {
  /**
   * The participant address.
   */
  address?: string;
  /**
   * The call ANI.
   */
  ani?: string;
  /**
   * Indicates whether the contact ever connected
   */
  didInteract?: boolean;
  /**
   * The participant's direction.  Values can be: 'inbound' or 'outbound'
   * Allowed values: inbound, outbound
   */
  direction?: "inbound" | "outbound";
  /**
   * The reason the participant was disconnected from the conversation.
   * Allowed values: endpoint, endpoint.donotdisturb, client, system, transfer, transfer.conference, transfer.consult, transfer.donotdisturb, transfer.forward, transfer.noanswer, transfer.notavailable, transport.failure, error, peer, other, spam, inactivity, session.expired, takeover
   */
  disconnectType?: string;
  /**
   * The call DNIS.
   */
  dnis?: string;
  /**
   * The time when this participant went disconnected for this media (eg: video disconnected time). Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endTime?: string;
  /**
   * The PureCloud external contact
   */
  externalContact?: ExternalContact;
  /**
   * The PureCloud external organization
   */
  externalOrganization?: ExternalOrganization;
  /**
   * The reason specifying why participant flagged the conversation.
   * Allowed values: general
   */
  flaggedReason?: "general";
  /**
   * The group involved in the group ring call.
   */
  group?: Group;
  /**
   * The unique participant ID.
   */
  id?: string;
  /**
   * The display friendly name of the participant.
   */
  name?: string;
  /**
   * The outbound campaign associated with the participant
   */
  outboundCampaign?: Campaign;
  /**
   * The participant's purpose.  Values can be: 'agent', 'user', 'customer', 'external', 'acd', 'ivr
   */
  purpose?: string;
  /**
   * The PureCloud queue for this participant.
   */
  queue?: Queue;
  /**
   * Indicates SIP Response codes associated with the participant
   */
  sipResponseCodes?: number[];
  /**
   * The time when this participant first joined the conversation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startTime?: string;
  /**
   * The PureCloud user for this participant.
   */
  user?: User;
}

export interface CallMediaParticipant {
  /**
   * The participant address.
   */
  address?: string;
  /**
   * Specifies how long the agent has to answer an interaction before being marked as not responding.
   */
  alertingTimeoutMs?: number;
  /**
   * The call ANI.
   */
  ani?: string;
  /**
   * A list of ad-hoc attributes for the participant.
   */
  attributes?: Record<string, string>;
  /**
   * If this participant barged in a participant's call, then this will be the id of the targeted participant.
   */
  bargedParticipantId?: string;
  /**
   * The timestamp when this participant was connected to the barge conference in the provider clock. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  bargedTime?: string;
  /**
   * The reported client IP of the phone for the call.
   */
  clientIpAddress?: string;
  /**
   * The ID of the participant being coached when performing a call coach.
   */
  coachedParticipantId?: string;
  /**
   * Value is true when the call is confined.
   */
  confined?: boolean;
  /**
   * The time when this participant went connected for this media (eg: video connected time). Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  connectedTime?: string;
  /**
   * The ID of the consult transfer target participant when performing a consult transfer.
   */
  consultParticipantId?: string;
  /**
   * Information on how a communication should be routed to an agent.
   */
  conversationRoutingData?: ConversationRoutingData;
  /**
   * The participant's direction.  Values can be: 'inbound' or 'outbound'
   * Allowed values: inbound, outbound
   */
  direction?: "inbound" | "outbound";
  /**
   * The reason the participant was disconnected from the conversation.
   * Allowed values: endpoint, endpoint.donotdisturb, client, system, transfer, transfer.conference, transfer.consult, transfer.donotdisturb, transfer.forward, transfer.noanswer, transfer.notavailable, transport.failure, error, peer, other, spam, inactivity, session.expired, takeover
   */
  disconnectType?: string;
  /**
   * Call resolution data for Dialer bulk make calls commands.
   */
  disposition?: Disposition;
  /**
   * The call DNIS.
   */
  dnis?: string;
  /**
   * The ID of the Content Management document if the call is a fax.
   */
  documentId?: string;
  /**
   * The timestamp when this participant ended after-call work. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endAcwTime?: string;
  /**
   * The time when this participant went disconnected for this media (eg: video disconnected time). Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endTime?: string;
  /**
   * If the conversation ends in error, contains additional error details.
   */
  errorInfo?: ErrorInfo;
  /**
   * If this participant represents an external contact, then this will be the reference for the external contact.
   */
  externalContact?: DomainEntityRef;
  /**
   * If this participant represents an external contact, then this will be the initial division for the external contact. This value will not be updated if the external contact is reassigned.
   */
  externalContactInitialDivisionId?: string;
  /**
   * If this participant represents an external org, then this will be the reference for the external org.
   */
  externalOrganization?: DomainEntityRef;
  /**
   * Extra fax information if the call is a fax.
   */
  faxStatus?: FaxStatus;
  /**
   * The reason specifying why participant flagged the conversation.
   * Allowed values: general
   */
  flaggedReason?: "general";
  /**
   * The group involved in the group ring call.
   */
  group?: DomainEntityRef;
  /**
   * Value is true when the participant is on hold.
   */
  held?: boolean;
  /**
   * The unique participant ID.
   */
  id?: string;
  /**
   * Journey System data/context that is applicable to this communication.  When used for historical purposes, the context should be immutable.  When null, there is no applicable Journey System context.
   */
  journeyContext?: JourneyContext;
  /**
   * List of roles this participant's media has had on the conversation, ie monitor, coach, etc
   */
  mediaRoles?: string[];
  /**
   * The ID of the participant being monitored when performing a call monitor.
   */
  monitoredParticipantId?: string;
  /**
   * Value is true when the call is muted.
   */
  muted?: boolean;
  /**
   * The display friendly name of the participant.
   */
  name?: string;
  /**
   * The time when this participant's communication was last parked.  Does not reset on resume. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  parkTime?: string;
  /**
   * The peer communication corresponding to a matching leg for this communication.
   */
  peer?: string;
  /**
   * The source provider for the communication.
   */
  provider?: string;
  /**
   * The participant's purpose.  Values can be: 'agent', 'user', 'customer', 'external', 'acd', 'ivr
   */
  purpose?: string;
  /**
   * The PureCloud queue for this participant. Id and selfUri will be populated, name is optional.
   */
  queue?: DomainEntityRef;
  /**
   * Contains the states of different recorders.
   */
  recordersState?: RecordersState;
  /**
   * Value is true when the call is being recorded.
   */
  recording?: boolean;
  /**
   * The state of the call recording.
   * Allowed values: none, active, paused
   */
  recordingState?: "none" | "active" | "paused";
  /**
   * The time when this participant's communications will resume. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  resumeTime?: string;
  /**
   * The Engage script that should be used by this participant.
   */
  script?: DomainEntityRef;
  /**
   * True when the recording of this call is in secure pause status.
   */
  securePause?: boolean;
  /**
   * The timestamp when this participant started after-call work. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startAcwTime?: string;
  /**
   * The timestamp when it is first put into an alerting state. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startAlertingTime?: string;
  /**
   * The time when this participant's hold started. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startHoldTime?: string;
  /**
   * The time when this participant first joined the conversation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startTime?: string;
  /**
   * The participant's state.  Values can be: 'alerting', 'connected', 'disconnected', 'dialing', 'contacting
   * Allowed values: alerting, dialing, contacting, offering, connected, disconnected, terminated, converting, uploading, transmitting, parked, none
   */
  state?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "converting" | "uploading" | "transmitting" | "parked" | "none";
  /**
   * The PureCloud team for this participant.
   */
  team?: DomainEntityRef;
  /**
   * Indicates how call reaches the agent.
   */
  transferSource?: string;
  /**
   * The PureCloud user for this participant.
   */
  user?: DomainEntityRef;
  /**
   * User-to-User information which maps to a SIP header field defined in RFC7433. UUI data is used in the Public Switched Telephone Network (PSTN) for use cases described in RFC6567.
   */
  uuiData?: string;
  /**
   * Wrapup for this participant, if it has been applied.
   */
  wrapup?: Wrapup;
  /**
   * The wrap-up prompt indicating the type of wrap-up to be performed.
   */
  wrapupPrompt?: string;
  /**
   * Value is true when the participant requires wrap-up.
   */
  wrapupRequired?: boolean;
  /**
   * Value is true when the participant has skipped wrap-up.
   */
  wrapupSkipped?: boolean;
  /**
   * The amount of time the participant has to complete wrap-up.
   */
  wrapupTimeoutMs?: number;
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

export interface CallbackConversation {
  /**
   * Identifiers of divisions associated with this conversation.
   */
  divisions?: ConversationDivisionMembership[];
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
   * The list of other media channels involved in the conversation.
   */
  otherMediaUris?: string[];
  /**
   * The list of participants involved in the conversation.
   */
  participants?: CallbackMediaParticipant[];
  /**
   * The list of the most recent 20 transfer commands applied to this conversation.
   */
  recentTransfers?: TransferResponse[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * An optional label that categorizes the conversation.  Max-utilization settings can be configured at a per-label level
   */
  utilizationLabelId?: string;
}

export interface CallbackConversationEntityListing {
  entities?: CallbackConversation[];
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

export interface CallbackDisconnectIdentifier {
  /**
   * The callback id.
   */
  callbackId: string;
  /**
   * The Conversation Id.
   */
  conversationId: string;
}

export interface CallbackIdentifier {
  /**
   * The identifier of the callback
   */
  id: string;
  /**
   * The type of the associated callback participant
   * Allowed values: ACD, EXTERNAL, DIALER
   */
  type: "ACD" | "EXTERNAL" | "DIALER";
}

export interface CallbackMediaParticipant {
  /**
   * The participant address.
   */
  address?: string;
  /**
   * Specifies how long the agent has to answer an interaction before being marked as not responding.
   */
  alertingTimeoutMs?: number;
  /**
   * A list of ad-hoc attributes for the participant.
   */
  attributes?: Record<string, string>;
  /**
   * The id of the config for automatically placing the callback (and handling the disposition). If absent, the callback will not be placed automatically but routed to an agent as per normal.
   */
  automatedCallbackConfigId?: string;
  /**
   * The list of phone number to use for this callback.
   */
  callbackNumbers?: string[];
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  callbackScheduledTime?: string;
  /**
   * The name of the callback target.
   */
  callbackUserName?: string;
  /**
   * The reported client IP of the phone for the call.
   */
  clientIpAddress?: string;
  /**
   * The time when this participant went connected for this media (eg: video connected time). Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  connectedTime?: string;
  /**
   * Information on how a communication should be routed to an agent.
   */
  conversationRoutingData?: ConversationRoutingData;
  /**
   * The participant's direction.  Values can be: 'inbound' or 'outbound'
   * Allowed values: inbound, outbound
   */
  direction?: "inbound" | "outbound";
  /**
   * The reason the participant was disconnected from the conversation.
   * Allowed values: endpoint, endpoint.donotdisturb, client, system, transfer, transfer.conference, transfer.consult, transfer.donotdisturb, transfer.forward, transfer.noanswer, transfer.notavailable, transport.failure, error, peer, other, spam, inactivity, session.expired, takeover
   */
  disconnectType?: string;
  /**
   * The timestamp when this participant ended after-call work. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endAcwTime?: string;
  /**
   * The time when this participant went disconnected for this media (eg: video disconnected time). Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endTime?: string;
  /**
   * If the conversation ends in error, contains additional error details.
   */
  errorInfo?: ErrorInfo;
  /**
   * True if the call for the callback uses external dialing.
   */
  externalCampaign?: boolean;
  /**
   * If this participant represents an external contact, then this will be the reference for the external contact.
   */
  externalContact?: DomainEntityRef;
  /**
   * If this participant represents an external contact, then this will be the initial division for the external contact. This value will not be updated if the external contact is reassigned.
   */
  externalContactInitialDivisionId?: string;
  /**
   * If this participant represents an external org, then this will be the reference for the external org.
   */
  externalOrganization?: DomainEntityRef;
  /**
   * The reason specifying why participant flagged the conversation.
   * Allowed values: general
   */
  flaggedReason?: "general";
  /**
   * Value is true when the participant is on hold.
   */
  held?: boolean;
  /**
   * The unique participant ID.
   */
  id?: string;
  /**
   * Journey System data/context that is applicable to this communication.  When used for historical purposes, the context should be immutable.  When null, there is no applicable Journey System context.
   */
  journeyContext?: JourneyContext;
  /**
   * List of roles this participant's media has had on the conversation, ie monitor, coach, etc
   */
  mediaRoles?: string[];
  /**
   * The display friendly name of the participant.
   */
  name?: string;
  /**
   * The outbound preview associated with this callback.
   */
  outboundPreview?: DialerPreview;
  /**
   * The time when this participant's communication was last parked.  Does not reset on resume. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  parkTime?: string;
  /**
   * The peer communication corresponding to a matching leg for this communication.
   */
  peer?: string;
  /**
   * The source provider for the communication.
   */
  provider?: string;
  /**
   * The participant's purpose.  Values can be: 'agent', 'user', 'customer', 'external', 'acd', 'ivr
   */
  purpose?: string;
  /**
   * The PureCloud queue for this participant. Id and selfUri will be populated, name is optional.
   */
  queue?: DomainEntityRef;
  /**
   * The time when this participant's communications will resume. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  resumeTime?: string;
  /**
   * The Engage script that should be used by this participant.
   */
  script?: DomainEntityRef;
  /**
   * If true, the callback can be skipped.
   */
  skipEnabled?: boolean;
  /**
   * The timestamp when this participant started after-call work. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startAcwTime?: string;
  /**
   * The timestamp when it is first put into an alerting state. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startAlertingTime?: string;
  /**
   * The time when this participant's hold started. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startHoldTime?: string;
  /**
   * The time when this participant first joined the conversation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startTime?: string;
  /**
   * The participant's state.  Values can be: 'alerting', 'connected', 'disconnected', 'dialing', 'contacting
   * Allowed values: alerting, dialing, contacting, offering, connected, disconnected, terminated, converting, uploading, transmitting, parked, none
   */
  state?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "converting" | "uploading" | "transmitting" | "parked" | "none";
  /**
   * The PureCloud team for this participant.
   */
  team?: DomainEntityRef;
  /**
   * Duration in seconds before the callback will be auto-dialed.
   */
  timeoutSeconds?: number;
  /**
   * The PureCloud user for this participant.
   */
  user?: DomainEntityRef;
  /**
   * The voicemail associated with this callback.
   */
  voicemail?: Voicemail;
  /**
   * Wrapup for this participant, if it has been applied.
   */
  wrapup?: Wrapup;
  /**
   * The wrap-up prompt indicating the type of wrap-up to be performed.
   */
  wrapupPrompt?: string;
  /**
   * Value is true when the participant requires wrap-up.
   */
  wrapupRequired?: boolean;
  /**
   * Value is true when the participant has skipped wrap-up.
   */
  wrapupSkipped?: boolean;
  /**
   * The amount of time the participant has to complete wrap-up.
   */
  wrapupTimeoutMs?: number;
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

/**
 * Template parameters for a single carousel card
 */
export interface CardParameters {
  /**
   * A list of Response Management carousel card body parameter substitutions for the response's messaging template
   */
  bodyParameters?: TemplateParameter[];
  /**
   * A list of Response Management carousel card button URL parameter substitutions for the response's messaging template
   */
  buttonUrlParameters?: TemplateParameter[];
  /**
   * Index of the card in the carousel template
   */
  index?: number;
}

/**
 * Template parameters for carousel components
 */
export interface CarouselParameters {
  /**
   * A list of carousel cards with their respective template parameters
   */
  cardParameters?: CardParameters[];
}

export interface Chat {
  jabberId?: string;
}

export interface ChecklistActivationPayload {
  /**
   * Trigger type that activated this checklist.
   * Allowed values: Intent, ConversationStart, Sentiment, ConversationTransfer, ConsultJoin
   */
  activationTriggerType: "Intent" | "ConversationStart" | "Sentiment" | "ConversationTransfer" | "ConsultJoin";
  /**
   * Agent ID.
   */
  agentId?: string;
  /**
   * Assistant ID.
   */
  assistantId?: string;
  /**
   * Direction of the conversation.
   * Allowed values: Inbound, Outbound
   */
  direction?: "Inbound" | "Outbound";
  /**
   * The intent ID if checklist was triggered by an intent.
   */
  intentId?: string;
  /**
   * The intent name if checklist was triggered by an intent.
   */
  intentName?: string;
  /**
   * Language associated with the checklist.
   */
  language: string;
  /**
   * Media type.
   * Allowed values: Voice, Message, Email
   */
  mediaType?: "Voice" | "Message" | "Email";
  /**
   * Participant ID.
   */
  participantId?: string;
  /**
   * Whether this checklist session is a preview. Preview sessions use shorter TTL and do not publish runtime events.
   */
  preview?: boolean;
  /**
   * Queue ID.
   */
  queueId?: string;
}

export interface ChecklistFinalizePayload {
  /**
   * Exit reason provided at the time of finalizing the checklist.
   */
  exitReason: string;
  /**
   * Whether this checklist session is a preview. Preview sessions use shorter TTL and do not publish runtime events.
   */
  preview?: boolean;
}

export interface ChecklistInferenceJobCreationResponse {
  /**
   * ID of the inference job.
   */
  jobId?: string;
  /**
   * Message with reason in case an inference job is not created.
   */
  message?: string;
}

export interface ChecklistInferenceJobPayload {
  /**
   * List of conversations on which checklist evaluation is to be done.
   */
  conversationContext: ConversationContext[];
  /**
   * Whether this checklist session is a preview. Preview sessions use shorter TTL and do not publish runtime events.
   */
  preview?: boolean;
}

export interface ChecklistInferenceJobResponse {
  /**
   * Agent checklist info.
   */
  agentChecklistInfo?: AgentChecklistInfo;
  /**
   * Agent ID.
   */
  agentId?: string;
  /**
   * Assistant ID.
   */
  assistantId?: string;
  /**
   * Direction of the conversation.
   * Allowed values: Inbound, Outbound
   */
  direction?: "Inbound" | "Outbound";
  /**
   * Error information associated with a job in case of any errors.
   */
  error?: ErrorInfo;
  /**
   * ID of the inference job.
   */
  id: string;
  /**
   * Date when the inference job finished. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  jobEndTime?: string;
  /**
   * Date when the inference job started. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  jobStartTime?: string;
  /**
   * Language associated with the checklist.
   */
  language?: string;
  /**
   * Media type.
   * Allowed values: Voice, Message, Email
   */
  mediaType?: "Voice" | "Message" | "Email";
  /**
   * Participant ID.
   */
  participantId?: string;
  /**
   * Whether this checklist session is a preview. Preview sessions use shorter TTL and do not publish runtime events.
   */
  preview?: boolean;
  /**
   * Queue ID.
   */
  queueId?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Status of the checklist inference job.
   * Allowed values: Processing, Error, Complete
   */
  status: "Processing" | "Error" | "Complete";
}

export interface ChecklistItem {
  /**
   * Flag to indicate whether automated check is enabled for this checklist item.
   */
  automatedCheckEnabled?: boolean;
  /**
   * Date when the checklist item was last modified by the agent. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateLastModifiedByAgent?: string;
  /**
   * Date when the checklist item was last modified by the model. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateLastModifiedByModel?: string;
  /**
   * Description of the checklist item.
   */
  description?: string;
  /**
   * Flag to indicate whether exact phrase matching is applicable for this checklist item.
   */
  exactPhraseMatch?: boolean;
  /**
   * ID of the checklist item.
   */
  id: string;
  /**
   * Flag to indicate whether this checklist item is marked as important.
   */
  important?: boolean;
  /**
   * Flag to indicate whether this checklist item was modified in ACW.
   */
  lastModifiedInAcw?: boolean;
  /**
   * Name of the checklist item.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Checklist state as evaluated by the agent.
   * Allowed values: Ticked, Unticked
   */
  stateFromAgent?: "Ticked" | "Unticked";
  /**
   * Checklist state as evaluated by the model.
   * Allowed values: Ticked, Unticked
   */
  stateFromModel?: "Ticked" | "Unticked";
}

export interface CobrowseConversation {
  /**
   * Identifiers of divisions associated with this conversation.
   */
  divisions?: ConversationDivisionMembership[];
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
   * The list of other media channels involved in the conversation.
   */
  otherMediaUris?: string[];
  /**
   * The list of participants involved in the conversation.
   */
  participants?: CobrowseMediaParticipant[];
  /**
   * The list of the most recent 20 transfer commands applied to this conversation.
   */
  recentTransfers?: TransferResponse[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * An optional label that categorizes the conversation.  Max-utilization settings can be configured at a per-label level
   */
  utilizationLabelId?: string;
}

export interface CobrowseConversationEntityListing {
  entities?: CobrowseConversation[];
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

export interface CobrowseMediaParticipant {
  /**
   * The participant address.
   */
  address?: string;
  /**
   * Specifies how long the agent has to answer an interaction before being marked as not responding.
   */
  alertingTimeoutMs?: number;
  /**
   * A list of ad-hoc attributes for the participant.
   */
  attributes?: Record<string, string>;
  /**
   * This value identifies the role of the co-browse client within the co-browse session (a client is a sharer or a viewer).
   */
  cobrowseRole?: string;
  /**
   * The co-browse session ID.
   */
  cobrowseSessionId?: string;
  /**
   * The time when this participant went connected for this media (eg: video connected time). Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  connectedTime?: string;
  /**
   * ID of co-browse participants for which this client has been granted control (list is empty if this client cannot control any shared pages).
   */
  controlling?: string[];
  /**
   * Information on how a communication should be routed to an agent.
   */
  conversationRoutingData?: ConversationRoutingData;
  /**
   * The participant's direction.  Values can be: 'inbound' or 'outbound'
   * Allowed values: inbound, outbound
   */
  direction?: "inbound" | "outbound";
  /**
   * The reason the participant was disconnected from the conversation.
   * Allowed values: endpoint, endpoint.donotdisturb, client, system, transfer, transfer.conference, transfer.consult, transfer.donotdisturb, transfer.forward, transfer.noanswer, transfer.notavailable, transport.failure, error, peer, other, spam, inactivity, session.expired, takeover
   */
  disconnectType?: string;
  /**
   * The timestamp when this participant ended after-call work. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endAcwTime?: string;
  /**
   * The time when this participant went disconnected for this media (eg: video disconnected time). Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endTime?: string;
  /**
   * If the conversation ends in error, contains additional error details.
   */
  errorInfo?: ErrorInfo;
  /**
   * If this participant represents an external contact, then this will be the reference for the external contact.
   */
  externalContact?: DomainEntityRef;
  /**
   * If this participant represents an external contact, then this will be the initial division for the external contact. This value will not be updated if the external contact is reassigned.
   */
  externalContactInitialDivisionId?: string;
  /**
   * If this participant represents an external org, then this will be the reference for the external org.
   */
  externalOrganization?: DomainEntityRef;
  /**
   * The reason specifying why participant flagged the conversation.
   * Allowed values: general
   */
  flaggedReason?: "general";
  /**
   * Value is true when the participant is on hold.
   */
  held?: boolean;
  /**
   * The unique participant ID.
   */
  id?: string;
  /**
   * Journey System data/context that is applicable to this communication.  When used for historical purposes, the context should be immutable.  When null, there is no applicable Journey System context.
   */
  journeyContext?: JourneyContext;
  /**
   * List of roles this participant's media has had on the conversation, ie monitor, coach, etc
   */
  mediaRoles?: string[];
  /**
   * The display friendly name of the participant.
   */
  name?: string;
  /**
   * The time when this participant's communication was last parked.  Does not reset on resume. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  parkTime?: string;
  /**
   * The peer communication corresponding to a matching leg for this communication.
   */
  peer?: string;
  /**
   * The source provider for the communication.
   */
  provider?: string;
  /**
   * The time when the provider event which triggered this conversation update happened in the corrected provider clock. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  providerEventTime?: string;
  /**
   * The participant's purpose.  Values can be: 'agent', 'user', 'customer', 'external', 'acd', 'ivr
   */
  purpose?: string;
  /**
   * The PureCloud queue for this participant. Id and selfUri will be populated, name is optional.
   */
  queue?: DomainEntityRef;
  /**
   * The time when this participant's communications will resume. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  resumeTime?: string;
  /**
   * The Engage script that should be used by this participant.
   */
  script?: DomainEntityRef;
  /**
   * The timestamp when this participant started after-call work. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startAcwTime?: string;
  /**
   * The timestamp when it is first put into an alerting state. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startAlertingTime?: string;
  /**
   * The time when this participant's hold started. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startHoldTime?: string;
  /**
   * The time when this participant first joined the conversation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startTime?: string;
  /**
   * The participant's state.  Values can be: 'alerting', 'connected', 'disconnected', 'dialing', 'contacting
   * Allowed values: alerting, dialing, contacting, offering, connected, disconnected, terminated, converting, uploading, transmitting, parked, none
   */
  state?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "converting" | "uploading" | "transmitting" | "parked" | "none";
  /**
   * The PureCloud team for this participant.
   */
  team?: DomainEntityRef;
  /**
   * The PureCloud user for this participant.
   */
  user?: DomainEntityRef;
  /**
   * The URL that can be used to open co-browse session in web browser.
   */
  viewerUrl?: string;
  /**
   * Wrapup for this participant, if it has been applied.
   */
  wrapup?: Wrapup;
  /**
   * The wrap-up prompt indicating the type of wrap-up to be performed.
   */
  wrapupPrompt?: string;
  /**
   * Value is true when the participant requires wrap-up.
   */
  wrapupRequired?: boolean;
  /**
   * Value is true when the participant has skipped wrap-up.
   */
  wrapupSkipped?: boolean;
  /**
   * The amount of time the participant has to complete wrap-up.
   */
  wrapupTimeoutMs?: number;
}

export interface CobrowseWebMessagingSession {
  /**
   * CommunicationType for Cobrowse Session
   * Allowed values: Call, Message, Unknown
   * @readonly
   */
  communicationType?: "Call" | "Message" | "Unknown";
  /**
   * Date when Cobrowse Offer Expires. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateOfferEnds?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Cobrowse session join code
   * @readonly
   */
  joinCode?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * WebSocket URL for the JS client
   * @readonly
   */
  websocketUrl?: string;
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

export interface ConsultTransfer {
  /**
   * The agent indicated address of the transfer initiator. May override the address depending on trunk address priority.
   */
  agentIndicatedAddress?: string;
  /**
   * The user ID of the person who wants to talk before completing the transfer. Could be the same of the context user ID
   */
  consultingUserId?: string;
  /**
   * Destination. Specify one and only one parameter from the list below.
   */
  destination: Destination;
  /**
   * Determines to whom the initiating participant is requesting to speak. Defaults to DESTINATION
   * Allowed values: DESTINATION, OBJECT, BOTH, CONFERENCE
   */
  speakTo: "DESTINATION" | "OBJECT" | "BOTH" | "CONFERENCE";
}

export interface ConsultTransferResponse {
  /**
   * Participant ID to whom the call is being transferred.
   */
  destinationParticipantId: string;
}

export interface ConsultTransferToAddress {
  /**
   * Destination's address or phone number.
   */
  address?: string;
  /**
   * The agent indicated address of the transfer initiator. May override the address depending on trunk address priority.
   */
  agentIndicatedAddress?: string;
  /**
   * The user ID of the person who wants to talk before completing the transfer. Could be the same of the context user ID
   */
  consultingUserId?: string;
  /**
   * Determines to whom the initiating participant is requesting to speak. Defaults to DESTINATION
   * Allowed values: DESTINATION, OBJECT, BOTH, CONFERENCE
   */
  speakTo: "DESTINATION" | "OBJECT" | "BOTH" | "CONFERENCE";
}

export interface ConsultTransferToAgent {
  /**
   * The agent indicated address of the transfer initiator. May override the address depending on trunk address priority.
   */
  agentIndicatedAddress?: string;
  /**
   * The user ID of the person who wants to talk before completing the transfer. Could be the same of the context user ID
   */
  consultingUserId?: string;
  /**
   * Determines to whom the initiating participant is requesting to speak. Defaults to DESTINATION
   * Allowed values: DESTINATION, OBJECT, BOTH, CONFERENCE
   */
  speakTo: "DESTINATION" | "OBJECT" | "BOTH" | "CONFERENCE";
  /**
   * The name of the internal user.
   */
  userDisplayName?: string;
  /**
   * The id of the internal user.
   */
  userId?: string;
}

export interface ConsultTransferToExternal {
  /**
   * The address (like phone number) of the external contact.
   */
  address?: string;
  /**
   * The agent indicated address of the transfer initiator. May override the address depending on trunk address priority.
   */
  agentIndicatedAddress?: string;
  /**
   * The user ID of the person who wants to talk before completing the transfer. Could be the same of the context user ID
   */
  consultingUserId?: string;
  /**
   * Determines to whom the initiating participant is requesting to speak. Defaults to DESTINATION
   * Allowed values: DESTINATION, OBJECT, BOTH, CONFERENCE
   */
  speakTo: "DESTINATION" | "OBJECT" | "BOTH" | "CONFERENCE";
}

export interface ConsultTransferToExternalContact {
  /**
   * The agent indicated address of the transfer initiator. May override the address depending on trunk address priority.
   */
  agentIndicatedAddress?: string;
  /**
   * The user ID of the person who wants to talk before completing the transfer. Could be the same of the context user ID
   */
  consultingUserId?: string;
  /**
   * The external contact id.
   */
  contactId: string;
  /**
   * The external contact phone type.
   * Allowed values: WorkPhone, CellPhone, HomePhone, OtherPhone
   */
  phoneType: "WorkPhone" | "CellPhone" | "HomePhone" | "OtherPhone";
  /**
   * Determines to whom the initiating participant is requesting to speak. Defaults to DESTINATION
   * Allowed values: DESTINATION, OBJECT, BOTH, CONFERENCE
   */
  speakTo: "DESTINATION" | "OBJECT" | "BOTH" | "CONFERENCE";
}

export interface ConsultTransferToQueue {
  /**
   * The user ID of the person who wants to talk before completing the transfer. Could be the same of the context user ID
   */
  consultingUserId?: string;
  /**
   * The id of the queue.
   */
  queueId?: string;
  /**
   * The name of the queue.
   */
  queueName?: string;
  /**
   * Determines to whom the initiating participant is requesting to speak. Defaults to DESTINATION
   * Allowed values: DESTINATION, OBJECT, BOTH, CONFERENCE
   */
  speakTo: "DESTINATION" | "OBJECT" | "BOTH" | "CONFERENCE";
}

export interface ConsultTransferUpdate {
  /**
   * The user ID of the person who wants to talk before completing the transfer. Could be the same of the context user ID
   */
  consultingUserId?: string;
  /**
   * Determines to whom the initiating participant is speaking.
   * Allowed values: DESTINATION, OBJECT, BOTH, CONFERENCE
   */
  speakTo: "DESTINATION" | "OBJECT" | "BOTH" | "CONFERENCE";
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

/**
 * Button response object representing the click of a structured message button, such as a quick reply.
 */
export interface ContentButtonResponse {
  /**
   * An ID assigned to the button response (Deprecated).
   */
  id?: string;
  /**
   * The response payload associated with the clicked button.
   */
  payload: string;
  /**
   * The response text from the button click.
   */
  text: string;
  /**
   * Describes the button that resulted in the Button Response.
   * Allowed values: Button, QuickReply, DatePicker
   */
  type: "Button" | "QuickReply" | "DatePicker";
}

export interface ContentSetting {
  /**
   * Settings relating to facebook and instagram stories feature
   */
  story?: StorySetting;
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

export interface ConversationAccessAttributesResponse {
  /**
   * The attributes that define which users may access a conversation
   */
  accessAttributes?: string[];
}

export interface ConversationAccessAttributesUpdate {
  /**
   * The attributes that define which users may access a conversation. Values must be non-null, non-blank, and contain only alphanumeric characters, hyphens, and underscores.
   */
  accessAttributes?: string[];
}

/**
 * Information about the channel.
 */
export interface ConversationChannelMetadata {
  /**
   * Channel subtype
   * Allowed values: None, GoogleBusinessProfile, RoadsideAssistance, YouTube
   * @readonly
   */
  subType?: "None" | "GoogleBusinessProfile" | "RoadsideAssistance" | "YouTube";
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

/**
 * Attachment object.
 */
export interface ConversationContentAttachment {
  /**
   * Size in bytes of the attachment content.
   */
  contentSizeBytes?: number;
  /**
   * Suggested file name for attachment.
   */
  filename?: string;
  /**
   * Provider specific ID for attachment.
   */
  id?: string;
  /**
   * The type of attachment this instance represents.
   * Allowed values: Image, Video, Audio, File, Link
   */
  mediaType: "Image" | "Video" | "Audio" | "File" | "Link";
  /**
   * Attachment mime type (https://www.iana.org/assignments/media-types/media-types.xhtml).
   */
  mime?: string;
  /**
   * Secure hash of the attachment content.
   */
  sha256?: string;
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
 * Button response object representing the click of a structured message button, such as a quick reply.
 */
export interface ConversationContentButtonResponse {
  /**
   * Reference to the ID of the original message (e.g., list picker) this button response is replying to.
   */
  originatingMessageId?: string;
  /**
   * The response payload associated with the clicked button.
   */
  payload: string;
  /**
   * The response text from the button click.
   */
  text: string;
  /**
   * Describes the button that resulted in the Button Response.
   * Allowed values: Button, QuickReply, DatePicker, ListPicker, Form
   */
  type?: "Button" | "QuickReply" | "DatePicker" | "ListPicker" | "Form";
}

/**
 * Card content object.
 */
export interface ConversationContentCard {
  /**
   * An array of action objects.
   */
  actions: ConversationContentCardAction[];
  /**
   * The default button action.
   */
  defaultAction?: ConversationContentCardAction;
  /**
   * Text to show in the description.
   */
  description?: string;
  /**
   * URL of an image.
   */
  image?: string;
  /**
   * Text to show in the title.
   */
  title: string;
  /**
   * URL of a video.
   */
  video?: string;
}

/**
 * A card action that a user can take.
 */
export interface ConversationContentCardAction {
  /**
   * Text to be returned as the payload from a ButtonResponse when a button is clicked. The payload and text are a combination which will have to be unique across each card and carousel in order to determine which button was clicked in that card or carousel.
   */
  payload?: string;
  /**
   * The response text from the button click.
   */
  text?: string;
  /**
   * Describes the type of action.
   * Allowed values: Link, Postback, Unknown
   */
  type?: "Link" | "Postback" | "Unknown";
  /**
   * A URL of a web page to direct the user to.
   */
  url?: string;
}

/**
 * Carousel content object.
 */
export interface ConversationContentCarousel {
  /**
   * An array of card objects.
   */
  cards: ConversationContentCard[];
}

/**
 * DateTimePicker content object.
 */
export interface ConversationContentDatePicker {
  /**
   * An array of available times objects.
   */
  availableTimes?: ConversationContentDatePickerAvailableTime[];
  /**
   * The format the date should be presented to the end user.
   * Allowed values: dayMonthYear, monthDayYear, yearMonthDay
   */
  dateDisplayFormat?: "dayMonthYear" | "monthDayYear" | "yearMonthDay";
  /**
   * The maximum Date Enabled in the datepicker calendar, format: ISO 8601.
   */
  dateMaximum?: string;
  /**
   * The minimum Date Enabled in the datepicker calendar, format: ISO 8601.
   */
  dateMinimum?: string;
  /**
   * Optional unique identifier to help map component replies to form messages where multiple DatePickers can be present.
   */
  id?: string;
  /**
   * URL of an image
   */
  imageUrl?: string;
  /**
   * Location of the event.
   */
  location?: ConversationContentLocation;
  /**
   * Text to show in the description.
   */
  subtitle?: string;
  /**
   * Text to show in the title.
   */
  title?: string;
}

/**
 * A datetimepicker available time that a user can take.
 */
export interface ConversationContentDatePickerAvailableTime {
  /**
   * The date and time of the event being scheduled. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateTime?: string;
  /**
   * The duration of the scheduling event in seconds.
   */
  duration?: number;
}

/**
 * Form content object.
 */
export interface ConversationContentForm {
  /**
   * The id of the canned response which was used to create the form.
   */
  cannedResponseId: string;
  /**
   * Form pages
   */
  formPages?: ConversationFormPage[];
  /**
   * The intro component, used to give an intro into what the form entails
   */
  introduction?: ConversationContentIntroduction;
  /**
   * Reference to the ID of the original message.
   */
  originatingMessageId?: string;
  /**
   * The message prompt to fill out the form received.
   */
  receivedMessage?: ConversationContentReceivedReplyMessage;
  /**
   * The reply message after the user has filled out the form received.
   */
  replyMessage?: ConversationContentReceivedReplyMessage;
  /**
   * Content of the payload included in the Form response.
   */
  response?: ConversationFormResponseComponent[];
  /**
   * Show summary at end of form submission.
   */
  showSummary?: boolean;
}

/**
 * Single or multiline text input component.
 */
export interface ConversationContentInput {
  /**
   * A string value representing the keyboard and system information about the expected semantic meaning for the content that users enter.
   * Allowed values: Prefix, Name, GivenName, MiddleName, FamilyName, Suffix, Nickname, Title, Organization, Location, StreetAddress, Addressline1, Addressline2, City, State, Country, PostalCode, Username, OneTimeCode, Email, Phone, PaymentCardNumber, PaymentCardExpiration, PaymentCardExpirationMonth, PaymentCardExpirationYear, PaymentCardSecurityCode, PaymentCardType, PaymentCardName, PaymentCardGivenName, PaymentCardMiddleName, PaymentCardFamilyName, Birthdate, BirthdateDay, BirthdateMonth, BirthdateYear, DateTime, FlightNumber, Url
   */
  autoCompleteType?: string;
  /**
   * Unique identifier for the input
   */
  id?: string;
  /**
   * Whether the input should allow multiple lines of text.
   */
  isMultipleLine: boolean;
  /**
   * Whether the input field(s) are required to be filled in.
   */
  isRequired: boolean;
  /**
   * Type of keyboard to be shown.
   * Allowed values: Default, NumberPunctuation, Number, Phone, Email, Decimal, Websearch, URL
   */
  keyboardType?: "Default" | "NumberPunctuation" | "Number" | "Phone" | "Email" | "Decimal" | "Websearch" | "URL";
  /**
   * Placeholder text for input field(s).
   */
  placeholderText?: string;
  /**
   * Additional text providing more details about the input field(s).
   */
  subtitle?: string;
  /**
   * The main text displayed for the input field(s).
   */
  title?: string;
}

/**
 * InteractiveApplication content object.
 */
export interface ConversationContentInteractiveApplication {
  /**
   * The name of the message app.
   */
  name?: string;
  /**
   * The message displayed in the received message bubble.
   */
  receivedMessage?: ConversationContentReceivedReplyMessage;
  /**
   * The message displayed in the reply message bubble.
   */
  replyMessage?: ConversationContentReceivedReplyMessage;
  /**
   * Contains the data that is sent to the message app.
   */
  url?: string;
}

/**
 * Introduction content object.
 */
export interface ConversationContentIntroduction {
  /**
   * Text to show on the button.
   */
  buttonText: string;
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
  title: string;
}

/**
 * Item included in an order.
 */
export interface ConversationContentLineItem {
  /**
   * Additional details about the item (e.g. the length of time to deliver for shipping options).
   */
  description?: string;
  /**
   * A client defined value used to identify the item.
   */
  identifier?: string;
  /**
   * The display name for the item.
   */
  name: string;
  /**
   * The price of the item.
   */
  price: number;
}

/**
 * List Picker object for presenting multiple sections of selectable items.
 */
export interface ConversationContentListPicker {
  /**
   * Optional unique identifier to help map component replies to form messages where multiple ListPickers can be present.
   */
  id?: string;
  /**
   * The message prompt to select options in the List Picker sections.
   */
  receivedMessage?: ConversationContentReceivedReplyMessage;
  /**
   * The reply message after the user has selected the options from the List Picker.
   */
  replyMessage?: ConversationContentReceivedReplyMessage;
  /**
   * An array of sections in the List Picker.
   */
  sections?: ConversationContentListPickerSection[];
}

/**
 * Represents a selectable item in a list picker.
 */
export interface ConversationContentListPickerItem {
  /**
   * Unique identifier for the list picker item
   */
  id?: string;
  /**
   * URL of an image to be displayed alongside the item.
   */
  imageUrl?: string;
  /**
   * Additional text providing more details about the item.
   */
  subtitle?: string;
  /**
   * The main text displayed for the item.
   */
  title?: string;
}

/**
 * List Picker object for presenting a section of selectable items.
 */
export interface ConversationContentListPickerSection {
  /**
   * List of items to choice from in the section
   */
  items?: ConversationContentListPickerItem[];
  /**
   * Whether multiple items can be selected in this section.
   */
  multipleSelection?: boolean;
  /**
   * Required title for the section.
   */
  title?: string;
}

/**
 * Location object.
 */
export interface ConversationContentLocation {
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

/**
 * Inbound response to a notification, such as an Apple Invitations acceptance.
 */
export interface ConversationContentNotificationResponse {
  /**
   * The status of the notification response.
   * Allowed values: Accepted, Declined
   */
  notificationStatus: "Accepted" | "Declined";
  /**
   * The localized display text of the user's response (e.g. "Yes").
   */
  notificationText?: string;
  /**
   * Reference to the ID of the original outbound notification message this response is for (e.g. the Apple requestIdentifier).
   */
  originatingMessageId: string;
  /**
   * The business context reference associated with the notification (e.g. order ID, case ID). May be empty if the provider does not return it.
   */
  referenceId?: string;
}

/**
 * Template notification object.
 */
export interface ConversationContentNotificationTemplate {
  /**
   * The template body.
   */
  body: ConversationNotificationTemplateBody;
  /**
   * Template buttons
   */
  buttons?: ConversationNotificationTemplateButton[];
  /**
   * The template footer.
   */
  footer?: ConversationNotificationTemplateFooter;
  /**
   * The template header.
   */
  header?: ConversationNotificationTemplateHeader;
  /**
   * The identifier of the message template in 'your-namespace@your-template-id/name' format. For External vendor (e.g WhatsApp), 'your-namespace@your-template-name'. For GenesysCloud canned response message template use 'cannedresponse' as your-namespace and use response ID as your-template-id (e.g. response ID=1234 then 'cannedresponse@1234')
   */
  id?: string;
  /**
   * Template language.
   */
  language?: string;
}

/**
 * Payment Request object used to request payment from a customer.
 */
export interface ConversationContentPaymentRequest {
  /**
   * The merchant's two-letter ISO 3166 country code.
   */
  countryCode: string;
  /**
   * The three-letter ISO 4217 currency code for the payment.
   */
  currencyCode: string;
  /**
   * The items that make up the order.
   */
  lineItems?: ConversationContentLineItem[];
  /**
   * The total price of the order.
   */
  orderTotal: number;
  /**
   * The payment platform being used (e.g. Apple Pay)
   * Allowed values: ApplePay
   * @readonly
   */
  paymentPlatform: "ApplePay";
  /**
   * The message prompt to complete a payment transaction.
   */
  receivedMessage?: ConversationContentReceivedReplyMessage;
  /**
   * The reply message after the user has completed the payment transaction.
   */
  replyMessage?: ConversationContentReceivedReplyMessage;
  /**
   * Contact fields required to complete the order.
   */
  requiredContactFields?: ConversationContentRequiredContactField[];
  /**
   * The available shipping options.
   */
  shippingOptions?: ConversationContentLineItem[];
}

/**
 * Payment response object representing the status of a payment transaction.
 */
export interface ConversationContentPaymentResponse {
  /**
   * The reason the payment request failed.
   */
  failureReason?: string;
  /**
   * Reference to the ID of the original payment request message this response is for.
   */
  originatingMessageId: string;
  /**
   * The status of the payment transaction.
   * Allowed values: Completed, Failed
   */
  paymentStatus: "Completed" | "Failed";
}

/**
 * A Push object
 */
export interface ConversationContentPush {
  /**
   * device token from the notification provider
   */
  deviceToken: string;
  /**
   * Unique Id of the device token
   */
  deviceTokenId: string;
  /**
   * The device type used to send the push notification
   * Allowed values: Android, IOS
   */
  deviceType: "Android" | "IOS";
  /**
   * The time to live of the pushed message
   */
  expiration: number;
  /**
   * MessageIds failed to be sent which trigger the push event
   */
  failedMessages: ConversationPushFailedMessageReferences[];
  /**
   * Title and body localized according to deployment
   */
  notificationMessage: ConversationPushNotificationMessageLabel;
  /**
   * Push provider integrations details configured on the deployment
   */
  pushProviderIntegration: ConversationPushProviderIntegration;
}

/**
 * Quick reply object.
 */
export interface ConversationContentQuickReply {
  /**
   * Specifies the type of action that is triggered upon clicking the quick reply.
   * Allowed values: Message
   */
  action?: "Message";
  /**
   * URL of an image associated with the quick reply.
   */
  image?: string;
  /**
   * Content of the payload included in the quick reply response. Could be an ID identifying the quick reply response.
   */
  payload: string;
  /**
   * Summary of what the quick reply relates to.
   */
  summaryText?: string;
  /**
   * Text to show inside the quick reply. This is also used as the response text after clicking on the quick reply.
   */
  text: string;
}

/**
 * Quick reply object V2.
 */
export interface ConversationContentQuickReplyV2 {
  /**
   * An array of quick reply objects.
   */
  actions: ConversationContentQuickReply[];
  /**
   * Text to show as the title of the quick reply.
   */
  title: string;
}

/**
 * User reaction to public message.
 */
export interface ConversationContentReaction {
  /**
   * Number of users that reacted this way to the message.
   */
  count: number;
  /**
   * Type of reaction.
   * Allowed values: None, Like, Love, Wow, Haha, Sad, Angry, Thankful, Pride, Care, Share, Comment, View, Rating, Repost, Save
   */
  reactionType?: string;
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

/**
 * Contact fields a merchant requires to complete a payment request.
 */
export interface ConversationContentRequiredContactField {
  /**
   * The name of the contact field
   * Allowed values: Address, Name, Phone, Email
   */
  contactField: "Address" | "Name" | "Phone" | "Email";
}

/**
 * An ephemeral story.
 */
export interface ConversationContentStory {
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

/**
 * Message content element containing text only.
 */
export interface ConversationContentText {
  /**
   * Text to be shown for this content element.
   */
  body: string;
  /**
   * Type of text content (Deprecated).
   * Allowed values: Text
   */
  type?: "Text";
}

/**
 * Wheel Picker object for representing single selection of selectable items.
 */
export interface ConversationContentWheelPicker {
  /**
   * Optional unique identifier to help map component replies to form messages where multiple Wheel Pickers can be present.
   */
  id?: string;
  /**
   * The main text displayed for the item.
   */
  items: ConversationContentWheelPickerItem[];
}

/**
 * Represents a selectable item in a Wheel Picker
 */
export interface ConversationContentWheelPickerItem {
  /**
   * Unique identifier for the wheel picker item
   */
  id: string;
  /**
   * The main text displayed for the item.
   */
  title: string;
  /**
   * The value of the item.
   */
  value?: string;
}

export interface ConversationContext {
  /**
   * ID of the conversation turn.
   */
  id: string;
  /**
   * Participant type of the entity.
   * Allowed values: Internal, External
   */
  participant: "Internal" | "External";
  /**
   * The conversation text.
   */
  text: string;
}

export interface ConversationCustomAttributesSearchCriteria {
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
  group?: ConversationCustomAttributesSearchCriteria[];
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
   * Allowed values: EXACT, REQUIRED_FIELDS, RANGE, DATE_RANGE, SIMPLE
   */
  type: "EXACT" | "REQUIRED_FIELDS" | "RANGE" | "DATE_RANGE" | "SIMPLE";
  /**
   * A value for the search to match against
   */
  value?: string;
  /**
   * A list of values for the search to match against
   */
  values?: string[];
}

export interface ConversationCustomAttributesSearchRequest {
  /**
   * Expand your search with bulk lookups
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
  /**
   * The search criteria for custom attributes
   */
  queryCustomAttributes?: ConversationCustomAttributesSearchCriteria[];
  /**
   * The search criteria for reserved fields
   */
  queryReservedFields?: ConversationCustomAttributesSearchCriteria[];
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

export interface ConversationDataSchema {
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
   * The globally unique identifier for the schema.
   */
  id?: string;
  /**
   * A JSON schema defining the extension to the built-in entity type.
   */
  jsonSchema?: ConversationJsonSchemaDocument;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The schema's version, a positive integer.
   */
  version?: number;
}

export interface ConversationDataSchemaListing {
  entities?: ConversationDataSchema[];
  selfUri?: string;
  total?: number;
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

export interface ConversationEditedInput {
  /**
   * The modification date of the edited input. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The text of the edited input.
   */
  text?: string;
}

export interface ConversationEncryptionConfiguration {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Type should be 'KmsSymmetric' when create or update Key configurations, 'None' to disable configuration.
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
   * keyConfigurationType is always KmsSymmetric, and should be the arn to the key alias for the master key
   */
  url: string;
}

export interface ConversationEncryptionConfigurationListing {
  entities?: ConversationEncryptionConfiguration[];
  selfUri?: string;
  total?: number;
}

/**
 * Metadata enrichments provided by the platform.
 */
export interface ConversationEnrichment {
  /**
   * Detected language of this message.
   */
  language?: ConversationEnrichmentLanguage;
  /**
   * Detected sentiment of this message.
   */
  sentimentV2?: ConversationEnrichmentSentimentV2;
}

/**
 * Detected language of this message.
 */
export interface ConversationEnrichmentLanguage {
  /**
   * The IETF detected language code of this message.
   */
  language: string;
}

/**
 * Sentiment analysis of this message.
 */
export interface ConversationEnrichmentSentimentV2 {
  /**
   * Detected Sentiment tag
   * Allowed values: Unknown, Positive, Negative, Neutral
   */
  tag: "Unknown" | "Positive" | "Negative" | "Neutral";
}

export interface ConversationEntityListing {
  entities?: Conversation[];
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
 * Form page object.
 */
export interface ConversationFormPage {
  /**
   * Page components in this form page.
   */
  pageComponents?: ConversationFormPageComponent[];
  /**
   * Text to show in the subtitle.
   */
  subtitle: string;
  /**
   * Text to show in the title.
   */
  title: string;
}

/**
 * Form component element. Examples include: List Picker, Date Picker, Wheel Picker and Input text.
 */
export interface ConversationFormPageComponent {
  /**
   * Date Picker content.
   */
  datePicker?: ConversationContentDatePicker;
  /**
   * Type of this form component element
   * Allowed values: ListPicker, DatePicker, WheelPicker, Input
   */
  formComponentType?: "ListPicker" | "DatePicker" | "WheelPicker" | "Input";
  /**
   * Input content.
   */
  input?: ConversationContentInput;
  /**
   * List Picker content.
   */
  listPicker?: ConversationContentListPicker;
  /**
   * Wheel Picker content.
   */
  wheelPicker?: ConversationContentWheelPicker;
}

/**
 * A response component from a form
 */
export interface ConversationFormResponseComponent {
  /**
   * The content object capturing component response from the original message.
   */
  component: ConversationFormResponseContent;
  /**
   * The id of the component in the original message.
   */
  id: string;
}

/**
 * Message content element for form responses
 */
export interface ConversationFormResponseContent {
  /**
   * Button response content.
   */
  buttonResponse?: ConversationContentButtonResponse;
  /**
   * Type of this content element.
   * Allowed values: ButtonResponse
   */
  contentType?: "ButtonResponse";
}

/**
 * A Conversation Custom Attributes JSON Schema
 */
export interface ConversationJsonSchemaDocument {
  /**
   * The JSON Schema specification link. The only value currently supported is "http://json-schema.org/draft-04/schema#".
   */
  $schema?: string;
  /**
   * The schema description.
   */
  description?: string;
  /**
   * The map of schema properties and their limits.
   */
  properties?: Record<string, Record<string, unknown>>;
  /**
   * The list of required schema properties. All fields are optional unless listed. New fields added after initial schema creation must be optional before being able to update to required.
   */
  required?: string[];
  /**
   * The title of the schema. Must be unique across all enabled Custom Attributes Schemas.
   */
  title?: string;
}

/**
 * A JSON Schema for create/update requests.
 */
export interface ConversationJsonSchemaRequest {
  /**
   * The JSON Schema specification link. The only value currently supported is "http://json-schema.org/draft-04/schema#".
   */
  $schema: string;
  /**
   * The schema description.
   */
  description?: string;
  /**
   * The map of schema properties and their limits.
   */
  properties: Record<string, Record<string, unknown>>;
  /**
   * The list of required schema properties. All fields are optional unless listed. New fields added after initial schema creation must be optional before being able to update to required.
   */
  required?: string[];
  /**
   * The title of the schema. Must be unique across all enabled Custom Attributes schemas.
   */
  title: string;
}

/**
 * Message content element. If contentType = "Attachment" only one item is allowed.
 */
export interface ConversationMessageContent {
  /**
   * Attachment content.
   */
  attachment?: ConversationContentAttachment;
  /**
   * Button response content.
   */
  buttonResponse?: ConversationContentButtonResponse;
  /**
   * Card content
   */
  card?: ConversationContentCard;
  /**
   * Carousel content
   */
  carousel?: ConversationContentCarousel;
  /**
   * Type of this content element.
   * Allowed values: Reactions, Attachment, Location, QuickReply, Notification, ButtonResponse, Story, Mention, Card, Carousel, Text, QuickReplyV2, DatePicker, InteractiveApplication, ListPicker, PaymentRequest, PaymentResponse, Push, Form, RoadsideAssistance, RichLink, NotificationResponse, Survey, Unknown
   */
  contentType: string;
  /**
   * Date picker content.
   */
  datePicker?: ConversationContentDatePicker;
  /**
   * Form content.
   */
  form?: ConversationContentForm;
  /**
   * InteractiveApplication content.
   */
  interactiveApplication?: ConversationContentInteractiveApplication;
  /**
   * List picker content.
   */
  listPicker?: ConversationContentListPicker;
  /**
   * Location content.
   */
  location?: ConversationContentLocation;
  /**
   * Notification response content, e.g. an Apple Invitation acceptance.
   */
  notificationResponse?: ConversationContentNotificationResponse;
  /**
   * Payment request content.
   */
  paymentRequest?: ConversationContentPaymentRequest;
  /**
   * Payment response content.
   */
  paymentResponse?: ConversationContentPaymentResponse;
  /**
   * Push content.
   */
  push?: ConversationContentPush;
  /**
   * Quick reply content.
   */
  quickReply?: ConversationContentQuickReply;
  /**
   * Quick reply V2 content.
   */
  quickReplyV2?: ConversationContentQuickReplyV2;
  /**
   * A set of reactions to a message.
   */
  reactions?: ConversationContentReaction[];
  /**
   * Ephemeral story content.
   */
  story?: ConversationContentStory;
  /**
   * Template notification content.
   */
  template?: ConversationContentNotificationTemplate;
  /**
   * Text content.
   */
  text?: ConversationContentText;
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

/**
 * Channel-specific information that describes the message and the message channel/provider.
 */
export interface ConversationMessagingChannel {
  /**
   * Time the message was deleted. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateDeleted?: string;
  /**
   * Time the message was edited. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * Information about the recipient the message is received from.
   * @readonly
   */
  from?: ConversationMessagingFromRecipient;
  /**
   * The integration ID.
   * @readonly
   */
  id?: string;
  /**
   * Unique provider ID of the message such as a Facebook message ID.
   * @readonly
   */
  messageId?: string;
  /**
   * The provider type.
   * Allowed values: Twitter, Facebook, Instagram, Line, Whatsapp, WebMessaging, Open, Apple, Sms, LinkedIn
   * @readonly
   */
  platform?: "Twitter" | "Facebook" | "Instagram" | "Line" | "Whatsapp" | "WebMessaging" | "Open" | "Apple" | "Sms" | "LinkedIn";
  /**
   * Information about a public message.
   */
  publicMetadata?: ConversationPublicMetadata;
  /**
   * Original time of the event. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  time?: string;
  /**
   * Information about the recipient the message is sent to.
   * @readonly
   */
  to?: ConversationMessagingToRecipient;
  /**
   * Specifies if this message is part of a private or public conversation.
   * Allowed values: Public, Private
   */
  type?: "Public" | "Private";
}

/**
 * Information about the recipient the message is received from.
 */
export interface ConversationMessagingFromRecipient {
  /**
   * List of recipient additional identifiers
   * @readonly
   */
  additionalIds?: ConversationRecipientAdditionalIdentifier[];
  /**
   * E-mail address of the recipient.
   * @readonly
   */
  email?: string;
  /**
   * The division identifier of the external contact.
   * @readonly
   */
  externalContactDivisionId?: string;
  /**
   * The identifier of the external contact.
   */
  externalContactId?: string;
  /**
   * First name of the recipient.
   */
  firstName?: string;
  /**
   * The recipient ID specific to the provider.
   */
  id: string;
  /**
   * The recipient ID type. This is used to indicate the format used for the ID.
   * Allowed values: Email, Phone, Opaque
   * @readonly
   */
  idType?: "Email" | "Phone" | "Opaque";
  /**
   * URL of an image that represents the recipient.
   */
  image?: string;
  /**
   * Last name of the recipient.
   */
  lastName?: string;
  /**
   * Nickname or display name of the recipient.
   * @readonly
   */
  nickname?: string;
}

/**
 * Information about the recipient the message is sent to.
 */
export interface ConversationMessagingToRecipient {
  /**
   * List of recipient additional identifiers
   * @readonly
   */
  additionalIds?: ConversationRecipientAdditionalIdentifier[];
  /**
   * E-mail address of the recipient.
   * @readonly
   */
  email?: string;
  /**
   * The division identifier of the external contact.
   * @readonly
   */
  externalContactDivisionId?: string;
  /**
   * The identifier of the external contact.
   */
  externalContactId?: string;
  /**
   * First name of the recipient.
   * @readonly
   */
  firstName?: string;
  /**
   * The recipient ID specific to the provider.
   */
  id: string;
  /**
   * The recipient ID type. This is used to indicate the format used for the ID.
   * Allowed values: Email, Phone, Opaque, Topic
   * @readonly
   */
  idType?: "Email" | "Phone" | "Opaque" | "Topic";
  /**
   * URL of an image that represents the recipient.
   * @readonly
   */
  image?: string;
  /**
   * Last name of the recipient.
   * @readonly
   */
  lastName?: string;
  /**
   * Nickname or display name of the recipient.
   * @readonly
   */
  nickname?: string;
}

/**
 * General rich media message structure with normalized feature support across many messaging channels.
 */
export interface ConversationNormalizedMessage {
  /**
   * The internal id representing the customer supplied sms integration message.
   */
  byoSmsIntegrationId?: string;
  /**
   * Channel-specific information that describes the message and the message channel/provider.
   * @readonly
   */
  channel?: ConversationMessagingChannel;
  /**
   * List of content elements.
   */
  content?: ConversationMessageContent[];
  /**
   * The direction of the message.
   * Allowed values: Inbound, Outbound
   * @readonly
   */
  direction?: "Inbound" | "Outbound";
  /**
   * Metadata enrichments provided by the platform.
   */
  enrichment?: ConversationEnrichment;
  /**
   * List of event elements.
   */
  events?: ConversationMessageEvent[];
  /**
   * Unique ID of the message. Message receipts will have the same ID as the message they reference.
   * @readonly
   */
  id?: string;
  /**
   * Indicates if this is the last message receipt for this message, or if another message receipt can be expected.
   * @readonly
   */
  isFinalReceipt?: boolean;
  /**
   * Additional metadata about this message.
   */
  metadata?: Record<string, string>;
  /**
   * Specifies if this message was sent by a human agent or bot. The platform may use this to apply appropriate provider policies.
   * Allowed values: Human, Bot
   */
  originatingEntity?: "Human" | "Bot";
  /**
   * List of reasons for a message receipt that indicates the message has failed. Only used with Failed status.
   * @readonly
   */
  reasons?: ConversationReason[];
  /**
   * A list of messages related to this one.
   */
  relatedMessages?: ConversationNormalizedMessage[];
  /**
   * Message receipt status, only used with type Receipt.
   * Allowed values: Sent, Delivered, Read, Failed, Published, Removed, Modified
   * @readonly
   */
  status?: "Sent" | "Delivered" | "Read" | "Failed" | "Published" | "Removed" | "Modified";
  /**
   * Message text.
   */
  text?: string;
  /**
   * Message type.
   * Allowed values: Text, Structured, Receipt, Event, Message, Unknown
   */
  type: "Text" | "Structured" | "Receipt" | "Event" | "Message" | "Unknown";
}

/**
 * Template body object.
 */
export interface ConversationNotificationTemplateBody {
  /**
   * Template parameters for placeholders in template.
   */
  parameters: ConversationNotificationTemplateParameter[];
  /**
   * Body text. For WhatsApp, ignored.
   */
  text?: string;
}

/**
 * Template button object
 */
export interface ConversationNotificationTemplateButton {
  /**
   * index of the button in the list.
   */
  index: number;
  /**
   * Template parameters for placeholders in the button.
   */
  parameters?: ConversationNotificationTemplateParameter[];
  /**
   * Content of the payload to be included in the quick reply response when the button is pressed.
   */
  payload?: string;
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
  type: "QuickReply" | "PhoneNumber" | "Url";
  /**
   * Button URL link.
   */
  url?: string;
}

/**
 * Template footer object.
 */
export interface ConversationNotificationTemplateFooter {
  /**
   * Footer text. For WhatsApp, ignored.
   */
  text?: string;
}

/**
 * Template header object.
 */
export interface ConversationNotificationTemplateHeader {
  /**
   * Media template header image.
   */
  media?: ConversationContentAttachment;
  /**
   * Template parameters for placeholders in template.
   */
  parameters?: ConversationNotificationTemplateParameter[];
  /**
   * Header text. For WhatsApp, ignored.
   */
  text?: string;
  /**
   * Template header type.
   * Allowed values: Text, Media
   */
  type: "Text" | "Media";
}

/**
 * Template parameters for placeholders in template.
 */
export interface ConversationNotificationTemplateParameter {
  /**
   * Parameter name.
   */
  name?: string;
  /**
   * Parameter text value.
   */
  text: string;
}

export interface ConversationParticipantSearchCriteria {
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
  group?: ConversationParticipantSearchCriteria[];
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
   * Allowed values: EXACT, DATE_RANGE
   */
  type: "EXACT" | "DATE_RANGE";
  /**
   * A value for the search to match against
   */
  value?: string;
  /**
   * A list of values for the search to match against
   */
  values?: string[];
}

export interface ConversationParticipantSearchRequest {
  cursor?: string;
  query?: ConversationParticipantSearchCriteria[];
  returnFields?: string[];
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

/**
 * Information about a public message.
 */
export interface ConversationPublicMetadata {
  /**
   * The id of the message this public message is replying to.
   */
  replyToId?: string;
  /**
   * The id of the root public message.
   */
  rootId?: string;
  /**
   * The URL of the social post on the native platform.
   */
  url?: string;
}

/**
 * References of failed messages requiring a push.
 */
export interface ConversationPushFailedMessageReferences {
  /**
   * Unique ID of the message.
   */
  id: string;
}

/**
 * A Push notification message label.
 */
export interface ConversationPushNotificationMessageLabel {
  /**
   * Body to use in the push for each language configured in the deploymentId
   */
  body: string;
  /**
   * Title to use in the push for each language configured in the deploymentId
   */
  title: string;
}

/**
 * A Push provider integration.
 */
export interface ConversationPushProviderIntegration {
  /**
   * Genesys Cloud Integration ID
   */
  id: string;
  /**
   * Type of the integration
   * Allowed values: FCM, APNS
   */
  provider: "FCM" | "APNS";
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

/**
 * Reasons for a failed message receipt.
 */
export interface ConversationReason {
  /**
   * The reason code for the failed message receipt.
   * Allowed values: MessageExpired, RateLimited, MessageNotAllowed, GeneralError, UnsupportedMessage, UnknownMessage, InvalidMessageStructure, InvalidDestination, ServerError, MediaTypeNotAllowed, InvalidMediaContentLength, RecipientOptedOut, DataFiltered
   */
  code?: string;
  /**
   * Description of the reason for the failed message receipt.
   */
  message: string;
}

/**
 * Additional identifiers for describing messaging recipient.
 */
export interface ConversationRecipientAdditionalIdentifier {
  /**
   * Type of the Identifier
   * Allowed values: Deployment, Subject, Unknown, Topic, IngestionRule, IngestionRuleVersion, PhoneNumber, Bsuid, ParentBsuid, Username
   * @readonly
   */
  type: "Deployment" | "Subject" | "Unknown" | "Topic" | "IngestionRule" | "IngestionRuleVersion" | "PhoneNumber" | "Bsuid" | "ParentBsuid" | "Username";
  /**
   * The Identifier value.
   * @readonly
   */
  value: string;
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
 * Schema update request.
 */
export interface ConversationSchemaUpdateRequest {
  /**
   * The schema's enabled/disabled status. A disabled schema cannot be assigned to any other entities, but the data on those entities from the schema still exists.
   */
  enabled: boolean;
  /**
   * A JSON schema defining the extension to the built-in entity type.
   */
  jsonSchema: ConversationJsonSchemaRequest;
  /**
   * The schema's version, a positive integer.
   */
  version: number;
}

export interface ConversationSecureAttributes {
  /**
   * The map of attribute keys to values.
   */
  attributes?: Record<string, string>;
  /**
   * The version used to detect conflicting updates when using PUT. Not used for PATCH.
   */
  version?: number;
}

export interface ConversationSessionSummary {
  /**
   * The communication object of the summary.
   */
  communication?: Entity;
  /**
   * The AI confidence value.
   */
  confidence?: number;
  /**
   * The created date of the summary. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The edited summary of the conversation.
   */
  editedSummary?: ConversationEditedInput;
  /**
   * The followup of the conversation summary.
   */
  followup?: ConversationSummaryFollowup;
  /**
   * The id of the summary.
   */
  id?: string;
  /**
   * The summary labels.
   */
  labels?: ConversationSummaryLabel[];
  /**
   * The language of the conversation.
   */
  language?: string;
  /**
   * The user that last edited the summary, if the summary was edited.
   */
  lastEditedBy?: ConversationSummaryEditedBy;
  /**
   * The most recent communication whose corresponding content was used for generating the summary. This field will be null if not available.
   */
  latestCommunication?: Entity;
  /**
   * The media type of the conversation.
   * Allowed values: Email, Call, Chat, Message, Webmessaging, Unknown
   */
  mediaType?: "Email" | "Call" | "Chat" | "Message" | "Webmessaging" | "Unknown";
  /**
   * The list of participants.
   */
  participants?: AddressableEntityRef[];
  /**
   * The wrapup codes of the conversation summary.
   */
  predictedWrapupCodes?: ConversationSummaryWrapupCode[];
  /**
   * The queue that handled the conversation, if any.
   */
  queue?: AddressableEntityRef;
  /**
   * The reason of the conversation summary.
   */
  reason?: ConversationSummaryReason;
  /**
   * The resolution of the conversation summary.
   */
  resolution?: ConversationSummaryResolution;
  /**
   * The status of the conversation summary.
   * Allowed values: Pending, Queued, Started, Completed, Error, Processing
   */
  status?: "Pending" | "Queued" | "Started" | "Completed" | "Error" | "Processing";
  /**
   * The service used to generate the summary.
   * Allowed values: GenesysNativeService, ExternalService
   */
  summarySourceType?: "GenesysNativeService" | "ExternalService";
  /**
   * The text of the summary.
   */
  text?: string;
  /**
   * The configuration source that triggered summarization.
   */
  triggerSource?: ConversationSummaryTriggerSource;
  /**
   * How summarization was triggered, either on-demand by an agent or automatically after the conversation disconnect.
   * Allowed values: OnDemand, AfterDisconnect
   */
  triggerType?: "OnDemand" | "AfterDisconnect";
}

/**
 * Defines the summaries of a conversation.
 */
export interface ConversationSummariesGetResponse {
  /**
   * The conversation object.
   */
  conversation?: AddressableEntityRef;
  /**
   * All the summaries of the session.
   */
  sessionSummaries?: ConversationSessionSummary[];
  /**
   * The summary of the conversation.
   */
  summary?: ConversationSummary;
}

export interface ConversationSummary {
  /**
   * The AI confidence value.
   */
  confidence?: number;
  /**
   * The created date of the summary. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The edited summary of the conversation.
   */
  editedSummary?: ConversationEditedInput;
  /**
   * The followup of the conversation summary.
   */
  followup?: ConversationSummaryFollowup;
  /**
   * The id of the summary.
   */
  id?: string;
  /**
   * The summary labels.
   */
  labels?: ConversationSummaryLabel[];
  /**
   * The language of the conversation.
   */
  language?: string;
  /**
   * The user that last edited the summary, if the summary was edited.
   */
  lastEditedBy?: ConversationSummaryEditedBy;
  /**
   * The most recent communication whose corresponding content was used for generating the summary. This field will be null if not available.
   */
  latestCommunication?: Entity;
  /**
   * The media type of the conversation.
   * Allowed values: Email, Call, Chat, Message, Webmessaging, Unknown
   */
  mediaType?: "Email" | "Call" | "Chat" | "Message" | "Webmessaging" | "Unknown";
  /**
   * The list of participants.
   */
  participants?: AddressableEntityRef[];
  /**
   * The wrapup codes of the conversation summary.
   */
  predictedWrapupCodes?: ConversationSummaryWrapupCode[];
  /**
   * The queue that handled the conversation, if any.
   */
  queue?: AddressableEntityRef;
  /**
   * The reason of the conversation summary.
   */
  reason?: ConversationSummaryReason;
  /**
   * The resolution of the conversation summary.
   */
  resolution?: ConversationSummaryResolution;
  /**
   * The status of the conversation summary.
   * Allowed values: Pending, Queued, Started, Completed, Error, Processing
   */
  status?: "Pending" | "Queued" | "Started" | "Completed" | "Error" | "Processing";
  /**
   * The service used to generate the summary.
   * Allowed values: GenesysNativeService, ExternalService
   */
  summarySourceType?: "GenesysNativeService" | "ExternalService";
  /**
   * The text of the summary.
   */
  text?: string;
  /**
   * The configuration source that triggered summarization.
   */
  triggerSource?: ConversationSummaryTriggerSource;
  /**
   * How summarization was triggered, either on-demand by an agent or automatically after the conversation disconnect.
   * Allowed values: OnDemand, AfterDisconnect
   */
  triggerType?: "OnDemand" | "AfterDisconnect";
}

export interface ConversationSummaryEditedBy {
  /**
   * The participant purpose of the user.
   * Allowed values: Unknown, Acd, Agent, Customer, Workflow
   */
  purpose?: "Unknown" | "Acd" | "Agent" | "Customer" | "Workflow";
  /**
   * The user that edited the summary.
   */
  user?: AddressableEntityRef;
}

export interface ConversationSummaryFollowup {
  /**
   * The AI confidence value.
   */
  confidence?: number;
  /**
   * The description.
   */
  description?: string;
  /**
   * The text of the followup.
   */
  text?: string;
}

export interface ConversationSummaryLabel {
  /**
   * The label description
   */
  description?: string;
  /**
   * The label name
   */
  name?: string;
  /**
   * The type of the label
   * Allowed values: Unknown, CustomerSetting
   */
  type?: "Unknown" | "CustomerSetting";
}

export interface ConversationSummaryReason {
  /**
   * The AI confidence value.
   */
  confidence?: number;
  /**
   * The description.
   */
  description?: string;
  /**
   * The text of the reason.
   */
  text?: string;
}

export interface ConversationSummaryResolution {
  /**
   * The AI confidence value.
   */
  confidence?: number;
  /**
   * The description.
   */
  description?: string;
  /**
   * The outcome of the conversation's resolution.
   */
  outcome?: string;
  /**
   * The text of the resolution.
   */
  text?: string;
}

export interface ConversationSummaryTriggerSource {
  /**
   * The id value for the source type.
   */
  sourceId?: string;
  /**
   * The reason a trigger source finished processing. Only applies to Flow trigger source types.
   * Allowed values: Unknown, Contained, Transfer
   */
  sourceOutcome?: "Unknown" | "Contained" | "Transfer";
  /**
   * The configuration entity for which summarization is triggered.
   * Allowed values: Unknown, AgentAssistant, Program, Flow, Copilot
   */
  sourceType?: "Unknown" | "AgentAssistant" | "Program" | "Flow" | "Copilot";
}

export interface ConversationSummaryWrapupCode {
  /**
   * The AI confidence value.
   */
  confidence?: number;
  /**
   * The description of the wrapup code.
   */
  description?: string;
  /**
   * The id of the wrapup code.
   */
  id?: string;
  /**
   * The name of the wrapup code.
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface ConversationTagsUpdate {
  /**
   * The external tag associated with the conversation.
   */
  externalTag: string;
}

export interface ConversationThreadingWindow {
  /**
   * The default conversation threading window timeout (Minutes)
   * @readonly
   */
  defaultTimeoutMinutes?: number;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The conversation threading window timeout (Minutes) for each messaging type
   */
  settings: ConversationThreadingWindowSetting[];
}

export interface ConversationThreadingWindowSetting {
  /**
   * The type of messenger
   * Allowed values: sms, facebook, twitter, whatsapp, webmessaging, instagram, open, apple, linkedin
   */
  messengerType: "sms" | "facebook" | "twitter" | "whatsapp" | "webmessaging" | "instagram" | "open" | "apple" | "linkedin";
  /**
   * The conversation threading window timeout (Minutes) of specified messenger type
   */
  timeoutInMinutes: number;
}

export interface ConversationUser {
  /**
   * The globally unique identifier for this user.
   */
  id: string;
}

export interface ConversationUtilizationLabelUpdate {
  /**
   * The utilization label associated with the conversation.
   */
  utilizationLabelId?: string;
}

export interface CopyAttachmentsRequest {
  /**
   * A list of attachments that will be copied from the source message to the current draft
   */
  attachments: Attachment[];
  /**
   * A reference to the email message within the current conversation that owns the attachments to be copied
   */
  sourceMessage: DomainEntityRef;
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

export interface CoverSheet {
  /**
   * Locale, e.g. = en-US
   */
  locale?: string;
  /**
   * Text to be added to the coversheet
   */
  notes?: string;
}

export interface CreateCallRequest {
  /**
   * The caller id for this outbound call when the agent indicated override is configured.
   */
  agentIndicatedAddress?: string;
  /**
   * The list of attributes to associate with the customer participant.
   */
  attributes?: Record<string, string>;
  /**
   * The queue ID to call on behalf of.
   */
  callFromQueueId?: string;
  /**
   * The queue ID to call.
   */
  callQueueId?: string;
  /**
   * The user ID to call.
   */
  callUserId?: string;
  /**
   * The caller id phone number for this outbound call.
   */
  callerId?: string;
  /**
   * The caller id name for this outbound call.
   */
  callerIdName?: string;
  /**
   * The list of existing call conversations to merge into a new ad-hoc conference.
   */
  conversationIds?: string[];
  /**
   * The external contact with which to associate the call.
   */
  externalContactId?: string;
  /**
   * An optional label that categorizes the conversation.  Max-utilization settings can be configured at a per-label level
   */
  label?: string;
  /**
   * The language skill ID to use for routing this call (if calling a queue).
   */
  languageId?: string;
  /**
   * The list of participants to call to create a new ad-hoc conference.
   */
  participants?: Destination[];
  /**
   * The phone number to dial.
   */
  phoneNumber?: string;
  /**
   * The priority to assign to this call (if calling a queue).
   */
  priority?: number;
  /**
   * The skill expression to use for routing this call (if calling a queue).
   */
  routingSkillExpression?: string;
  /**
   * The skill ID's to use for routing this call (if calling a queue).
   */
  routingSkillsIds?: string[];
  /**
   * User to User Information (UUI) data managed by SIP session application.
   */
  uuiData?: string;
}

export interface CreateCallResponse {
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

export interface CreateCallbackCommand {
  /**
   * A list of phone numbers for the callback.
   */
  callbackNumbers: string[];
  /**
   * The scheduled date-time for the callback as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss.SSSZ
   */
  callbackScheduledTime?: string;
  /**
   * The name of the party to be called back.
   */
  callbackUserName?: string;
  /**
   * The phone number displayed to recipients when a phone call is placed as part of the callback. Must conform to the E.164 format. May be overridden by other settings in the system such as external trunk settings. Telco support for "callerId" varies.
   */
  callerId?: string;
  /**
   * The name displayed to recipients when a phone call is placed as part of the callback. May be overridden by other settings in the system such as external trunk settings. Telco support for "callerIdName" varies.
   */
  callerIdName?: string;
  /**
   * The country code to be associated with the callback numbers.
   */
  countryCode?: string;
  /**
   * How customer-first callback agent reservation is applied for this callback. useAgentReservation forces reservation on; noAgentReservation forces it off; useQueueSetting uses the queue configuration.
   * Allowed values: UseQueueSetting, UseAgentReservation, NoAgentReservation
   */
  customerFirstCallbackDeliveryMode?: "UseQueueSetting" | "UseAgentReservation" | "NoAgentReservation";
  /**
   * A map of key-value pairs containing additional data that can be associated to the callback. These values will appear in the attributes property on the conversation participant. Example: { "notes": "ready to close the deal!", "customerPreferredName": "Doc" }
   */
  data?: Record<string, string>;
  /**
   * The identifier of the queue to be used for the callback. Either queueId or routingData is required.
   */
  queueId?: string;
  /**
   * The routing data to be used for the callback. Either queueId or routingData is required.
   */
  routingData?: RoutingData;
  /**
   * The identifier of the script to be used for the callback
   */
  scriptId?: string;
  /**
   * Whether or not to validate the callback numbers for phone number format.
   */
  validateCallbackNumbers?: boolean;
}

export interface CreateCallbackOnConversationCommand {
  /**
   * A list of phone numbers for the callback.
   */
  callbackNumbers: string[];
  /**
   * The scheduled date-time for the callback as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss.SSSZ
   */
  callbackScheduledTime?: string;
  /**
   * The name of the party to be called back.
   */
  callbackUserName?: string;
  /**
   * The phone number displayed to recipients when a phone call is placed as part of the callback. Must conform to the E.164 format. May be overridden by other settings in the system such as external trunk settings. Telco support for "callerId" varies.
   */
  callerId?: string;
  /**
   * The name displayed to recipients when a phone call is placed as part of the callback. May be overridden by other settings in the system such as external trunk settings. Telco support for "callerIdName" varies.
   */
  callerIdName?: string;
  /**
   * The country code to be associated with the callback numbers.
   */
  countryCode?: string;
  /**
   * How customer-first callback agent reservation is applied for this callback. useAgentReservation forces reservation on; noAgentReservation forces it off; useQueueSetting uses the queue configuration.
   * Allowed values: UseQueueSetting, UseAgentReservation, NoAgentReservation
   */
  customerFirstCallbackDeliveryMode?: "UseQueueSetting" | "UseAgentReservation" | "NoAgentReservation";
  /**
   * A map of key-value pairs containing additional data that can be associated to the callback. These values will appear in the attributes property on the conversation participant. Example: { "notes": "ready to close the deal!", "customerPreferredName": "Doc" }
   */
  data?: Record<string, string>;
  /**
   * The identifier of the queue to be used for the callback. Either queueId or routingData is required.
   */
  queueId?: string;
  /**
   * The routing data to be used for the callback. Either queueId or routingData is required.
   */
  routingData?: RoutingData;
  /**
   * The identifier of the script to be used for the callback
   */
  scriptId?: string;
  /**
   * Whether or not to validate the callback numbers for phone number format.
   */
  validateCallbackNumbers?: boolean;
}

export interface CreateCallbackResponse {
  /**
   * The list of communication identifiers for the callback participants
   */
  callbackIdentifiers: CallbackIdentifier[];
  /**
   * The conversation associated with the callback
   */
  conversation: DomainEntityRef;
  /**
   * The outcome of the operating schedule group evaluation. Present only when schedule group validation is enabled for the organization
   * Allowed values: EvaluatedOpen, NotApplicable, NotFound, InvalidConfiguration, RateLimited, Unavailable, Timeout
   */
  scheduleEvaluationResult?: "EvaluatedOpen" | "NotApplicable" | "NotFound" | "InvalidConfiguration" | "RateLimited" | "Unavailable" | "Timeout";
}

export interface CreateDraftRequest {
  /**
   * The kind of draft to create (Reply, ReplyAll, Forward).
   * Allowed values: Reply, ReplyAll, Forward
   */
  draftType?: "Reply" | "ReplyAll" | "Forward";
  /**
   * A set of definitions to translate email attributes and correctly display date and time, for a given language.
   */
  translation?: HistoryHeadersTranslation;
}

export interface CreateEmailRequest {
  /**
   * The list of attributes to associate with the customer participant.
   */
  attributes?: Record<string, string>;
  /**
   * Specify OUTBOUND to send an email on behalf of a queue, or INBOUND to create an external conversation. An external conversation is one where the provider is not PureCloud based.
   * Allowed values: OUTBOUND, INBOUND
   */
  direction?: "OUTBOUND" | "INBOUND";
  /**
   * The external contact with which the email should be associated. This field is only valid for OUTBOUND email.
   */
  externalContactId?: string;
  /**
   * The ID of the flow to use for routing email conversation. This field is mutually exclusive with queueId
   */
  flowId?: string;
  /**
   * The email address of the sender of the email.
   */
  fromAddress?: string;
  /**
   * The name of the sender of the email.
   */
  fromName?: string;
  /**
   * An HTML body content of the email.
   */
  htmlBody?: string;
  /**
   * The ID of the language to use for routing.
   */
  languageId?: string;
  /**
   * The priority to assign to the conversation for routing.
   */
  priority?: number;
  /**
   * The name of the provider that is sourcing the emails. The Provider "PureCloud Email" is reserved for native emails.
   */
  provider: string;
  /**
   * The ID of the queue to use for routing the email conversation. This field is mutually exclusive with flowId
   */
  queueId?: string;
  /**
   * The skill expression to use for routing the email conversation (when using queueId).
   */
  skillExpression?: string;
  /**
   * The list of skill ID's to use for routing.
   */
  skillIds?: string[];
  /**
   * The subject of the email
   */
  subject?: string;
  /**
   * A text body content of the email.
   */
  textBody?: string;
  /**
   * The email address of the recipient of the email.
   */
  toAddress?: string;
  /**
   * The name of the recipient of the email.
   */
  toName?: string;
  /**
   * Optional. The ID of the label to controls the number of agent interactions for INBOUND communications
   */
  utilizationLabel?: string;
}

export interface CreateOutboundMessagingConversationRequest {
  /**
   * The external contact with which the message will be associated.
   */
  externalContactId?: string;
  /**
   * The ID of the queue to be associated with the message. This will determine the fromAddress of the message, unless useUserFromAddress is true and the queue is configured to use the agent's Direct Routing address as the fromAddress.
   */
  queueId: string;
  /**
   * The messaging address of the recipient of the message. For an SMS messenger type, the phone number address must be in E.164 format. E.g. +13175555555 or +34234234234.  For open messenger type, any string within the outbound.open.messaging.to.address.characters.max limit can be used. For whatsapp messenger type, use a Whatsapp ID of a phone number. E.g for a E.164 formatted phone number `+13175555555`, a Whatsapp ID would be 13175555555
   */
  toAddress: string;
  /**
   * The messaging address messenger type.
   * Allowed values: sms, open, whatsapp
   */
  toAddressMessengerType: "sms" | "open" | "whatsapp";
  /**
   * An override to use an existing conversation.
   * If set to true, an existing conversation will be used if there is one within the conversation window.
   * If set to false, create request fails if there is a conversation within the conversation window.
   */
  useExistingConversation?: boolean;
  /**
   * An override to attempt to use the user's configured direct routing address as the fromAddress.
   * If set to true, users configured address with 'directrouting' integration will be used as fromAddress.
   * If set to false or not set, the queueId will be used for determining fromAddress.
   */
  useUserFromAddress?: boolean;
}

export interface CreateOutboundMessagingConversationResponse {
  /**
   * The created outbound messaging conversation ID.
   * @readonly
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface CreateSecureSession {
  /**
   * if true, disconnect the agent after creating the session
   */
  disconnect?: boolean;
  /**
   * the flow id to execute in the secure session
   */
  flowId: string;
  /**
   * requesting participant
   */
  sourceParticipantId?: string;
  /**
   * user data for the secure session
   */
  userData: string;
}

export interface CustomAttributes {
  /**
   * The id of the conversation.
   */
  conversationId?: string;
  /**
   * The map of attribute values.
   */
  customAttributes?: Record<string, Record<string, unknown>>;
  /**
   * The map of timestamps for when each attribute was last updated.
   * @readonly
   */
  customAttributesTimestamps?: Record<string, string>;
  /**
   * The date the record was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The date the record was last updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The list of division ids that the record is visible in. If [], the record is visible to all divisions (Unassigned Division).
   */
  divisions?: string[];
  /**
   * The id of the Custom Attributes record.
   */
  id?: string;
  name?: string;
  /**
   * The schema that dictates which attributes can be included.
   */
  schema?: ConversationDataSchema;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The latest version of the Custom Attributes record.
   */
  version?: number;
}

export interface CustomAttributesBulkUpdateResponse {
  /**
   * The Custom Attributes record.
   */
  attributes?: CustomAttributes;
  /**
   * The error message if an error occurs while updating the record, otherwise null.
   */
  errorMessage?: string;
  /**
   * The status code result of updating the Custom Attributes record.
   */
  statusCode?: number;
}

export interface CustomAttributesBulkUpdateResponseMap {
  /**
   * The map of Custom Attributes record ids to their results after updating.
   */
  results?: Record<string, CustomAttributesBulkUpdateResponse>;
}

export interface CustomAttributesIdResponse {
  /**
   * The id of the newly created or updated Custom Attributes record.
   */
  id?: string;
}

export interface CustomAttributesListing {
  results?: CustomAttributes[];
}

export interface CustomAttributesPatchRequest {
  /**
   * The map of attribute values.
   */
  customAttributes: Record<string, Record<string, unknown>>;
  /**
   * The list of division ids. Use [] if divisions aren't used (Unassigned Division). Omitting or setting to [] clears existing values on update.
   */
  divisions?: string[];
  /**
   * Unique identifier for the Custom Attributes record. IDs are created by users.
   */
  id: string;
  /**
   * The latest version of the Custom Attributes record. Optional for concurrency check.
   */
  version?: number;
}

export interface CustomAttributesUpdateRequest {
  /**
   * The map of attribute values.
   */
  customAttributes: Record<string, Record<string, unknown>>;
  /**
   * The list of division ids. Use [] if divisions aren't used (Unassigned Division). Omitting or setting to [] clears existing values on update.
   */
  divisions?: string[];
  /**
   * Unique identifier for the Custom Attributes record. IDs are created by users.
   */
  id: string;
  /**
   * The id of the schema that dictates which attributes can be included. Required for create, cannot be updated.
   */
  schemaId?: string;
  /**
   * The latest version of the Custom Attributes record. Optional for concurrency check on update.
   */
  version?: number;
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

export interface Destination {
  /**
   * Address or phone number.
   */
  address?: string;
  /**
   * The name of the internal user.
   */
  name?: string;
  /**
   * The queue ID.
   */
  queueId?: string;
  /**
   * The user ID.
   */
  userId?: string;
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

export interface Digits {
  /**
   * A string representing the digits pressed on phone.
   */
  digits?: string;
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

export interface DraftManipulationRequest {
  /**
   * The kind of draft that as to be treated. Used to prefix response subject or auto-include information
   * Allowed values: Reply, ReplyAll, Forward
   */
  draftType?: "Reply" | "ReplyAll" | "Forward";
  /**
   * A set of definitions to translate email attributes and correctly display date and time, for a given language
   */
  translate?: HistoryHeadersTranslation;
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

export interface EmailConversation {
  /**
   * Identifiers of divisions associated with this conversation.
   */
  divisions?: ConversationDivisionMembership[];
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
   * The list of other media channels involved in the conversation.
   */
  otherMediaUris?: string[];
  /**
   * The list of participants involved in the conversation.
   */
  participants?: EmailMediaParticipant[];
  /**
   * The list of the most recent 20 transfer commands applied to this conversation.
   */
  recentTransfers?: TransferResponse[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * An optional label that categorizes the conversation.  Max-utilization settings can be configured at a per-label level
   */
  utilizationLabelId?: string;
}

export interface EmailConversationEntityListing {
  entities?: EmailConversation[];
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

export interface EmailMediaParticipant {
  /**
   * The participant address.
   */
  address?: string;
  /**
   * Specifies how long the agent has to answer an interaction before being marked as not responding.
   */
  alertingTimeoutMs?: number;
  /**
   * A list of ad-hoc attributes for the participant.
   */
  attributes?: Record<string, string>;
  /**
   * Indicates that the email was auto-generated like an Out of Office reply.
   */
  autoGenerated?: boolean;
  /**
   * The time when this participant went connected for this media (eg: video connected time). Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  connectedTime?: string;
  /**
   * Information on how a communication should be routed to an agent.
   */
  conversationRoutingData?: ConversationRoutingData;
  /**
   * The participant's direction.  Values can be: 'inbound' or 'outbound'
   * Allowed values: inbound, outbound
   */
  direction?: "inbound" | "outbound";
  /**
   * The reason the participant was disconnected from the conversation.
   * Allowed values: endpoint, endpoint.donotdisturb, client, system, transfer, transfer.conference, transfer.consult, transfer.donotdisturb, transfer.forward, transfer.noanswer, transfer.notavailable, transport.failure, error, peer, other, spam, inactivity, session.expired, takeover
   */
  disconnectType?: string;
  /**
   * A list of uploaded attachments on the email draft.
   */
  draftAttachments?: Attachment[];
  /**
   * The timestamp when this participant ended after-call work. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endAcwTime?: string;
  /**
   * The time when this participant went disconnected for this media (eg: video disconnected time). Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endTime?: string;
  /**
   * If the conversation ends in error, contains additional error details.
   */
  errorInfo?: ErrorInfo;
  /**
   * If this participant represents an external contact, then this will be the reference for the external contact.
   */
  externalContact?: DomainEntityRef;
  /**
   * If this participant represents an external contact, then this will be the initial division for the external contact. This value will not be updated if the external contact is reassigned.
   */
  externalContactInitialDivisionId?: string;
  /**
   * If this participant represents an external org, then this will be the reference for the external org.
   */
  externalOrganization?: DomainEntityRef;
  /**
   * The reason specifying why participant flagged the conversation.
   * Allowed values: general
   */
  flaggedReason?: "general";
  /**
   * Value is true when the participant is on hold.
   */
  held?: boolean;
  /**
   * The unique participant ID.
   */
  id?: string;
  /**
   * Journey System data/context that is applicable to this communication.  When used for historical purposes, the context should be immutable.  When null, there is no applicable Journey System context.
   */
  journeyContext?: JourneyContext;
  /**
   * List of roles this participant's media has had on the conversation, ie monitor, coach, etc
   */
  mediaRoles?: string[];
  /**
   * A globally unique identifier for the stored content of this communication.
   */
  messageId?: string;
  /**
   * The number of messages that have been sent in this email conversation.
   */
  messagesSent?: number;
  /**
   * The display friendly name of the participant.
   */
  name?: string;
  /**
   * The time when this participant's communication was last parked.  Does not reset on resume. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  parkTime?: string;
  /**
   * The peer communication corresponding to a matching leg for this communication.
   */
  peer?: string;
  /**
   * The source provider for the communication.
   */
  provider?: string;
  /**
   * The participant's purpose.  Values can be: 'agent', 'user', 'customer', 'external', 'acd', 'ivr
   */
  purpose?: string;
  /**
   * The PureCloud queue for this participant. Id and selfUri will be populated, name is optional.
   */
  queue?: DomainEntityRef;
  /**
   * The time when this participant's communications will resume. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  resumeTime?: string;
  /**
   * The Engage script that should be used by this participant.
   */
  script?: DomainEntityRef;
  /**
   * Indicates if the inbound email was marked as spam.
   */
  spam?: boolean;
  /**
   * The timestamp when this participant started after-call work. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startAcwTime?: string;
  /**
   * The timestamp when it is first put into an alerting state. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startAlertingTime?: string;
  /**
   * The time when this participant's hold started. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startHoldTime?: string;
  /**
   * The time when this participant first joined the conversation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startTime?: string;
  /**
   * The participant's state.  Values can be: 'alerting', 'connected', 'disconnected', 'dialing', 'contacting
   * Allowed values: alerting, dialing, contacting, offering, connected, disconnected, terminated, converting, uploading, transmitting, parked, none
   */
  state?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "converting" | "uploading" | "transmitting" | "parked" | "none";
  /**
   * The subject of the email.
   */
  subject?: string;
  /**
   * The PureCloud team for this participant.
   */
  team?: DomainEntityRef;
  /**
   * The PureCloud user for this participant.
   */
  user?: DomainEntityRef;
  /**
   * Wrapup for this participant, if it has been applied.
   */
  wrapup?: Wrapup;
  /**
   * The wrap-up prompt indicating the type of wrap-up to be performed.
   */
  wrapupPrompt?: string;
  /**
   * Value is true when the participant requires wrap-up.
   */
  wrapupRequired?: boolean;
  /**
   * Value is true when the participant has skipped wrap-up.
   */
  wrapupSkipped?: boolean;
  /**
   * The amount of time the participant has to complete wrap-up.
   */
  wrapupTimeoutMs?: number;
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

export interface EmailMessage {
  /**
   * The attachments of the email message.
   */
  attachments?: Attachment[];
  /**
   * The recipients that were blind copied on the email message.
   */
  bcc?: EmailAddress[];
  /**
   * The recipients that were copied on the email message.
   */
  cc?: EmailAddress[];
  /**
   * The type of draft that need to be treated.
   * Allowed values: Reply, ReplyAll, Forward
   */
  draftType?: "Reply" | "ReplyAll" | "Forward";
  /**
   * Indicates an estimation of the size of the current email as a whole, in its final, ready to be sent form.
   * @readonly
   */
  emailSizeBytes?: number;
  /**
   * The sender of the email message.
   */
  from: EmailAddress;
  /**
   * Indicates whether the history of previous emails of the conversation is included within the email bodies of this message.
   */
  historyIncluded?: boolean;
  /**
   * The html body of the email message.
   */
  htmlBody?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Indicates the maximum allowed size for an email to be send via SMTP server, based on the email domain configuration
   * @readonly
   */
  maxEmailSizeBytes?: number;
  name?: string;
  /**
   * Custom headers to set on the outbound email.
   * @readonly
   */
  overrideHeaders?: HeaderEntry[];
  /**
   * The recipients that failed validation. Advisory only; recipient policy is enforced at send time.
   * @readonly
   */
  recipientWarnings?: RecipientWarning[];
  /**
   * The receiver of the reply email message.
   */
  replyTo?: EmailAddress;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The state of the current draft.
   * Allowed values: Created, Ready, Edited
   */
  state?: "Created" | "Ready" | "Edited";
  /**
   * The subject of the email message.
   */
  subject?: string;
  /**
   * The text body of the email message.
   */
  textBody: string;
  /**
   * The time when the message was received or sent. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  time?: string;
  /**
   * The recipients of the email message.
   */
  to: EmailAddress[];
}

export interface EmailMessagePreview {
  /**
   * The attachments of the email message.
   */
  attachments?: Attachment[];
  /**
   * The recipients that were blind copied on the email message.
   */
  bcc?: EmailAddress[];
  /**
   * The recipients that were copied on the email message.
   */
  cc?: EmailAddress[];
  /**
   * The type of draft that need to be treated.
   * Allowed values: Reply, ReplyAll, Forward
   */
  draftType?: "Reply" | "ReplyAll" | "Forward";
  /**
   * Indicates an estimation of the size of the current email as a whole, in its final, ready to be sent form.
   * @readonly
   */
  emailSizeBytes?: number;
  /**
   * The sender of the email message.
   */
  from: EmailAddress;
  /**
   * Indicates whether the history of previous emails of the conversation is included within the email bodies of this message.
   */
  historyIncluded?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Indicates the maximum allowed size for an email to be send via SMTP server, based on the email domain configuration
   * @readonly
   */
  maxEmailSizeBytes?: number;
  name?: string;
  /**
   * The recipients that failed validation. Advisory only; recipient policy is enforced at send time.
   * @readonly
   */
  recipientWarnings?: RecipientWarning[];
  /**
   * The receiver of the reply email message.
   */
  replyTo?: EmailAddress;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The state of the current draft.
   * Allowed values: Created, Ready, Edited
   */
  state?: "Created" | "Ready" | "Edited";
  /**
   * The subject of the email message.
   */
  subject?: string;
  /**
   * A truncated version of the textBody
   */
  textBodyPreview?: string;
  /**
   * The time when the message was received or sent. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  time?: string;
  /**
   * The recipients of the email message.
   */
  to: EmailAddress[];
}

export interface EmailMessagePreviewListing {
  entities?: EmailMessagePreview[];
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

export interface EmailMessageReply {
  /**
   * The attachments of the email message.
   */
  attachments?: Attachment[];
  /**
   * The recipients that were blind copied on the email message.
   */
  bcc?: EmailAddress[];
  /**
   * The recipients that were copied on the email message.
   */
  cc?: EmailAddress[];
  /**
   * Indicates an estimation of the size of the current email as a whole, in its final, ready to be sent form.
   * @readonly
   */
  emailSizeBytes?: number;
  /**
   * The sender of the email message.
   */
  from: EmailAddress;
  /**
   * Indicates whether the history of previous emails of the conversation is included within the email bodies of this message.
   */
  historyIncluded?: boolean;
  /**
   * The html body of the email message.
   */
  htmlBody?: string;
  /**
   * Indicates the maximum allowed size for an email to be send via SMTP server, based on the email domain configuration
   * @readonly
   */
  maxEmailSizeBytes?: number;
  /**
   * The recipients that failed validation. Advisory only; recipient policy is enforced at send time.
   * @readonly
   */
  recipientWarnings?: RecipientWarning[];
  /**
   * The receiver of the reply email message.
   */
  replyTo?: EmailAddress;
  /**
   * The subject of the email message.
   */
  subject?: string;
  /**
   * The text body of the email message.
   */
  textBody: string;
  /**
   * The time when the message was received or sent. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  time?: string;
  /**
   * The recipients of the email message.
   */
  to: EmailAddress[];
}

export interface EmailsSettings {
  sendingSizeLimit?: number;
}

export interface EmployerInfo {
  dateHire?: string;
  employeeId?: string;
  employeeType?: string;
  officialName?: string;
}

export interface Empty {
}

export interface EngagementRequest {
  /**
   * Represents the engagements made by the agent in response to the generated summary
   * Allowed values: Copied, NotCopied, Unknown
   */
  status?: "Copied" | "NotCopied" | "Unknown";
  /**
   * Represents the visibility of summary
   * Allowed values: Presented, NotPresented, Unknown
   */
  visibility?: "Presented" | "NotPresented" | "Unknown";
}

export interface Entity {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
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

export interface EventSetting {
  /**
   * Settings regarding typing events
   */
  typing?: TypingSetting;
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

export interface FacebookAppCredentials {
  /**
   * Facebook Login for Business configuration ID used to launch Embedded Signup v4.
   * @readonly
   */
  configurationId?: string;
  /**
   * Genesys Cloud Facebook App Id
   * @readonly
   */
  id: string;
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

export interface FacebookIdentityResolutionConfig {
  /**
   * The division to use when performing identity resolution.
   */
  division?: WritableStarrableDivision;
  /**
   * Whether the channel should resolve identities
   */
  resolveIdentities: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface FacebookIntegration {
  /**
   * The App Id from Facebook messenger
   */
  appId: string;
  /**
   * Error information returned, if createStatus is set to Error
   * @readonly
   */
  createError?: ErrorBody;
  /**
   * Status of asynchronous create operation
   * Allowed values: Initiated, Completed, Error
   * @readonly
   */
  createStatus?: "Initiated" | "Completed" | "Error";
  /**
   * User reference that created this Integration
   */
  createdBy?: DomainEntityRef;
  /**
   * Date this Integration was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Date this Integration was modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * A unique Integration Id.
   * @readonly
   */
  id: string;
  messagingSetting?: MessagingSettingReference;
  /**
   * User reference that last modified this Integration
   */
  modifiedBy?: DomainEntityRef;
  /**
   * The name of the Facebook Integration
   */
  name: string;
  /**
   * The Page Id from Facebook messenger
   */
  pageId?: string;
  /**
   * The name of the Facebook page
   * @readonly
   */
  pageName?: string;
  /**
   * The url of the profile image of the Facebook page
   * @readonly
   */
  pageProfileImageUrl?: string;
  /**
   * The recipient reference associated to the Facebook Integration. This recipient is used to associate a flow to an integration
   * @readonly
   */
  recipient?: DomainEntityRef;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the Facebook Integration
   */
  status?: string;
  /**
   * Defines the SupportedContent profile configured for an integration
   */
  supportedContent?: SupportedContentReference;
  /**
   * Version number required for updates.
   */
  version: number;
}

export interface FacebookIntegrationEntityListing {
  entities?: FacebookIntegration[];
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

export interface FacebookIntegrationRequest {
  /**
   * The app Id of Facebook app. The appId is required when a customer wants to use their own approved Facebook app.
   */
  appId?: string;
  /**
   * The app Secret of Facebook app. The appSecret is required when appId is provided.
   */
  appSecret?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Defines the message settings to be applied for this integration
   */
  messagingSetting?: MessagingSettingRequestReference;
  /**
   * The name of the Facebook Integration
   */
  name: string;
  /**
   * The long-lived Page Access Token of Facebook page.
   * See https://developers.facebook.com/docs/facebook-login/access-tokens.
   * When a pageAccessToken is provided, pageId and userAccessToken are not required.
   */
  pageAccessToken?: string;
  /**
   * The page Id of Facebook page. The pageId is required when userAccessToken is provided.
   */
  pageId?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Defines the SupportedContent profile configured for an integration
   */
  supportedContent?: SupportedContentReference;
  /**
   * The short-lived User Access Token of the Facebook user logged into the Facebook app.
   * See https://developers.facebook.com/docs/facebook-login/access-tokens.
   * When userAccessToken is provided, pageId is mandatory.
   * When userAccessToken/pageId combination is provided, pageAccessToken is not required.
   */
  userAccessToken?: string;
}

export interface FacebookIntegrationUpdateRequest {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Defines the message settings to be applied for this integration
   */
  messagingSetting?: MessagingSettingRequestReference;
  /**
   * The name of the Facebook Integration
   */
  name?: string;
  /**
   * The long-lived Page Access Token of Facebook page.
   * See https://developers.facebook.com/docs/facebook-login/access-tokens.
   * Either pageAccessToken or userAccessToken should be provided.
   */
  pageAccessToken?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Defines the SupportedContent profile configured for an integration
   */
  supportedContent?: SupportedContentReference;
  /**
   * The short-lived User Access Token of the Facebook user logged into the Facebook app.
   * See https://developers.facebook.com/docs/facebook-login/access-tokens.
   * Either pageAccessToken or userAccessToken should be provided.
   */
  userAccessToken?: string;
}

/**
 * Facebook Permissions Model
 */
export interface FacebookPermission {
  /**
   * Facebook permission name
   * @readonly
   */
  name?: string;
  /**
   * Facebook permission type
   * Allowed values: FacebookPrivate, FacebookPublic, InstagramPrivate, InstagramPublic, WhatsAppPrivate
   * @readonly
   */
  type?: "FacebookPrivate" | "FacebookPublic" | "InstagramPrivate" | "InstagramPublic" | "WhatsAppPrivate";
}

export interface FacebookPermissionEntityListing {
  entities?: FacebookPermission[];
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

export interface Faq {
  /**
   * Answer from the knowledge base corresponding to the identified question.
   * @readonly
   */
  answer?: string;
  /**
   * Value between 0 and 1. 1 corresponds to very confident, 0 to not confident at all
   * @readonly
   */
  confidence?: number;
  /**
   * A human-readable description of the document, e.g. 'Sample store FAQ'
   * @readonly
   */
  documentDisplayName?: string;
  /**
   * URL pointing to a web page if document was sourced from a URL.
   * @readonly
   */
  documentUrl?: string;
  /**
   * Question from the knowledge base that was matched to user request.
   * @readonly
   */
  question?: string;
  /**
   * A URI uniquely identifying the document, e.g. projects/acme-inc/knowledgeBases/MTAyNjgxNDU1Nzc3NTM1NzU0MjQ/documents/MTI5ODc3NzQzOTQ5MTc5NzgxMTI.
   * @readonly
   */
  sourceUri?: string;
}

export interface FaxSendRequest {
  /**
   * A list of outbound fax dialing addresses. E.g. +13175555555 or 3175555555
   */
  addresses: string[];
  /**
   * The content type that is going to be uploaded. If Content Management document is used for faxing, contentType will be ignored
   * Allowed values: application/pdf, image/tiff, application/msword, application/vnd.oasis.opendocument.text, application/vnd.openxmlformats-officedocument.wordprocessingml.document
   */
  contentType?: "application/pdf" | "image/tiff" | "application/msword" | "application/vnd.oasis.opendocument.text" | "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
  /**
   * Data for coversheet generation.
   */
  coverSheet?: CoverSheet;
  /**
   * DocumentId of Content Management artifact. If Content Management document is not used for faxing, documentId should be null
   */
  documentId?: string;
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
   * Time zone offset minutes from GMT
   */
  timeZoneOffsetMinutes?: number;
  /**
   * Workspace in which the document should be stored. If Content Management document is used for faxing, workspace will be ignored
   */
  workspace?: Workspace;
}

export interface FaxSendResponse {
  headers?: Record<string, string>;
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
  uploadDestinationUri?: string;
  /**
   * Allowed values: SINGLE_PUT, MULTIPART_POST
   */
  uploadMethodType?: "SINGLE_PUT" | "MULTIPART_POST";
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

export interface Feedback {
  /**
   * Feedback relevance.
   * Allowed values: Unknown, Relevant, Irrelevant
   */
  relevance: "Unknown" | "Relevant" | "Irrelevant";
  /**
   * Feedback suggestion id.
   */
  suggestionId: string;
  /**
   * Indicates whether the answer/item was clicked by the human agent or not.
   */
  userProvided?: boolean;
}

export interface FeedbackAddRequest {
  /**
   * Agent’s rating for the system-generated summary.
   * Allowed values: Positive, Negative, Unknown
   */
  rating?: "Positive" | "Negative" | "Unknown";
  /**
   * Agent's summary for the conversation
   */
  summary: string;
}

export interface FeedbackUpdateRequest {
  /**
   * Agent’s rating for the system-generated summary.
   * Allowed values: Positive, Negative, Unknown
   */
  rating?: "Positive" | "Negative" | "Unknown";
  /**
   * Agent's summary for the conversation
   */
  summary?: string;
}

export interface GenerateMeetingIdRequest {
  /**
   * The conferenceId for which to generate a meetingId
   */
  conferenceId?: string;
  /**
   * Boolean flag for ephemeral status of the created record
   */
  ephemeral: boolean;
  /**
   * Number of days the meetingId record will remain active
   */
  expireTimeDays?: number;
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

export interface HeaderEntry {
  /**
   * The key of the custom header (e.g., 'X-Custom-Header', 'X-Ticket-ID'). Restricted headers such as 'Subject', 'From', and 'Message-ID' are not allowed and will result in a 400 Bad Request.
   */
  key?: string;
  /**
   * The value of the header.
   */
  value?: string;
}

export interface HistoryHeadersTranslation {
  /**
   * A translation for the word "cc", for the expected language
   */
  cc: string;
  /**
   * A translation for the subject prefix "Forward", for the expected language
   */
  forwardPrefix: string;
  /**
   * A translation for the word "from", for the expected language
   */
  from: string;
  /**
   * The code of the expected language
   */
  language: string;
  /**
   * A translation for the subject prefix "Reply", for the expected language
   */
  replyPrefix: string;
  /**
   * A translation for the word "sent", for the expected language
   */
  sent: string;
  /**
   * A translation for the word "subject", for the expected language
   */
  subject: string;
  /**
   * Timezone used by the agent, used to format the sent email date and time. If not defined, will default to UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
  /**
   * A translation for the word "to", for the expected language
   */
  to: string;
}

export interface IdentityResolutionExternalSource {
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

export interface InboundMessageRequest {
  /**
   * The list of attributes to associate with the customer participant.
   */
  attributes?: Record<string, string>;
  /**
   * The ID of the flow to use for routing email conversation. This field is mutually exclusive with queueId
   */
  flowId?: string;
  /**
   * The email address of the sender of the email.
   */
  fromAddress?: string;
  /**
   * The name of the sender of the email.
   */
  fromName?: string;
  /**
   * The ID of the language to use for routing.
   */
  languageId?: string;
  /**
   * The priority to assign to the conversation for routing.
   */
  priority?: number;
  /**
   * The name of the provider that is sourcing the email such as Oracle, Salesforce, etc.
   */
  provider: string;
  /**
   * The ID of the queue to use for routing the email conversation. This field is mutually exclusive with flowId
   */
  queueId?: string;
  /**
   * The list of skill ID's to use for routing.
   */
  skillIds?: string[];
  /**
   * The subject of the email
   */
  subject?: string;
  /**
   * The email address of the recipient of the email.
   */
  toAddress?: string;
  /**
   * The name of the recipient of the email.
   */
  toName?: string;
}

export interface InboundOnlySetting {
  /**
   * Allowed values: Enabled, Disabled
   */
  inbound?: "Enabled" | "Disabled";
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

export interface InstagramIdentityResolutionConfig {
  /**
   * The division to use when performing identity resolution.
   */
  division?: WritableStarrableDivision;
  /**
   * Whether the channel should resolve identities
   */
  resolveIdentities: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface InstagramIntegration {
  /**
   * The App ID from Facebook
   */
  appId: string;
  /**
   * Error information returned, if createStatus is set to Error
   * @readonly
   */
  createError?: ErrorBody;
  /**
   * Status of asynchronous create operation
   * Allowed values: Initiated, Completed, Error
   * @readonly
   */
  createStatus?: "Initiated" | "Completed" | "Error";
  /**
   * User reference that created this Integration
   */
  createdBy?: DomainEntityRef;
  /**
   * Date this Integration was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Date this Integration was modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * A unique Integration ID.
   * @readonly
   */
  id: string;
  /**
   * The ID from Instagram messenger
   */
  instagramId?: string;
  /**
   * The name from Instagram messenger
   */
  instagramName?: string;
  /**
   * The url of the profile image from Instagram messenger
   */
  instagramProfileImageUrl?: string;
  /**
   * The Username from Instagram messenger
   */
  instagramUsername?: string;
  messagingSetting?: MessagingSettingReference;
  /**
   * User reference that last modified this Integration
   */
  modifiedBy?: DomainEntityRef;
  /**
   * The name of the Instagram Integration
   */
  name: string;
  /**
   * The Page ID from Instagram messenger
   */
  pageId?: string;
  /**
   * The recipient reference associated to the Instagram Integration. This recipient is used to associate a flow to an integration
   * @readonly
   */
  recipient?: DomainEntityRef;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the Instagram Integration
   */
  status?: string;
  /**
   * Defines the SupportedContent profile configured for an integration
   */
  supportedContent?: SupportedContentReference;
  /**
   * Version number required for updates.
   */
  version: number;
}

export interface InstagramIntegrationEntityListing {
  entities?: InstagramIntegration[];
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

export interface InstagramIntegrationRequest {
  /**
   * The app ID of Facebook app. The appId is required when a customer wants to use their own approved Facebook app.
   */
  appId?: string;
  /**
   * The app Secret of Facebook app. The appSecret is required when appId is provided.
   */
  appSecret?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Defines the message settings to be applied for this integration
   */
  messagingSetting?: MessagingSettingRequestReference;
  /**
   * The name of the Instagram Integration
   */
  name: string;
  /**
   * The long-lived Page Access Token of Instagram page.
   * See https://developers.facebook.com/docs/facebook-login/access-tokens.
   * When a pageAccessToken is provided, pageId and userAccessToken are not required.
   */
  pageAccessToken?: string;
  /**
   * The page ID of Instagram page. The pageId is required when userAccessToken is provided.
   */
  pageId?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Defines the SupportedContent profile configured for an integration
   */
  supportedContent?: SupportedContentReference;
  /**
   * The short-lived User Access Token of Instagram user logged into Facebook app.
   * See https://developers.facebook.com/docs/facebook-login/access-tokens.
   * When userAccessToken is provided, pageId is mandatory.
   * When userAccessToken/pageId combination is provided, pageAccessToken is not required.
   */
  userAccessToken?: string;
}

export interface InstagramIntegrationUpdateRequest {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Defines the message settings to be applied for this integration
   */
  messagingSetting?: MessagingSettingRequestReference;
  /**
   * The name of the Instagram Integration
   */
  name?: string;
  /**
   * The long-lived Page Access Token of Instagram page.
   * See https://developers.facebook.com/docs/facebook-login/access-tokens.
   * Either pageAccessToken or userAccessToken should be provided.
   */
  pageAccessToken?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Defines the SupportedContent profile configured for an integration
   */
  supportedContent?: SupportedContentReference;
  /**
   * The short-lived User Access Token of the Instagram user logged into the Facebook app.
   * See https://developers.facebook.com/docs/facebook-login/access-tokens.
   * Either pageAccessToken or userAccessToken should be provided.
   */
  userAccessToken?: string;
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

export interface InternalMessageConversation {
  /**
   * Identifiers of divisions associated with this conversation.
   */
  divisions?: ConversationDivisionMembership[];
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
   * The list of other media channels involved in the conversation.
   */
  otherMediaUris?: string[];
  /**
   * The list of participants involved in the conversation.
   */
  participants?: InternalMessageMediaParticipant[];
  /**
   * The list of the most recent 20 transfer commands applied to this conversation.
   */
  recentTransfers?: TransferResponse[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * An optional label that categorizes the conversation.  Max-utilization settings can be configured at a per-label level
   */
  utilizationLabelId?: string;
}

export interface InternalMessageConversationEntityListing {
  entities?: InternalMessageConversation[];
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

export interface InternalMessageData {
  /**
   * The id of the communication of this message.
   */
  communicationId?: string;
  /**
   * The conversation of this message.
   */
  conversation?: AddressableEntityRef;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * The message into normalized format
   * @readonly
   */
  normalizedMessage?: ConversationNormalizedMessage;
  /**
   * The recipient of the text message.
   */
  recipient?: UserReference;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The sender of the text message.
   */
  sender?: UserReference;
  /**
   * The time when the message was received or sent. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  timestamp: string;
}

export interface InternalMessageDataEntityListing {
  entities?: InternalMessageData[];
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

export interface InternalMessageMediaParticipant {
  /**
   * The participant address.
   */
  address?: string;
  /**
   * Specifies how long the agent has to answer an interaction before being marked as not responding.
   */
  alertingTimeoutMs?: number;
  /**
   * A list of ad-hoc attributes for the participant.
   */
  attributes?: Record<string, string>;
  /**
   * The time when this participant went connected for this media (eg: video connected time). Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  connectedTime?: string;
  /**
   * Information on how a communication should be routed to an agent.
   */
  conversationRoutingData?: ConversationRoutingData;
  /**
   * The participant's direction.  Values can be: 'inbound' or 'outbound'
   * Allowed values: inbound, outbound
   */
  direction?: "inbound" | "outbound";
  /**
   * The reason the participant was disconnected from the conversation.
   * Allowed values: endpoint, endpoint.donotdisturb, client, system, transfer, transfer.conference, transfer.consult, transfer.donotdisturb, transfer.forward, transfer.noanswer, transfer.notavailable, transport.failure, error, peer, other, spam, inactivity, session.expired, takeover
   */
  disconnectType?: string;
  /**
   * The timestamp when this participant ended after-call work. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endAcwTime?: string;
  /**
   * The time when this participant went disconnected for this media (eg: video disconnected time). Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endTime?: string;
  /**
   * If the conversation ends in error, contains additional error details.
   */
  errorInfo?: ErrorInfo;
  /**
   * If this participant represents an external contact, then this will be the reference for the external contact.
   */
  externalContact?: DomainEntityRef;
  /**
   * If this participant represents an external contact, then this will be the initial division for the external contact. This value will not be updated if the external contact is reassigned.
   */
  externalContactInitialDivisionId?: string;
  /**
   * If this participant represents an external org, then this will be the reference for the external org.
   */
  externalOrganization?: DomainEntityRef;
  /**
   * The reason specifying why participant flagged the conversation.
   * Allowed values: general
   */
  flaggedReason?: "general";
  /**
   * Address for the participant on the sending side of the internal message communication.
   */
  fromAddress?: Address;
  /**
   * Value is true when the participant is on hold.
   */
  held?: boolean;
  /**
   * The unique participant ID.
   */
  id?: string;
  /**
   * The internal message communication ID.
   */
  internalMessageId?: string;
  /**
   * Journey System data/context that is applicable to this communication.  When used for historical purposes, the context should be immutable.  When null, there is no applicable Journey System context.
   */
  journeyContext?: JourneyContext;
  /**
   * List of roles this participant's media has had on the conversation, ie monitor, coach, etc
   */
  mediaRoles?: string[];
  /**
   * Message instance details on the communication.
   */
  messages?: InternalMessageDetails[];
  /**
   * The display friendly name of the participant.
   */
  name?: string;
  /**
   * The time when this participant's communication was last parked.  Does not reset on resume. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  parkTime?: string;
  /**
   * The peer communication corresponding to a matching leg for this communication.
   */
  peer?: string;
  /**
   * The source provider for the communication.
   */
  provider?: string;
  /**
   * The participant's purpose.  Values can be: 'agent', 'user', 'customer', 'external', 'acd', 'ivr
   */
  purpose?: string;
  /**
   * The PureCloud queue for this participant. Id and selfUri will be populated, name is optional.
   */
  queue?: DomainEntityRef;
  /**
   * The time when this participant's communications will resume. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  resumeTime?: string;
  /**
   * The Engage script that should be used by this participant.
   */
  script?: DomainEntityRef;
  /**
   * The user participant on sending side of the internal message conversation.
   */
  sourceUser?: AddressableEntityRef;
  /**
   * The timestamp when this participant started after-call work. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startAcwTime?: string;
  /**
   * The timestamp when it is first put into an alerting state. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startAlertingTime?: string;
  /**
   * The time when this participant's hold started. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startHoldTime?: string;
  /**
   * The time when this participant first joined the conversation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startTime?: string;
  /**
   * The participant's state.  Values can be: 'alerting', 'connected', 'disconnected', 'dialing', 'contacting
   * Allowed values: alerting, dialing, contacting, offering, connected, disconnected, terminated, converting, uploading, transmitting, parked, none
   */
  state?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "converting" | "uploading" | "transmitting" | "parked" | "none";
  /**
   * The user participant on receiving side of the internal message conversation.
   */
  targetUser?: AddressableEntityRef;
  /**
   * The PureCloud team for this participant.
   */
  team?: DomainEntityRef;
  /**
   * Address for the participant on receiving side of the internal message communication.
   */
  toAddress?: Address;
  /**
   * The PureCloud user for this participant.
   */
  user?: DomainEntityRef;
  /**
   * Wrapup for this participant, if it has been applied.
   */
  wrapup?: Wrapup;
  /**
   * The wrap-up prompt indicating the type of wrap-up to be performed.
   */
  wrapupPrompt?: string;
  /**
   * Value is true when the participant requires wrap-up.
   */
  wrapupRequired?: boolean;
  /**
   * Value is true when the participant has skipped wrap-up.
   */
  wrapupSkipped?: boolean;
  /**
   * The amount of time the participant has to complete wrap-up.
   */
  wrapupTimeoutMs?: number;
}

export interface InternalMessageRequest {
  /**
   * The body of the text message.
   */
  text: string;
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

export interface JsonCursorSearchResponse {
  aggregations?: ArrayNode;
  /**
   * The page cursor
   */
  cursor?: string;
  /**
   * Search results
   */
  results: ArrayNode;
  /**
   * Resource types the search was performed against
   */
  types: string[];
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

export interface JsonSearchResponse {
  aggregations?: ArrayNode;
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
   * Search results
   */
  results: ArrayNode;
  /**
   * The total number of results found
   */
  total: number;
  /**
   * Resource types the search was performed against
   */
  types: string[];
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

export interface MandatoryPostCallActionInput {
  /**
   * The destination phone number or phone id to send the flow to after completion.  If null or blank will not update.
   */
  destination?: string;
  /**
   * The invocation data to send the destination after completion.  If null or blank will not update.  Invocation data is only supported when the destination is an Inbound Call flow or Voice Survey flow.
   */
  invocationData?: string;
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

export interface MaxParticipants {
  /**
   * The maximum number of participants that are allowed on a conversation.
   */
  maxParticipants?: number;
}

export interface MediaParticipantRequest {
  /**
   * True to confine this conversation participant.  Should only be used for ad-hoc conferences
   */
  confined?: boolean;
  /**
   * True to hold this conversation participant.
   */
  held?: boolean;
  /**
   * True to mute this conversation participant.
   */
  muted?: boolean;
  /**
   * True to enable ad-hoc recording of this participant, otherwise false to disable recording.
   */
  recording?: boolean;
  /**
   * Time to resume parked communication. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  resumeTime?: string;
  /**
   * The state to update to set for this participant's communications.  Possible values are: 'connected' and 'disconnected'.
   * Allowed values: alerting, dialing, contacting, offering, connected, disconnected, terminated, converting, uploading, transmitting, parked, none
   */
  state?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "converting" | "uploading" | "transmitting" | "parked" | "none";
  /**
   * Wrap-up to assign to this participant.
   */
  wrapup?: WrapupInput;
  /**
   * True to skip wrap-up for this participant.
   */
  wrapupSkipped?: boolean;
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

/**
 * Media type definition
 */
export interface MediaType {
  /**
   * The media type string as defined by RFC 2046. You can define specific types such as 'image/jpeg', 'video/mpeg', or specify wild cards for a range of types, 'image/*', or all types '* /*'. See https://www.iana.org/assignments/media-types/media-types.xhtml for a list of registered media types.
   */
  type?: string;
}

/**
 * Media type access definitions
 */
export interface MediaTypeAccess {
  /**
   * List of media types allowed for inbound messages from customers. If inbound messages from a customer contain media that is not in this list, the media will be dropped from the outbound message.
   */
  inbound?: MediaType[];
  /**
   * List of media types allowed for outbound messages to customers. If an outbound message is sent that contains media that is not in this list, the message will not be sent.
   */
  outbound?: MediaType[];
}

/**
 * Media types
 */
export interface MediaTypes {
  /**
   * Specify allowed media types for inbound and outbound messages. If this field is empty, all inbound and outbound media will be blocked.
   */
  allow?: MediaTypeAccess;
}

export interface MeetingIdRecord {
  /**
   * The conferenceId used to generate a meetingId
   */
  conferenceId?: string;
  /**
   * Instant at which the meetingId record will no longer be considered active. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateExpired?: string;
  /**
   * Boolean flag for ephemeral status of the created record
   */
  ephemeral: boolean;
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

export interface MessageConversation {
  /**
   * Identifiers of divisions associated with this conversation.
   */
  divisions?: ConversationDivisionMembership[];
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
   * The list of other media channels involved in the conversation.
   */
  otherMediaUris?: string[];
  /**
   * The list of participants involved in the conversation.
   */
  participants?: MessageMediaParticipant[];
  /**
   * The list of the most recent 20 transfer commands applied to this conversation.
   */
  recentTransfers?: TransferResponse[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * An optional label that categorizes the conversation.  Max-utilization settings can be configured at a per-label level
   */
  utilizationLabelId?: string;
}

export interface MessageConversationEntityListing {
  entities?: MessageConversation[];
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

export interface MessageData {
  /**
   * The id of the conversation of this message.
   */
  conversationId?: string;
  /**
   * User who sent this message.
   */
  createdBy?: User;
  /**
   * The direction of the message.
   * Allowed values: inbound, outbound
   */
  direction?: "inbound" | "outbound";
  /**
   * The sender of the text message.
   */
  fromAddress?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Type of text messenger.
   * Allowed values: sms, facebook, twitter, whatsapp, webmessaging, instagram, open, apple, linkedin
   */
  messengerType?: "sms" | "facebook" | "twitter" | "whatsapp" | "webmessaging" | "instagram" | "open" | "apple" | "linkedin";
  name?: string;
  /**
   * The message into normalized format
   * @readonly
   */
  normalizedMessage?: ConversationNormalizedMessage;
  /**
   * The delivery event associated with this message in normalized format, if the message direction was outbound
   * @readonly
   */
  normalizedReceipts?: ConversationNormalizedMessage[];
  /**
   * The unique identifier of the message from provider
   */
  providerMessageId?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the message.
   * Allowed values: queued, sent, failed, received, delivery-success, delivery-failed, read, removed, published
   */
  status: "queued" | "sent" | "failed" | "received" | "delivery-success" | "delivery-failed" | "read" | "removed" | "published";
  /**
   * The time when the message was received or sent. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  timestamp: string;
  /**
   * The recipient of the text message.
   */
  toAddress?: string;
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

export interface MessageMediaData {
  communicationId?: string;
  /**
   * The optional content length of the the media object, in bytes.
   */
  contentLengthBytes?: number;
  conversationId?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The detected internet media type of the the media object.  If null then the media type should be dictated by the url.
   */
  mediaType?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the media, indicates if the media is in the process of uploading. If the upload fails, the media becomes invalid
   * Allowed values: uploading, valid, invalid
   * @readonly
   */
  status?: "uploading" | "valid" | "invalid";
  /**
   * The URL returned to upload an attachment
   */
  uploadUrl?: string;
  /**
   * The location of the media, useful for retrieving it
   */
  url?: string;
}

export interface MessageMediaListing {
  entities?: MessageMediaData[];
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

export interface MessageMediaParticipant {
  /**
   * The participant address.
   */
  address?: string;
  /**
   * Specifies how long the agent has to answer an interaction before being marked as not responding.
   */
  alertingTimeoutMs?: number;
  /**
   * A list of ad-hoc attributes for the participant.
   */
  attributes?: Record<string, string>;
  /**
   * If true, the participant member is authenticated.
   */
  authenticated?: boolean;
  /**
   * The time when this participant went connected for this media (eg: video connected time). Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  connectedTime?: string;
  /**
   * Information on how a communication should be routed to an agent.
   */
  conversationRoutingData?: ConversationRoutingData;
  /**
   * The participant's direction.  Values can be: 'inbound' or 'outbound'
   * Allowed values: inbound, outbound
   */
  direction?: "inbound" | "outbound";
  /**
   * The reason the participant was disconnected from the conversation.
   * Allowed values: endpoint, endpoint.donotdisturb, client, system, transfer, transfer.conference, transfer.consult, transfer.donotdisturb, transfer.forward, transfer.noanswer, transfer.notavailable, transport.failure, error, peer, other, spam, inactivity, session.expired, takeover
   */
  disconnectType?: string;
  /**
   * The timestamp when this participant ended after-call work. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endAcwTime?: string;
  /**
   * The time when this participant went disconnected for this media (eg: video disconnected time). Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endTime?: string;
  /**
   * If the conversation ends in error, contains additional error details.
   */
  errorInfo?: ErrorInfo;
  /**
   * If this participant represents an external contact, then this will be the reference for the external contact.
   */
  externalContact?: DomainEntityRef;
  /**
   * If this participant represents an external contact, then this will be the initial division for the external contact. This value will not be updated if the external contact is reassigned.
   */
  externalContactInitialDivisionId?: string;
  /**
   * If this participant represents an external org, then this will be the reference for the external org.
   */
  externalOrganization?: DomainEntityRef;
  /**
   * The reason specifying why participant flagged the conversation.
   * Allowed values: general
   */
  flaggedReason?: "general";
  /**
   * Address for the participant on the sending side of the message conversation. If the address is a phone number, E.164 format is recommended.
   */
  fromAddress?: Address;
  /**
   * Value is true when the participant is on hold.
   */
  held?: boolean;
  /**
   * The unique participant ID.
   */
  id?: string;
  /**
   * Journey System data/context that is applicable to this communication.  When used for historical purposes, the context should be immutable.  When null, there is no applicable Journey System context.
   */
  journeyContext?: JourneyContext;
  /**
   * List of roles this participant's media has had on the conversation, ie monitor, coach, etc
   */
  mediaRoles?: string[];
  /**
   * Message instance details on the communication.
   */
  messages?: MessageDetails[];
  /**
   * The participant being monitored when performing a message monitor.
   */
  monitoredParticipant?: AddressableEntityRef;
  /**
   * The ID of the participant being monitored when performing a message monitor.
   */
  monitoredParticipantId?: string;
  /**
   * The display friendly name of the participant.
   */
  name?: string;
  /**
   * The time when this participant's communication was last parked.  Does not reset on resume. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  parkTime?: string;
  /**
   * The peer communication corresponding to a matching leg for this communication.
   */
  peer?: string;
  /**
   * The source provider for the communication.
   */
  provider?: string;
  /**
   * The participant's purpose.  Values can be: 'agent', 'user', 'customer', 'external', 'acd', 'ivr
   */
  purpose?: string;
  /**
   * The PureCloud queue for this participant. Id and selfUri will be populated, name is optional.
   */
  queue?: DomainEntityRef;
  /**
   * Indicates the country where the recipient is associated in ISO 3166-1 alpha-2 format.
   */
  recipientCountry?: string;
  /**
   * The type of the recipient. Eg: Provisioned phoneNumber is the recipient for sms message type.
   */
  recipientType?: string;
  /**
   * The time when this participant's communications will resume. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  resumeTime?: string;
  /**
   * The Engage script that should be used by this participant.
   */
  script?: DomainEntityRef;
  /**
   * The timestamp when this participant started after-call work. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startAcwTime?: string;
  /**
   * The timestamp when it is first put into an alerting state. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startAlertingTime?: string;
  /**
   * The time when this participant's hold started. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startHoldTime?: string;
  /**
   * The time when this participant first joined the conversation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startTime?: string;
  /**
   * The participant's state.  Values can be: 'alerting', 'connected', 'disconnected', 'dialing', 'contacting
   * Allowed values: alerting, dialing, contacting, offering, connected, disconnected, terminated, converting, uploading, transmitting, parked, none
   */
  state?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "converting" | "uploading" | "transmitting" | "parked" | "none";
  /**
   * The PureCloud team for this participant.
   */
  team?: DomainEntityRef;
  /**
   * Address for the participant on receiving side of the message conversation. If the address is a phone number, E.164 format is recommended.
   */
  toAddress?: Address;
  /**
   * Indicates the type of message platform from which the message originated.
   * Allowed values: apple, facebook, instagram, kakao, line, linkedin, open, sms, telegram, twitter, webmessaging, whatsapp, unknown
   */
  type?: string;
  /**
   * The PureCloud user for this participant.
   */
  user?: DomainEntityRef;
  /**
   * Wrapup for this participant, if it has been applied.
   */
  wrapup?: Wrapup;
  /**
   * The wrap-up prompt indicating the type of wrap-up to be performed.
   */
  wrapupPrompt?: string;
  /**
   * Value is true when the participant requires wrap-up.
   */
  wrapupRequired?: boolean;
  /**
   * Value is true when the participant has skipped wrap-up.
   */
  wrapupSkipped?: boolean;
  /**
   * The amount of time the participant has to complete wrap-up.
   */
  wrapupTimeoutMs?: number;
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

export interface MessageMediaUploadData {
  /**
   * A unique media ID
   */
  id?: string;
  /**
   * The name of the file
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Required headers when uploading a file with the upload URL
   */
  uploadHeaders?: Record<string, string>;
  /**
   * URL to upload the file
   */
  uploadUrl?: string;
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

export interface MessageTypingEventRequest {
  /**
   * The time when the message typing event was sent. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateSent?: string;
  /**
   * Typing event
   */
  typing: ConversationEventTyping;
}

export interface MessagingConferResponse {
  /**
   * Command ID for a given request.
   */
  commandId: string;
  /**
   * The internal communication ID.
   */
  communicationId: string;
  /**
   * conversation ID.
   */
  conversation: AddressableEntityRef;
  /**
   * The peer internal communication ID.
   */
  peerCommunicationId: string;
}

export interface MessagingConferWithUserRequest {
  /**
   * The user ID of the target.
   */
  targetUserId: string;
}

export interface MessagingConfigListing {
  entities?: MessagingSetting[];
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

export interface MessagingIntegration {
  /**
   * User reference that created this Integration
   * @readonly
   */
  createdBy?: DomainEntityRef;
  /**
   * Date this Integration was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Date this Integration was modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * A unique Integration Id
   * @readonly
   */
  id: string;
  messagingSetting?: MessagingSettingReference;
  /**
   * The type of Messaging Integration
   * Allowed values: sms, facebook, twitter, whatsapp, webmessaging, instagram, open, apple, linkedin
   * @readonly
   */
  messengerType: "sms" | "facebook" | "twitter" | "whatsapp" | "webmessaging" | "instagram" | "open" | "apple" | "linkedin";
  /**
   * User reference that last modified this Integration
   * @readonly
   */
  modifiedBy?: DomainEntityRef;
  /**
   * The name of the Integration
   * @readonly
   */
  name: string;
  /**
   * The type of Open Messaging Integration Extension. Only present when 'messengerType' is 'open' and the Open Integration has an extension
   * Allowed values: None, GoogleBusinessProfile, YouTube
   * @readonly
   */
  openExtensionType?: "None" | "GoogleBusinessProfile" | "YouTube";
  /**
   * The recipient associated to the Integration. This recipient is used to associate a flow to an integration
   * @readonly
   */
  recipient?: DomainEntityRef;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the Integration
   * Allowed values: Active, Inactive, Error, Starting, Incomplete, Deleting, DeletionFailed, Failed
   * @readonly
   */
  status?: "Active" | "Inactive" | "Error" | "Starting" | "Incomplete" | "Deleting" | "DeletionFailed" | "Failed";
  /**
   * Defines the SupportedContent profile configured for an integration
   */
  supportedContent?: SupportedContentReference;
  /**
   * Version number required for updates.
   * @readonly
   */
  version: number;
}

export interface MessagingIntegrationEntityListing {
  entities?: MessagingIntegration[];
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
 * Messaging setting for messaging platform integrations
 */
export interface MessagingSetting {
  /**
   * Configuration relating to message contents
   */
  content?: ContentSetting;
  /**
   * User reference that created this Setting
   * @readonly
   */
  createdBy?: DomainEntityRef;
  /**
   * Date this messaging setting was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Date this messaging setting was modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * Configuration relating to events which may occur
   */
  event?: EventSetting;
  /**
   * The messaging Setting unique identifier associated with this integration
   * @readonly
   */
  id: string;
  /**
   * The messaging Setting profile name
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * User reference that modified this Setting
   * @readonly
   */
  updatedBy?: DomainEntityRef;
  /**
   * Version number
   * @readonly
   */
  version?: string;
}

export interface MessagingSettingDefaultRequest {
  /**
   * Messaging Setting ID to be used as the default for this Organization.
   */
  settingId: string;
}

/**
 * Messaging setting for messaging platform integrations
 */
export interface MessagingSettingPatchRequest {
  /**
   * Settings relating to message contents
   */
  content?: ContentSetting;
  /**
   * Settings relating to events which may occur
   */
  event?: EventSetting;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The messaging Setting profile name
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

/**
 * Messaging Setting for messaging platform integrations
 */
export interface MessagingSettingReference {
  /**
   * Settings relating to message contents
   */
  content?: ContentSetting;
  /**
   * User reference that created this Setting
   * @readonly
   */
  createdBy?: DomainEntityRef;
  /**
   * Date this messaging Setting was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Date this messaging Setting was modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * Settings relating to events which may occur
   */
  event?: EventSetting;
  /**
   * The messaging Setting unique identifier associated with this integration
   */
  id: string;
  /**
   * The messaging Setting profile name
   * @readonly
   */
  name?: string;
  /**
   * The messaging Setting profile URI
   * @readonly
   */
  selfUri?: string;
  /**
   * User reference that modified this Setting
   * @readonly
   */
  updatedBy?: DomainEntityRef;
  /**
   * Version number
   */
  version?: string;
}

/**
 * Messaging setting for messaging platform integrations
 */
export interface MessagingSettingRequest {
  /**
   * Settings relating to message contents
   */
  content?: ContentSetting;
  /**
   * Settings relating to events which may occur
   */
  event?: EventSetting;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The messaging Setting profile name
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

/**
 * Messaging Setting for messaging platform integrations
 */
export interface MessagingSettingRequestReference {
  /**
   * The messaging Setting unique identifier associated with this integration
   */
  id: string;
}

export interface MetadataAttribute {
  /**
   * The value of the metadata attribute.
   * @readonly
   */
  value?: string;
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

export interface OAuthAppleAuthorizationResponse {
  /**
   * The error object
   */
  error?: OAuthAppleAuthorizationResponseError;
  /**
   * The redirected url
   */
  redirectUrl: string;
}

export interface OAuthAppleAuthorizationResponseError {
  /**
   * The error code
   */
  code: string;
  /**
   * The error details
   */
  details?: Record<string, unknown>;
  /**
   * The error message
   */
  message: string;
}

export interface OAuthLastTokenIssued {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateIssued?: string;
}

/**
 * Request to queue an on-demand summary for a conversation.
 */
export interface OnDemandConversationSummaryRequest {
  /**
   * Locale for the summary (e.g. en-us).
   */
  locale?: string;
}

/**
 * Acknowledgement of an on-demand summary request.
 */
export interface OnDemandEmailSummaryAcceptedResponse {
  /**
   * The id of the summary.
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Status of the summary request.
   * Allowed values: Pending, Queued, Started, Completed, Error, Processing
   */
  status: "Pending" | "Queued" | "Started" | "Completed" | "Error" | "Processing";
}

/**
 * Acknowledgement of an on-demand summary request.
 */
export interface OnDemandSummaryAcceptedResponse {
  /**
   * The id of the summary.
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Status of the summary request.
   * Allowed values: Pending, Queued, Started, Completed, Error, Processing
   */
  status: "Pending" | "Queued" | "Started" | "Completed" | "Error" | "Processing";
}

/**
 * Attachment object.
 */
export interface OpenContentAttachment {
  /**
   * Suggested file name for attachment.
   */
  filename?: string;
  /**
   * Provider specific ID for attachment. For example, middleware media UUID.
   */
  id?: string;
  /**
   * The type of attachment this instance represents.
   * Allowed values: Image, Video, Audio, File, Link
   */
  mediaType: "Image" | "Video" | "Audio" | "File" | "Link";
  /**
   * Attachment mime type (https://www.iana.org/assignments/media-types/media-types.xhtml).
   */
  mime: string;
  /**
   * Secure hash of the attachment content.
   */
  sha256?: string;
  /**
   * Text associated with attachment such as an image caption.
   */
  text?: string;
  /**
   * Thumbnail image for the attachment content. Not always available.
   */
  thumbnail?: OpenContentThumbnail;
  /**
   * URL of the attachment.
   */
  url: string;
}

/**
 * Thumbnail image metadata for the attachment content.
 */
export interface OpenContentThumbnail {
  /**
   * Size in bytes of the thumbnail content.
   */
  contentSizeBytes?: number;
  /**
   * Thumbnail mime type (e.g. image/jpeg).
   */
  mime?: string;
  /**
   * Secure hash of the thumbnail content.
   */
  sha256?: string;
  /**
   * URL of the thumbnail image.
   */
  url: string;
}

/**
 * Message event element.
 */
export interface OpenEvent {
  /**
   * Type of this event element
   * Allowed values: Typing
   */
  eventType: "Typing";
}

/**
 * Open Messaging rich media message structure
 */
export interface OpenEventNormalizedMessage {
  /**
   * Channel-specific information that describes the message and the message channel/provider.
   */
  channel: OpenMessagingChannel;
  /**
   * List of event elements.
   */
  events?: OpenMessageEvent[];
  /**
   * Unique ID of the message generated by Messaging Platform.
   */
  id?: string;
  /**
   * Message type.
   * Allowed values: Event
   */
  type: "Event";
}

/**
 * Message content element.
 */
export interface OpenInboundMessageContent {
  /**
   * Attachment content.
   */
  attachment?: OpenContentAttachment;
}

/**
 * Open Channel-specific information that describes the message and the message channel/provider, with additional message information
 */
export interface OpenInboundMessageMessagingChannel {
  /**
   * Information about the recipient the message is received from.
   */
  from: OpenMessagingFromRecipient;
  /**
   * Unique provider ID of the message.
   */
  messageId?: string;
  /**
   * Additional Custom Information about the channel.
   */
  metadata?: ConversationChannelMetadata;
  /**
   * Original time of the event. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  time: string;
}

/**
 * Open Channel-specific information that describes the message and the message channel/provider.
 */
export interface OpenInboundMessagingChannel {
  /**
   * Information about the recipient the message is received from.
   */
  from: OpenMessagingFromRecipient;
  /**
   * Original time of the event. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  time: string;
}

/**
 * Open Channel-specific information that describes the message and the message channel/provider.
 */
export interface OpenInboundMessagingReceiptChannel {
  /**
   * Original time of the event. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  time: string;
  /**
   * Information about the recipient the message is intended for.
   */
  to: OpenMessagingToRecipient;
}

/**
 * Open Event Messaging rich media message structure
 */
export interface OpenInboundNormalizedEvent {
  /**
   * Channel-specific information that describes the message and the message channel/provider.
   */
  channel: OpenInboundMessagingChannel;
  /**
   * List of event elements.
   */
  events: OpenEvent[];
}

/**
 * Open Messaging rich media message structure
 */
export interface OpenInboundNormalizedMessage {
  /**
   * Channel-specific information that describes the message and the message channel/provider.
   */
  channel: OpenInboundMessageMessagingChannel;
  /**
   * List of content elements.
   */
  content?: OpenInboundMessageContent[];
  /**
   * Additional metadata about this message to capture non-channel specific data.
   */
  metadata?: Record<string, string>;
  /**
   * Message text.
   */
  text?: string;
}

/**
 * Open Messaging rich media message structure
 */
export interface OpenInboundNormalizedReceipt {
  /**
   * Channel-specific information that describes the message and the message channel/provider.
   */
  channel: OpenInboundMessagingReceiptChannel;
  /**
   * The original unique message Id generated by the messaging platform, that this receipt message is referencing.
   */
  id: string;
  /**
   * Indicates if this is the last message receipt for this message, or if another message receipt can be expected.
   */
  isFinalReceipt?: boolean;
  /**
   * List of reasons for a message receipt that indicates the message has failed. Only used with Failed status.
   */
  reasons?: ConversationReason[];
  /**
   * Message receipt status.
   * Allowed values: Sent, Delivered, Failed, Published, Removed
   */
  status: "Sent" | "Delivered" | "Failed" | "Published" | "Removed";
}

export interface OpenInboundStructuredResponseMessage {
  /**
   * Button response element.
   */
  buttonResponse: ContentButtonResponse;
  /**
   * Channel-specific information that describes the message and the message channel/provider.
   */
  channel: OpenInboundMessageMessagingChannel;
  /**
   * Id of original structured message that this messages responds to.
   */
  originatingMessageId: string;
}

/**
 * Message content element.
 */
export interface OpenInboundStructuredResponseNormalizedMessageContent {
  /**
   * Button response content.
   */
  buttonResponse?: ContentButtonResponse;
  /**
   * Type of this content element
   * Allowed values: ButtonResponse
   */
  contentType: "ButtonResponse";
}

export interface OpenIntegration {
  /**
   * Error information returned, if createStatus is set to Error
   * @readonly
   */
  createError?: ErrorBody;
  /**
   * Status of asynchronous create operation
   * Allowed values: Initiated, Completed, Error
   * @readonly
   */
  createStatus?: "Initiated" | "Completed" | "Error";
  /**
   * User reference that created this Integration
   */
  createdBy?: DomainEntityRef;
  /**
   * Date this Integration was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Date this Integration was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * A unique Integration Id.
   * @readonly
   */
  id: string;
  messagingSetting?: MessagingSettingReference;
  /**
   * User reference that last modified this Integration
   */
  modifiedBy?: DomainEntityRef;
  /**
   * The name of the Open messaging integration.
   */
  name: string;
  /**
   * The outbound notification webhook signature secret token.
   */
  outboundNotificationWebhookSignatureSecretToken: string;
  /**
   * The outbound notification webhook URL for the Open messaging integration.
   */
  outboundNotificationWebhookUrl: string;
  /**
   * The recipient associated to the Open messaging Integration. This recipient is used to associate a flow to an integration
   * @readonly
   */
  recipient?: DomainEntityRef;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the Open Integration
   */
  status?: string;
  /**
   * Defines the SupportedContent profile configured for an integration
   */
  supportedContent?: SupportedContentReference;
  /**
   * The user specified headers for the Open messaging integration.
   */
  webhookHeaders?: Record<string, string>;
}

export interface OpenIntegrationEntityListing {
  entities?: OpenIntegration[];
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

export interface OpenIntegrationRequest {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Defines the message settings to be applied for this integration
   */
  messagingSetting?: MessagingSettingRequestReference;
  /**
   * The name of the Open messaging integration.
   */
  name: string;
  /**
   * The outbound notification webhook signature secret token. This token must be longer than 15 characters.
   */
  outboundNotificationWebhookSignatureSecretToken: string;
  /**
   * The outbound notification webhook URL for the Open messaging integration.
   */
  outboundNotificationWebhookUrl: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Defines the SupportedContent profile configured for an integration
   */
  supportedContent?: SupportedContentReference;
  /**
   * The user specified headers for the Open messaging integration.
   */
  webhookHeaders?: Record<string, string>;
}

export interface OpenIntegrationUpdateRequest {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Defines the message settings to be applied for this integration
   */
  messagingSetting?: MessagingSettingRequestReference;
  /**
   * The name of the Open messaging integration.
   */
  name: string;
  /**
   * The outbound notification webhook signature secret token.
   */
  outboundNotificationWebhookSignatureSecretToken?: string;
  /**
   * The outbound notification webhook URL for the Open messaging integration.
   */
  outboundNotificationWebhookUrl?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Defines the SupportedContent profile configured for an integration
   */
  supportedContent?: SupportedContentReference;
  /**
   * The user specified headers for the Open messaging integration.
   */
  webhookHeaders?: Record<string, string>;
}

/**
 * Message content element.
 */
export interface OpenMessageContent {
  /**
   * Attachment content.
   */
  attachment?: ConversationContentAttachment;
  /**
   * Type of this content element. If contentType = "Attachment" only one item is allowed.
   * Allowed values: Attachment
   */
  contentType: "Attachment";
}

/**
 * Message event element.
 */
export interface OpenMessageEvent {
  /**
   * Type of this event element
   * Allowed values: Typing
   */
  eventType: "Typing";
  /**
   * Typing event.
   */
  typing?: ConversationEventTyping;
}

/**
 * Open Messaging rich media message structure
 */
export interface OpenMessageNormalizedMessage {
  /**
   * Channel-specific information that describes the message and the message channel/provider.
   */
  channel: OpenMessagingChannel;
  /**
   * List of content elements.
   */
  content?: OpenMessageContent[];
  /**
   * The conversationId context for the message
   */
  conversationId?: string;
  /**
   * Unique ID of the message generated by Messaging Platform.
   */
  id?: string;
  /**
   * Additional metadata about this message.
   */
  metadata?: Record<string, string>;
  /**
   * Message text.
   */
  text?: string;
  /**
   * Message type.
   * Allowed values: Text
   */
  type: "Text";
}

/**
 * Channel-specific information that describes the message and the message channel/provider.
 */
export interface OpenMessagingChannel {
  /**
   * Information about the recipient the message is received from.
   */
  from: OpenMessagingFromRecipient;
  /**
   * The Messaging Platform integration ID.
   * @readonly
   */
  id?: string;
  /**
   * Unique provider ID of the message such as a Facebook message ID.
   */
  messageId?: string;
  /**
   * Information about the channel.
   */
  metadata?: ConversationChannelMetadata;
  /**
   * The provider type.
   * Allowed values: Open
   * @readonly
   */
  platform?: "Open";
  /**
   * Original time of the event. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  time: string;
  /**
   * Information about the recipient the message is sent to.
   */
  to: OpenMessagingToRecipient;
  /**
   * Specifies if this message is part of a private or public conversation.
   * Allowed values: Private
   */
  type?: "Private";
}

/**
 * Information about the recipient the message is received from.
 */
export interface OpenMessagingFromRecipient {
  /**
   * E-mail address of the recipient.
   */
  email?: string;
  /**
   * First name of the recipient.
   */
  firstName?: string;
  /**
   * The recipient ID specific to the provider.
   */
  id: string;
  /**
   * The recipient ID type. This is used to indicate the format used for the ID.
   * Allowed values: Email, Phone, Opaque
   */
  idType: "Email" | "Phone" | "Opaque";
  /**
   * URL of an image that represents the recipient.
   * @readonly
   */
  image?: string;
  /**
   * Last name of the recipient.
   */
  lastName?: string;
  /**
   * Nickname or display name of the recipient.
   */
  nickname?: string;
}

export interface OpenMessagingIdentityResolutionConfig {
  /**
   * The division to use when performing identity resolution.
   */
  division?: WritableStarrableDivision;
  /**
   * The external source used for stitching this channel.
   */
  externalSource?: IdentityResolutionExternalSource;
  /**
   * Whether the channel should resolve identities
   */
  resolveIdentities: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

/**
 * Information about the recipient the message is sent to.
 */
export interface OpenMessagingToRecipient {
  /**
   * E-mail address of the recipient.
   */
  email?: string;
  /**
   * First name of the recipient.
   * @readonly
   */
  firstName?: string;
  /**
   * The recipient ID specific to the provider.
   */
  id: string;
  /**
   * The recipient ID type. This is used to indicate the format used for the ID.
   * Allowed values: Email, Phone, Opaque
   * @readonly
   */
  idType?: "Email" | "Phone" | "Opaque";
  /**
   * URL of an image that represents the recipient.
   * @readonly
   */
  image?: string;
  /**
   * Last name of the recipient.
   * @readonly
   */
  lastName?: string;
  /**
   * Nickname or display name of the recipient.
   * @readonly
   */
  nickname?: string;
}

/**
 * Open Messaging rich media message structure
 */
export interface OpenNormalizedMessage {
  /**
   * Channel-specific information that describes the message and the message channel/provider.
   */
  channel: OpenMessagingChannel;
  /**
   * List of content elements.
   */
  content?: OpenMessageContent[];
  /**
   * The direction of the message.
   * Allowed values: Inbound, Outbound
   */
  direction?: "Inbound" | "Outbound";
  /**
   * Unique ID of the message. This ID is generated by Messaging Platform. Message receipts will have the same ID as the message they reference, as such should only be set when sending a message receipt.
   */
  id?: string;
  /**
   * Indicates if this is the last message receipt for this message, or if another message receipt can be expected.
   */
  isFinalReceipt?: boolean;
  /**
   * Additional metadata about this message.
   */
  metadata?: Record<string, string>;
  /**
   * List of reasons for a message receipt that indicates the message has failed. Only used with Failed status.
   */
  reasons?: ConversationReason[];
  /**
   * Message receipt status, only used with type Receipt.
   * Allowed values: Sent, Delivered, Read, Failed, Published, Removed, Modified
   */
  status?: "Sent" | "Delivered" | "Read" | "Failed" | "Published" | "Removed" | "Modified";
  /**
   * Message text.
   */
  text?: string;
  /**
   * Message type.
   * Allowed values: Text, Receipt
   */
  type: "Text" | "Receipt";
}

/**
 * Open Messaging rich media message structure
 */
export interface OpenReceiptNormalizedMessage {
  /**
   * Channel-specific information that describes the message and the message channel/provider.
   */
  channel: OpenMessagingChannel;
  /**
   * The direction of the message.
   * Allowed values: Inbound, Outbound
   */
  direction: "Inbound" | "Outbound";
  /**
   * The original unique message Id generated by the messaging platform, that this receipt message is referencing.
   */
  id: string;
  /**
   * Indicates if this is the last message receipt for this message, or if another message receipt can be expected.
   */
  isFinalReceipt?: boolean;
  /**
   * List of reasons for a message receipt that indicates the message has failed. Only used with Failed status.
   */
  reasons?: ConversationReason[];
  /**
   * Message receipt status.
   * Allowed values: Sent, Delivered, Failed, Published, Removed
   */
  status: "Sent" | "Delivered" | "Failed" | "Published" | "Removed";
  /**
   * Message type.
   * Allowed values: Receipt
   */
  type: "Receipt";
}

/**
 * Open Messaging rich media response normalized message structure
 */
export interface OpenStructuredResponseNormalizedMessage {
  /**
   * Channel-specific information that describes the message and the message channel/provider.
   */
  channel: OpenMessagingChannel;
  /**
   * List of content elements.
   */
  content?: OpenInboundStructuredResponseNormalizedMessageContent[];
  /**
   * The direction of the message.
   * Allowed values: Inbound
   */
  direction?: "Inbound";
  /**
   * Unique ID of the message. This ID is generated by Messaging Platform. Message receipts will have the same ID as the message they reference, as such should only be set when sending a message receipt.
   */
  id?: string;
  /**
   * Additional metadata about this message.
   */
  metadata?: Record<string, string>;
  /**
   * Message type.
   * Allowed values: Structured
   */
  type: "Structured";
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

export interface PagelessDomainEntityListingEvaluationVersion {
  entities?: EvaluationVersion[];
  selfUri?: string;
  total?: number;
}

export interface ParkingStateRequest {
  /**
   * Timestamp for resume parked conversation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  resumeTime?: string;
  /**
   * State to set the participant.
   * Allowed values: alerting, dialing, contacting, offering, connected, disconnected, terminated, converting, uploading, transmitting, parked, none
   */
  state: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "converting" | "uploading" | "transmitting" | "parked" | "none";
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

export interface ParticipantAttributes {
  /**
   * The map of attribute keys to values.
   */
  attributes?: Record<string, string>;
}

export interface PatchCallbackRequest {
  /**
   * The agentId.
   */
  agentId: string;
  /**
   * The callbackNumbers
   */
  callbackNumbers?: string[];
  /**
   * The scheduled date-time for the callback. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  callbackScheduledTime?: string;
  /**
   * The conversationId.
   */
  conversationId: string;
  /**
   * The countryCode
   */
  countryCode?: string;
  /**
   * How customer-first callback agent reservation is applied for this callback. useAgentReservation forces reservation on; noAgentReservation forces it off; useQueueSetting uses the queue configuration.
   * Allowed values: UseQueueSetting, UseAgentReservation, NoAgentReservation
   */
  customerFirstCallbackDeliveryMode?: "UseQueueSetting" | "UseAgentReservation" | "NoAgentReservation";
  /**
   * The identifier of the queue to be used for the callback.
   */
  queueId?: string;
  /**
   * validateCallbackNumbers
   */
  validateCallbackNumbers?: boolean;
}

export interface PatchCallbackResponse {
  /**
   * The list of communication identifiers for the callback participants
   */
  callbackIdentifiers: CallbackIdentifier[];
  /**
   * The conversation associated with the callback
   */
  conversation: DomainEntityRef;
  /**
   * The outcome of the operating schedule group evaluation. Present only when schedule group validation is enabled for the organization
   * Allowed values: EvaluatedOpen, NotApplicable, NotFound, InvalidConfiguration, RateLimited, Unavailable, Timeout
   */
  scheduleEvaluationResult?: "EvaluatedOpen" | "NotApplicable" | "NotFound" | "InvalidConfiguration" | "RateLimited" | "Unavailable" | "Timeout";
}

export interface PatchDraftRequest {
  /**
   * The BCC recipients of the email draft. Replaces the entire BCC list.
   */
  bcc?: EmailAddress[];
  /**
   * The CC recipients of the email draft. Replaces the entire CC list.
   */
  cc?: EmailAddress[];
  /**
   * Whether to include message history in the draft. Once set to true, cannot be reverted to false.
   */
  historyIncluded?: boolean;
  /**
   * Custom headers to set on the outbound email. Replaces the entire override headers list. Header keys are case-sensitive: keys differing only in case (e.g. MSIP and msip) are kept as distinct headers, while exact duplicate keys result in a 400 Bad Request.
   */
  overrideHeaders?: HeaderEntry[];
  /**
   * The subject of the email draft. Replaces the existing subject.
   */
  subject?: string;
  /**
   * The To recipients of the email draft. Replaces the entire To list.
   */
  to?: EmailAddress[];
  /**
   * A set of definitions to translate email attributes and correctly display date and time, for a given language. Used when historyIncluded is set to true.
   */
  translation?: HistoryHeadersTranslation;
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

export interface RecipientWarning {
  /**
   * The recipient email address that failed validation.
   * @readonly
   */
  email?: string;
  /**
   * The array-index path of the recipient within the draft, for example "to[0]", "cc[1]" or "bcc[0]".
   * @readonly
   */
  fieldName?: string;
  /**
   * The reason the recipient failed validation.
   * Allowed values: InvalidEmail, DomainNotPermitted
   * @readonly
   */
  reason?: "InvalidEmail" | "DomainNotPermitted";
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

export interface RoutingData {
  /**
   * An optional label that categorizes the conversation.  Max-utilization settings can be configured at a per-label level
   */
  label?: string;
  /**
   * The identifier of a language to be considered in routing
   */
  languageId?: string;
  /**
   * A list of agents to be preferred in routing
   */
  preferredAgentIds?: string[];
  /**
   * The priority for routing
   */
  priority?: number;
  /**
   * The identifier of the routing queue
   */
  queueId: string;
  /**
   * An array of flags indicating how the conversation should be routed. Use "AGENT_OWNED_CALLBACK" when creating an Agent Owned Callback.
   */
  routingFlags?: string[];
  /**
   * A list of scored agents for routing decisions. For Agent Owned Callbacks use one scored agent with a score of 100.
   */
  scoredAgents?: ScoredAgent[];
  /**
   * Optional skill expression for routing when skillIds are present. Used to match agents by a logical expression over skills.
   */
  skillExpression?: string;
  /**
   * A list of skill identifiers to be considered in routing
   */
  skillIds?: string[];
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

export interface ScreenMonitoringConversation {
  /**
   * Identifiers of divisions associated with this conversation.
   */
  divisions?: ConversationDivisionMembership[];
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
   * The list of other media channels involved in the conversation.
   */
  otherMediaUris?: string[];
  /**
   * The list of participants involved in the conversation.
   */
  participants?: ScreenMonitoringParticipant[];
  /**
   * The list of the most recent 20 transfer commands applied to this conversation.
   */
  recentTransfers?: TransferResponse[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * An optional label that categorizes the conversation.  Max-utilization settings can be configured at a per-label level
   */
  utilizationLabelId?: string;
}

export interface ScreenMonitoringConversationEntityListing {
  entities?: ScreenMonitoringConversation[];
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

export interface ScreenMonitoringParticipant {
  /**
   * The participant address.
   */
  address?: string;
  /**
   * Specifies how long the agent has to answer an interaction before being marked as not responding.
   */
  alertingTimeoutMs?: number;
  /**
   * A list of ad-hoc attributes for the participant.
   */
  attributes?: Record<string, string>;
  /**
   * The time when this participant went connected for this media (eg: video connected time). Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  connectedTime?: string;
  /**
   * Information on how a communication should be routed to an agent.
   */
  conversationRoutingData?: ConversationRoutingData;
  /**
   * Number of Screen Monitoring sessions the targetUserId is involved in.
   */
  count?: number;
  /**
   * The participant's direction.  Values can be: 'inbound' or 'outbound'
   * Allowed values: inbound, outbound
   */
  direction?: "inbound" | "outbound";
  /**
   * The reason the participant was disconnected from the conversation.
   * Allowed values: endpoint, endpoint.donotdisturb, client, system, transfer, transfer.conference, transfer.consult, transfer.donotdisturb, transfer.forward, transfer.noanswer, transfer.notavailable, transport.failure, error, peer, other, spam, inactivity, session.expired, takeover
   */
  disconnectType?: string;
  /**
   * The timestamp when this participant ended after-call work. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endAcwTime?: string;
  /**
   * The time when this participant went disconnected for this media (eg: video disconnected time). Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endTime?: string;
  /**
   * If the conversation ends in error, contains additional error details.
   */
  errorInfo?: ErrorInfo;
  /**
   * If this participant represents an external contact, then this will be the reference for the external contact.
   */
  externalContact?: DomainEntityRef;
  /**
   * If this participant represents an external contact, then this will be the initial division for the external contact. This value will not be updated if the external contact is reassigned.
   */
  externalContactInitialDivisionId?: string;
  /**
   * If this participant represents an external org, then this will be the reference for the external org.
   */
  externalOrganization?: DomainEntityRef;
  /**
   * The reason specifying why participant flagged the conversation.
   * Allowed values: general
   */
  flaggedReason?: "general";
  /**
   * Value is true when the participant is on hold.
   */
  held?: boolean;
  /**
   * The unique participant ID.
   */
  id?: string;
  /**
   * Journey System data/context that is applicable to this communication.  When used for historical purposes, the context should be immutable.  When null, there is no applicable Journey System context.
   */
  journeyContext?: JourneyContext;
  /**
   * List of roles this participant's media has had on the conversation, ie monitor, coach, etc
   */
  mediaRoles?: string[];
  /**
   * The screen monitoring type.
   * Allowed values: Unknown, AgentLevel, ConversationLevel
   */
  monitoringType?: "Unknown" | "AgentLevel" | "ConversationLevel";
  /**
   * The display friendly name of the participant.
   */
  name?: string;
  /**
   * The time when this participant's communication was last parked.  Does not reset on resume. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  parkTime?: string;
  /**
   * The peer communication corresponding to a matching leg for this communication.
   */
  peer?: string;
  /**
   * The source provider for the communication.
   */
  provider?: string;
  /**
   * The participant's purpose.  Values can be: 'agent', 'user', 'customer', 'external', 'acd', 'ivr
   */
  purpose?: string;
  /**
   * The PureCloud queue for this participant. Id and selfUri will be populated, name is optional.
   */
  queue?: DomainEntityRef;
  /**
   * The time when this participant's communications will resume. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  resumeTime?: string;
  /**
   * Screen Monitoring identifier unique to the sourceUserId-targetUserId pair.
   */
  screenMonitoring?: AddressableEntityRef;
  /**
   * A globally unique identifier for this communication.
   */
  screenMonitoringCommunicationId?: string;
  /**
   * The Engage script that should be used by this participant.
   */
  script?: DomainEntityRef;
  /**
   * The timestamp when this participant started after-call work. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startAcwTime?: string;
  /**
   * The timestamp when it is first put into an alerting state. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startAlertingTime?: string;
  /**
   * The time when this participant's hold started. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startHoldTime?: string;
  /**
   * The time when this participant first joined the conversation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startTime?: string;
  /**
   * The participant's state.  Values can be: 'alerting', 'connected', 'disconnected', 'dialing', 'contacting
   * Allowed values: alerting, dialing, contacting, offering, connected, disconnected, terminated, converting, uploading, transmitting, parked, none
   */
  state?: "alerting" | "dialing" | "contacting" | "offering" | "connected" | "disconnected" | "terminated" | "converting" | "uploading" | "transmitting" | "parked" | "none";
  /**
   * The user participant who is being screen monitored.
   */
  targetUser?: AddressableEntityRef;
  /**
   * The PureCloud team for this participant.
   */
  team?: DomainEntityRef;
  /**
   * The PureCloud user for this participant.
   */
  user?: DomainEntityRef;
  /**
   * Wrapup for this participant, if it has been applied.
   */
  wrapup?: Wrapup;
  /**
   * The wrap-up prompt indicating the type of wrap-up to be performed.
   */
  wrapupPrompt?: string;
  /**
   * Value is true when the participant requires wrap-up.
   */
  wrapupRequired?: boolean;
  /**
   * Value is true when the participant has skipped wrap-up.
   */
  wrapupSkipped?: boolean;
  /**
   * The amount of time the participant has to complete wrap-up.
   */
  wrapupTimeoutMs?: number;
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

export interface SecureSession {
  /**
   * If true, disconnect the agent after creating the session
   */
  disconnect?: boolean;
  /**
   * The flow to execute securely
   */
  flow: DomainEntityRef;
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
  /**
   * Unique identifier for the participant initiating the secure session.
   */
  sourceParticipantId?: string;
  /**
   * The current state of a secure session
   * Allowed values: PENDING, COMPLETED, FAILED
   */
  state: "PENDING" | "COMPLETED" | "FAILED";
  /**
   * Customer-provided data
   */
  userData?: string;
}

export interface SecureSessionEntityListing {
  entities?: SecureSession[];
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

export interface SendAgentlessOutboundMessageRequest {
  /**
   * The externalContactId of the recipient of the message. Supported for WebMessaging, SMS, Open and WhatsApp messenger types only. For WebMessaging it is required.
   */
  externalContactId?: string;
  /**
   * The messaging address of the sender of the message. For an SMS messenger type, this must be a currently provisioned SMS phone number. For a WhatsApp, Open and Apple messenger types use the provisioned integration’s ID. For WebMessaging use the DeploymentId
   */
  fromAddress: string;
  /**
   * The messaging template to use in the case of WhatsApp messenger type. This field is required when using WhatsApp messenger type
   */
  messagingTemplate?: SendMessagingTemplateRequest;
  /**
   * The text of the message to send. This field is required in the case of SMS messenger type. Maximum character counts are: SMS - 765 characters, other channels - 2000 characters.
   */
  textBody?: string;
  /**
   * The messaging address of the recipient of the message. For an Apple Invitation and SMS messenger type, the phone number address must be in E.164 format. E.g. +13175555555 or +34234234234. For WhatsApp messenger type, use a WhatsApp ID of a phone number. E.g for a E.164 formatted phone number `+13175555555`, a WhatsApp ID would be 13175555555. For WebMessaging this cannot be used, instead use externalContactId
   */
  toAddress?: string;
  /**
   * The recipient messaging address messenger type.
   * Allowed values: sms, whatsapp, open, webmessaging, apple
   */
  toAddressMessengerType: "sms" | "whatsapp" | "open" | "webmessaging" | "apple";
  /**
   * Use an existing active conversation to send the agentless outbound message. Set this parameter to 'true' to use active conversation. Default value: false
   */
  useExistingActiveConversation?: boolean;
}

export interface SendAgentlessOutboundMessageResponse {
  /**
   * The identifier of the conversation.
   */
  conversationId?: string;
  /**
   * The sender of the message.
   */
  fromAddress?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Sent agentless outbound message in normalized format
   */
  message?: MessageData;
  /**
   * Type of messenger.
   * Allowed values: sms, whatsapp, open, webmessaging, apple
   */
  messengerType?: "sms" | "whatsapp" | "open" | "webmessaging" | "apple";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The time when the message was sent. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  timestamp?: string;
  /**
   * The recipient of the message.
   */
  toAddress?: string;
  /**
   * Use an existing active conversation to send the agentless outbound message. Set this parameter to 'true' to use active conversation. Default value: false
   */
  useExistingActiveConversation?: boolean;
  /**
   * Details of the user created the job
   * @readonly
   */
  user?: AddressableEntityRef;
}

export interface SendMessagingTemplateRequest {
  /**
   * A list of Response Management body parameter substitutions for the response's messaging template
   */
  bodyParameters?: TemplateParameter[];
  /**
   * A list of Response Management button url parameter substitutions for the response's messaging template
   */
  buttonUrlParameters?: TemplateParameter[];
  /**
   * Template parameters for carousel card components
   */
  carouselParameters?: CarouselParameters;
  /**
   * A list of Response Management header parameter substitutions for the response's messaging template
   */
  headerParameters?: TemplateParameter[];
  /**
   * (Deprecated) use bodyParameters instead.
   */
  parameters?: TemplateParameter[];
  /**
   * Unique identifier for a Response Management response to fetch and apply pre-configured message content when sending outbound responses.
   */
  responseId?: string;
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

export interface SetRecordingState {
  /**
   * On update, 'paused' initiates a secure pause, 'active' resumes any paused recordings.
   * Allowed values: ACTIVE, PAUSED, NONE
   */
  recordingState?: "ACTIVE" | "PAUSED" | "NONE";
}

export interface SetUuiDataRequest {
  /**
   * The value of the uuiData to set.
   */
  uuiData?: string;
}

export interface SettingDirection {
  /**
   * Status for the Inbound Direction
   * Allowed values: Enabled, Disabled
   */
  inbound?: "Enabled" | "Disabled";
  /**
   * Status for the Outbound Direction
   * Allowed values: Enabled, Disabled
   */
  outbound?: "Enabled" | "Disabled";
}

export interface Settings {
  /**
   * Allow Callback Queue Selection
   */
  allowCallbackQueueSelection?: boolean;
  /**
   * Inherit callback routing data from inbound calls
   */
  callbacksInheritRoutingFromInboundCall?: boolean;
  /**
   * Communication Based ACW
   */
  communicationBasedACW?: boolean;
  /**
   * Complete ACW When Agent Transitions Offline
   */
  completeAcwWhenAgentTransitionsOffline?: boolean;
  /**
   * Display communication summary
   */
  includeNonAgentConversationSummary?: boolean;
  /**
   * Exclude the 'interacting' duration from the handle calculations of callbacks
   */
  totalActiveCallback?: boolean;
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

export interface SnippetRecordingRequest {
  record?: boolean;
  /**
   * Type of recording to apply to the participant.
   * Allowed values: snippet, adhoc
   */
  type: "snippet" | "adhoc";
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

export interface SocialMediaMessageData {
  /**
   * The id of the conversation of this message.
   */
  conversationId?: string;
  /**
   * User who sent this message.
   */
  createdBy?: User;
  /**
   * The direction of the message.
   * Allowed values: inbound, outbound
   */
  direction?: "inbound" | "outbound";
  /**
   * The sender of the text message.
   */
  fromAddress?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Type of text messenger.
   * Allowed values: sms, facebook, twitter, whatsapp, webmessaging, instagram, open, apple, linkedin
   */
  messengerType?: "sms" | "facebook" | "twitter" | "whatsapp" | "webmessaging" | "instagram" | "open" | "apple" | "linkedin";
  name?: string;
  /**
   * The message into normalized format
   * @readonly
   */
  normalizedMessage?: ConversationNormalizedMessage;
  /**
   * The delivery event associated with this message in normalized format, if the message direction was outbound
   * @readonly
   */
  normalizedReceipts?: ConversationNormalizedMessage[];
  /**
   * The unique identifier of the message from provider
   */
  providerMessageId?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the message.
   * Allowed values: queued, sent, failed, received, delivery-success, delivery-failed, read, removed, published
   */
  status: "queued" | "sent" | "failed" | "received" | "delivery-success" | "delivery-failed" | "read" | "removed" | "published";
  /**
   * The time when the message was received or sent. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  timestamp: string;
  /**
   * The recipient of the text message.
   */
  toAddress?: string;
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

export interface StorySetting {
  /**
   * Setting relating to Story Mentions
   */
  mention?: InboundOnlySetting;
  /**
   * Setting relating to Story Replies
   */
  reply?: InboundOnlySetting;
}

export interface SuggestedSearchChunk {
  /**
   * The chunk ID.
   * @readonly
   */
  chunkId?: string;
  /**
   * Value between 0 and 1. 1 corresponds to very confident, 0 to not confident at all.
   * @readonly
   */
  confidence?: number;
  /**
   * The article.
   * @readonly
   */
  document?: AddressableEntityRef;
  /**
   * The text of the knowledge chunk.
   * @readonly
   */
  text?: string;
  /**
   * The document title.
   * @readonly
   */
  title?: string;
  /**
   * The document uri.
   * @readonly
   */
  uri?: string;
}

export interface Suggestion {
  /**
   * The ID of the knowledge search that provided the suggestion.
   * @readonly
   */
  answerRecordId?: string;
  /**
   * The article from the knowledgebase that was provided as the suggestion.
   * @readonly
   */
  article?: Article;
  /**
   * The assistant that was used to provide the suggestions.
   * @readonly
   */
  assistant?: AddressableEntityRef;
  /**
   * The suggested canned response that was provided as the suggestion.
   * @readonly
   */
  cannedResponse?: SuggestionCannedResponse;
  /**
   * The conversation context in which the suggestion was raised.
   * @readonly
   */
  context?: SuggestionContext;
  /**
   * The conversation that the suggestions correspond to.
   * @readonly
   */
  conversation?: AddressableEntityRef;
  /**
   * Date when the suggestion was created. For example: yyyy-MM-ddTHH:mm:ss.SSZ. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The Faq from the knowledgebase that was provided as the suggestion.
   * @readonly
   */
  faq?: Faq;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The suggested knowledge article that was provided as the suggestion.
   * @readonly
   */
  knowledgeArticle?: SuggestionKnowledgeArticle;
  /**
   * The suggested knowledge search result that was provided as the suggestion.
   * @readonly
   */
  knowledgeSearch?: SuggestionKnowledgeSearch;
  /**
   * The suggested script that was provided as the suggestion.
   * @readonly
   */
  script?: SuggestionScript;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The state of the suggestion.
   * Allowed values: Suggested, Accepted, Dismissed, Failed, Rated
   * @readonly
   */
  state?: "Suggested" | "Accepted" | "Dismissed" | "Failed" | "Rated";
  /**
   * The generated knowledge answer that was provided as the suggestion.
   * @readonly
   */
  suggestedKnowledgeAnswer?: SuggestionGeneratedKnowledgeAnswer;
  /**
   * The third-party suggestion.
   * @readonly
   */
  thirdPartySuggestion?: ThirdPartySuggestion;
  /**
   * The trigger type of the suggestion.
   * Allowed values: Unknown, Fallback, ConversationStart, ConversationTransfer, ConsultJoin, ConversationEnd, Intent, Sentiment
   * @readonly
   */
  triggerType?: "Unknown" | "Fallback" | "ConversationStart" | "ConversationTransfer" | "ConsultJoin" | "ConversationEnd" | "Intent" | "Sentiment";
  /**
   * The type of the documents for which the suggestion is.
   * Allowed values: Faq, Article, KnowledgeArticle, KnowledgeSearch, CannedResponse, Script, SuggestedKnowledgeAnswer, ThirdPartySuggestion
   * @readonly
   */
  type?: "Faq" | "Article" | "KnowledgeArticle" | "KnowledgeSearch" | "CannedResponse" | "Script" | "SuggestedKnowledgeAnswer" | "ThirdPartySuggestion";
}

export interface SuggestionCannedResponse {
  /**
   * The library from which the canned response is suggested
   * @readonly
   */
  library?: AddressableEntityRef;
  /**
   * The suggested response.
   * @readonly
   */
  response?: AddressableEntityRef;
}

export interface SuggestionContext {
  /**
   * The external contact of the end-user participant, if any.
   * @readonly
   */
  externalContact?: AddressableEntityRef;
  /**
   * The language of the conversation for which the suggestion was generated, in lower case, for example: 'en-us'.
   * @readonly
   */
  language?: string;
  /**
   * The media type of the conversation in which the suggestion event was raised.
   * Allowed values: Message, Voice, Unknown
   * @readonly
   */
  mediaType?: "Message" | "Voice" | "Unknown";
  /**
   * The message in the digital conversation, after which the suggestion was raised, if any.
   * @readonly
   */
  message?: AddressableEntityRef;
  /**
   * The type of the participant whose turn triggered the suggestion.
   * Allowed values: Unknown, Agent, Customer
   * @readonly
   */
  participantType?: "Unknown" | "Agent" | "Customer";
  /**
   * The query statement used when generating the suggestion, if any.
   * @readonly
   */
  queryStatement?: string;
  /**
   * The queue used to assign the interaction to the user, if any.
   * @readonly
   */
  queue?: AddressableEntityRef;
  /**
   * The agent participant who received the raised suggestion, if any.
   * @readonly
   */
  user?: UserReference;
  /**
   * The utterance in the voice conversation, after which the suggestion was raised, if any.
   * @readonly
   */
  utterance?: Entity;
}

export interface SuggestionEngagement {
  /**
   * The type of engagement with the suggestion.
   * Allowed values: Dismissed, Copied, Opened, Feedback
   */
  engagementType: "Dismissed" | "Copied" | "Opened" | "Feedback";
  /**
   * The given feedback on the suggestion, if any.
   */
  feedback?: SuggestionFeedback;
}

export interface SuggestionFeedback {
  /**
   * The rating value of the suggestion feedback.
   * Allowed values: Negative, Positive
   */
  rating: "Negative" | "Positive";
}

export interface SuggestionGeneratedKnowledgeAnswer {
  /**
   * The knowledge answer generated.
   * @readonly
   */
  knowledgeAnswerGenerated?: string;
  /**
   * The search id.
   * @readonly
   */
  searchId?: string;
  /**
   * The suggested search chunks.
   * @readonly
   */
  suggestedSearchChunks?: SuggestedSearchChunk[];
}

export interface SuggestionKnowledgeAnswer {
  /**
   * The most relevant answer
   * @readonly
   */
  answer?: string;
  /**
   * The end index of the answer
   * @readonly
   */
  endIndex?: number;
  /**
   * The start index of the answer
   * @readonly
   */
  startIndex?: number;
}

export interface SuggestionKnowledgeArticle {
  /**
   * The article.
   * @readonly
   */
  document?: AddressableEntityRef;
  /**
   * The most relevant answer within the suggested article.
   * @readonly
   */
  knowledgeAnswer?: SuggestionKnowledgeAnswer;
  /**
   * Snippets of text from the article matching the query.
   * @readonly
   */
  snippets?: string[];
  /**
   * The article title.
   * @readonly
   */
  title?: string;
  /**
   * The variations of the article.
   * @readonly
   */
  variations?: AddressableEntityRef[];
  /**
   * The version of the article.
   * @readonly
   */
  version?: AddressableEntityRef;
}

export interface SuggestionKnowledgeSearch {
  /**
   * Value between 0 and 1. 1 corresponds to very confident, 0 to not confident at all.
   * @readonly
   */
  confidence?: number;
  /**
   * The article matching the query.
   * @readonly
   */
  document?: AddressableEntityRef;
  /**
   * The most relevant answer within a searched article for the searched query
   * @readonly
   */
  knowledgeAnswer?: SuggestionKnowledgeAnswer;
  /**
   * The search id.
   * @readonly
   */
  searchId?: string;
  /**
   * Snippets of text from the article matching the query.
   * @readonly
   */
  snippets?: string[];
  /**
   * The article title.
   * @readonly
   */
  title?: string;
  /**
   * Variations of the article.
   * @readonly
   */
  variations?: AddressableEntityRef[];
  /**
   * The version of the article.
   * @readonly
   */
  version?: AddressableEntityRef;
}

export interface SuggestionListing {
  entities?: Suggestion[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface SuggestionPatchRequest {
  /**
   * The third-party suggestion to associate with the suggestion.
   */
  thirdPartySuggestion?: ThirdPartySuggestion;
}

export interface SuggestionScript {
  /**
   * The payload for the script.
   * @readonly
   */
  data?: Record<string, string>;
  /**
   * The page of the script.
   * @readonly
   */
  page?: AddressableEntityRef;
  /**
   * The suggested script.
   * @readonly
   */
  script?: AddressableEntityRef;
}

/**
 * Supported content profile for inbound and outbound messages
 */
export interface SupportedContent {
  /**
   * User reference that created this supported content profile
   * @readonly
   */
  createdBy?: DomainEntityRef;
  /**
   * Date this supported content profile was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Date this supported content profile was modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * A unique supported content Id.
   * @readonly
   */
  id: string;
  /**
   * Defines the allowable media that may be accepted for an inbound message or to be sent in an outbound message. The following is an example of allowing all inbound media, and for outbound all images and only mpeg video: {
   * "mediaTypes": {
   * "allow": {
   * "inbound": [{"type": "* /*"}],
   * "outbound": [{"type": "image/*"}, {"type": "video/mpeg"}]
   * }
   * }
   * }
   */
  mediaTypes?: MediaTypes;
  /**
   * User reference that modified this supported content profile
   * @readonly
   */
  modifiedBy?: DomainEntityRef;
  /**
   * The name of the supported content profile
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Version number
   * @readonly
   */
  version?: number;
}

export interface SupportedContentListing {
  entities?: SupportedContent[];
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

export interface SupportedContentReference {
  /**
   * The SupportedContent unique identifier associated with this integration or phone number
   */
  id: string;
  /**
   * Media types definition for the supported content
   * @readonly
   */
  mediaTypes?: MediaTypes;
  /**
   * The SupportedContent profile name
   * @readonly
   */
  name?: string;
  /**
   * The SupportedContent profile URI
   * @readonly
   */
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

export interface TemplateParameter {
  /**
   * Response substitution identifier
   */
  id?: string;
  /**
   * Response substitution value
   */
  value?: string;
}

export interface TextMessageListing {
  entities?: MessageData[];
}

export interface ThirdPartySuggestion {
  /**
   * A list of source references attributing the suggestion to its origin sources.
   */
  sources?: ThirdPartySuggestionSource[];
  /**
   * The third party suggestion text.
   */
  text?: string;
  /**
   * The title of the suggestion.
   */
  title?: string;
}

export interface ThirdPartySuggestionSource {
  /**
   * The third party source name.
   */
  name?: string;
  /**
   * The link to the source document or page.
   */
  url?: string;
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

export interface TransferRequest {
  /**
   * The user ID or queue ID of the transfer target. Address like a phone number can not be used for callbacks, but they can be used for other forms of communication.
   */
  address?: string;
  /**
   * The agent indicated address of the transfer initiator. May override the address depending on trunk address priority. Only available for call conversations.
   */
  agentIndicatedAddress?: string;
  /**
   * If true, the digital internal message will NOT be terminated.
   */
  keepInternalMessageAlive?: boolean;
  /**
   * The queue ID of the transfer target.
   */
  queueId?: string;
  /**
   * The type of transfer to perform. Attended, where the initiating agent maintains ownership of the conversation until the intended recipient accepts the transfer, or Unattended, where the initiating agent immediately disconnects. Default is Unattended.
   * Allowed values: Attended, Unattended
   */
  transferType?: "Attended" | "Unattended";
  /**
   * The user ID of the transfer target.
   */
  userId?: string;
  /**
   * The user name of the transfer target.
   */
  userName?: string;
  /**
   * If true, transfer to the voicemail inbox of the participant that is being replaced.
   */
  voicemail?: boolean;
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

export interface TransferToAddressRequest {
  /**
   * User's name, queue's name, destination's address or phone number.
   */
  address?: string;
  /**
   * The agent indicated address of the transfer initiator. May override the address depending on trunk address priority. Only available for call conversations.
   */
  agentIndicatedAddress?: string;
  /**
   * If true, the digital internal message will NOT be terminated.
   */
  keepInternalMessageAlive?: boolean;
  /**
   * The type of transfer to perform. Attended, where the initiating agent maintains ownership of the conversation until the intended recipient accepts the transfer, or Unattended, where the initiating agent immediately disconnects. Default is Unattended.
   * Allowed values: Attended, Unattended
   */
  transferType?: "Attended" | "Unattended";
}

export interface TransferToAgentRequest {
  /**
   * The agent indicated address of the transfer initiator. May override the address depending on trunk address priority. Only available for call conversations.
   */
  agentIndicatedAddress?: string;
  /**
   * If true, the digital internal message will NOT be terminated.
   */
  keepInternalMessageAlive?: boolean;
  /**
   * The type of transfer to perform. Attended, where the initiating agent maintains ownership of the conversation until the intended recipient accepts the transfer, or Unattended, where the initiating agent immediately disconnects. Default is Unattended.
   * Allowed values: Attended, Unattended
   */
  transferType?: "Attended" | "Unattended";
  /**
   * The name of the internal user.
   */
  userDisplayName?: string;
  /**
   * The id of the internal user.
   */
  userId?: string;
  /**
   * The userName (like user’s email) of the internal user.
   */
  userName?: string;
  /**
   * If true, transfer to the voicemail inbox of the participant that is being replaced.
   */
  voicemail?: boolean;
}

export interface TransferToExternalContactRequest {
  /**
   * The agent indicated address of the transfer initiator. May override the address depending on trunk address priority. Only available for call conversations.
   */
  agentIndicatedAddress?: string;
  /**
   * The external contact id.
   */
  contactId: string;
  /**
   * If true, the digital internal message will NOT be terminated.
   */
  keepInternalMessageAlive?: boolean;
  /**
   * The external contact phone type.
   * Allowed values: WorkPhone, CellPhone, HomePhone, OtherPhone
   */
  phoneType: "WorkPhone" | "CellPhone" | "HomePhone" | "OtherPhone";
  /**
   * The type of transfer to perform. Attended, where the initiating agent maintains ownership of the conversation until the intended recipient accepts the transfer, or Unattended, where the initiating agent immediately disconnects. Default is Unattended.
   * Allowed values: Attended, Unattended
   */
  transferType?: "Attended" | "Unattended";
}

export interface TransferToExternalRequest {
  /**
   * The address (like phone number) of the external contact.
   */
  address?: string;
  /**
   * The agent indicated address of the transfer initiator. May override the address depending on trunk address priority. Only available for call conversations.
   */
  agentIndicatedAddress?: string;
  /**
   * If true, the digital internal message will NOT be terminated.
   */
  keepInternalMessageAlive?: boolean;
  /**
   * The type of transfer to perform. Attended, where the initiating agent maintains ownership of the conversation until the intended recipient accepts the transfer, or Unattended, where the initiating agent immediately disconnects. Default is Unattended.
   * Allowed values: Attended, Unattended
   */
  transferType?: "Attended" | "Unattended";
}

export interface TransferToQueueRequest {
  /**
   * If true, the digital internal message will NOT be terminated.
   */
  keepInternalMessageAlive?: boolean;
  /**
   * The id of the queue.
   */
  queueId?: string;
  /**
   * The name of the queue.
   */
  queueName?: string;
  /**
   * The type of transfer to perform. Attended, where the initiating agent maintains ownership of the conversation until the intended recipient accepts the transfer, or Unattended, where the initiating agent immediately disconnects. Default is Unattended.
   * Allowed values: Attended, Unattended
   */
  transferType?: "Attended" | "Unattended";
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

export interface TwitterIdentityResolutionConfig {
  /**
   * The division to use when performing identity resolution.
   */
  division?: WritableStarrableDivision;
  /**
   * Whether the channel should resolve identities
   */
  resolveIdentities: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface TwitterIntegration {
  /**
   * Error information returned, if createStatus is set to Error
   * @readonly
   */
  createError?: ErrorBody;
  /**
   * Status of asynchronous create operation
   * Allowed values: Initiated, Completed, Error
   * @readonly
   */
  createStatus?: "Initiated" | "Completed" | "Error";
  /**
   * User reference that created this Integration
   */
  createdBy?: DomainEntityRef;
  /**
   * Date this Integration was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Date this Integration was modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * A unique Integration ID
   * @readonly
   */
  id: string;
  messagingSetting?: MessagingSettingReference;
  /**
   * User reference that last modified this Integration
   */
  modifiedBy?: DomainEntityRef;
  /**
   * The name of the Twitter Integration
   */
  name: string;
  /**
   * The recipient reference associated with the Twitter Integration This recipient is used to associate a flow to an integration
   * @readonly
   */
  recipient?: DomainEntityRef;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the Twitter Integration
   */
  status?: string;
  /**
   * Defines the SupportedContent profile configured for an integration
   */
  supportedContent?: SupportedContentReference;
  /**
   * Version number required for updates
   */
  version: number;
}

export interface TwitterIntegrationEntityListing {
  entities?: TwitterIntegration[];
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

export interface TwitterIntegrationRequest {
  /**
   * The appId of the Twitter app to register the integration on
   */
  appId: string;
  /**
   * The codeChallenge used during the signup flow
   */
  codeChallenge: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Defines the message settings to be applied for this integration
   */
  messagingSetting?: MessagingSettingRequestReference;
  /**
   * The name of the Twitter Integration
   */
  name: string;
  /**
   * The redirectUri used during the signup flow
   */
  redirectUri: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The authorization code returned from the signup flow to request access tokens later on
   */
  signupCode: string;
  /**
   * Defines the SupportedContent profile configured for an integration
   */
  supportedContent?: SupportedContentReference;
}

export interface TwitterIntegrationUpdateRequest {
  /**
   * The codeChallenge used during the signup flow
   */
  codeChallenge?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Defines the message settings to be applied for this integration
   */
  messagingSetting?: MessagingSettingRequestReference;
  /**
   * The name of the Twitter messaging integration.
   */
  name?: string;
  /**
   * The redirectUri used during the signup flow
   */
  redirectUri?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The authorization code returned from the signup flow to request access tokens later on
   */
  signupCode?: string;
  /**
   * Defines the SupportedContent profile configured for an integration
   */
  supportedContent?: SupportedContentReference;
}

export interface TwitterOAuthSettings {
  /**
   * The client id of the twitter app the requesting org will use to signup
   */
  clientId?: string;
  /**
   * The scopes/permissions requested during the signup process during the signup process to allow their future integrations to direct message
   */
  scopes?: string[];
}

export interface TwitterSignupOAuthSettings {
  /**
   * The app id of the twitter app the requesting org will use to signup
   */
  appId?: string;
  /**
   * The client id of the twitter app the requesting org will use to signup
   */
  clientId?: string;
  /**
   * The scopes/permissions requested during the signup process during the signup process to allow their future integrations to direct message
   */
  scopes?: string[];
}

export interface TypingSetting {
  /**
   * Should typing indication Events be sent
   */
  on?: SettingDirection;
}

export interface UpdateConferenceRequest {
  /**
   * A list of conversations to merge into this conversation to create a conference.
   */
  conversationIds?: string[];
}

export interface UploadAttachmentRequest {
  /**
   * The length of the file to upload in bytes
   */
  contentLengthBytes: number;
  /**
   * Content MD5 of the file to upload
   */
  contentMd5?: string;
  /**
   * Whether or not the attachment should be attached inline
   */
  inlineImage?: boolean;
  /**
   * Name of the attachment file to upload. It must not start with a dot and not end with a forward slash. Whitespace and the following characters are not allowed: \{^}%`]">[~<#|
   */
  name: string;
}

export interface UploadAttachmentResponse {
  /**
   * The attachment ID
   */
  attachmentId?: string;
  /**
   * The conversation ID
   */
  conversationId?: string;
  /**
   * Required headers when uploading a file through PUT request to the URL
   */
  headers?: Record<string, string>;
  /**
   * The name of the attachment file
   */
  name?: string;
  /**
   * Pre-signed URL to upload the file
   */
  url?: string;
}

export interface UploadMediaRequest {
  /**
   * The length of the file to upload in bytes
   */
  contentLengthBytes: number;
  /**
   * Content MD5 of the file to upload
   */
  contentMd5?: string;
  /**
   * Name of the media file to upload. It must not start with a dot and not end with a forward slash. Whitespace and the following characters are not allowed: \{^}%`]">[~<#|
   */
  fileName: string;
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

export interface ValidationLimits {
  maxItems?: MaxLength;
  maxLength?: MaxLength;
  maximum?: MaxLength;
  minItems?: MinLength;
  minLength?: MinLength;
  minimum?: MinLength;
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

export interface WhatsAppAvailablePhoneNumberDetails {
  /**
   * The verified name associated with this phone number.
   * @readonly
   */
  name: string;
  /**
   * The display name associated with this phone number. It's typically the E.164 representation of the number.
   * @readonly
   */
  phoneNumber?: string;
  /**
   * The status of this phone number.
   * @readonly
   */
  status: string;
}

export interface WhatsAppAvailablePhoneNumberDetailsListing {
  entities?: WhatsAppAvailablePhoneNumberDetails[];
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

export interface WhatsAppEmbeddedSignupIntegrationActivationRequest {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The WhatsApp integration name. Required for Embedded Signup v4 activation; not used in v2.
   */
  name?: string;
  /**
   * E.164 phone number to associate with the WhatsApp integration. Not required for embedded signup v4 or later.
   */
  phoneNumber?: string;
  /**
   * Specify the two-step verification PIN for that phone number
   */
  pin: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface WhatsAppEmbeddedSignupIntegrationRequest {
  /**
   * The Business Portfolio Id returned from embedded signup (v4 or later).
   */
  businessPortfolioId?: string;
  /**
   * The access token returned from the embedded signup flow. Not required for versions v4 or later.
   */
  embeddedSignupAccessToken?: string;
  /**
   * The token exchange code returned from embedded signup (v4 or later).
   */
  embeddedSignupTokenCode?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Defines the message settings to be applied for this integration
   */
  messagingSetting?: MessagingSettingRequestReference;
  /**
   * The name of the WhatsApp Integration. Required for Embedded Signup v2; optional for v4 (set later via PATCH).
   */
  name?: string;
  /**
   * The Phone Number Id returned from embedded signup (v4 or later).
   */
  phoneNumberId?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Defines the SupportedContent profile configured for an integration
   */
  supportedContent?: SupportedContentReference;
  /**
   * The WhatsApp Business Account Id returned from embedded signup (v4 or later).
   */
  whatsAppBusinessAccountId?: string;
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

export interface WhatsAppIdentityResolutionConfig {
  /**
   * The division to use when performing identity resolution.
   */
  division?: WritableStarrableDivision;
  /**
   * Whether the channel should resolve identities
   */
  resolveIdentities: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface WhatsAppIntegration {
  /**
   * The error information of WhatsApp Integration activation process
   * @readonly
   */
  activationErrorInfo?: ErrorBody;
  /**
   * The status code of WhatsApp Integration activation process
   * Allowed values: CodeSent, WaitRequired, ActivationFailed, CodeConfirmed, ConfirmationFailed, ResendCode
   * @readonly
   */
  activationStatusCode?: "CodeSent" | "WaitRequired" | "ActivationFailed" | "CodeConfirmed" | "ConfirmationFailed" | "ResendCode";
  /**
   * The list of available WhatsApp phone numbers for this account. Please select one phone number from this list to use with the created integration.
   * @readonly
   */
  availablePhoneNumbers?: WhatsAppAvailablePhoneNumberDetailsListing;
  /**
   * The Meta business portfolio ID associated with this integration (Embedded Signup v4).
   * @readonly
   */
  businessPortfolioId?: string;
  /**
   * Error information returned, if createStatus is set to Error
   * @readonly
   */
  createError?: ErrorBody;
  /**
   * Status of asynchronous create operation
   * Allowed values: Initiated, Completed, Error
   * @readonly
   */
  createStatus?: "Initiated" | "Completed" | "Error";
  /**
   * User reference that created this Integration
   */
  createdBy?: DomainEntityRef;
  /**
   * Date this Integration was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Date this Integration was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * A unique Integration Id.
   * @readonly
   */
  id: string;
  messagingSetting?: MessagingSettingReference;
  /**
   * User reference that last modified this Integration
   */
  modifiedBy?: DomainEntityRef;
  /**
   * The name of the WhatsApp integration.
   */
  name: string;
  /**
   * The phone number associated to the WhatsApp integration.
   */
  phoneNumber: string;
  /**
   * The Meta phone number ID associated with this integration (Embedded Signup v4).
   * @readonly
   */
  phoneNumberId?: string;
  /**
   * The recipient associated to the WhatsApp Integration. This recipient is used to associate a flow to an integration
   * @readonly
   */
  recipient?: DomainEntityRef;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the WhatsApp Integration
   * Allowed values: Active, Inactive, Error, Starting, Incomplete, Deleting, DeletionFailed, Failed
   */
  status?: "Active" | "Inactive" | "Error" | "Starting" | "Incomplete" | "Deleting" | "DeletionFailed" | "Failed";
  /**
   * Defines the SupportedContent profile configured for an integration
   */
  supportedContent?: SupportedContentReference;
  /**
   * Version number required for updates.
   */
  version: number;
  /**
   * The WhatsApp Business Account Id (WABA Id)
   * @readonly
   */
  whatsAppBusinessAccountId?: string;
}

export interface WhatsAppIntegrationEntityListing {
  entities?: WhatsAppIntegration[];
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

export interface WhatsAppIntegrationRequest {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Defines the message settings to be applied for this integration
   */
  messagingSetting?: MessagingSettingRequestReference;
  /**
   * The name of the WhatsApp Integration
   */
  name: string;
  /**
   * The phone number associated to the whatsApp integration
   */
  phoneNumber: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Defines the SupportedContent profile configured for an integration
   */
  supportedContent?: SupportedContentReference;
  /**
   * The waba(WhatsApp Business Manager) certificate associated to the WhatsApp integration phone number
   */
  wabaCertificate: string;
}

export interface WhatsAppIntegrationUpdateRequest {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Defines the message settings to be applied for this integration
   */
  messagingSetting?: MessagingSettingRequestReference;
  /**
   * WhatsApp Integration name
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Defines the SupportedContent profile configured for an integration
   */
  supportedContent?: SupportedContentReference;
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

export interface Workspace {
  acl?: string[];
  bucket?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  description?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  isCurrentUserWorkspace?: boolean;
  /**
   * The current name of the workspace.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  summary?: WorkspaceSummary;
  /**
   * Allowed values: USER, GROUP
   */
  type?: "USER" | "GROUP";
  user?: DomainEntityRef;
}

export interface WorkspaceSummary {
  totalDocumentByteCount?: number;
  totalDocumentCount?: number;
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

export interface WrapupInput {
  /**
   * The user configured wrap up code id.
   */
  code?: string;
  /**
   * Prevent updates to wrapup end time when set to true.
   */
  disableEndTimeUpdates?: boolean;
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

/** Options for {@link deleteConversation}. */
export interface deleteConversationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteConversation calls the DELETE /api/v2/conversations/{conversationId} endpoint. Update a conversation by disconnecting all of the participants
 */
export declare function deleteConversation(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: deleteConversationOptions
): Promise<void>;

/** Options for {@link deleteConversationCustomattribute}. */
export interface deleteConversationCustomattributeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteConversationCustomattribute calls the DELETE /api/v2/conversations/{conversationId}/customattributes/{attributesId} endpoint. Delete a custom attributes record.
 */
export declare function deleteConversationCustomattribute(
  client: GenesysPKCEClient,
  conversationId: string,
  attributesId: string,
  options?: deleteConversationCustomattributeOptions
): Promise<void>;

/** Options for {@link deleteConversationParticipantCode}. */
export interface deleteConversationParticipantCodeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteConversationParticipantCode calls the DELETE /api/v2/conversations/{conversationId}/participants/{participantId}/codes/{addCommunicationCode} endpoint. Delete a code used to add a communication to this participant
 */
export declare function deleteConversationParticipantCode(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  addCommunicationCode: string,
  options?: deleteConversationParticipantCodeOptions
): Promise<void>;

/** Options for {@link deleteConversationParticipantFlaggedreason}. */
export interface deleteConversationParticipantFlaggedreasonOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteConversationParticipantFlaggedreason calls the DELETE /api/v2/conversations/{conversationId}/participants/{participantId}/flaggedreason endpoint. Remove flagged reason from conversation participant.
 */
export declare function deleteConversationParticipantFlaggedreason(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: deleteConversationParticipantFlaggedreasonOptions
): Promise<void>;

/** Options for {@link deleteConversationsCallParticipantCommunicationPostflowaction}. */
export interface deleteConversationsCallParticipantCommunicationPostflowactionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteConversationsCallParticipantCommunicationPostflowaction calls the DELETE /api/v2/conversations/calls/{conversationId}/participants/{participantId}/communications/{communicationId}/postflowaction endpoint. Remove mandatory post call actions.
 */
export declare function deleteConversationsCallParticipantCommunicationPostflowaction(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  options?: deleteConversationsCallParticipantCommunicationPostflowactionOptions
): Promise<void>;

/** Options for {@link deleteConversationsCallParticipantConsult}. */
export interface deleteConversationsCallParticipantConsultOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteConversationsCallParticipantConsult calls the DELETE /api/v2/conversations/calls/{conversationId}/participants/{participantId}/consult endpoint. Cancel the transfer
 */
export declare function deleteConversationsCallParticipantConsult(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: deleteConversationsCallParticipantConsultOptions
): Promise<void>;

/** Options for {@link deleteConversationsEmailDraft}. */
export interface deleteConversationsEmailDraftOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteConversationsEmailDraft calls the DELETE /api/v2/conversations/emails/{conversationId}/draft endpoint. Discard an email draft and reset to initial state
 */
export declare function deleteConversationsEmailDraft(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: deleteConversationsEmailDraftOptions
): Promise<void>;

/** Options for {@link deleteConversationsEmailMessagesDraftAttachment}. */
export interface deleteConversationsEmailMessagesDraftAttachmentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteConversationsEmailMessagesDraftAttachment calls the DELETE /api/v2/conversations/emails/{conversationId}/messages/draft/attachments/{attachmentId} endpoint. Delete attachment from draft
 */
export declare function deleteConversationsEmailMessagesDraftAttachment(
  client: GenesysPKCEClient,
  conversationId: string,
  attachmentId: string,
  options?: deleteConversationsEmailMessagesDraftAttachmentOptions
): Promise<void>;

/** Options for {@link deleteConversationsMessagesCachedmediaCachedMediaItemId}. */
export interface deleteConversationsMessagesCachedmediaCachedMediaItemIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteConversationsMessagesCachedmediaCachedMediaItemId calls the DELETE /api/v2/conversations/messages/cachedmedia/{cachedMediaItemId} endpoint. Remove a cached media item asychronously
 */
export declare function deleteConversationsMessagesCachedmediaCachedMediaItemId(
  client: GenesysPKCEClient,
  cachedMediaItemId: string,
  options?: deleteConversationsMessagesCachedmediaCachedMediaItemIdOptions
): Promise<void>;

/** Options for {@link deleteConversationsMessagingIntegrationsAppleIntegrationId}. */
export interface deleteConversationsMessagingIntegrationsAppleIntegrationIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteConversationsMessagingIntegrationsAppleIntegrationId calls the DELETE /api/v2/conversations/messaging/integrations/apple/{integrationId} endpoint. Delete an Apple messaging integration
 */
export declare function deleteConversationsMessagingIntegrationsAppleIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: deleteConversationsMessagingIntegrationsAppleIntegrationIdOptions
): Promise<void>;

/** Options for {@link deleteConversationsMessagingIntegrationsFacebookIntegrationId}. */
export interface deleteConversationsMessagingIntegrationsFacebookIntegrationIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteConversationsMessagingIntegrationsFacebookIntegrationId calls the DELETE /api/v2/conversations/messaging/integrations/facebook/{integrationId} endpoint. Delete a Facebook messaging integration
 */
export declare function deleteConversationsMessagingIntegrationsFacebookIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: deleteConversationsMessagingIntegrationsFacebookIntegrationIdOptions
): Promise<void>;

/** Options for {@link deleteConversationsMessagingIntegrationsInstagramIntegrationId}. */
export interface deleteConversationsMessagingIntegrationsInstagramIntegrationIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteConversationsMessagingIntegrationsInstagramIntegrationId calls the DELETE /api/v2/conversations/messaging/integrations/instagram/{integrationId} endpoint. Delete Instagram messaging integration
 */
export declare function deleteConversationsMessagingIntegrationsInstagramIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: deleteConversationsMessagingIntegrationsInstagramIntegrationIdOptions
): Promise<void>;

/** Options for {@link deleteConversationsMessagingIntegrationsOpenIntegrationId}. */
export interface deleteConversationsMessagingIntegrationsOpenIntegrationIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteConversationsMessagingIntegrationsOpenIntegrationId calls the DELETE /api/v2/conversations/messaging/integrations/open/{integrationId} endpoint. Delete an Open messaging integration
 * 
 * See https://developer.genesys.cloud/api/digital/openmessaging/ for more information.
 */
export declare function deleteConversationsMessagingIntegrationsOpenIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: deleteConversationsMessagingIntegrationsOpenIntegrationIdOptions
): Promise<void>;

/** Options for {@link deleteConversationsMessagingIntegrationsTwitterIntegrationId}. */
export interface deleteConversationsMessagingIntegrationsTwitterIntegrationIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteConversationsMessagingIntegrationsTwitterIntegrationId calls the DELETE /api/v2/conversations/messaging/integrations/twitter/{integrationId} endpoint. Delete Twitter messaging integration
 */
export declare function deleteConversationsMessagingIntegrationsTwitterIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: deleteConversationsMessagingIntegrationsTwitterIntegrationIdOptions
): Promise<void>;

/** Options for {@link deleteConversationsMessagingIntegrationsWhatsappIntegrationId}. */
export interface deleteConversationsMessagingIntegrationsWhatsappIntegrationIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteConversationsMessagingIntegrationsWhatsappIntegrationId calls the DELETE /api/v2/conversations/messaging/integrations/whatsapp/{integrationId} endpoint. Delete a WhatsApp messaging integration
 */
export declare function deleteConversationsMessagingIntegrationsWhatsappIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: deleteConversationsMessagingIntegrationsWhatsappIntegrationIdOptions
): Promise<WhatsAppIntegration>;

/** Options for {@link deleteConversationsMessagingSetting}. */
export interface deleteConversationsMessagingSettingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteConversationsMessagingSetting calls the DELETE /api/v2/conversations/messaging/settings/{messageSettingId} endpoint. Delete a messaging setting
 */
export declare function deleteConversationsMessagingSetting(
  client: GenesysPKCEClient,
  messageSettingId: string,
  options?: deleteConversationsMessagingSettingOptions
): Promise<void>;

/** Options for {@link deleteConversationsMessagingSettingsDefault}. */
export interface deleteConversationsMessagingSettingsDefaultOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteConversationsMessagingSettingsDefault calls the DELETE /api/v2/conversations/messaging/settings/default endpoint. Delete the organization's default setting, a global default will be applied to integrations without settings
 * 
 * When an integration is created a settings ID may be assigned to it. If the settings ID is not supplied, the default settings will be assigned to it.
 */
export declare function deleteConversationsMessagingSettingsDefault(
  client: GenesysPKCEClient,
  options?: deleteConversationsMessagingSettingsDefaultOptions
): Promise<void>;

/** Options for {@link deleteConversationsMessagingSupportedcontentSupportedContentId}. */
export interface deleteConversationsMessagingSupportedcontentSupportedContentIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteConversationsMessagingSupportedcontentSupportedContentId calls the DELETE /api/v2/conversations/messaging/supportedcontent/{supportedContentId} endpoint. Delete a supported content profile
 */
export declare function deleteConversationsMessagingSupportedcontentSupportedContentId(
  client: GenesysPKCEClient,
  supportedContentId: string,
  options?: deleteConversationsMessagingSupportedcontentSupportedContentIdOptions
): Promise<void>;

/** Options for {@link getConversation}. */
export interface getConversationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversation calls the GET /api/v2/conversations/{conversationId} endpoint. Get conversation
 */
export declare function getConversation(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationOptions
): Promise<Conversation>;

/** Options for {@link getConversationAccessattributes}. */
export interface getConversationAccessattributesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationAccessattributes calls the GET /api/v2/conversations/{conversationId}/accessattributes endpoint. Get the access attributes on a conversation.
 */
export declare function getConversationAccessattributes(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationAccessattributesOptions
): Promise<ConversationAccessAttributesResponse>;

/** Options for {@link getConversationCommunicationAgentchecklist}. */
export interface getConversationCommunicationAgentchecklistOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationCommunicationAgentchecklist calls the GET /api/v2/conversations/{conversationId}/communications/{communicationId}/agentchecklists/{agentChecklistId} endpoint. Get checklist info for a single checklist.
 */
export declare function getConversationCommunicationAgentchecklist(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  agentChecklistId: string,
  options?: getConversationCommunicationAgentchecklistOptions
): Promise<AgentChecklistResponse>;

/** Options for {@link getConversationCommunicationAgentchecklistJob}. */
export interface getConversationCommunicationAgentchecklistJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationCommunicationAgentchecklistJob calls the GET /api/v2/conversations/{conversationId}/communications/{communicationId}/agentchecklists/{agentChecklistId}/jobs/{jobId} endpoint. Get inference job status
 */
export declare function getConversationCommunicationAgentchecklistJob(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  agentChecklistId: string,
  jobId: string,
  options?: getConversationCommunicationAgentchecklistJobOptions
): Promise<ChecklistInferenceJobResponse>;

/** Options for {@link getConversationCommunicationAgentchecklists}. */
export interface getConversationCommunicationAgentchecklistsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationCommunicationAgentchecklists calls the GET /api/v2/conversations/{conversationId}/communications/{communicationId}/agentchecklists endpoint. Get information of all checklists associated with a conversation.
 */
export declare function getConversationCommunicationAgentchecklists(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  options?: getConversationCommunicationAgentchecklistsOptions
): Promise<AgentChecklistResponseList>;

/** Options for {@link getConversationCommunicationInternalmessage}. */
export interface getConversationCommunicationInternalmessageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationCommunicationInternalmessage calls the GET /api/v2/conversations/{conversationId}/communications/{communicationId}/internalmessages/{messageId} endpoint. Get message
 */
export declare function getConversationCommunicationInternalmessage(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  messageId: string,
  options?: getConversationCommunicationInternalmessageOptions
): Promise<InternalMessageData>;

/** Options for {@link getConversationCommunicationInternalmessages}. */
export interface getConversationCommunicationInternalmessagesOptions {
  /**
   * Indicates maximum number of results in response. Default page size is 25 results. The maximum page size is 200.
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
 * getConversationCommunicationInternalmessages calls the GET /api/v2/conversations/{conversationId}/communications/{communicationId}/internalmessages endpoint. Get messages for communication
 */
export declare function getConversationCommunicationInternalmessages(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  options?: getConversationCommunicationInternalmessagesOptions
): Promise<InternalMessageDataEntityListing>;

/**
 * getConversationCommunicationInternalmessagesAllPages calls the GET /api/v2/conversations/{conversationId}/communications/{communicationId}/internalmessages endpoint for every page and returns all entities. Get messages for communication
 */
export declare function getConversationCommunicationInternalmessagesAllPages(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  options?: getConversationCommunicationInternalmessagesOptions
): Promise<InternalMessageData[]>;

/** Options for {@link getConversationCustomattribute}. */
export interface getConversationCustomattributeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationCustomattribute calls the GET /api/v2/conversations/{conversationId}/customattributes/{attributesId} endpoint. Get custom attributes by id
 */
export declare function getConversationCustomattribute(
  client: GenesysPKCEClient,
  conversationId: string,
  attributesId: string,
  options?: getConversationCustomattributeOptions
): Promise<CustomAttributes>;

/** Options for {@link getConversationCustomattributes}. */
export interface getConversationCustomattributesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationCustomattributes calls the GET /api/v2/conversations/{conversationId}/customattributes endpoint. Get a list of custom attributes for a conversation.
 */
export declare function getConversationCustomattributes(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationCustomattributesOptions
): Promise<CustomAttributesListing>;

/** Options for {@link getConversationParticipantSecureivrsession}. */
export interface getConversationParticipantSecureivrsessionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationParticipantSecureivrsession calls the GET /api/v2/conversations/{conversationId}/participants/{participantId}/secureivrsessions/{secureSessionId} endpoint. Fetch info on a secure session
 */
export declare function getConversationParticipantSecureivrsession(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  secureSessionId: string,
  options?: getConversationParticipantSecureivrsessionOptions
): Promise<SecureSession>;

/** Options for {@link getConversationParticipantSecureivrsessions}. */
export interface getConversationParticipantSecureivrsessionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationParticipantSecureivrsessions calls the GET /api/v2/conversations/{conversationId}/participants/{participantId}/secureivrsessions endpoint. Get a list of secure sessions for this participant.
 */
export declare function getConversationParticipantSecureivrsessions(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: getConversationParticipantSecureivrsessionsOptions
): Promise<SecureSessionEntityListing>;

/** Options for {@link getConversationParticipantWrapup}. */
export interface getConversationParticipantWrapupOptions {
  /**
   * Indicates if the wrap-up code is provisional.
   * Default: false
   */
  provisional?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationParticipantWrapup calls the GET /api/v2/conversations/{conversationId}/participants/{participantId}/wrapup endpoint. Get the wrap-up for this conversation participant.
 */
export declare function getConversationParticipantWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: getConversationParticipantWrapupOptions
): Promise<AssignedWrapupCode>;

/** Options for {@link getConversationParticipantWrapupcodes}. */
export interface getConversationParticipantWrapupcodesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationParticipantWrapupcodes calls the GET /api/v2/conversations/{conversationId}/participants/{participantId}/wrapupcodes endpoint. Get list of wrapup codes for this conversation participant
 */
export declare function getConversationParticipantWrapupcodes(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: getConversationParticipantWrapupcodesOptions
): Promise<WrapupCode[]>;

/** Options for {@link getConversationSecureattributes}. */
export interface getConversationSecureattributesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationSecureattributes calls the GET /api/v2/conversations/{conversationId}/secureattributes endpoint. Get the secure attributes on a conversation.
 */
export declare function getConversationSecureattributes(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationSecureattributesOptions
): Promise<ConversationSecureAttributes>;

/** Options for {@link getConversationSuggestion}. */
export interface getConversationSuggestionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationSuggestion calls the GET /api/v2/conversations/{conversationId}/suggestions/{suggestionId} endpoint. Get Suggestion.
 */
export declare function getConversationSuggestion(
  client: GenesysPKCEClient,
  conversationId: string,
  suggestionId: string,
  options?: getConversationSuggestionOptions
): Promise<Suggestion>;

/** Options for {@link getConversationSuggestions}. */
export interface getConversationSuggestionsOptions {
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
   * Suggestion type to filter by.
   * Allowed values: Faq, Article, KnowledgeArticle, KnowledgeSearch, CannedResponse, Script, SuggestedKnowledgeAnswer, ThirdPartySuggestion
   */
  type?: "Faq" | "Article" | "KnowledgeArticle" | "KnowledgeSearch" | "CannedResponse" | "Script" | "SuggestedKnowledgeAnswer" | "ThirdPartySuggestion";
  /**
   * Suggestion state to filter Copilot suggestions.
   * Allowed values: Suggested, Accepted, Dismissed, Failed, Rated
   */
  state?: "Suggested" | "Accepted" | "Dismissed" | "Failed" | "Rated";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationSuggestions calls the GET /api/v2/conversations/{conversationId}/suggestions endpoint. Get all suggestions for a conversation.
 */
export declare function getConversationSuggestions(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationSuggestionsOptions
): Promise<SuggestionListing>;

/** Options for {@link getConversationSummaries}. */
export interface getConversationSummariesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationSummaries calls the GET /api/v2/conversations/{conversationId}/summaries endpoint. Get the summaries of the conversation.
 */
export declare function getConversationSummaries(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationSummariesOptions
): Promise<ConversationSummariesGetResponse>;

/** Options for {@link getConversationSummary}. */
export interface getConversationSummaryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationSummary calls the GET /api/v2/conversations/{conversationId}/summaries/{summaryId} endpoint. Get a single conversation summary by ID.
 */
export declare function getConversationSummary(
  client: GenesysPKCEClient,
  conversationId: string,
  summaryId: string,
  options?: getConversationSummaryOptions
): Promise<ConversationSummary>;

/** Options for {@link getConversations}. */
export interface getConversationsOptions {
  /**
   * Call or Chat communication filtering
   */
  communicationType?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversations calls the GET /api/v2/conversations endpoint. Get active conversations for the logged in user
 */
export declare function getConversations(
  client: GenesysPKCEClient,
  options?: getConversationsOptions
): Promise<ConversationEntityListing>;

/** Options for {@link getConversationsCall}. */
export interface getConversationsCallOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsCall calls the GET /api/v2/conversations/calls/{conversationId} endpoint. Get call conversation
 */
export declare function getConversationsCall(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationsCallOptions
): Promise<CallConversation>;

/** Options for {@link getConversationsCallParticipantCommunicationWrapup}. */
export interface getConversationsCallParticipantCommunicationWrapupOptions {
  /**
   * Indicates whether or not to fetch provisional wrap-up code.
   * Default: false
   */
  provisional?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsCallParticipantCommunicationWrapup calls the GET /api/v2/conversations/calls/{conversationId}/participants/{participantId}/communications/{communicationId}/wrapup endpoint. Get the wrap-up for this conversation communication.
 */
export declare function getConversationsCallParticipantCommunicationWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  options?: getConversationsCallParticipantCommunicationWrapupOptions
): Promise<AssignedWrapupCode>;

/** Options for {@link getConversationsCallParticipantWrapup}. */
export interface getConversationsCallParticipantWrapupOptions {
  /**
   * Indicates whether or not to fetch provisional wrap-up code.
   * Default: false
   */
  provisional?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsCallParticipantWrapup calls the GET /api/v2/conversations/calls/{conversationId}/participants/{participantId}/wrapup endpoint. Get the wrap-up for this conversation participant.
 */
export declare function getConversationsCallParticipantWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: getConversationsCallParticipantWrapupOptions
): Promise<AssignedWrapupCode>;

/** Options for {@link getConversationsCallParticipantWrapupcodes}. */
export interface getConversationsCallParticipantWrapupcodesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsCallParticipantWrapupcodes calls the GET /api/v2/conversations/calls/{conversationId}/participants/{participantId}/wrapupcodes endpoint. Get list of wrapup codes for this conversation participant
 */
export declare function getConversationsCallParticipantWrapupcodes(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: getConversationsCallParticipantWrapupcodesOptions
): Promise<WrapupCode[]>;

/** Options for {@link getConversationsCallback}. */
export interface getConversationsCallbackOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsCallback calls the GET /api/v2/conversations/callbacks/{conversationId} endpoint. Get callback conversation
 */
export declare function getConversationsCallback(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationsCallbackOptions
): Promise<CallbackConversation>;

/** Options for {@link getConversationsCallbackParticipantCommunicationWrapup}. */
export interface getConversationsCallbackParticipantCommunicationWrapupOptions {
  /**
   * Indicates whether or not to fetch provisional wrap-up code.
   * Default: false
   */
  provisional?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsCallbackParticipantCommunicationWrapup calls the GET /api/v2/conversations/callbacks/{conversationId}/participants/{participantId}/communications/{communicationId}/wrapup endpoint. Get the wrap-up for this conversation communication.
 */
export declare function getConversationsCallbackParticipantCommunicationWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  options?: getConversationsCallbackParticipantCommunicationWrapupOptions
): Promise<AssignedWrapupCode>;

/** Options for {@link getConversationsCallbackParticipantWrapup}. */
export interface getConversationsCallbackParticipantWrapupOptions {
  /**
   * Indicates whether or not to fetch provisional wrap-up code.
   * Default: false
   */
  provisional?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsCallbackParticipantWrapup calls the GET /api/v2/conversations/callbacks/{conversationId}/participants/{participantId}/wrapup endpoint. Get the wrap-up for this conversation participant.
 */
export declare function getConversationsCallbackParticipantWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: getConversationsCallbackParticipantWrapupOptions
): Promise<AssignedWrapupCode>;

/** Options for {@link getConversationsCallbackParticipantWrapupcodes}. */
export interface getConversationsCallbackParticipantWrapupcodesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsCallbackParticipantWrapupcodes calls the GET /api/v2/conversations/callbacks/{conversationId}/participants/{participantId}/wrapupcodes endpoint. Get list of wrapup codes for this conversation participant
 */
export declare function getConversationsCallbackParticipantWrapupcodes(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: getConversationsCallbackParticipantWrapupcodesOptions
): Promise<WrapupCode[]>;

/** Options for {@link getConversationsCallbacks}. */
export interface getConversationsCallbacksOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsCallbacks calls the GET /api/v2/conversations/callbacks endpoint. Get the logged-in user's active conversations and their Callback participants state.
 * 
 * This endpoint answers three questions:- Is the user involved in any active conversation? - Does that active conversation include Callbacks?  - Is the user directly participating in a Callback within that conversation?
 */
export declare function getConversationsCallbacks(
  client: GenesysPKCEClient,
  options?: getConversationsCallbacksOptions
): Promise<CallbackConversationEntityListing>;

/** Options for {@link getConversationsCalls}. */
export interface getConversationsCallsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsCalls calls the GET /api/v2/conversations/calls endpoint. Get the logged-in user's active conversations and their Call participants state.
 * 
 * This endpoint answers three questions:- Is the user involved in any active conversation? - Does that active conversation include Calls?  - Is the user directly participating in a Call within that conversation?
 */
export declare function getConversationsCalls(
  client: GenesysPKCEClient,
  options?: getConversationsCallsOptions
): Promise<CallConversationEntityListing>;

/** Options for {@link getConversationsCallsHistory}. */
export interface getConversationsCallsHistoryOptions {
  /**
   * Page size, maximum 50
   * Default: 25
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Interval string; format is ISO-8601. Separate start and end times with forward slash '/'
   */
  interval?: string;
  /**
   * Which fields, if any, to expand.
   * Allowed values: externalorganization, externalcontact, user, queue, group
   */
  expand?: ("externalorganization" | "externalcontact" | "user" | "queue" | "group")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsCallsHistory calls the GET /api/v2/conversations/calls/history endpoint. Get call history
 */
export declare function getConversationsCallsHistory(
  client: GenesysPKCEClient,
  options?: getConversationsCallsHistoryOptions
): Promise<CallHistoryConversationEntityListing>;

/**
 * getConversationsCallsHistoryAllPages calls the GET /api/v2/conversations/calls/history endpoint for every page and returns all entities. Get call history
 */
export declare function getConversationsCallsHistoryAllPages(
  client: GenesysPKCEClient,
  options?: getConversationsCallsHistoryOptions
): Promise<CallHistoryConversation[]>;

/** Options for {@link getConversationsCallsMaximumconferenceparties}. */
export interface getConversationsCallsMaximumconferencepartiesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsCallsMaximumconferenceparties calls the GET /api/v2/conversations/calls/maximumconferenceparties endpoint. Get the maximum number of participants that this user can have on a conference
 */
export declare function getConversationsCallsMaximumconferenceparties(
  client: GenesysPKCEClient,
  options?: getConversationsCallsMaximumconferencepartiesOptions
): Promise<MaxParticipants>;

/** Options for {@link getConversationsCobrowsesession}. */
export interface getConversationsCobrowsesessionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsCobrowsesession calls the GET /api/v2/conversations/cobrowsesessions/{conversationId} endpoint. Get cobrowse conversation
 */
export declare function getConversationsCobrowsesession(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationsCobrowsesessionOptions
): Promise<CobrowseConversation>;

/** Options for {@link getConversationsCobrowsesessionParticipantCommunicationWrapup}. */
export interface getConversationsCobrowsesessionParticipantCommunicationWrapupOptions {
  /**
   * Indicates whether or not to fetch provisional wrap-up code.
   * Default: false
   */
  provisional?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsCobrowsesessionParticipantCommunicationWrapup calls the GET /api/v2/conversations/cobrowsesessions/{conversationId}/participants/{participantId}/communications/{communicationId}/wrapup endpoint. Get the wrap-up for this conversation communication.
 * 
 * This endpoint is deprecated. Please see the article https://help.genesys.cloud/articles/deprecation-legacy-co-browse-and-screenshare/
 * @deprecated
 */
export declare function getConversationsCobrowsesessionParticipantCommunicationWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  options?: getConversationsCobrowsesessionParticipantCommunicationWrapupOptions
): Promise<AssignedWrapupCode>;

/** Options for {@link getConversationsCobrowsesessionParticipantWrapup}. */
export interface getConversationsCobrowsesessionParticipantWrapupOptions {
  /**
   * Indicates whether or not to fetch provisional wrap-up code.
   * Default: false
   */
  provisional?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsCobrowsesessionParticipantWrapup calls the GET /api/v2/conversations/cobrowsesessions/{conversationId}/participants/{participantId}/wrapup endpoint. Get the wrap-up for this conversation participant.
 * 
 * This endpoint is deprecated. Please see the article https://help.genesys.cloud/articles/deprecation-legacy-co-browse-and-screenshare/
 * @deprecated
 */
export declare function getConversationsCobrowsesessionParticipantWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: getConversationsCobrowsesessionParticipantWrapupOptions
): Promise<AssignedWrapupCode>;

/** Options for {@link getConversationsCobrowsesessionParticipantWrapupcodes}. */
export interface getConversationsCobrowsesessionParticipantWrapupcodesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsCobrowsesessionParticipantWrapupcodes calls the GET /api/v2/conversations/cobrowsesessions/{conversationId}/participants/{participantId}/wrapupcodes endpoint. Get list of wrapup codes for this conversation participant
 * 
 * This endpoint is deprecated. Please see the article https://help.genesys.cloud/articles/deprecation-legacy-co-browse-and-screenshare/
 * @deprecated
 */
export declare function getConversationsCobrowsesessionParticipantWrapupcodes(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: getConversationsCobrowsesessionParticipantWrapupcodesOptions
): Promise<WrapupCode[]>;

/** Options for {@link getConversationsCobrowsesessions}. */
export interface getConversationsCobrowsesessionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsCobrowsesessions calls the GET /api/v2/conversations/cobrowsesessions endpoint. Get active cobrowse conversations for the logged in user
 */
export declare function getConversationsCobrowsesessions(
  client: GenesysPKCEClient,
  options?: getConversationsCobrowsesessionsOptions
): Promise<CobrowseConversationEntityListing>;

/** Options for {@link getConversationsCustomattributesSchema}. */
export interface getConversationsCustomattributesSchemaOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsCustomattributesSchema calls the GET /api/v2/conversations/customattributes/schemas/{schemaId} endpoint. Get a schema
 */
export declare function getConversationsCustomattributesSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: getConversationsCustomattributesSchemaOptions
): Promise<ConversationDataSchema>;

/** Options for {@link getConversationsCustomattributesSchemaVersion}. */
export interface getConversationsCustomattributesSchemaVersionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsCustomattributesSchemaVersion calls the GET /api/v2/conversations/customattributes/schemas/{schemaId}/versions/{versionId} endpoint. Get a specific version of a schema
 */
export declare function getConversationsCustomattributesSchemaVersion(
  client: GenesysPKCEClient,
  schemaId: string,
  versionId: string,
  options?: getConversationsCustomattributesSchemaVersionOptions
): Promise<ConversationDataSchema>;

/** Options for {@link getConversationsCustomattributesSchemaVersions}. */
export interface getConversationsCustomattributesSchemaVersionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsCustomattributesSchemaVersions calls the GET /api/v2/conversations/customattributes/schemas/{schemaId}/versions endpoint. Get all versions of a CCA schema
 */
export declare function getConversationsCustomattributesSchemaVersions(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: getConversationsCustomattributesSchemaVersionsOptions
): Promise<ConversationDataSchemaListing>;

/** Options for {@link getConversationsCustomattributesSchemas}. */
export interface getConversationsCustomattributesSchemasOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsCustomattributesSchemas calls the GET /api/v2/conversations/customattributes/schemas endpoint. Get a list of schemas.
 */
export declare function getConversationsCustomattributesSchemas(
  client: GenesysPKCEClient,
  options?: getConversationsCustomattributesSchemasOptions
): Promise<ConversationDataSchemaListing>;

/** Options for {@link getConversationsCustomattributesSchemasCoretype}. */
export interface getConversationsCustomattributesSchemasCoretypeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsCustomattributesSchemasCoretype calls the GET /api/v2/conversations/customattributes/schemas/coretypes/{coreTypeName} endpoint. Get the core types from which all schemas are built.
 */
export declare function getConversationsCustomattributesSchemasCoretype(
  client: GenesysPKCEClient,
  coreTypeName: string,
  options?: getConversationsCustomattributesSchemasCoretypeOptions
): Promise<Coretype>;

/** Options for {@link getConversationsCustomattributesSchemasCoretypes}. */
export interface getConversationsCustomattributesSchemasCoretypesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsCustomattributesSchemasCoretypes calls the GET /api/v2/conversations/customattributes/schemas/coretypes endpoint. Get the list of core types enabled for a specific namespace.
 */
export declare function getConversationsCustomattributesSchemasCoretypes(
  client: GenesysPKCEClient,
  options?: getConversationsCustomattributesSchemasCoretypesOptions
): Promise<CoretypeListing>;

/** Options for {@link getConversationsCustomattributesSchemasLimits}. */
export interface getConversationsCustomattributesSchemasLimitsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsCustomattributesSchemasLimits calls the GET /api/v2/conversations/customattributes/schemas/limits endpoint. Get quantitative limits on schemas
 */
export declare function getConversationsCustomattributesSchemasLimits(
  client: GenesysPKCEClient,
  options?: getConversationsCustomattributesSchemasLimitsOptions
): Promise<SchemaQuantityLimits>;

/** Options for {@link getConversationsEmail}. */
export interface getConversationsEmailOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsEmail calls the GET /api/v2/conversations/emails/{conversationId} endpoint. Get email conversation
 */
export declare function getConversationsEmail(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationsEmailOptions
): Promise<EmailConversation>;

/** Options for {@link getConversationsEmailMessage}. */
export interface getConversationsEmailMessageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsEmailMessage calls the GET /api/v2/conversations/emails/{conversationId}/messages/{messageId} endpoint. Get conversation message
 */
export declare function getConversationsEmailMessage(
  client: GenesysPKCEClient,
  conversationId: string,
  messageId: string,
  options?: getConversationsEmailMessageOptions
): Promise<EmailMessage>;

/** Options for {@link getConversationsEmailMessages}. */
export interface getConversationsEmailMessagesOptions {
  /**
   * Whether to include Agentless 'api' type of messages, on stitched conversations. If you provide a conversationId in the agentless email request (/api/v2/conversations/emails/agentless) that matches an existing conversation, then that's a stitched agentless message.
   * Default: false
   */
  includeAgentlessStitchedMessages?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsEmailMessages calls the GET /api/v2/conversations/emails/{conversationId}/messages endpoint. Get conversation messages
 */
export declare function getConversationsEmailMessages(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationsEmailMessagesOptions
): Promise<EmailMessagePreviewListing>;

/** Options for {@link getConversationsEmailMessagesDraft}. */
export interface getConversationsEmailMessagesDraftOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsEmailMessagesDraft calls the GET /api/v2/conversations/emails/{conversationId}/messages/draft endpoint. Get conversation draft reply
 */
export declare function getConversationsEmailMessagesDraft(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationsEmailMessagesDraftOptions
): Promise<EmailMessage>;

/** Options for {@link getConversationsEmailParticipantCommunicationWrapup}. */
export interface getConversationsEmailParticipantCommunicationWrapupOptions {
  /**
   * Indicates whether or not to fetch provisional wrap-up code.
   * Default: false
   */
  provisional?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsEmailParticipantCommunicationWrapup calls the GET /api/v2/conversations/emails/{conversationId}/participants/{participantId}/communications/{communicationId}/wrapup endpoint. Get the wrap-up for this conversation communication.
 */
export declare function getConversationsEmailParticipantCommunicationWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  options?: getConversationsEmailParticipantCommunicationWrapupOptions
): Promise<AssignedWrapupCode>;

/** Options for {@link getConversationsEmailParticipantWrapup}. */
export interface getConversationsEmailParticipantWrapupOptions {
  /**
   * Indicates whether or not to fetch provisional wrap-up code.
   * Default: false
   */
  provisional?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsEmailParticipantWrapup calls the GET /api/v2/conversations/emails/{conversationId}/participants/{participantId}/wrapup endpoint. Get the wrap-up for this conversation participant.
 */
export declare function getConversationsEmailParticipantWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: getConversationsEmailParticipantWrapupOptions
): Promise<AssignedWrapupCode>;

/** Options for {@link getConversationsEmailParticipantWrapupcodes}. */
export interface getConversationsEmailParticipantWrapupcodesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsEmailParticipantWrapupcodes calls the GET /api/v2/conversations/emails/{conversationId}/participants/{participantId}/wrapupcodes endpoint. Get list of wrapup codes for this conversation participant
 */
export declare function getConversationsEmailParticipantWrapupcodes(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: getConversationsEmailParticipantWrapupcodesOptions
): Promise<WrapupCode[]>;

/** Options for {@link getConversationsEmailSettings}. */
export interface getConversationsEmailSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsEmailSettings calls the GET /api/v2/conversations/emails/{conversationId}/settings endpoint. Get emails settings for a given conversation
 */
export declare function getConversationsEmailSettings(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationsEmailSettingsOptions
): Promise<EmailsSettings>;

/** Options for {@link getConversationsEmails}. */
export interface getConversationsEmailsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsEmails calls the GET /api/v2/conversations/emails endpoint. Get the logged-in user's active conversations and their Email participants state.
 * 
 * This endpoint answers three questions:- Is the user involved in any active conversation? - Does that active conversation include Emails?  - Is the user directly participating in an Email within that conversation?
 */
export declare function getConversationsEmails(
  client: GenesysPKCEClient,
  options?: getConversationsEmailsOptions
): Promise<EmailConversationEntityListing>;

/** Options for {@link getConversationsInternalmessage}. */
export interface getConversationsInternalmessageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsInternalmessage calls the GET /api/v2/conversations/internalmessages/{conversationId} endpoint. Get internal message conversation
 */
export declare function getConversationsInternalmessage(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationsInternalmessageOptions
): Promise<InternalMessageConversation>;

/** Options for {@link getConversationsInternalmessages}. */
export interface getConversationsInternalmessagesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsInternalmessages calls the GET /api/v2/conversations/internalmessages endpoint. Get the logged-in user's active conversations and their InternalMessage participants state.
 * 
 * This endpoint answers three questions:- Is the user involved in any active conversation? - Does that active conversation include InternalMessages?  - Is the user directly participating in an InternalMessage within that conversation?
 */
export declare function getConversationsInternalmessages(
  client: GenesysPKCEClient,
  options?: getConversationsInternalmessagesOptions
): Promise<InternalMessageConversationEntityListing>;

/** Options for {@link getConversationsKeyconfiguration}. */
export interface getConversationsKeyconfigurationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsKeyconfiguration calls the GET /api/v2/conversations/keyconfigurations/{keyconfigurationsId} endpoint. Get the encryption key configurations
 */
export declare function getConversationsKeyconfiguration(
  client: GenesysPKCEClient,
  keyconfigurationsId: string,
  options?: getConversationsKeyconfigurationOptions
): Promise<ConversationEncryptionConfiguration>;

/** Options for {@link getConversationsKeyconfigurations}. */
export interface getConversationsKeyconfigurationsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsKeyconfigurations calls the GET /api/v2/conversations/keyconfigurations endpoint. Get a list of key configurations data
 */
export declare function getConversationsKeyconfigurations(
  client: GenesysPKCEClient,
  options?: getConversationsKeyconfigurationsOptions
): Promise<ConversationEncryptionConfigurationListing>;

/** Options for {@link getConversationsMessage}. */
export interface getConversationsMessageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessage calls the GET /api/v2/conversations/messages/{conversationId} endpoint. Get message conversation
 */
export declare function getConversationsMessage(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationsMessageOptions
): Promise<MessageConversation>;

/** Options for {@link getConversationsMessageCommunicationMessagesMedia}. */
export interface getConversationsMessageCommunicationMessagesMediaOptions {
  /**
   * The status on which to filter the response.
   * Allowed values: uploading, valid, invalid
   */
  status?: "uploading" | "valid" | "invalid";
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
 * getConversationsMessageCommunicationMessagesMedia calls the GET /api/v2/conversations/messages/{conversationId}/communications/{communicationId}/messages/media endpoint. Get message media list by status
 */
export declare function getConversationsMessageCommunicationMessagesMedia(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  options?: getConversationsMessageCommunicationMessagesMediaOptions
): Promise<MessageMediaListing>;

/**
 * getConversationsMessageCommunicationMessagesMediaAllPages calls the GET /api/v2/conversations/messages/{conversationId}/communications/{communicationId}/messages/media endpoint for every page and returns all entities. Get message media list by status
 */
export declare function getConversationsMessageCommunicationMessagesMediaAllPages(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  options?: getConversationsMessageCommunicationMessagesMediaOptions
): Promise<MessageMediaData[]>;

/** Options for {@link getConversationsMessageCommunicationMessagesMediaMediaId}. */
export interface getConversationsMessageCommunicationMessagesMediaMediaIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessageCommunicationMessagesMediaMediaId calls the GET /api/v2/conversations/messages/{conversationId}/communications/{communicationId}/messages/media/{mediaId} endpoint. Get media
 * 
 * See https://developer.genesys.cloud/commdigital/digital/messagemediaupload/ for example usage.
 */
export declare function getConversationsMessageCommunicationMessagesMediaMediaId(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  mediaId: string,
  options?: getConversationsMessageCommunicationMessagesMediaMediaIdOptions
): Promise<MessageMediaData>;

/** Options for {@link getConversationsMessageDetails}. */
export interface getConversationsMessageDetailsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessageDetails calls the GET /api/v2/conversations/messages/{messageId}/details endpoint. Get message
 */
export declare function getConversationsMessageDetails(
  client: GenesysPKCEClient,
  messageId: string,
  options?: getConversationsMessageDetailsOptions
): Promise<MessageData>;

/** Options for {@link getConversationsMessageMessage}. */
export interface getConversationsMessageMessageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessageMessage calls the GET /api/v2/conversations/messages/{conversationId}/messages/{messageId} endpoint. Get conversation message
 */
export declare function getConversationsMessageMessage(
  client: GenesysPKCEClient,
  conversationId: string,
  messageId: string,
  options?: getConversationsMessageMessageOptions
): Promise<MessageData>;

/** Options for {@link getConversationsMessageParticipantCommunicationWrapup}. */
export interface getConversationsMessageParticipantCommunicationWrapupOptions {
  /**
   * Indicates whether or not to fetch provisional wrap-up code.
   * Default: false
   */
  provisional?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessageParticipantCommunicationWrapup calls the GET /api/v2/conversations/messages/{conversationId}/participants/{participantId}/communications/{communicationId}/wrapup endpoint. Get the wrap-up for this conversation communication.
 */
export declare function getConversationsMessageParticipantCommunicationWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  options?: getConversationsMessageParticipantCommunicationWrapupOptions
): Promise<AssignedWrapupCode>;

/** Options for {@link getConversationsMessageParticipantWrapup}. */
export interface getConversationsMessageParticipantWrapupOptions {
  /**
   * Indicates whether or not to fetch provisional wrap-up code.
   * Default: false
   */
  provisional?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessageParticipantWrapup calls the GET /api/v2/conversations/messages/{conversationId}/participants/{participantId}/wrapup endpoint. Get the wrap-up for this conversation participant.
 */
export declare function getConversationsMessageParticipantWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: getConversationsMessageParticipantWrapupOptions
): Promise<AssignedWrapupCode>;

/** Options for {@link getConversationsMessageParticipantWrapupcodes}. */
export interface getConversationsMessageParticipantWrapupcodesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessageParticipantWrapupcodes calls the GET /api/v2/conversations/messages/{conversationId}/participants/{participantId}/wrapupcodes endpoint. Get list of wrapup codes for this conversation participant
 */
export declare function getConversationsMessageParticipantWrapupcodes(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: getConversationsMessageParticipantWrapupcodesOptions
): Promise<WrapupCode[]>;

/** Options for {@link getConversationsMessages}. */
export interface getConversationsMessagesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessages calls the GET /api/v2/conversations/messages endpoint. Get the logged-in user's active conversations and their Message participants state.
 * 
 * This endpoint answers three questions:- Is the user involved in any active conversation? - Does that active conversation include Messages?  - Is the user directly participating in a Message within that conversation?
 */
export declare function getConversationsMessages(
  client: GenesysPKCEClient,
  options?: getConversationsMessagesOptions
): Promise<MessageConversationEntityListing>;

/** Options for {@link getConversationsMessagesCachedmedia}. */
export interface getConversationsMessagesCachedmediaOptions {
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
   * URL to search for
   */
  url?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessagesCachedmedia calls the GET /api/v2/conversations/messages/cachedmedia endpoint. Get a list of cached media items
 */
export declare function getConversationsMessagesCachedmedia(
  client: GenesysPKCEClient,
  options?: getConversationsMessagesCachedmediaOptions
): Promise<CachedMediaItemEntityListing>;

/**
 * getConversationsMessagesCachedmediaAllPages calls the GET /api/v2/conversations/messages/cachedmedia endpoint for every page and returns all entities. Get a list of cached media items
 */
export declare function getConversationsMessagesCachedmediaAllPages(
  client: GenesysPKCEClient,
  options?: getConversationsMessagesCachedmediaOptions
): Promise<CachedMediaItem[]>;

/** Options for {@link getConversationsMessagesCachedmediaCachedMediaItemId}. */
export interface getConversationsMessagesCachedmediaCachedMediaItemIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessagesCachedmediaCachedMediaItemId calls the GET /api/v2/conversations/messages/cachedmedia/{cachedMediaItemId} endpoint. Get a cached media item
 */
export declare function getConversationsMessagesCachedmediaCachedMediaItemId(
  client: GenesysPKCEClient,
  cachedMediaItemId: string,
  options?: getConversationsMessagesCachedmediaCachedMediaItemIdOptions
): Promise<CachedMediaItem>;

/** Options for {@link getConversationsMessagingFacebookApp}. */
export interface getConversationsMessagingFacebookAppOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessagingFacebookApp calls the GET /api/v2/conversations/messaging/facebook/app endpoint. Get Genesys Facebook App Id
 */
export declare function getConversationsMessagingFacebookApp(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingFacebookAppOptions
): Promise<FacebookAppCredentials>;

/** Options for {@link getConversationsMessagingFacebookPermissions}. */
export interface getConversationsMessagingFacebookPermissionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessagingFacebookPermissions calls the GET /api/v2/conversations/messaging/facebook/permissions endpoint. Get a list of Facebook Permissions
 */
export declare function getConversationsMessagingFacebookPermissions(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingFacebookPermissionsOptions
): Promise<FacebookPermissionEntityListing>;

/** Options for {@link getConversationsMessagingIdentityresolutionIntegrationsAppleIntegrationId}. */
export interface getConversationsMessagingIdentityresolutionIntegrationsAppleIntegrationIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessagingIdentityresolutionIntegrationsAppleIntegrationId calls the GET /api/v2/conversations/messaging/identityresolution/integrations/apple/{integrationId} endpoint. Get Apple messaging integration identity resolution settings
 */
export declare function getConversationsMessagingIdentityresolutionIntegrationsAppleIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getConversationsMessagingIdentityresolutionIntegrationsAppleIntegrationIdOptions
): Promise<AppleIdentityResolutionConfig>;

/** Options for {@link getConversationsMessagingIdentityresolutionIntegrationsFacebookIntegrationId}. */
export interface getConversationsMessagingIdentityresolutionIntegrationsFacebookIntegrationIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessagingIdentityresolutionIntegrationsFacebookIntegrationId calls the GET /api/v2/conversations/messaging/identityresolution/integrations/facebook/{integrationId} endpoint. Get Facebook messaging integration identity resolution settings
 */
export declare function getConversationsMessagingIdentityresolutionIntegrationsFacebookIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getConversationsMessagingIdentityresolutionIntegrationsFacebookIntegrationIdOptions
): Promise<FacebookIdentityResolutionConfig>;

/** Options for {@link getConversationsMessagingIdentityresolutionIntegrationsInstagramIntegrationId}. */
export interface getConversationsMessagingIdentityresolutionIntegrationsInstagramIntegrationIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessagingIdentityresolutionIntegrationsInstagramIntegrationId calls the GET /api/v2/conversations/messaging/identityresolution/integrations/instagram/{integrationId} endpoint. Get an Instagram integration identity resolution settings
 */
export declare function getConversationsMessagingIdentityresolutionIntegrationsInstagramIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getConversationsMessagingIdentityresolutionIntegrationsInstagramIntegrationIdOptions
): Promise<InstagramIdentityResolutionConfig>;

/** Options for {@link getConversationsMessagingIdentityresolutionIntegrationsOpenIntegrationId}. */
export interface getConversationsMessagingIdentityresolutionIntegrationsOpenIntegrationIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessagingIdentityresolutionIntegrationsOpenIntegrationId calls the GET /api/v2/conversations/messaging/identityresolution/integrations/open/{integrationId} endpoint. Get an open messaging integration Identity Resolution settings
 */
export declare function getConversationsMessagingIdentityresolutionIntegrationsOpenIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getConversationsMessagingIdentityresolutionIntegrationsOpenIntegrationIdOptions
): Promise<OpenMessagingIdentityResolutionConfig>;

/** Options for {@link getConversationsMessagingIdentityresolutionIntegrationsTwitterIntegrationId}. */
export interface getConversationsMessagingIdentityresolutionIntegrationsTwitterIntegrationIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessagingIdentityresolutionIntegrationsTwitterIntegrationId calls the GET /api/v2/conversations/messaging/identityresolution/integrations/twitter/{integrationId} endpoint. Get X (Formally Twitter) messaging integration identity resolution settings
 */
export declare function getConversationsMessagingIdentityresolutionIntegrationsTwitterIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getConversationsMessagingIdentityresolutionIntegrationsTwitterIntegrationIdOptions
): Promise<TwitterIdentityResolutionConfig>;

/** Options for {@link getConversationsMessagingIdentityresolutionIntegrationsWhatsappIntegrationId}. */
export interface getConversationsMessagingIdentityresolutionIntegrationsWhatsappIntegrationIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessagingIdentityresolutionIntegrationsWhatsappIntegrationId calls the GET /api/v2/conversations/messaging/identityresolution/integrations/whatsapp/{integrationId} endpoint. Get a whatsApp integration Identity Resolution settings
 */
export declare function getConversationsMessagingIdentityresolutionIntegrationsWhatsappIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getConversationsMessagingIdentityresolutionIntegrationsWhatsappIntegrationIdOptions
): Promise<WhatsAppIdentityResolutionConfig>;

/** Options for {@link getConversationsMessagingIntegrationTwitterOauthSettings}. */
export interface getConversationsMessagingIntegrationTwitterOauthSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessagingIntegrationTwitterOauthSettings calls the GET /api/v2/conversations/messaging/integrations/{integrationId}/twitter/oauth/settings endpoint. Get twitter oauth settings to patch an integration
 */
export declare function getConversationsMessagingIntegrationTwitterOauthSettings(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getConversationsMessagingIntegrationTwitterOauthSettingsOptions
): Promise<TwitterOAuthSettings>;

/** Options for {@link getConversationsMessagingIntegrations}. */
export interface getConversationsMessagingIntegrationsOptions {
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
   * Expand instructions for the return value.
   * Allowed values: supportedContent, messagingSetting, identityresolution
   */
  expand?: ("supportedContent" | "messagingSetting" | "identityresolution")[];
  /**
   * Filter integrations returned based on the supported content ID
   */
  supportedContentId?: string;
  /**
   * Filter integrations returned based on the setting ID
   */
  messagingSettingId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessagingIntegrations calls the GET /api/v2/conversations/messaging/integrations endpoint. Get a list of Integrations
 */
export declare function getConversationsMessagingIntegrations(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingIntegrationsOptions
): Promise<MessagingIntegrationEntityListing>;

/**
 * getConversationsMessagingIntegrationsAllPages calls the GET /api/v2/conversations/messaging/integrations endpoint for every page and returns all entities. Get a list of Integrations
 */
export declare function getConversationsMessagingIntegrationsAllPages(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingIntegrationsOptions
): Promise<MessagingIntegration[]>;

/** Options for {@link getConversationsMessagingIntegrationsApple}. */
export interface getConversationsMessagingIntegrationsAppleOptions {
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
   * Expand instructions for the return value.
   * Allowed values: supportedContent, messagingSetting, identityresolution
   */
  expand?: "supportedContent" | "messagingSetting" | "identityresolution";
  /**
   * Filter integrations returned based on the supported content ID
   */
  supportedContentId?: string;
  /**
   * Filter integrations returned based on the setting ID
   */
  messagingSettingId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessagingIntegrationsApple calls the GET /api/v2/conversations/messaging/integrations/apple endpoint. Get a list of Apple Integrations
 */
export declare function getConversationsMessagingIntegrationsApple(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingIntegrationsAppleOptions
): Promise<AppleIntegrationEntityListing>;

/**
 * getConversationsMessagingIntegrationsAppleAllPages calls the GET /api/v2/conversations/messaging/integrations/apple endpoint for every page and returns all entities. Get a list of Apple Integrations
 */
export declare function getConversationsMessagingIntegrationsAppleAllPages(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingIntegrationsAppleOptions
): Promise<AppleIntegration[]>;

/** Options for {@link getConversationsMessagingIntegrationsAppleIntegrationId}. */
export interface getConversationsMessagingIntegrationsAppleIntegrationIdOptions {
  /**
   * Expand instructions for the return value.
   * Allowed values: supportedContent, messagingSetting, identityresolution
   */
  expand?: "supportedContent" | "messagingSetting" | "identityresolution";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessagingIntegrationsAppleIntegrationId calls the GET /api/v2/conversations/messaging/integrations/apple/{integrationId} endpoint. Get an Apple messaging integration
 */
export declare function getConversationsMessagingIntegrationsAppleIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getConversationsMessagingIntegrationsAppleIntegrationIdOptions
): Promise<AppleIntegration>;

/** Options for {@link getConversationsMessagingIntegrationsFacebook}. */
export interface getConversationsMessagingIntegrationsFacebookOptions {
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
   * Expand instructions for the return value.
   * Allowed values: supportedContent, messagingSetting, identityresolution
   */
  expand?: "supportedContent" | "messagingSetting" | "identityresolution";
  /**
   * Filter integrations returned based on the supported content ID
   */
  supportedContentId?: string;
  /**
   * Filter integrations returned based on the setting ID
   */
  messagingSettingId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessagingIntegrationsFacebook calls the GET /api/v2/conversations/messaging/integrations/facebook endpoint. Get a list of Facebook Integrations
 */
export declare function getConversationsMessagingIntegrationsFacebook(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingIntegrationsFacebookOptions
): Promise<FacebookIntegrationEntityListing>;

/**
 * getConversationsMessagingIntegrationsFacebookAllPages calls the GET /api/v2/conversations/messaging/integrations/facebook endpoint for every page and returns all entities. Get a list of Facebook Integrations
 */
export declare function getConversationsMessagingIntegrationsFacebookAllPages(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingIntegrationsFacebookOptions
): Promise<FacebookIntegration[]>;

/** Options for {@link getConversationsMessagingIntegrationsFacebookIntegrationId}. */
export interface getConversationsMessagingIntegrationsFacebookIntegrationIdOptions {
  /**
   * Expand instructions for the return value.
   * Allowed values: supportedContent, messagingSetting, identityresolution
   */
  expand?: "supportedContent" | "messagingSetting" | "identityresolution";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessagingIntegrationsFacebookIntegrationId calls the GET /api/v2/conversations/messaging/integrations/facebook/{integrationId} endpoint. Get a Facebook messaging integration
 */
export declare function getConversationsMessagingIntegrationsFacebookIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getConversationsMessagingIntegrationsFacebookIntegrationIdOptions
): Promise<FacebookIntegration>;

/** Options for {@link getConversationsMessagingIntegrationsInstagram}. */
export interface getConversationsMessagingIntegrationsInstagramOptions {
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
   * Expand instructions for the return value.
   * Allowed values: supportedContent, messagingSetting, identityresolution
   */
  expand?: "supportedContent" | "messagingSetting" | "identityresolution";
  /**
   * Filter integrations returned based on the supported content ID
   */
  supportedContentId?: string;
  /**
   * Filter integrations returned based on the setting ID
   */
  messagingSettingId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessagingIntegrationsInstagram calls the GET /api/v2/conversations/messaging/integrations/instagram endpoint. Get a list of Instagram Integrations
 */
export declare function getConversationsMessagingIntegrationsInstagram(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingIntegrationsInstagramOptions
): Promise<InstagramIntegrationEntityListing>;

/**
 * getConversationsMessagingIntegrationsInstagramAllPages calls the GET /api/v2/conversations/messaging/integrations/instagram endpoint for every page and returns all entities. Get a list of Instagram Integrations
 */
export declare function getConversationsMessagingIntegrationsInstagramAllPages(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingIntegrationsInstagramOptions
): Promise<InstagramIntegration[]>;

/** Options for {@link getConversationsMessagingIntegrationsInstagramIntegrationId}. */
export interface getConversationsMessagingIntegrationsInstagramIntegrationIdOptions {
  /**
   * Expand instructions for the return value.
   * Allowed values: supportedContent, messagingSetting, identityresolution
   */
  expand?: "supportedContent" | "messagingSetting" | "identityresolution";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessagingIntegrationsInstagramIntegrationId calls the GET /api/v2/conversations/messaging/integrations/instagram/{integrationId} endpoint. Get Instagram messaging integration
 */
export declare function getConversationsMessagingIntegrationsInstagramIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getConversationsMessagingIntegrationsInstagramIntegrationIdOptions
): Promise<InstagramIntegration>;

/** Options for {@link getConversationsMessagingIntegrationsOpen}. */
export interface getConversationsMessagingIntegrationsOpenOptions {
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
   * Expand instructions for the return value.
   * Allowed values: supportedContent, messagingSetting, identityresolution
   */
  expand?: "supportedContent" | "messagingSetting" | "identityresolution";
  /**
   * Filter integrations returned based on the supported content ID
   */
  supportedContentId?: string;
  /**
   * Filter integrations returned based on the setting ID
   */
  messagingSettingId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessagingIntegrationsOpen calls the GET /api/v2/conversations/messaging/integrations/open endpoint. Get a list of Open messaging integrations
 * 
 * See https://developer.genesys.cloud/api/digital/openmessaging/ for more information.
 */
export declare function getConversationsMessagingIntegrationsOpen(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingIntegrationsOpenOptions
): Promise<OpenIntegrationEntityListing>;

/**
 * getConversationsMessagingIntegrationsOpenAllPages calls the GET /api/v2/conversations/messaging/integrations/open endpoint for every page and returns all entities. Get a list of Open messaging integrations
 * 
 * See https://developer.genesys.cloud/api/digital/openmessaging/ for more information.
 */
export declare function getConversationsMessagingIntegrationsOpenAllPages(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingIntegrationsOpenOptions
): Promise<OpenIntegration[]>;

/** Options for {@link getConversationsMessagingIntegrationsOpenIntegrationId}. */
export interface getConversationsMessagingIntegrationsOpenIntegrationIdOptions {
  /**
   * Expand instructions for the return value.
   * Allowed values: supportedContent, messagingSetting, identityresolution
   */
  expand?: "supportedContent" | "messagingSetting" | "identityresolution";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessagingIntegrationsOpenIntegrationId calls the GET /api/v2/conversations/messaging/integrations/open/{integrationId} endpoint. Get an Open messaging integration
 * 
 * See https://developer.genesys.cloud/api/digital/openmessaging/ for more information.
 */
export declare function getConversationsMessagingIntegrationsOpenIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getConversationsMessagingIntegrationsOpenIntegrationIdOptions
): Promise<OpenIntegration>;

/** Options for {@link getConversationsMessagingIntegrationsTwitter}. */
export interface getConversationsMessagingIntegrationsTwitterOptions {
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
   * Expand instructions for the return value.
   * Allowed values: supportedContent, messagingSetting, identityresolution
   */
  expand?: "supportedContent" | "messagingSetting" | "identityresolution";
  /**
   * Filter integrations returned based on the supported content ID
   */
  supportedContentId?: string;
  /**
   * Filter integrations returned based on the setting ID
   */
  messagingSettingId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessagingIntegrationsTwitter calls the GET /api/v2/conversations/messaging/integrations/twitter endpoint. Get a list of Twitter Integrations
 */
export declare function getConversationsMessagingIntegrationsTwitter(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingIntegrationsTwitterOptions
): Promise<TwitterIntegrationEntityListing>;

/**
 * getConversationsMessagingIntegrationsTwitterAllPages calls the GET /api/v2/conversations/messaging/integrations/twitter endpoint for every page and returns all entities. Get a list of Twitter Integrations
 */
export declare function getConversationsMessagingIntegrationsTwitterAllPages(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingIntegrationsTwitterOptions
): Promise<TwitterIntegration[]>;

/** Options for {@link getConversationsMessagingIntegrationsTwitterIntegrationId}. */
export interface getConversationsMessagingIntegrationsTwitterIntegrationIdOptions {
  /**
   * Expand instructions for the return value.
   * Allowed values: supportedContent, messagingSetting, identityresolution
   */
  expand?: "supportedContent" | "messagingSetting" | "identityresolution";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessagingIntegrationsTwitterIntegrationId calls the GET /api/v2/conversations/messaging/integrations/twitter/{integrationId} endpoint. Get Twitter messaging integration
 */
export declare function getConversationsMessagingIntegrationsTwitterIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getConversationsMessagingIntegrationsTwitterIntegrationIdOptions
): Promise<TwitterIntegration>;

/** Options for {@link getConversationsMessagingIntegrationsTwitterOauthSettings}. */
export interface getConversationsMessagingIntegrationsTwitterOauthSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessagingIntegrationsTwitterOauthSettings calls the GET /api/v2/conversations/messaging/integrations/twitter/oauth/settings endpoint. Get twitter oauth settings
 */
export declare function getConversationsMessagingIntegrationsTwitterOauthSettings(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingIntegrationsTwitterOauthSettingsOptions
): Promise<TwitterSignupOAuthSettings>;

/** Options for {@link getConversationsMessagingIntegrationsWhatsapp}. */
export interface getConversationsMessagingIntegrationsWhatsappOptions {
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
   * Expand instructions for the return value.
   * Allowed values: supportedContent, messagingSetting, identityresolution
   */
  expand?: "supportedContent" | "messagingSetting" | "identityresolution";
  /**
   * Filter integrations returned based on the supported content ID
   */
  supportedContentId?: string;
  /**
   * Filter integrations returned based on the setting ID
   */
  messagingSettingId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessagingIntegrationsWhatsapp calls the GET /api/v2/conversations/messaging/integrations/whatsapp endpoint. Get a list of WhatsApp Integrations
 */
export declare function getConversationsMessagingIntegrationsWhatsapp(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingIntegrationsWhatsappOptions
): Promise<WhatsAppIntegrationEntityListing>;

/**
 * getConversationsMessagingIntegrationsWhatsappAllPages calls the GET /api/v2/conversations/messaging/integrations/whatsapp endpoint for every page and returns all entities. Get a list of WhatsApp Integrations
 */
export declare function getConversationsMessagingIntegrationsWhatsappAllPages(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingIntegrationsWhatsappOptions
): Promise<WhatsAppIntegration[]>;

/** Options for {@link getConversationsMessagingIntegrationsWhatsappIntegrationId}. */
export interface getConversationsMessagingIntegrationsWhatsappIntegrationIdOptions {
  /**
   * Expand instructions for the return value.
   * Allowed values: supportedContent, messagingSetting, identityresolution
   */
  expand?: "supportedContent" | "messagingSetting" | "identityresolution";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessagingIntegrationsWhatsappIntegrationId calls the GET /api/v2/conversations/messaging/integrations/whatsapp/{integrationId} endpoint. Get a WhatsApp messaging integration
 */
export declare function getConversationsMessagingIntegrationsWhatsappIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getConversationsMessagingIntegrationsWhatsappIntegrationIdOptions
): Promise<WhatsAppIntegration>;

/** Options for {@link getConversationsMessagingOauthAppleCallback}. */
export interface getConversationsMessagingOauthAppleCallbackOptions {
  /**
   * Error parameter from OAuth provider
   */
  error?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessagingOauthAppleCallback calls the GET /api/v2/conversations/messaging/oauth/apple/callback endpoint. Call Authentication provider callback to validate state and code
 */
export declare function getConversationsMessagingOauthAppleCallback(
  client: GenesysPKCEClient,
  code: string,
  state: string,
  options?: getConversationsMessagingOauthAppleCallbackOptions
): Promise<OAuthAppleAuthorizationResponse>;

/** Options for {@link getConversationsMessagingSetting}. */
export interface getConversationsMessagingSettingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessagingSetting calls the GET /api/v2/conversations/messaging/settings/{messageSettingId} endpoint. Get a messaging setting
 */
export declare function getConversationsMessagingSetting(
  client: GenesysPKCEClient,
  messageSettingId: string,
  options?: getConversationsMessagingSettingOptions
): Promise<MessagingSetting>;

/** Options for {@link getConversationsMessagingSettings}. */
export interface getConversationsMessagingSettingsOptions {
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
 * getConversationsMessagingSettings calls the GET /api/v2/conversations/messaging/settings endpoint. Get a list of messaging settings
 */
export declare function getConversationsMessagingSettings(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingSettingsOptions
): Promise<MessagingConfigListing>;

/**
 * getConversationsMessagingSettingsAllPages calls the GET /api/v2/conversations/messaging/settings endpoint for every page and returns all entities. Get a list of messaging settings
 */
export declare function getConversationsMessagingSettingsAllPages(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingSettingsOptions
): Promise<MessagingSetting[]>;

/** Options for {@link getConversationsMessagingSettingsDefault}. */
export interface getConversationsMessagingSettingsDefaultOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessagingSettingsDefault calls the GET /api/v2/conversations/messaging/settings/default endpoint. Get the organization's default settings that will be used as the default when creating an integration.
 * 
 * When an integration is created a settings ID may be assigned to it. If the settings ID is not supplied, the default settings will be assigned to it.
 */
export declare function getConversationsMessagingSettingsDefault(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingSettingsDefaultOptions
): Promise<MessagingSetting>;

/** Options for {@link getConversationsMessagingSupportedcontent}. */
export interface getConversationsMessagingSupportedcontentOptions {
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
 * getConversationsMessagingSupportedcontent calls the GET /api/v2/conversations/messaging/supportedcontent endpoint. Get a list of Supported Content profiles
 */
export declare function getConversationsMessagingSupportedcontent(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingSupportedcontentOptions
): Promise<SupportedContentListing>;

/**
 * getConversationsMessagingSupportedcontentAllPages calls the GET /api/v2/conversations/messaging/supportedcontent endpoint for every page and returns all entities. Get a list of Supported Content profiles
 */
export declare function getConversationsMessagingSupportedcontentAllPages(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingSupportedcontentOptions
): Promise<SupportedContent[]>;

/** Options for {@link getConversationsMessagingSupportedcontentDefault}. */
export interface getConversationsMessagingSupportedcontentDefaultOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessagingSupportedcontentDefault calls the GET /api/v2/conversations/messaging/supportedcontent/default endpoint. Get the organization's default supported content profile that will be used as the default when creating an integration.
 * 
 * When an integration is created a supported content ID may be assigned to it. If the supported content ID is not supplied, the default supported content profile will be assigned to it.
 */
export declare function getConversationsMessagingSupportedcontentDefault(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingSupportedcontentDefaultOptions
): Promise<SupportedContent>;

/** Options for {@link getConversationsMessagingSupportedcontentSupportedContentId}. */
export interface getConversationsMessagingSupportedcontentSupportedContentIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessagingSupportedcontentSupportedContentId calls the GET /api/v2/conversations/messaging/supportedcontent/{supportedContentId} endpoint. Get a supported content profile
 */
export declare function getConversationsMessagingSupportedcontentSupportedContentId(
  client: GenesysPKCEClient,
  supportedContentId: string,
  options?: getConversationsMessagingSupportedcontentSupportedContentIdOptions
): Promise<SupportedContent>;

/** Options for {@link getConversationsMessagingThreadingtimeline}. */
export interface getConversationsMessagingThreadingtimelineOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsMessagingThreadingtimeline calls the GET /api/v2/conversations/messaging/threadingtimeline endpoint. Get conversation threading window timeline for each messaging type
 * 
 * Conversation messaging threading timeline is a setting defined for each messenger type in your organization. This setting will dictate whether a new message is added to the most recent existing conversation, or creates a new Conversation. If the existing Conversation is still in a connected state the threading timeline setting will never play a role. After the conversation is disconnected, if an inbound message is received or an outbound message is sent after the setting for threading timeline expires, a new conversation is created.
 */
export declare function getConversationsMessagingThreadingtimeline(
  client: GenesysPKCEClient,
  options?: getConversationsMessagingThreadingtimelineOptions
): Promise<ConversationThreadingWindow>;

/** Options for {@link getConversationsScreenmonitor}. */
export interface getConversationsScreenmonitorOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsScreenmonitor calls the GET /api/v2/conversations/screenmonitors/{conversationId} endpoint. Get screen monitoring conversation
 */
export declare function getConversationsScreenmonitor(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getConversationsScreenmonitorOptions
): Promise<ScreenMonitoringConversation>;

/** Options for {@link getConversationsScreenmonitors}. */
export interface getConversationsScreenmonitorsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsScreenmonitors calls the GET /api/v2/conversations/screenmonitors endpoint. Get active screen monitoring conversations for the logged in user
 */
export declare function getConversationsScreenmonitors(
  client: GenesysPKCEClient,
  options?: getConversationsScreenmonitorsOptions
): Promise<ScreenMonitoringConversationEntityListing>;

/** Options for {@link getConversationsScreenshareParticipantCommunicationWrapup}. */
export interface getConversationsScreenshareParticipantCommunicationWrapupOptions {
  /**
   * Indicates whether or not to fetch provisional wrap-up code.
   * Default: false
   */
  provisional?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsScreenshareParticipantCommunicationWrapup calls the GET /api/v2/conversations/screenshares/{conversationId}/participants/{participantId}/communications/{communicationId}/wrapup endpoint. Get the wrap-up for this conversation communication.
 * 
 * This endpoint is deprecated. Please see the article https://help.genesys.cloud/articles/deprecation-legacy-co-browse-and-screenshare/
 * @deprecated
 */
export declare function getConversationsScreenshareParticipantCommunicationWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  options?: getConversationsScreenshareParticipantCommunicationWrapupOptions
): Promise<AssignedWrapupCode>;

/** Options for {@link getConversationsSettings}. */
export interface getConversationsSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsSettings calls the GET /api/v2/conversations/settings endpoint. Get Settings
 */
export declare function getConversationsSettings(
  client: GenesysPKCEClient,
  options?: getConversationsSettingsOptions
): Promise<Settings>;

/** Options for {@link getConversationsSocialParticipantCommunicationWrapup}. */
export interface getConversationsSocialParticipantCommunicationWrapupOptions {
  /**
   * Indicates whether or not to fetch provisional wrap-up code.
   * Default: false
   */
  provisional?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsSocialParticipantCommunicationWrapup calls the GET /api/v2/conversations/socials/{conversationId}/participants/{participantId}/communications/{communicationId}/wrapup endpoint. Get the wrap-up for this conversation communication.
 */
export declare function getConversationsSocialParticipantCommunicationWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  options?: getConversationsSocialParticipantCommunicationWrapupOptions
): Promise<AssignedWrapupCode>;

/** Options for {@link getConversationsVideoParticipantCommunicationWrapup}. */
export interface getConversationsVideoParticipantCommunicationWrapupOptions {
  /**
   * Indicates whether or not to fetch provisional wrap-up code.
   * Default: false
   */
  provisional?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsVideoParticipantCommunicationWrapup calls the GET /api/v2/conversations/videos/{conversationId}/participants/{participantId}/communications/{communicationId}/wrapup endpoint. Get the wrap-up for this conversation communication.
 */
export declare function getConversationsVideoParticipantCommunicationWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  options?: getConversationsVideoParticipantCommunicationWrapupOptions
): Promise<AssignedWrapupCode>;

/** Options for {@link getConversationsVideosMeeting}. */
export interface getConversationsVideosMeetingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getConversationsVideosMeeting calls the GET /api/v2/conversations/videos/meetings/{meetingId} endpoint. Gets a record for a given meetingId
 */
export declare function getConversationsVideosMeeting(
  client: GenesysPKCEClient,
  meetingId: string,
  options?: getConversationsVideosMeetingOptions
): Promise<MeetingIdRecord>;

/** Options for {@link patchConversationCustomattributes}. */
export interface patchConversationCustomattributesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationCustomattributes calls the PATCH /api/v2/conversations/{conversationId}/customattributes endpoint. Update a single custom attributes record by amending the data with only the provided fields.
 */
export declare function patchConversationCustomattributes(
  client: GenesysPKCEClient,
  conversationId: string,
  body: CustomAttributesPatchRequest,
  options?: patchConversationCustomattributesOptions
): Promise<void>;

/** Options for {@link patchConversationCustomattributesBulk}. */
export interface patchConversationCustomattributesBulkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationCustomattributesBulk calls the PATCH /api/v2/conversations/{conversationId}/customattributes/bulk endpoint. Update a list of custom attributes record by amending the data with only the provided fields.
 */
export declare function patchConversationCustomattributesBulk(
  client: GenesysPKCEClient,
  conversationId: string,
  body: CustomAttributesPatchRequest[],
  options?: patchConversationCustomattributesBulkOptions
): Promise<CustomAttributesBulkUpdateResponseMap>;

/** Options for {@link patchConversationParticipant}. */
export interface patchConversationParticipantOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationParticipant calls the PATCH /api/v2/conversations/{conversationId}/participants/{participantId} endpoint. Update a participant.
 * 
 * Update conversation participant.
 */
export declare function patchConversationParticipant(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: MediaParticipantRequest,
  options?: patchConversationParticipantOptions
): Promise<void>;

/** Options for {@link patchConversationParticipantAttributes}. */
export interface patchConversationParticipantAttributesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationParticipantAttributes calls the PATCH /api/v2/conversations/{conversationId}/participants/{participantId}/attributes endpoint. Update the attributes on a conversation participant.
 */
export declare function patchConversationParticipantAttributes(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: ParticipantAttributes,
  options?: patchConversationParticipantAttributesOptions
): Promise<void>;

/** Options for {@link patchConversationRecordingstate}. */
export interface patchConversationRecordingstateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationRecordingstate calls the PATCH /api/v2/conversations/{conversationId}/recordingstate endpoint. Update a conversation by setting its recording state
 */
export declare function patchConversationRecordingstate(
  client: GenesysPKCEClient,
  conversationId: string,
  body: SetRecordingState,
  options?: patchConversationRecordingstateOptions
): Promise<void>;

/** Options for {@link patchConversationSecureattributes}. */
export interface patchConversationSecureattributesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationSecureattributes calls the PATCH /api/v2/conversations/{conversationId}/secureattributes endpoint. Update the secure attributes on a conversation.
 */
export declare function patchConversationSecureattributes(
  client: GenesysPKCEClient,
  conversationId: string,
  body: ConversationSecureAttributes,
  options?: patchConversationSecureattributesOptions
): Promise<string>;

/** Options for {@link patchConversationSuggestion}. */
export interface patchConversationSuggestionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationSuggestion calls the PATCH /api/v2/conversations/{conversationId}/suggestions/{suggestionId} endpoint. Update a suggestion.
 */
export declare function patchConversationSuggestion(
  client: GenesysPKCEClient,
  conversationId: string,
  suggestionId: string,
  body: SuggestionPatchRequest,
  options?: patchConversationSuggestionOptions
): Promise<Suggestion>;

/** Options for {@link patchConversationSummaryEngagements}. */
export interface patchConversationSummaryEngagementsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationSummaryEngagements calls the PATCH /api/v2/conversations/{conversationId}/summaries/{summaryId}/engagements endpoint. Update agent's engagement for the summary.
 */
export declare function patchConversationSummaryEngagements(
  client: GenesysPKCEClient,
  conversationId: string,
  summaryId: string,
  body: EngagementRequest,
  options?: patchConversationSummaryEngagementsOptions
): Promise<void>;

/** Options for {@link patchConversationSummaryFeedback}. */
export interface patchConversationSummaryFeedbackOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationSummaryFeedback calls the PATCH /api/v2/conversations/{conversationId}/summaries/{summaryId}/feedback endpoint. Update the feedback for the summary.
 */
export declare function patchConversationSummaryFeedback(
  client: GenesysPKCEClient,
  conversationId: string,
  summaryId: string,
  body: FeedbackUpdateRequest,
  options?: patchConversationSummaryFeedbackOptions
): Promise<void>;

/** Options for {@link patchConversationUtilizationlabel}. */
export interface patchConversationUtilizationlabelOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationUtilizationlabel calls the PATCH /api/v2/conversations/{conversationId}/utilizationlabel endpoint. Update the utilization label on a conversation. When there is no value provided, the system default label is applied
 */
export declare function patchConversationUtilizationlabel(
  client: GenesysPKCEClient,
  conversationId: string,
  body: ConversationUtilizationLabelUpdate,
  options?: patchConversationUtilizationlabelOptions
): Promise<string>;

/** Options for {@link patchConversationsAftercallworkConversationIdParticipantCommunication}. */
export interface patchConversationsAftercallworkConversationIdParticipantCommunicationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsAftercallworkConversationIdParticipantCommunication calls the PATCH /api/v2/conversations/aftercallwork/{conversationId}/participants/{participantId}/communications/{communicationId} endpoint. Update after-call work for this conversation communication.
 */
export declare function patchConversationsAftercallworkConversationIdParticipantCommunication(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: AfterCallWorkUpdate,
  options?: patchConversationsAftercallworkConversationIdParticipantCommunicationOptions
): Promise<AfterCallWorkUpdate>;

/** Options for {@link patchConversationsCall}. */
export interface patchConversationsCallOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsCall calls the PATCH /api/v2/conversations/calls/{conversationId} endpoint. Update a conversation by setting its recording state, merging in other conversations to create a conference, or disconnecting all of the participants
 */
export declare function patchConversationsCall(
  client: GenesysPKCEClient,
  conversationId: string,
  body: Conversation,
  options?: patchConversationsCallOptions
): Promise<Conversation>;

/** Options for {@link patchConversationsCallConference}. */
export interface patchConversationsCallConferenceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsCallConference calls the PATCH /api/v2/conversations/calls/{conversationId}/conference endpoint. Update a conversation by merging in other conversations to create a conference
 */
export declare function patchConversationsCallConference(
  client: GenesysPKCEClient,
  conversationId: string,
  body: UpdateConferenceRequest,
  options?: patchConversationsCallConferenceOptions
): Promise<void>;

/** Options for {@link patchConversationsCallParticipant}. */
export interface patchConversationsCallParticipantOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsCallParticipant calls the PATCH /api/v2/conversations/calls/{conversationId}/participants/{participantId} endpoint. Update conversation participant
 */
export declare function patchConversationsCallParticipant(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: MediaParticipantRequest,
  options?: patchConversationsCallParticipantOptions
): Promise<void>;

/** Options for {@link patchConversationsCallParticipantAttributes}. */
export interface patchConversationsCallParticipantAttributesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsCallParticipantAttributes calls the PATCH /api/v2/conversations/calls/{conversationId}/participants/{participantId}/attributes endpoint. Update the attributes on a conversation participant.
 */
export declare function patchConversationsCallParticipantAttributes(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: ParticipantAttributes,
  options?: patchConversationsCallParticipantAttributesOptions
): Promise<ParticipantAttributes>;

/** Options for {@link patchConversationsCallParticipantCommunication}. */
export interface patchConversationsCallParticipantCommunicationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsCallParticipantCommunication calls the PATCH /api/v2/conversations/calls/{conversationId}/participants/{participantId}/communications/{communicationId} endpoint. Update conversation participant's communication by disconnecting it. This endpoint does not update wrapup.
 */
export declare function patchConversationsCallParticipantCommunication(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: MediaParticipantRequest,
  options?: patchConversationsCallParticipantCommunicationOptions
): Promise<Empty>;

/** Options for {@link patchConversationsCallParticipantCommunicationPostflowaction}. */
export interface patchConversationsCallParticipantCommunicationPostflowactionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsCallParticipantCommunicationPostflowaction calls the PATCH /api/v2/conversations/calls/{conversationId}/participants/{participantId}/communications/{communicationId}/postflowaction endpoint. Set mandatory post call actions.  If both values are null or blank error will occur.
 */
export declare function patchConversationsCallParticipantCommunicationPostflowaction(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: MandatoryPostCallActionInput,
  options?: patchConversationsCallParticipantCommunicationPostflowactionOptions
): Promise<void>;

/** Options for {@link patchConversationsCallParticipantConsult}. */
export interface patchConversationsCallParticipantConsultOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsCallParticipantConsult calls the PATCH /api/v2/conversations/calls/{conversationId}/participants/{participantId}/consult endpoint. Change who can speak
 */
export declare function patchConversationsCallParticipantConsult(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: ConsultTransferUpdate,
  options?: patchConversationsCallParticipantConsultOptions
): Promise<ConsultTransferResponse>;

/** Options for {@link patchConversationsCallParticipantUserUserId}. */
export interface patchConversationsCallParticipantUserUserIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsCallParticipantUserUserId calls the PATCH /api/v2/conversations/calls/{conversationId}/participants/{participantId}/user/{userId} endpoint. Update conversation participant on behalf of a user
 */
export declare function patchConversationsCallParticipantUserUserId(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  userId: string,
  body: MediaParticipantRequest,
  options?: patchConversationsCallParticipantUserUserIdOptions
): Promise<void>;

/** Options for {@link patchConversationsCallback}. */
export interface patchConversationsCallbackOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsCallback calls the PATCH /api/v2/conversations/callbacks/{conversationId} endpoint. Update a conversation by disconnecting all of the participants
 */
export declare function patchConversationsCallback(
  client: GenesysPKCEClient,
  conversationId: string,
  body: Conversation,
  options?: patchConversationsCallbackOptions
): Promise<Conversation>;

/** Options for {@link patchConversationsCallbackParticipant}. */
export interface patchConversationsCallbackParticipantOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsCallbackParticipant calls the PATCH /api/v2/conversations/callbacks/{conversationId}/participants/{participantId} endpoint. Update conversation participant
 */
export declare function patchConversationsCallbackParticipant(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: MediaParticipantRequest,
  options?: patchConversationsCallbackParticipantOptions
): Promise<void>;

/** Options for {@link patchConversationsCallbackParticipantAttributes}. */
export interface patchConversationsCallbackParticipantAttributesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsCallbackParticipantAttributes calls the PATCH /api/v2/conversations/callbacks/{conversationId}/participants/{participantId}/attributes endpoint. Update the attributes on a conversation participant.
 */
export declare function patchConversationsCallbackParticipantAttributes(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: ParticipantAttributes,
  options?: patchConversationsCallbackParticipantAttributesOptions
): Promise<ParticipantAttributes>;

/** Options for {@link patchConversationsCallbackParticipantCommunication}. */
export interface patchConversationsCallbackParticipantCommunicationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsCallbackParticipantCommunication calls the PATCH /api/v2/conversations/callbacks/{conversationId}/participants/{participantId}/communications/{communicationId} endpoint. Update conversation participant's communication by disconnecting it.
 */
export declare function patchConversationsCallbackParticipantCommunication(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: MediaParticipantRequest,
  options?: patchConversationsCallbackParticipantCommunicationOptions
): Promise<Empty>;

/** Options for {@link patchConversationsCallbacks}. */
export interface patchConversationsCallbacksOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsCallbacks calls the PATCH /api/v2/conversations/callbacks endpoint. Update a scheduled callback
 */
export declare function patchConversationsCallbacks(
  client: GenesysPKCEClient,
  body: PatchCallbackRequest,
  options?: patchConversationsCallbacksOptions
): Promise<PatchCallbackResponse>;

/** Options for {@link patchConversationsCobrowsesession}. */
export interface patchConversationsCobrowsesessionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsCobrowsesession calls the PATCH /api/v2/conversations/cobrowsesessions/{conversationId} endpoint. Update a conversation by disconnecting all of the participants
 * 
 * This endpoint is deprecated. Please see the article https://help.genesys.cloud/articles/deprecation-legacy-co-browse-and-screenshare/
 * @deprecated
 */
export declare function patchConversationsCobrowsesession(
  client: GenesysPKCEClient,
  conversationId: string,
  body: Conversation,
  options?: patchConversationsCobrowsesessionOptions
): Promise<Conversation>;

/** Options for {@link patchConversationsCobrowsesessionParticipant}. */
export interface patchConversationsCobrowsesessionParticipantOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsCobrowsesessionParticipant calls the PATCH /api/v2/conversations/cobrowsesessions/{conversationId}/participants/{participantId} endpoint. Update conversation participant
 * 
 * This endpoint is deprecated. Please see the article https://help.genesys.cloud/articles/deprecation-legacy-co-browse-and-screenshare/
 * @deprecated
 */
export declare function patchConversationsCobrowsesessionParticipant(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: MediaParticipantRequest,
  options?: patchConversationsCobrowsesessionParticipantOptions
): Promise<void>;

/** Options for {@link patchConversationsCobrowsesessionParticipantAttributes}. */
export interface patchConversationsCobrowsesessionParticipantAttributesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsCobrowsesessionParticipantAttributes calls the PATCH /api/v2/conversations/cobrowsesessions/{conversationId}/participants/{participantId}/attributes endpoint. Update the attributes on a conversation participant.
 * 
 * This endpoint is deprecated. Please see the article https://help.genesys.cloud/articles/deprecation-legacy-co-browse-and-screenshare/
 * @deprecated
 */
export declare function patchConversationsCobrowsesessionParticipantAttributes(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: ParticipantAttributes,
  options?: patchConversationsCobrowsesessionParticipantAttributesOptions
): Promise<ParticipantAttributes>;

/** Options for {@link patchConversationsCobrowsesessionParticipantCommunication}. */
export interface patchConversationsCobrowsesessionParticipantCommunicationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsCobrowsesessionParticipantCommunication calls the PATCH /api/v2/conversations/cobrowsesessions/{conversationId}/participants/{participantId}/communications/{communicationId} endpoint. Update conversation participant's communication by disconnecting it.
 * 
 * This endpoint is deprecated. Please see the article https://help.genesys.cloud/articles/deprecation-legacy-co-browse-and-screenshare/
 * @deprecated
 */
export declare function patchConversationsCobrowsesessionParticipantCommunication(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: MediaParticipantRequest,
  options?: patchConversationsCobrowsesessionParticipantCommunicationOptions
): Promise<Empty>;

/** Options for {@link patchConversationsEmail}. */
export interface patchConversationsEmailOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsEmail calls the PATCH /api/v2/conversations/emails/{conversationId} endpoint. Update a conversation by disconnecting all of the participants
 */
export declare function patchConversationsEmail(
  client: GenesysPKCEClient,
  conversationId: string,
  body: Conversation,
  options?: patchConversationsEmailOptions
): Promise<Conversation>;

/** Options for {@link patchConversationsEmailDraft}. */
export interface patchConversationsEmailDraftOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsEmailDraft calls the PATCH /api/v2/conversations/emails/{conversationId}/draft endpoint. Update email draft headers or include message history
 * 
 * Update email draft recipients (To, CC, BCC), subject, or custom override headers and include message history in the draft. Supports both user context and non-user context (OAuth client credentials). With user context: all operations are supported and the user must be an active participant on the conversation. Without user context: historyIncluded cannot be used.
 */
export declare function patchConversationsEmailDraft(
  client: GenesysPKCEClient,
  conversationId: string,
  body: PatchDraftRequest,
  options?: patchConversationsEmailDraftOptions
): Promise<EmailMessage>;

/** Options for {@link patchConversationsEmailMessagesDraft}. */
export interface patchConversationsEmailMessagesDraftOptions {
  /**
   * autoFill
   */
  autoFill?: boolean;
  /**
   * discard
   */
  discard?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsEmailMessagesDraft calls the PATCH /api/v2/conversations/emails/{conversationId}/messages/draft endpoint. Reset conversation draft to its initial state and/or auto-fill draft content
 */
export declare function patchConversationsEmailMessagesDraft(
  client: GenesysPKCEClient,
  conversationId: string,
  body: DraftManipulationRequest,
  options?: patchConversationsEmailMessagesDraftOptions
): Promise<EmailMessage>;

/** Options for {@link patchConversationsEmailParticipant}. */
export interface patchConversationsEmailParticipantOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsEmailParticipant calls the PATCH /api/v2/conversations/emails/{conversationId}/participants/{participantId} endpoint. Update conversation participant
 */
export declare function patchConversationsEmailParticipant(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: MediaParticipantRequest,
  options?: patchConversationsEmailParticipantOptions
): Promise<void>;

/** Options for {@link patchConversationsEmailParticipantAttributes}. */
export interface patchConversationsEmailParticipantAttributesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsEmailParticipantAttributes calls the PATCH /api/v2/conversations/emails/{conversationId}/participants/{participantId}/attributes endpoint. Update the attributes on a conversation participant.
 */
export declare function patchConversationsEmailParticipantAttributes(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: ParticipantAttributes,
  options?: patchConversationsEmailParticipantAttributesOptions
): Promise<ParticipantAttributes>;

/** Options for {@link patchConversationsEmailParticipantCommunication}. */
export interface patchConversationsEmailParticipantCommunicationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsEmailParticipantCommunication calls the PATCH /api/v2/conversations/emails/{conversationId}/participants/{participantId}/communications/{communicationId} endpoint. Update conversation participant's communication by disconnecting it. This endpoint does not update wrapup.
 */
export declare function patchConversationsEmailParticipantCommunication(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: MediaParticipantRequest,
  options?: patchConversationsEmailParticipantCommunicationOptions
): Promise<Empty>;

/** Options for {@link patchConversationsEmailParticipantParkingstate}. */
export interface patchConversationsEmailParticipantParkingstateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsEmailParticipantParkingstate calls the PATCH /api/v2/conversations/emails/{conversationId}/participants/{participantId}/parkingstate endpoint. Update conversation by setting its parking state
 */
export declare function patchConversationsEmailParticipantParkingstate(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: ParkingStateRequest,
  options?: patchConversationsEmailParticipantParkingstateOptions
): Promise<void>;

/** Options for {@link patchConversationsMessage}. */
export interface patchConversationsMessageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsMessage calls the PATCH /api/v2/conversations/messages/{conversationId} endpoint. Update a conversation by disconnecting all of the participants
 */
export declare function patchConversationsMessage(
  client: GenesysPKCEClient,
  conversationId: string,
  body: Conversation,
  options?: patchConversationsMessageOptions
): Promise<Conversation>;

/** Options for {@link patchConversationsMessageParticipant}. */
export interface patchConversationsMessageParticipantOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsMessageParticipant calls the PATCH /api/v2/conversations/messages/{conversationId}/participants/{participantId} endpoint. Update conversation participant
 */
export declare function patchConversationsMessageParticipant(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: MediaParticipantRequest,
  options?: patchConversationsMessageParticipantOptions
): Promise<void>;

/** Options for {@link patchConversationsMessageParticipantAttributes}. */
export interface patchConversationsMessageParticipantAttributesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsMessageParticipantAttributes calls the PATCH /api/v2/conversations/messages/{conversationId}/participants/{participantId}/attributes endpoint. Update the attributes on a conversation participant.
 */
export declare function patchConversationsMessageParticipantAttributes(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: ParticipantAttributes,
  options?: patchConversationsMessageParticipantAttributesOptions
): Promise<ParticipantAttributes>;

/** Options for {@link patchConversationsMessageParticipantCommunication}. */
export interface patchConversationsMessageParticipantCommunicationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsMessageParticipantCommunication calls the PATCH /api/v2/conversations/messages/{conversationId}/participants/{participantId}/communications/{communicationId} endpoint. Update conversation participant's communication by disconnecting it. This endpoint does not update wrapup.
 */
export declare function patchConversationsMessageParticipantCommunication(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: MediaParticipantRequest,
  options?: patchConversationsMessageParticipantCommunicationOptions
): Promise<Empty>;

/** Options for {@link patchConversationsMessageParticipantParkingstate}. */
export interface patchConversationsMessageParticipantParkingstateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsMessageParticipantParkingstate calls the PATCH /api/v2/conversations/messages/{conversationId}/participants/{participantId}/parkingstate endpoint. Update conversation by setting its parking state
 */
export declare function patchConversationsMessageParticipantParkingstate(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: ParkingStateRequest,
  options?: patchConversationsMessageParticipantParkingstateOptions
): Promise<void>;

/** Options for {@link patchConversationsMessagingIntegrationsAppleIntegrationId}. */
export interface patchConversationsMessagingIntegrationsAppleIntegrationIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsMessagingIntegrationsAppleIntegrationId calls the PATCH /api/v2/conversations/messaging/integrations/apple/{integrationId} endpoint. Update an Apple messaging integration
 */
export declare function patchConversationsMessagingIntegrationsAppleIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  body: AppleIntegrationUpdateRequest,
  options?: patchConversationsMessagingIntegrationsAppleIntegrationIdOptions
): Promise<AppleIntegration>;

/** Options for {@link patchConversationsMessagingIntegrationsFacebookIntegrationId}. */
export interface patchConversationsMessagingIntegrationsFacebookIntegrationIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsMessagingIntegrationsFacebookIntegrationId calls the PATCH /api/v2/conversations/messaging/integrations/facebook/{integrationId} endpoint. Update Facebook messaging integration
 */
export declare function patchConversationsMessagingIntegrationsFacebookIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  body: FacebookIntegrationUpdateRequest,
  options?: patchConversationsMessagingIntegrationsFacebookIntegrationIdOptions
): Promise<FacebookIntegration>;

/** Options for {@link patchConversationsMessagingIntegrationsInstagramIntegrationId}. */
export interface patchConversationsMessagingIntegrationsInstagramIntegrationIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsMessagingIntegrationsInstagramIntegrationId calls the PATCH /api/v2/conversations/messaging/integrations/instagram/{integrationId} endpoint. Update Instagram messaging integration
 */
export declare function patchConversationsMessagingIntegrationsInstagramIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  body: InstagramIntegrationUpdateRequest,
  options?: patchConversationsMessagingIntegrationsInstagramIntegrationIdOptions
): Promise<InstagramIntegration>;

/** Options for {@link patchConversationsMessagingIntegrationsOpenIntegrationId}. */
export interface patchConversationsMessagingIntegrationsOpenIntegrationIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsMessagingIntegrationsOpenIntegrationId calls the PATCH /api/v2/conversations/messaging/integrations/open/{integrationId} endpoint. Update an Open messaging integration
 * 
 * See https://developer.genesys.cloud/api/digital/openmessaging/ for more information.
 */
export declare function patchConversationsMessagingIntegrationsOpenIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  body: OpenIntegrationUpdateRequest,
  options?: patchConversationsMessagingIntegrationsOpenIntegrationIdOptions
): Promise<OpenIntegration>;

/** Options for {@link patchConversationsMessagingIntegrationsTwitterIntegrationId}. */
export interface patchConversationsMessagingIntegrationsTwitterIntegrationIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsMessagingIntegrationsTwitterIntegrationId calls the PATCH /api/v2/conversations/messaging/integrations/twitter/{integrationId} endpoint. Update a Twitter messaging integration
 */
export declare function patchConversationsMessagingIntegrationsTwitterIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  body: TwitterIntegrationUpdateRequest,
  options?: patchConversationsMessagingIntegrationsTwitterIntegrationIdOptions
): Promise<TwitterIntegration>;

/** Options for {@link patchConversationsMessagingIntegrationsWhatsappEmbeddedsignupIntegrationId}. */
export interface patchConversationsMessagingIntegrationsWhatsappEmbeddedsignupIntegrationIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsMessagingIntegrationsWhatsappEmbeddedsignupIntegrationId calls the PATCH /api/v2/conversations/messaging/integrations/whatsapp/embeddedsignup/{integrationId} endpoint. Activate a WhatsApp messaging integration created using the WhatsApp embedded signup flow
 * 
 * Supply the two-step verification PIN. Embedded Signup v2: phoneNumber (E.164 from availablePhoneNumbers) and pin. Embedded Signup v4: pin and name are required; the name replaces the temporary name the backend assigned at creation with the desired integration name. Poll GET until status is Active.
 */
export declare function patchConversationsMessagingIntegrationsWhatsappEmbeddedsignupIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  body: WhatsAppEmbeddedSignupIntegrationActivationRequest,
  options?: patchConversationsMessagingIntegrationsWhatsappEmbeddedsignupIntegrationIdOptions
): Promise<WhatsAppIntegration>;

/** Options for {@link patchConversationsMessagingIntegrationsWhatsappIntegrationId}. */
export interface patchConversationsMessagingIntegrationsWhatsappIntegrationIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsMessagingIntegrationsWhatsappIntegrationId calls the PATCH /api/v2/conversations/messaging/integrations/whatsapp/{integrationId} endpoint. Update a WhatsApp messaging integration
 */
export declare function patchConversationsMessagingIntegrationsWhatsappIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  body: WhatsAppIntegrationUpdateRequest,
  options?: patchConversationsMessagingIntegrationsWhatsappIntegrationIdOptions
): Promise<WhatsAppIntegration>;

/** Options for {@link patchConversationsMessagingSetting}. */
export interface patchConversationsMessagingSettingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsMessagingSetting calls the PATCH /api/v2/conversations/messaging/settings/{messageSettingId} endpoint. Update a messaging setting
 */
export declare function patchConversationsMessagingSetting(
  client: GenesysPKCEClient,
  messageSettingId: string,
  body: MessagingSettingPatchRequest,
  options?: patchConversationsMessagingSettingOptions
): Promise<MessagingSetting>;

/** Options for {@link patchConversationsMessagingSupportedcontentSupportedContentId}. */
export interface patchConversationsMessagingSupportedcontentSupportedContentIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsMessagingSupportedcontentSupportedContentId calls the PATCH /api/v2/conversations/messaging/supportedcontent/{supportedContentId} endpoint. Update a supported content profile
 */
export declare function patchConversationsMessagingSupportedcontentSupportedContentId(
  client: GenesysPKCEClient,
  supportedContentId: string,
  body: SupportedContent,
  options?: patchConversationsMessagingSupportedcontentSupportedContentIdOptions
): Promise<SupportedContent>;

/** Options for {@link patchConversationsSettings}. */
export interface patchConversationsSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchConversationsSettings calls the PATCH /api/v2/conversations/settings endpoint. Update Settings
 */
export declare function patchConversationsSettings(
  client: GenesysPKCEClient,
  body: Settings,
  options?: patchConversationsSettingsOptions
): Promise<void>;

/** Options for {@link postConversationAssign}. */
export interface postConversationAssignOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationAssign calls the POST /api/v2/conversations/{conversationId}/assign endpoint. Attempts to manually assign a specified conversation to a specified user.  Ignores bullseye ring, PAR score, skills, and languages.
 */
export declare function postConversationAssign(
  client: GenesysPKCEClient,
  conversationId: string,
  body: ConversationUser,
  options?: postConversationAssignOptions
): Promise<string>;

/** Options for {@link postConversationBarge}. */
export interface postConversationBargeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationBarge calls the POST /api/v2/conversations/{conversationId}/barge endpoint. Barge a conversation creating a barged in conference of connected participants.
 */
export declare function postConversationBarge(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: postConversationBargeOptions
): Promise<void>;

/** Options for {@link postConversationCobrowse}. */
export interface postConversationCobrowseOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationCobrowse calls the POST /api/v2/conversations/{conversationId}/cobrowse endpoint. Creates a cobrowse session. Requires "conversation:cobrowse:add" (for web messaging) or "conversation:cobrowsevoice:add" permission.
 */
export declare function postConversationCobrowse(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: postConversationCobrowseOptions
): Promise<CobrowseWebMessagingSession>;

/** Options for {@link postConversationCommunicationAgentchecklist}. */
export interface postConversationCommunicationAgentchecklistOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationCommunicationAgentchecklist calls the POST /api/v2/conversations/{conversationId}/communications/{communicationId}/agentchecklists/{agentChecklistId} endpoint. Agent Checklist activation API
 */
export declare function postConversationCommunicationAgentchecklist(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  agentChecklistId: string,
  body: ChecklistActivationPayload,
  options?: postConversationCommunicationAgentchecklistOptions
): Promise<AgentChecklistResponse>;

/** Options for {@link postConversationCommunicationAgentchecklistAgentaction}. */
export interface postConversationCommunicationAgentchecklistAgentactionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationCommunicationAgentchecklistAgentaction calls the POST /api/v2/conversations/{conversationId}/communications/{communicationId}/agentchecklists/{agentChecklistId}/agentaction endpoint. API invoked to capture an agent action.
 */
export declare function postConversationCommunicationAgentchecklistAgentaction(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  agentChecklistId: string,
  body: AgentActionPayload,
  options?: postConversationCommunicationAgentchecklistAgentactionOptions
): Promise<AgentChecklistResponse>;

/** Options for {@link postConversationCommunicationAgentchecklistJobs}. */
export interface postConversationCommunicationAgentchecklistJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationCommunicationAgentchecklistJobs calls the POST /api/v2/conversations/{conversationId}/communications/{communicationId}/agentchecklists/{agentChecklistId}/jobs endpoint. Create inference job
 */
export declare function postConversationCommunicationAgentchecklistJobs(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  agentChecklistId: string,
  body: ChecklistInferenceJobPayload,
  options?: postConversationCommunicationAgentchecklistJobsOptions
): Promise<ChecklistInferenceJobCreationResponse>;

/** Options for {@link postConversationCommunicationAgentchecklistsFinalize}. */
export interface postConversationCommunicationAgentchecklistsFinalizeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationCommunicationAgentchecklistsFinalize calls the POST /api/v2/conversations/{conversationId}/communications/{communicationId}/agentchecklists/finalize endpoint. API invoked to finalize agent checklist evaluation.
 */
export declare function postConversationCommunicationAgentchecklistsFinalize(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  body: ChecklistFinalizePayload,
  options?: postConversationCommunicationAgentchecklistsFinalizeOptions
): Promise<AgentChecklistResponseList>;

/** Options for {@link postConversationCommunicationInternalmessages}. */
export interface postConversationCommunicationInternalmessagesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationCommunicationInternalmessages calls the POST /api/v2/conversations/{conversationId}/communications/{communicationId}/internalmessages endpoint. Send internal message
 * 
 * Send a new internal message for an existing communication.
 */
export declare function postConversationCommunicationInternalmessages(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  body: InternalMessageRequest,
  options?: postConversationCommunicationInternalmessagesOptions
): Promise<InternalMessageData>;

/** Options for {@link postConversationDisconnect}. */
export interface postConversationDisconnectOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationDisconnect calls the POST /api/v2/conversations/{conversationId}/disconnect endpoint. Performs a full conversation teardown. Issues disconnect requests for any connected media. Applies a system wrap-up code to any participants that are pending wrap-up. This is not intended to be the normal way of ending interactions but is available in the event of problems with the application to allow a resynchronization of state across all components. It is recommended that users submit a support case if they are relying on this endpoint systematically as there is likely something that needs investigation.
 */
export declare function postConversationDisconnect(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: postConversationDisconnectOptions
): Promise<string>;

/** Options for {@link postConversationParticipantCallbacks}. */
export interface postConversationParticipantCallbacksOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationParticipantCallbacks calls the POST /api/v2/conversations/{conversationId}/participants/{participantId}/callbacks endpoint. Create a new callback for the specified participant on the conversation.
 */
export declare function postConversationParticipantCallbacks(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: CreateCallbackOnConversationCommand,
  options?: postConversationParticipantCallbacksOptions
): Promise<void>;

/** Options for {@link postConversationParticipantDigits}. */
export interface postConversationParticipantDigitsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationParticipantDigits calls the POST /api/v2/conversations/{conversationId}/participants/{participantId}/digits endpoint. Sends DTMF to the participant
 */
export declare function postConversationParticipantDigits(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: Digits,
  options?: postConversationParticipantDigitsOptions
): Promise<void>;

/** Options for {@link postConversationParticipantInternalmessagesUsersCommunications}. */
export interface postConversationParticipantInternalmessagesUsersCommunicationsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationParticipantInternalmessagesUsersCommunications calls the POST /api/v2/conversations/{conversationId}/participants/{participantId}/internalmessages/users/communications endpoint. Setup internal message communication with user
 * 
 * The target user of the digital consultation must have the `conversation:internalMessaging:accept` permission.
 */
export declare function postConversationParticipantInternalmessagesUsersCommunications(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: MessagingConferWithUserRequest,
  options?: postConversationParticipantInternalmessagesUsersCommunicationsOptions
): Promise<MessagingConferResponse>;

/** Options for {@link postConversationParticipantReplace}. */
export interface postConversationParticipantReplaceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationParticipantReplace calls the POST /api/v2/conversations/{conversationId}/participants/{participantId}/replace endpoint. Replace this participant (Deprecated)
 * 
 * This endpoint is deprecated. Use one of the following endpoints instead: /transfer, /replace/agent, /replace/queue, or /replace/contact/external.
 * @deprecated
 */
export declare function postConversationParticipantReplace(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: TransferRequest,
  options?: postConversationParticipantReplaceOptions
): Promise<void>;

/** Options for {@link postConversationParticipantReplaceAgent}. */
export interface postConversationParticipantReplaceAgentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationParticipantReplaceAgent calls the POST /api/v2/conversations/{conversationId}/participants/{participantId}/replace/agent endpoint. Replace this participant with the specified agent
 */
export declare function postConversationParticipantReplaceAgent(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: TransferToAgentRequest,
  options?: postConversationParticipantReplaceAgentOptions
): Promise<void>;

/** Options for {@link postConversationParticipantReplaceContactExternal}. */
export interface postConversationParticipantReplaceContactExternalOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationParticipantReplaceContactExternal calls the POST /api/v2/conversations/{conversationId}/participants/{participantId}/replace/contact/external endpoint. Replace this participant with the an external contact
 */
export declare function postConversationParticipantReplaceContactExternal(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: TransferToExternalContactRequest,
  options?: postConversationParticipantReplaceContactExternalOptions
): Promise<void>;

/** Options for {@link postConversationParticipantReplaceExternal}. */
export interface postConversationParticipantReplaceExternalOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationParticipantReplaceExternal calls the POST /api/v2/conversations/{conversationId}/participants/{participantId}/replace/external endpoint. Replace this participant with the an external contact (Deprecated)
 * 
 * This endpoint is deprecated. Use /replace/contact/external endpoint instead.
 * @deprecated
 */
export declare function postConversationParticipantReplaceExternal(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: TransferToExternalRequest,
  options?: postConversationParticipantReplaceExternalOptions
): Promise<void>;

/** Options for {@link postConversationParticipantReplaceQueue}. */
export interface postConversationParticipantReplaceQueueOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationParticipantReplaceQueue calls the POST /api/v2/conversations/{conversationId}/participants/{participantId}/replace/queue endpoint. Replace this participant with the specified queue
 */
export declare function postConversationParticipantReplaceQueue(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: TransferToQueueRequest,
  options?: postConversationParticipantReplaceQueueOptions
): Promise<void>;

/** Options for {@link postConversationParticipantSecureivrsessions}. */
export interface postConversationParticipantSecureivrsessionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationParticipantSecureivrsessions calls the POST /api/v2/conversations/{conversationId}/participants/{participantId}/secureivrsessions endpoint. Create secure IVR session. Only a participant in the conversation can invoke a secure IVR.
 */
export declare function postConversationParticipantSecureivrsessions(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: CreateSecureSession,
  options?: postConversationParticipantSecureivrsessionsOptions
): Promise<SecureSession>;

/** Options for {@link postConversationParticipantTransfer}. */
export interface postConversationParticipantTransferOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationParticipantTransfer calls the POST /api/v2/conversations/{conversationId}/participants/{participantId}/transfer endpoint. Replace this participant by another one using the address of the destination.
 */
export declare function postConversationParticipantTransfer(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: TransferToAddressRequest,
  options?: postConversationParticipantTransferOptions
): Promise<void>;

/** Options for {@link postConversationSuggestionEngagement}. */
export interface postConversationSuggestionEngagementOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationSuggestionEngagement calls the POST /api/v2/conversations/{conversationId}/suggestions/{suggestionId}/engagement endpoint. Save an engagement on the suggestion.
 */
export declare function postConversationSuggestionEngagement(
  client: GenesysPKCEClient,
  conversationId: string,
  suggestionId: string,
  body: SuggestionEngagement,
  options?: postConversationSuggestionEngagementOptions
): Promise<SuggestionEngagement>;

/** Options for {@link postConversationSuggestionsFeedback}. */
export interface postConversationSuggestionsFeedbackOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationSuggestionsFeedback calls the POST /api/v2/conversations/{conversationId}/suggestions/feedback endpoint. Suggestion feedback.
 * 
 * Google Agent Assist offering within Genesys will no longer be supported
 * @deprecated
 */
export declare function postConversationSuggestionsFeedback(
  client: GenesysPKCEClient,
  conversationId: string,
  body: Feedback,
  options?: postConversationSuggestionsFeedbackOptions
): Promise<void>;

/** Options for {@link postConversationSummaryFeedback}. */
export interface postConversationSummaryFeedbackOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationSummaryFeedback calls the POST /api/v2/conversations/{conversationId}/summaries/{summaryId}/feedback endpoint. Submit feedback for the summary.
 */
export declare function postConversationSummaryFeedback(
  client: GenesysPKCEClient,
  conversationId: string,
  summaryId: string,
  body: FeedbackAddRequest,
  options?: postConversationSummaryFeedbackOptions
): Promise<void>;

/** Options for {@link postConversationsCall}. */
export interface postConversationsCallOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsCall calls the POST /api/v2/conversations/calls/{conversationId} endpoint. Place a new call as part of a callback conversation.
 */
export declare function postConversationsCall(
  client: GenesysPKCEClient,
  conversationId: string,
  body: CallCommand,
  options?: postConversationsCallOptions
): Promise<Conversation>;

/** Options for {@link postConversationsCallParticipantBarge}. */
export interface postConversationsCallParticipantBargeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsCallParticipantBarge calls the POST /api/v2/conversations/calls/{conversationId}/participants/{participantId}/barge endpoint. Barge a given participant's call creating a barged in conference of connected participants.
 */
export declare function postConversationsCallParticipantBarge(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: postConversationsCallParticipantBargeOptions
): Promise<void>;

/** Options for {@link postConversationsCallParticipantCoach}. */
export interface postConversationsCallParticipantCoachOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsCallParticipantCoach calls the POST /api/v2/conversations/calls/{conversationId}/participants/{participantId}/coach endpoint. Listen in on the conversation from the point of view of a given participant while speaking to just the given participant.
 */
export declare function postConversationsCallParticipantCoach(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: postConversationsCallParticipantCoachOptions
): Promise<void>;

/** Options for {@link postConversationsCallParticipantCommunicationSummaries}. */
export interface postConversationsCallParticipantCommunicationSummariesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsCallParticipantCommunicationSummaries calls the POST /api/v2/conversations/calls/{conversationId}/participants/{participantId}/communications/{communicationId}/summaries endpoint. Request an on-demand summary for a call communication.
 */
export declare function postConversationsCallParticipantCommunicationSummaries(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: OnDemandConversationSummaryRequest,
  options?: postConversationsCallParticipantCommunicationSummariesOptions
): Promise<OnDemandSummaryAcceptedResponse>;

/** Options for {@link postConversationsCallParticipantCommunicationWrapup}. */
export interface postConversationsCallParticipantCommunicationWrapupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsCallParticipantCommunicationWrapup calls the POST /api/v2/conversations/calls/{conversationId}/participants/{participantId}/communications/{communicationId}/wrapup endpoint. Apply wrap-up for this conversation communication
 */
export declare function postConversationsCallParticipantCommunicationWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: WrapupInput,
  options?: postConversationsCallParticipantCommunicationWrapupOptions
): Promise<void>;

/** Options for {@link postConversationsCallParticipantConsult}. */
export interface postConversationsCallParticipantConsultOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsCallParticipantConsult calls the POST /api/v2/conversations/calls/{conversationId}/participants/{participantId}/consult endpoint. Initiate and update consult transfer (Deprecated)
 * 
 * This endpoint is deprecated. Use one of the following endpoints instead: /voice/consult, /consult/agent, /consult/queue, or /consult/contact/external.
 * @deprecated
 */
export declare function postConversationsCallParticipantConsult(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: ConsultTransfer,
  options?: postConversationsCallParticipantConsultOptions
): Promise<ConsultTransferResponse>;

/** Options for {@link postConversationsCallParticipantConsultAgent}. */
export interface postConversationsCallParticipantConsultAgentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsCallParticipantConsultAgent calls the POST /api/v2/conversations/calls/{conversationId}/participants/{participantId}/consult/agent endpoint. Initiate a consult transfer to an agent
 */
export declare function postConversationsCallParticipantConsultAgent(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: ConsultTransferToAgent,
  options?: postConversationsCallParticipantConsultAgentOptions
): Promise<ConsultTransferResponse>;

/** Options for {@link postConversationsCallParticipantConsultContactExternal}. */
export interface postConversationsCallParticipantConsultContactExternalOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsCallParticipantConsultContactExternal calls the POST /api/v2/conversations/calls/{conversationId}/participants/{participantId}/consult/contact/external endpoint. Initiate a consult transfer to an external contact
 */
export declare function postConversationsCallParticipantConsultContactExternal(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: ConsultTransferToExternalContact,
  options?: postConversationsCallParticipantConsultContactExternalOptions
): Promise<ConsultTransferResponse>;

/** Options for {@link postConversationsCallParticipantConsultExternal}. */
export interface postConversationsCallParticipantConsultExternalOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsCallParticipantConsultExternal calls the POST /api/v2/conversations/calls/{conversationId}/participants/{participantId}/consult/external endpoint. Initiate a consult transfer to an external contact (Deprecated)
 * 
 * This endpoint is deprecated. Use /consult/contact/external endpoints instead.
 * @deprecated
 */
export declare function postConversationsCallParticipantConsultExternal(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: ConsultTransferToExternal,
  options?: postConversationsCallParticipantConsultExternalOptions
): Promise<ConsultTransferResponse>;

/** Options for {@link postConversationsCallParticipantConsultQueue}. */
export interface postConversationsCallParticipantConsultQueueOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsCallParticipantConsultQueue calls the POST /api/v2/conversations/calls/{conversationId}/participants/{participantId}/consult/queue endpoint. Initiate a consult transfer to a queue
 */
export declare function postConversationsCallParticipantConsultQueue(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: ConsultTransferToQueue,
  options?: postConversationsCallParticipantConsultQueueOptions
): Promise<ConsultTransferResponse>;

/** Options for {@link postConversationsCallParticipantMonitor}. */
export interface postConversationsCallParticipantMonitorOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsCallParticipantMonitor calls the POST /api/v2/conversations/calls/{conversationId}/participants/{participantId}/monitor endpoint. Listen in on the conversation from the point of view of a given participant.
 */
export declare function postConversationsCallParticipantMonitor(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: postConversationsCallParticipantMonitorOptions
): Promise<void>;

/** Options for {@link postConversationsCallParticipantReplace}. */
export interface postConversationsCallParticipantReplaceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsCallParticipantReplace calls the POST /api/v2/conversations/calls/{conversationId}/participants/{participantId}/replace endpoint. Replace this participant with the specified user and/or address
 */
export declare function postConversationsCallParticipantReplace(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: TransferRequest,
  options?: postConversationsCallParticipantReplaceOptions
): Promise<void>;

/** Options for {@link postConversationsCallParticipantSnippetRecord}. */
export interface postConversationsCallParticipantSnippetRecordOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsCallParticipantSnippetRecord calls the POST /api/v2/conversations/calls/{conversationId}/participants/{participantId}/snippet/record endpoint. Start/stop the snippet recording for a participant
 */
export declare function postConversationsCallParticipantSnippetRecord(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: SnippetRecordingRequest,
  options?: postConversationsCallParticipantSnippetRecordOptions
): Promise<string>;

/** Options for {@link postConversationsCallParticipantVoiceConsult}. */
export interface postConversationsCallParticipantVoiceConsultOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsCallParticipantVoiceConsult calls the POST /api/v2/conversations/calls/{conversationId}/participants/{participantId}/voice/consult endpoint. Initiate voice consult transfer
 */
export declare function postConversationsCallParticipantVoiceConsult(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: ConsultTransferToAddress,
  options?: postConversationsCallParticipantVoiceConsultOptions
): Promise<ConsultTransferResponse>;

/** Options for {@link postConversationsCallParticipants}. */
export interface postConversationsCallParticipantsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsCallParticipants calls the POST /api/v2/conversations/calls/{conversationId}/participants endpoint. Add participants to a conversation
 */
export declare function postConversationsCallParticipants(
  client: GenesysPKCEClient,
  conversationId: string,
  body: Conversation,
  options?: postConversationsCallParticipantsOptions
): Promise<Conversation>;

/** Options for {@link postConversationsCallParticipantsUserUserId}. */
export interface postConversationsCallParticipantsUserUserIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsCallParticipantsUserUserId calls the POST /api/v2/conversations/calls/{conversationId}/participants/user/{userId} endpoint. Add participants to a conversation on behalf of a user
 */
export declare function postConversationsCallParticipantsUserUserId(
  client: GenesysPKCEClient,
  conversationId: string,
  userId: string,
  body: Conversation,
  options?: postConversationsCallParticipantsUserUserIdOptions
): Promise<Conversation>;

/** Options for {@link postConversationsCallbackParticipantCommunicationWrapup}. */
export interface postConversationsCallbackParticipantCommunicationWrapupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsCallbackParticipantCommunicationWrapup calls the POST /api/v2/conversations/callbacks/{conversationId}/participants/{participantId}/communications/{communicationId}/wrapup endpoint. Apply wrap-up for this conversation communication
 */
export declare function postConversationsCallbackParticipantCommunicationWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: WrapupInput,
  options?: postConversationsCallbackParticipantCommunicationWrapupOptions
): Promise<void>;

/** Options for {@link postConversationsCallbackParticipantReplace}. */
export interface postConversationsCallbackParticipantReplaceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsCallbackParticipantReplace calls the POST /api/v2/conversations/callbacks/{conversationId}/participants/{participantId}/replace endpoint. Replace this participant with the specified user and/or address
 */
export declare function postConversationsCallbackParticipantReplace(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: TransferRequest,
  options?: postConversationsCallbackParticipantReplaceOptions
): Promise<void>;

/** Options for {@link postConversationsCallbacks}. */
export interface postConversationsCallbacksOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsCallbacks calls the POST /api/v2/conversations/callbacks endpoint. Create a Callback
 */
export declare function postConversationsCallbacks(
  client: GenesysPKCEClient,
  body: CreateCallbackCommand,
  options?: postConversationsCallbacksOptions
): Promise<CreateCallbackResponse>;

/** Options for {@link postConversationsCallbacksBulkDisconnect}. */
export interface postConversationsCallbacksBulkDisconnectOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsCallbacksBulkDisconnect calls the POST /api/v2/conversations/callbacks/bulk/disconnect endpoint. Disconnect multiple scheduled callbacks
 */
export declare function postConversationsCallbacksBulkDisconnect(
  client: GenesysPKCEClient,
  body: BulkCallbackDisconnectRequest,
  options?: postConversationsCallbacksBulkDisconnectOptions
): Promise<void>;

/** Options for {@link postConversationsCallbacksBulkUpdate}. */
export interface postConversationsCallbacksBulkUpdateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsCallbacksBulkUpdate calls the POST /api/v2/conversations/callbacks/bulk/update endpoint. Update multiple scheduled callbacks
 */
export declare function postConversationsCallbacksBulkUpdate(
  client: GenesysPKCEClient,
  body: BulkCallbackPatchRequest,
  options?: postConversationsCallbacksBulkUpdateOptions
): Promise<BulkCallbackPatchResponse>;

/** Options for {@link postConversationsCalls}. */
export interface postConversationsCallsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsCalls calls the POST /api/v2/conversations/calls endpoint. Create a call conversation
 */
export declare function postConversationsCalls(
  client: GenesysPKCEClient,
  body: CreateCallRequest,
  options?: postConversationsCallsOptions
): Promise<CreateCallResponse>;

/** Options for {@link postConversationsCallsUserUserId}. */
export interface postConversationsCallsUserUserIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsCallsUserUserId calls the POST /api/v2/conversations/calls/user/{userId} endpoint. Create a call conversation on behalf of a user
 */
export declare function postConversationsCallsUserUserId(
  client: GenesysPKCEClient,
  userId: string,
  body: CreateCallRequest,
  options?: postConversationsCallsUserUserIdOptions
): Promise<CreateCallResponse>;

/** Options for {@link postConversationsCobrowsesessionParticipantCommunicationWrapup}. */
export interface postConversationsCobrowsesessionParticipantCommunicationWrapupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsCobrowsesessionParticipantCommunicationWrapup calls the POST /api/v2/conversations/cobrowsesessions/{conversationId}/participants/{participantId}/communications/{communicationId}/wrapup endpoint. Apply wrap-up for this conversation communication
 * 
 * This endpoint is deprecated. Please see the article https://help.genesys.cloud/articles/deprecation-legacy-co-browse-and-screenshare/
 * @deprecated
 */
export declare function postConversationsCobrowsesessionParticipantCommunicationWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: WrapupInput,
  options?: postConversationsCobrowsesessionParticipantCommunicationWrapupOptions
): Promise<void>;

/** Options for {@link postConversationsCobrowsesessionParticipantReplace}. */
export interface postConversationsCobrowsesessionParticipantReplaceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsCobrowsesessionParticipantReplace calls the POST /api/v2/conversations/cobrowsesessions/{conversationId}/participants/{participantId}/replace endpoint. Replace this participant with the specified user and/or address
 * 
 * This endpoint is deprecated. Please see the article https://help.genesys.cloud/articles/deprecation-legacy-co-browse-and-screenshare/
 * @deprecated
 */
export declare function postConversationsCobrowsesessionParticipantReplace(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: TransferRequest,
  options?: postConversationsCobrowsesessionParticipantReplaceOptions
): Promise<void>;

/** Options for {@link postConversationsCustomattributesSchemas}. */
export interface postConversationsCustomattributesSchemasOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsCustomattributesSchemas calls the POST /api/v2/conversations/customattributes/schemas endpoint. Create a schema
 */
export declare function postConversationsCustomattributesSchemas(
  client: GenesysPKCEClient,
  body: ConversationJsonSchemaRequest,
  options?: postConversationsCustomattributesSchemasOptions
): Promise<ConversationDataSchema>;

/** Options for {@link postConversationsCustomattributesSearch}. */
export interface postConversationsCustomattributesSearchOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsCustomattributesSearch calls the POST /api/v2/conversations/customattributes/search endpoint. Search resources.
 */
export declare function postConversationsCustomattributesSearch(
  client: GenesysPKCEClient,
  body: ConversationCustomAttributesSearchRequest,
  options?: postConversationsCustomattributesSearchOptions
): Promise<JsonSearchResponse>;

/** Options for {@link postConversationsEmailDraft}. */
export interface postConversationsEmailDraftOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsEmailDraft calls the POST /api/v2/conversations/emails/{conversationId}/draft endpoint. Create and initialize an email draft
 */
export declare function postConversationsEmailDraft(
  client: GenesysPKCEClient,
  conversationId: string,
  body: CreateDraftRequest,
  options?: postConversationsEmailDraftOptions
): Promise<EmailMessage>;

/** Options for {@link postConversationsEmailInboundmessages}. */
export interface postConversationsEmailInboundmessagesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsEmailInboundmessages calls the POST /api/v2/conversations/emails/{conversationId}/inboundmessages endpoint. Send an email to an external conversation. An external conversation is one where the provider is not PureCloud based. This endpoint allows the sender of the external email to reply or send a new message to the existing conversation. The new message will be treated as part of the existing conversation and chained to it.
 */
export declare function postConversationsEmailInboundmessages(
  client: GenesysPKCEClient,
  conversationId: string,
  body: InboundMessageRequest,
  options?: postConversationsEmailInboundmessagesOptions
): Promise<EmailConversation>;

/** Options for {@link postConversationsEmailMessages}. */
export interface postConversationsEmailMessagesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsEmailMessages calls the POST /api/v2/conversations/emails/{conversationId}/messages endpoint. Send an email reply
 */
export declare function postConversationsEmailMessages(
  client: GenesysPKCEClient,
  conversationId: string,
  body: EmailMessage,
  options?: postConversationsEmailMessagesOptions
): Promise<EmailMessageReply>;

/** Options for {@link postConversationsEmailMessagesDraftAttachmentsCopy}. */
export interface postConversationsEmailMessagesDraftAttachmentsCopyOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsEmailMessagesDraftAttachmentsCopy calls the POST /api/v2/conversations/emails/{conversationId}/messages/draft/attachments/copy endpoint. Copy attachments from an email message to the current draft.
 */
export declare function postConversationsEmailMessagesDraftAttachmentsCopy(
  client: GenesysPKCEClient,
  conversationId: string,
  body: CopyAttachmentsRequest,
  options?: postConversationsEmailMessagesDraftAttachmentsCopyOptions
): Promise<EmailMessage>;

/** Options for {@link postConversationsEmailMessagesDraftAttachmentsUploads}. */
export interface postConversationsEmailMessagesDraftAttachmentsUploadsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsEmailMessagesDraftAttachmentsUploads calls the POST /api/v2/conversations/emails/{conversationId}/messages/draft/attachments/uploads endpoint. Create a URL to upload a message attachment file
 * 
 * See https://developer.genesys.cloud/analyticsdatamanagement/uploads/upload-email-attachment-files for example usage.
 */
export declare function postConversationsEmailMessagesDraftAttachmentsUploads(
  client: GenesysPKCEClient,
  conversationId: string,
  body: UploadAttachmentRequest,
  options?: postConversationsEmailMessagesDraftAttachmentsUploadsOptions
): Promise<UploadAttachmentResponse>;

/** Options for {@link postConversationsEmailParticipantCommunicationWrapup}. */
export interface postConversationsEmailParticipantCommunicationWrapupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsEmailParticipantCommunicationWrapup calls the POST /api/v2/conversations/emails/{conversationId}/participants/{participantId}/communications/{communicationId}/wrapup endpoint. Apply wrap-up for this conversation communication
 */
export declare function postConversationsEmailParticipantCommunicationWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: WrapupInput,
  options?: postConversationsEmailParticipantCommunicationWrapupOptions
): Promise<void>;

/** Options for {@link postConversationsEmailParticipantReplace}. */
export interface postConversationsEmailParticipantReplaceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsEmailParticipantReplace calls the POST /api/v2/conversations/emails/{conversationId}/participants/{participantId}/replace endpoint. Replace this participant with the specified user and/or address
 */
export declare function postConversationsEmailParticipantReplace(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: TransferRequest,
  options?: postConversationsEmailParticipantReplaceOptions
): Promise<void>;

/** Options for {@link postConversationsEmailReconnect}. */
export interface postConversationsEmailReconnectOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsEmailReconnect calls the POST /api/v2/conversations/emails/{conversationId}/reconnect endpoint. Reconnect the user to the most recently disconnected customer on a fully disconnected email conversation
 * 
 * This request is not valid when using the Client Credentials OAuth grant.
 */
export declare function postConversationsEmailReconnect(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: postConversationsEmailReconnectOptions
): Promise<void>;

/** Options for {@link postConversationsEmailSummaries}. */
export interface postConversationsEmailSummariesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsEmailSummaries calls the POST /api/v2/conversations/emails/{conversationId}/summaries endpoint. Request an on-demand summary for an email conversation.
 */
export declare function postConversationsEmailSummaries(
  client: GenesysPKCEClient,
  conversationId: string,
  body: OnDemandConversationSummaryRequest,
  options?: postConversationsEmailSummariesOptions
): Promise<OnDemandEmailSummaryAcceptedResponse>;

/** Options for {@link postConversationsEmails}. */
export interface postConversationsEmailsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsEmails calls the POST /api/v2/conversations/emails endpoint. Create an email conversation
 * 
 * If the direction of the request is INBOUND, this will create an external conversation with a third party provider. If the direction of the the request is OUTBOUND, this will create a conversation to send outbound emails on behalf of a queue.
 */
export declare function postConversationsEmails(
  client: GenesysPKCEClient,
  body: CreateEmailRequest,
  options?: postConversationsEmailsOptions
): Promise<EmailConversation>;

/** Options for {@link postConversationsEmailsAgentless}. */
export interface postConversationsEmailsAgentlessOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsEmailsAgentless calls the POST /api/v2/conversations/emails/agentless endpoint. Create an email conversation, per API
 */
export declare function postConversationsEmailsAgentless(
  client: GenesysPKCEClient,
  body: AgentlessEmailSendRequestDto,
  options?: postConversationsEmailsAgentlessOptions
): Promise<AgentlessEmailSendResponseDto>;

/** Options for {@link postConversationsFaxes}. */
export interface postConversationsFaxesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsFaxes calls the POST /api/v2/conversations/faxes endpoint. Create Fax Conversation
 */
export declare function postConversationsFaxes(
  client: GenesysPKCEClient,
  body: FaxSendRequest,
  options?: postConversationsFaxesOptions
): Promise<FaxSendResponse>;

/** Options for {@link postConversationsKeyconfigurations}. */
export interface postConversationsKeyconfigurationsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsKeyconfigurations calls the POST /api/v2/conversations/keyconfigurations endpoint. Setup configurations for encryption key creation
 */
export declare function postConversationsKeyconfigurations(
  client: GenesysPKCEClient,
  body: ConversationEncryptionConfiguration,
  options?: postConversationsKeyconfigurationsOptions
): Promise<ConversationEncryptionConfiguration>;

/** Options for {@link postConversationsKeyconfigurationsValidate}. */
export interface postConversationsKeyconfigurationsValidateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsKeyconfigurationsValidate calls the POST /api/v2/conversations/keyconfigurations/validate endpoint. Validate encryption key configurations without saving it
 */
export declare function postConversationsKeyconfigurationsValidate(
  client: GenesysPKCEClient,
  body: ConversationEncryptionConfiguration,
  options?: postConversationsKeyconfigurationsValidateOptions
): Promise<ConversationEncryptionConfiguration>;

/** Options for {@link postConversationsMessageCommunicationMessages}. */
export interface postConversationsMessageCommunicationMessagesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsMessageCommunicationMessages calls the POST /api/v2/conversations/messages/{conversationId}/communications/{communicationId}/messages endpoint. Send message on existing conversation/communication. Only one message body field can be accepted, per request. Example: 1 textBody, 1 mediaId, or 1 messageTemplate.
 */
export declare function postConversationsMessageCommunicationMessages(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  body: AdditionalMessage,
  options?: postConversationsMessageCommunicationMessagesOptions
): Promise<MessageData>;

/** Options for {@link postConversationsMessageCommunicationMessagesMediaUploads}. */
export interface postConversationsMessageCommunicationMessagesMediaUploadsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsMessageCommunicationMessagesMediaUploads calls the POST /api/v2/conversations/messages/{conversationId}/communications/{communicationId}/messages/media/uploads endpoint. Create a URL to upload a message media file
 * 
 * See https://developer.genesys.cloud/commdigital/digital/messagemediaupload/ for example usage.
 */
export declare function postConversationsMessageCommunicationMessagesMediaUploads(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  body: UploadMediaRequest,
  options?: postConversationsMessageCommunicationMessagesMediaUploadsOptions
): Promise<MessageMediaUploadData>;

/** Options for {@link postConversationsMessageCommunicationSocialmediaMessages}. */
export interface postConversationsMessageCommunicationSocialmediaMessagesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsMessageCommunicationSocialmediaMessages calls the POST /api/v2/conversations/messages/{conversationId}/communications/{communicationId}/socialmedia/messages endpoint. Send a social media message on existing conversation/communication.
 */
export declare function postConversationsMessageCommunicationSocialmediaMessages(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  body: AdditionalSocialMediaMessage,
  options?: postConversationsMessageCommunicationSocialmediaMessagesOptions
): Promise<SocialMediaMessageData>;

/** Options for {@link postConversationsMessageCommunicationTyping}. */
export interface postConversationsMessageCommunicationTypingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsMessageCommunicationTyping calls the POST /api/v2/conversations/messages/{conversationId}/communications/{communicationId}/typing endpoint. Send message typing event for existing conversation/communication.
 */
export declare function postConversationsMessageCommunicationTyping(
  client: GenesysPKCEClient,
  conversationId: string,
  communicationId: string,
  body: MessageTypingEventRequest,
  options?: postConversationsMessageCommunicationTypingOptions
): Promise<void>;

/** Options for {@link postConversationsMessageInboundOpenEvent}. */
export interface postConversationsMessageInboundOpenEventOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsMessageInboundOpenEvent calls the POST /api/v2/conversations/messages/{integrationId}/inbound/open/event endpoint. Send an inbound Open Event Message
 * 
 * Send an inbound event message to an Open Messaging integration. In order to call this endpoint you will need OAuth token generated using OAuth client credentials authorized with at least messaging scope. This will either generate a new Conversation, or be a part of an existing conversation. See https://developer.genesys.cloud/api/digital/openmessaging/ for example usage.
 */
export declare function postConversationsMessageInboundOpenEvent(
  client: GenesysPKCEClient,
  integrationId: string,
  body: OpenInboundNormalizedEvent,
  options?: postConversationsMessageInboundOpenEventOptions
): Promise<OpenEventNormalizedMessage>;

/** Options for {@link postConversationsMessageInboundOpenMessage}. */
export interface postConversationsMessageInboundOpenMessageOptions {
  /**
   * Indicates whether or not to prefetch conversationId
   * Default: false
   */
  prefetchConversationId?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsMessageInboundOpenMessage calls the POST /api/v2/conversations/messages/{integrationId}/inbound/open/message endpoint. Send inbound Open Message
 * 
 * Send an inbound message to an Open Messaging integration. In order to call this endpoint you will need OAuth token generated using OAuth client credentials authorized with at least messaging scope. This will either generate a new Conversation, or be a part of an existing conversation. See https://developer.genesys.cloud/api/digital/openmessaging/ for example usage.
 */
export declare function postConversationsMessageInboundOpenMessage(
  client: GenesysPKCEClient,
  integrationId: string,
  body: OpenInboundNormalizedMessage,
  options?: postConversationsMessageInboundOpenMessageOptions
): Promise<OpenMessageNormalizedMessage>;

/** Options for {@link postConversationsMessageInboundOpenReceipt}. */
export interface postConversationsMessageInboundOpenReceiptOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsMessageInboundOpenReceipt calls the POST /api/v2/conversations/messages/{integrationId}/inbound/open/receipt endpoint. Send an inbound Open Receipt Message
 * 
 * Send an inbound open Receipt to an Open Messaging integration. In order to call this endpoint you will need OAuth token generated using OAuth client credentials authorized with at least messaging scope. This will either generate a new Conversation, or be a part of an existing conversation. See https://developer.genesys.cloud/api/digital/openmessaging/ for example usage.
 */
export declare function postConversationsMessageInboundOpenReceipt(
  client: GenesysPKCEClient,
  integrationId: string,
  body: OpenInboundNormalizedReceipt,
  options?: postConversationsMessageInboundOpenReceiptOptions
): Promise<OpenReceiptNormalizedMessage>;

/** Options for {@link postConversationsMessageInboundOpenStructuredResponse}. */
export interface postConversationsMessageInboundOpenStructuredResponseOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsMessageInboundOpenStructuredResponse calls the POST /api/v2/conversations/messages/{integrationId}/inbound/open/structured/response endpoint. Send inbound Open Response
 * 
 * Send an inbound response for a structured message to an Open Messaging integration. In order to call this endpoint you will need OAuth token generated using OAuth client credentials authorized with at least messaging scope. This will be a part of an existing conversation. See https://developer.genesys.cloud/api/digital/openmessaging/ for example usage.
 */
export declare function postConversationsMessageInboundOpenStructuredResponse(
  client: GenesysPKCEClient,
  integrationId: string,
  body: OpenInboundStructuredResponseMessage,
  options?: postConversationsMessageInboundOpenStructuredResponseOptions
): Promise<OpenStructuredResponseNormalizedMessage>;

/** Options for {@link postConversationsMessageMessagesBulk}. */
export interface postConversationsMessageMessagesBulkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsMessageMessagesBulk calls the POST /api/v2/conversations/messages/{conversationId}/messages/bulk endpoint. Get messages in batch
 * 
 * The path parameter [conversationId] should contain the conversationId of the conversation being filtered. The body should contain the messageId(s) of messages being requested. For example: ["a3069a33b-bbb1-4703-9d68-061d9e9db96e", "55bc6be3-078c-4a49-a4e6-1e05776ed7e8"]. The max messages you can request in the body is 1,000. Best practice is to limit to only the messages you need in each request, rather than request large batches by default.
 */
export declare function postConversationsMessageMessagesBulk(
  client: GenesysPKCEClient,
  conversationId: string,
  body: string[],
  options?: postConversationsMessageMessagesBulkOptions
): Promise<TextMessageListing>;

/** Options for {@link postConversationsMessageParticipantCommunicationSummaries}. */
export interface postConversationsMessageParticipantCommunicationSummariesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsMessageParticipantCommunicationSummaries calls the POST /api/v2/conversations/messages/{conversationId}/participants/{participantId}/communications/{communicationId}/summaries endpoint. Request an on-demand summary for a message communication.
 */
export declare function postConversationsMessageParticipantCommunicationSummaries(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: OnDemandConversationSummaryRequest,
  options?: postConversationsMessageParticipantCommunicationSummariesOptions
): Promise<OnDemandSummaryAcceptedResponse>;

/** Options for {@link postConversationsMessageParticipantCommunicationWrapup}. */
export interface postConversationsMessageParticipantCommunicationWrapupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsMessageParticipantCommunicationWrapup calls the POST /api/v2/conversations/messages/{conversationId}/participants/{participantId}/communications/{communicationId}/wrapup endpoint. Apply wrap-up for this conversation communication
 */
export declare function postConversationsMessageParticipantCommunicationWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: WrapupInput,
  options?: postConversationsMessageParticipantCommunicationWrapupOptions
): Promise<void>;

/** Options for {@link postConversationsMessageParticipantMonitor}. */
export interface postConversationsMessageParticipantMonitorOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsMessageParticipantMonitor calls the POST /api/v2/conversations/messages/{conversationId}/participants/{participantId}/monitor endpoint. Listen in on the conversation from the point of view of a given participant.
 */
export declare function postConversationsMessageParticipantMonitor(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: postConversationsMessageParticipantMonitorOptions
): Promise<void>;

/** Options for {@link postConversationsMessageParticipantReplace}. */
export interface postConversationsMessageParticipantReplaceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsMessageParticipantReplace calls the POST /api/v2/conversations/messages/{conversationId}/participants/{participantId}/replace endpoint. Replace this participant with the specified user and/or address
 */
export declare function postConversationsMessageParticipantReplace(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  body: TransferRequest,
  options?: postConversationsMessageParticipantReplaceOptions
): Promise<void>;

/** Options for {@link postConversationsMessageParticipantTakeover}. */
export interface postConversationsMessageParticipantTakeoverOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsMessageParticipantTakeover calls the POST /api/v2/conversations/messages/{conversationId}/participants/{participantId}/takeover endpoint. The User performing this action will takeover the conversation from the participant specified.
 * 
 * This operation allows a user performing the action to take over a conversation from the participant specified. The user must be monitoring the participant and must have the necessary permissions to perform the takeover action.
 */
export declare function postConversationsMessageParticipantTakeover(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: postConversationsMessageParticipantTakeoverOptions
): Promise<void>;

/** Options for {@link postConversationsMessages}. */
export interface postConversationsMessagesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsMessages calls the POST /api/v2/conversations/messages endpoint. Create an outbound messaging conversation.
 * 
 * If there is an existing conversation between the remote address and the address associated with the queue specified in createOutboundRequest then the result of this request depends on the state of that conversation and the useExistingConversation field of createOutboundRequest. If the existing conversation is in alerting or connected state, then the request will fail. If the existing conversation is disconnected but still within the conversation window then the request will fail unless useExistingConversation is set to true.
 */
export declare function postConversationsMessages(
  client: GenesysPKCEClient,
  body: CreateOutboundMessagingConversationRequest,
  options?: postConversationsMessagesOptions
): Promise<CreateOutboundMessagingConversationResponse>;

/** Options for {@link postConversationsMessagesAgentless}. */
export interface postConversationsMessagesAgentlessOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsMessagesAgentless calls the POST /api/v2/conversations/messages/agentless endpoint. Send an agentless outbound message
 * 
 * Send an agentless (api participant) outbound message using a client credential grant. In order to call this endpoint you will need OAuth token generated using OAuth client credentials authorized with at least messaging scope. If there is already a connected conversation between the 'fromAddress' and recipient specified, the 'useExistingActiveConversation' param can be used to barge in to the ongoing conversation.
 */
export declare function postConversationsMessagesAgentless(
  client: GenesysPKCEClient,
  body: SendAgentlessOutboundMessageRequest,
  options?: postConversationsMessagesAgentlessOptions
): Promise<SendAgentlessOutboundMessageResponse>;

/** Options for {@link postConversationsMessagesInboundOpen}. */
export interface postConversationsMessagesInboundOpenOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsMessagesInboundOpen calls the POST /api/v2/conversations/messages/inbound/open endpoint. Send an inbound Open Message
 * 
 * [This API is deprecated. Instead, use 1. POST /api/v2/conversations/messages/{integrationId}/inbound/open/event, if you want to send an inbound Open Event Message 2. POST /api/v2/conversations/messages/{integrationId}/inbound/open/message, if you want to send an inbound Open Message 3. POST /api/v2/conversations/messages/{integrationId}/inbound/open/receipt, to send an inbound Open Receipt Message]  In order to call this endpoint you will need OAuth token generated using OAuth client credentials authorized with at least messaging scope. This will either generate a new Conversation, or be a part of an existing conversation. See https://developer.genesys.cloud/api/digital/openmessaging/ for example usage.
 * @deprecated
 */
export declare function postConversationsMessagesInboundOpen(
  client: GenesysPKCEClient,
  body: OpenNormalizedMessage,
  options?: postConversationsMessagesInboundOpenOptions
): Promise<OpenNormalizedMessage>;

/** Options for {@link postConversationsMessagingIntegrationsApple}. */
export interface postConversationsMessagingIntegrationsAppleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsMessagingIntegrationsApple calls the POST /api/v2/conversations/messaging/integrations/apple endpoint. Create Apple Integration
 */
export declare function postConversationsMessagingIntegrationsApple(
  client: GenesysPKCEClient,
  body: AppleIntegrationRequest,
  options?: postConversationsMessagingIntegrationsAppleOptions
): Promise<AppleIntegration>;

/** Options for {@link postConversationsMessagingIntegrationsFacebook}. */
export interface postConversationsMessagingIntegrationsFacebookOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsMessagingIntegrationsFacebook calls the POST /api/v2/conversations/messaging/integrations/facebook endpoint. Create a Facebook Integration
 */
export declare function postConversationsMessagingIntegrationsFacebook(
  client: GenesysPKCEClient,
  body: FacebookIntegrationRequest,
  options?: postConversationsMessagingIntegrationsFacebookOptions
): Promise<FacebookIntegration>;

/** Options for {@link postConversationsMessagingIntegrationsInstagram}. */
export interface postConversationsMessagingIntegrationsInstagramOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsMessagingIntegrationsInstagram calls the POST /api/v2/conversations/messaging/integrations/instagram endpoint. Create Instagram Integration
 */
export declare function postConversationsMessagingIntegrationsInstagram(
  client: GenesysPKCEClient,
  body: InstagramIntegrationRequest,
  options?: postConversationsMessagingIntegrationsInstagramOptions
): Promise<InstagramIntegration>;

/** Options for {@link postConversationsMessagingIntegrationsOpen}. */
export interface postConversationsMessagingIntegrationsOpenOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsMessagingIntegrationsOpen calls the POST /api/v2/conversations/messaging/integrations/open endpoint. Create an Open messaging integration
 * 
 * See https://developer.genesys.cloud/api/digital/openmessaging/ for more information.
 */
export declare function postConversationsMessagingIntegrationsOpen(
  client: GenesysPKCEClient,
  body: OpenIntegrationRequest,
  options?: postConversationsMessagingIntegrationsOpenOptions
): Promise<OpenIntegration>;

/** Options for {@link postConversationsMessagingIntegrationsTwitter}. */
export interface postConversationsMessagingIntegrationsTwitterOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsMessagingIntegrationsTwitter calls the POST /api/v2/conversations/messaging/integrations/twitter endpoint. Create Twitter Integration
 */
export declare function postConversationsMessagingIntegrationsTwitter(
  client: GenesysPKCEClient,
  body: TwitterIntegrationRequest,
  options?: postConversationsMessagingIntegrationsTwitterOptions
): Promise<TwitterIntegration>;

/** Options for {@link postConversationsMessagingIntegrationsWhatsapp}. */
export interface postConversationsMessagingIntegrationsWhatsappOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsMessagingIntegrationsWhatsapp calls the POST /api/v2/conversations/messaging/integrations/whatsapp endpoint. [This API is deprecated. Use POST /api/v2/conversations/messaging/integrations/whatsapp/embeddedsignup instead] Create a WhatsApp Integration
 * 
 * [This API is deprecated. Use POST /api/v2/conversations/messaging/integrations/whatsapp/embeddedsignup instead] You must be approved by WhatsApp to use this feature. Your approved e164-formatted phone number and valid WhatsApp certificate for your number are required. Your WhatsApp certificate must have valid base64 encoding. Please paste carefully and do not add any leading or trailing spaces. Do not alter any characters. An integration must be activated within 7 days of certificate generation. If you cannot complete the addition and activation of the number within 7 days, please obtain a new certificate before creating the integration. Integrations created with an invalid number or certificate may immediately incur additional integration fees. Please carefully enter your number and certificate as described.
 * @deprecated
 */
export declare function postConversationsMessagingIntegrationsWhatsapp(
  client: GenesysPKCEClient,
  body: WhatsAppIntegrationRequest,
  options?: postConversationsMessagingIntegrationsWhatsappOptions
): Promise<WhatsAppIntegration>;

/** Options for {@link postConversationsMessagingIntegrationsWhatsappEmbeddedsignup}. */
export interface postConversationsMessagingIntegrationsWhatsappEmbeddedsignupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsMessagingIntegrationsWhatsappEmbeddedsignup calls the POST /api/v2/conversations/messaging/integrations/whatsapp/embeddedsignup endpoint. Create a WhatsApp Integration using the WhatsApp embedded signup flow
 * 
 * Use the access token (Embedded Signup v2) or the OAuth code and session_info IDs (Embedded Signup v4) from the embedded signup flow. Creation is asynchronous; poll GET until createStatus is Completed. Embedded Signup v2: name is required; select an E.164 number from availablePhoneNumbers and pass it to PATCH. Embedded Signup v4: name is optional; activate with pin only.
 */
export declare function postConversationsMessagingIntegrationsWhatsappEmbeddedsignup(
  client: GenesysPKCEClient,
  body: WhatsAppEmbeddedSignupIntegrationRequest,
  options?: postConversationsMessagingIntegrationsWhatsappEmbeddedsignupOptions
): Promise<WhatsAppIntegration>;

/** Options for {@link postConversationsMessagingSettings}. */
export interface postConversationsMessagingSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsMessagingSettings calls the POST /api/v2/conversations/messaging/settings endpoint. Create a messaging setting
 */
export declare function postConversationsMessagingSettings(
  client: GenesysPKCEClient,
  body: MessagingSettingRequest,
  options?: postConversationsMessagingSettingsOptions
): Promise<MessagingSetting>;

/** Options for {@link postConversationsMessagingSupportedcontent}. */
export interface postConversationsMessagingSupportedcontentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsMessagingSupportedcontent calls the POST /api/v2/conversations/messaging/supportedcontent endpoint. Create a Supported Content profile
 */
export declare function postConversationsMessagingSupportedcontent(
  client: GenesysPKCEClient,
  body: SupportedContent,
  options?: postConversationsMessagingSupportedcontentOptions
): Promise<SupportedContent>;

/** Options for {@link postConversationsParticipantsAttributesSearch}. */
export interface postConversationsParticipantsAttributesSearchOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsParticipantsAttributesSearch calls the POST /api/v2/conversations/participants/attributes/search endpoint. Search conversations
 */
export declare function postConversationsParticipantsAttributesSearch(
  client: GenesysPKCEClient,
  body: ConversationParticipantSearchRequest,
  options?: postConversationsParticipantsAttributesSearchOptions
): Promise<JsonCursorSearchResponse>;

/** Options for {@link postConversationsScreenshareParticipantCommunicationWrapup}. */
export interface postConversationsScreenshareParticipantCommunicationWrapupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsScreenshareParticipantCommunicationWrapup calls the POST /api/v2/conversations/screenshares/{conversationId}/participants/{participantId}/communications/{communicationId}/wrapup endpoint. Apply wrap-up for this conversation communication
 * 
 * This endpoint is deprecated. Please see the article https://help.genesys.cloud/articles/deprecation-legacy-co-browse-and-screenshare/
 * @deprecated
 */
export declare function postConversationsScreenshareParticipantCommunicationWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: WrapupInput,
  options?: postConversationsScreenshareParticipantCommunicationWrapupOptions
): Promise<void>;

/** Options for {@link postConversationsSocialParticipantCommunicationWrapup}. */
export interface postConversationsSocialParticipantCommunicationWrapupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsSocialParticipantCommunicationWrapup calls the POST /api/v2/conversations/socials/{conversationId}/participants/{participantId}/communications/{communicationId}/wrapup endpoint. Apply wrap-up for this conversation communication
 */
export declare function postConversationsSocialParticipantCommunicationWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: WrapupInput,
  options?: postConversationsSocialParticipantCommunicationWrapupOptions
): Promise<void>;

/** Options for {@link postConversationsVideoParticipantCommunicationWrapup}. */
export interface postConversationsVideoParticipantCommunicationWrapupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsVideoParticipantCommunicationWrapup calls the POST /api/v2/conversations/videos/{conversationId}/participants/{participantId}/communications/{communicationId}/wrapup endpoint. Apply wrap-up for this conversation communication
 */
export declare function postConversationsVideoParticipantCommunicationWrapup(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: WrapupInput,
  options?: postConversationsVideoParticipantCommunicationWrapupOptions
): Promise<void>;

/** Options for {@link postConversationsVideosMeetings}. */
export interface postConversationsVideosMeetingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postConversationsVideosMeetings calls the POST /api/v2/conversations/videos/meetings endpoint. Generate a meetingId for a given conferenceId
 */
export declare function postConversationsVideosMeetings(
  client: GenesysPKCEClient,
  body: GenerateMeetingIdRequest,
  options?: postConversationsVideosMeetingsOptions
): Promise<MeetingIdRecord>;

/** Options for {@link putConversationAccessattributes}. */
export interface putConversationAccessattributesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putConversationAccessattributes calls the PUT /api/v2/conversations/{conversationId}/accessattributes endpoint. Set the access attributes on a conversation.
 */
export declare function putConversationAccessattributes(
  client: GenesysPKCEClient,
  conversationId: string,
  body: ConversationAccessAttributesUpdate,
  options?: putConversationAccessattributesOptions
): Promise<string>;

/** Options for {@link putConversationCustomattributes}. */
export interface putConversationCustomattributesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putConversationCustomattributes calls the PUT /api/v2/conversations/{conversationId}/customattributes endpoint. Create or update a single custom attributes record. Updating replaces all data with the provided fields.
 */
export declare function putConversationCustomattributes(
  client: GenesysPKCEClient,
  conversationId: string,
  body: CustomAttributesUpdateRequest,
  options?: putConversationCustomattributesOptions
): Promise<CustomAttributesIdResponse>;

/** Options for {@link putConversationCustomattributesBulk}. */
export interface putConversationCustomattributesBulkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putConversationCustomattributesBulk calls the PUT /api/v2/conversations/{conversationId}/customattributes/bulk endpoint. Create or update a list of custom attributes records. Updating replaces all data with the provided fields.
 */
export declare function putConversationCustomattributesBulk(
  client: GenesysPKCEClient,
  conversationId: string,
  body: CustomAttributesUpdateRequest[],
  options?: putConversationCustomattributesBulkOptions
): Promise<CustomAttributesBulkUpdateResponseMap>;

/** Options for {@link putConversationParticipantFlaggedreason}. */
export interface putConversationParticipantFlaggedreasonOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putConversationParticipantFlaggedreason calls the PUT /api/v2/conversations/{conversationId}/participants/{participantId}/flaggedreason endpoint. Set flagged reason on conversation participant to indicate bad conversation quality.
 */
export declare function putConversationParticipantFlaggedreason(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  options?: putConversationParticipantFlaggedreasonOptions
): Promise<void>;

/** Options for {@link putConversationSecureattributes}. */
export interface putConversationSecureattributesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putConversationSecureattributes calls the PUT /api/v2/conversations/{conversationId}/secureattributes endpoint. Set the secure attributes on a conversation.
 */
export declare function putConversationSecureattributes(
  client: GenesysPKCEClient,
  conversationId: string,
  body: ConversationSecureAttributes,
  options?: putConversationSecureattributesOptions
): Promise<string>;

/** Options for {@link putConversationTags}. */
export interface putConversationTagsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putConversationTags calls the PUT /api/v2/conversations/{conversationId}/tags endpoint. Update the tags on a conversation.
 */
export declare function putConversationTags(
  client: GenesysPKCEClient,
  conversationId: string,
  body: ConversationTagsUpdate,
  options?: putConversationTagsOptions
): Promise<string>;

/** Options for {@link putConversationsCallParticipantCommunicationUuidata}. */
export interface putConversationsCallParticipantCommunicationUuidataOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putConversationsCallParticipantCommunicationUuidata calls the PUT /api/v2/conversations/calls/{conversationId}/participants/{participantId}/communications/{communicationId}/uuidata endpoint. Set uuiData to be sent on future commands.
 */
export declare function putConversationsCallParticipantCommunicationUuidata(
  client: GenesysPKCEClient,
  conversationId: string,
  participantId: string,
  communicationId: string,
  body: SetUuiDataRequest,
  options?: putConversationsCallParticipantCommunicationUuidataOptions
): Promise<Empty>;

/** Options for {@link putConversationsCallRecordingstate}. */
export interface putConversationsCallRecordingstateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putConversationsCallRecordingstate calls the PUT /api/v2/conversations/calls/{conversationId}/recordingstate endpoint. Update a conversation by setting its recording state
 */
export declare function putConversationsCallRecordingstate(
  client: GenesysPKCEClient,
  conversationId: string,
  body: SetRecordingState,
  options?: putConversationsCallRecordingstateOptions
): Promise<string>;

/** Options for {@link putConversationsCallbackRecordingstate}. */
export interface putConversationsCallbackRecordingstateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putConversationsCallbackRecordingstate calls the PUT /api/v2/conversations/callbacks/{conversationId}/recordingstate endpoint. Update a conversation by setting its recording state
 */
export declare function putConversationsCallbackRecordingstate(
  client: GenesysPKCEClient,
  conversationId: string,
  body: SetRecordingState,
  options?: putConversationsCallbackRecordingstateOptions
): Promise<string>;

/** Options for {@link putConversationsCobrowsesessionRecordingstate}. */
export interface putConversationsCobrowsesessionRecordingstateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putConversationsCobrowsesessionRecordingstate calls the PUT /api/v2/conversations/cobrowsesessions/{conversationId}/recordingstate endpoint. Update a conversation by setting its recording state
 * 
 * This endpoint is deprecated. Please see the article https://help.genesys.cloud/articles/deprecation-legacy-co-browse-and-screenshare/
 * @deprecated
 */
export declare function putConversationsCobrowsesessionRecordingstate(
  client: GenesysPKCEClient,
  conversationId: string,
  body: SetRecordingState,
  options?: putConversationsCobrowsesessionRecordingstateOptions
): Promise<string>;

/** Options for {@link putConversationsCustomattributesSchema}. */
export interface putConversationsCustomattributesSchemaOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putConversationsCustomattributesSchema calls the PUT /api/v2/conversations/customattributes/schemas/{schemaId} endpoint. Update a schema
 */
export declare function putConversationsCustomattributesSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  body: ConversationSchemaUpdateRequest,
  options?: putConversationsCustomattributesSchemaOptions
): Promise<ConversationDataSchema>;

/** Options for {@link putConversationsEmailMessagesDraft}. */
export interface putConversationsEmailMessagesDraftOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putConversationsEmailMessagesDraft calls the PUT /api/v2/conversations/emails/{conversationId}/messages/draft endpoint. Update conversation draft reply
 */
export declare function putConversationsEmailMessagesDraft(
  client: GenesysPKCEClient,
  conversationId: string,
  body: EmailMessage,
  options?: putConversationsEmailMessagesDraftOptions
): Promise<EmailMessage>;

/** Options for {@link putConversationsEmailRecordingstate}. */
export interface putConversationsEmailRecordingstateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putConversationsEmailRecordingstate calls the PUT /api/v2/conversations/emails/{conversationId}/recordingstate endpoint. Update a conversation by setting its recording state
 */
export declare function putConversationsEmailRecordingstate(
  client: GenesysPKCEClient,
  conversationId: string,
  body: SetRecordingState,
  options?: putConversationsEmailRecordingstateOptions
): Promise<string>;

/** Options for {@link putConversationsKeyconfiguration}. */
export interface putConversationsKeyconfigurationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putConversationsKeyconfiguration calls the PUT /api/v2/conversations/keyconfigurations/{keyconfigurationsId} endpoint. Update the encryption key configurations
 */
export declare function putConversationsKeyconfiguration(
  client: GenesysPKCEClient,
  keyconfigurationsId: string,
  body: ConversationEncryptionConfiguration,
  options?: putConversationsKeyconfigurationOptions
): Promise<ConversationEncryptionConfiguration>;

/** Options for {@link putConversationsMessageRecordingstate}. */
export interface putConversationsMessageRecordingstateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putConversationsMessageRecordingstate calls the PUT /api/v2/conversations/messages/{conversationId}/recordingstate endpoint. Update a conversation by setting its recording state
 */
export declare function putConversationsMessageRecordingstate(
  client: GenesysPKCEClient,
  conversationId: string,
  body: SetRecordingState,
  options?: putConversationsMessageRecordingstateOptions
): Promise<string>;

/** Options for {@link putConversationsMessagingIdentityresolutionIntegrationsAppleIntegrationId}. */
export interface putConversationsMessagingIdentityresolutionIntegrationsAppleIntegrationIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putConversationsMessagingIdentityresolutionIntegrationsAppleIntegrationId calls the PUT /api/v2/conversations/messaging/identityresolution/integrations/apple/{integrationId} endpoint. Create an identity resolution settings for a Apple messaging integration
 */
export declare function putConversationsMessagingIdentityresolutionIntegrationsAppleIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  body: AppleIdentityResolutionConfig,
  options?: putConversationsMessagingIdentityresolutionIntegrationsAppleIntegrationIdOptions
): Promise<AppleIdentityResolutionConfig>;

/** Options for {@link putConversationsMessagingIdentityresolutionIntegrationsFacebookIntegrationId}. */
export interface putConversationsMessagingIdentityresolutionIntegrationsFacebookIntegrationIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putConversationsMessagingIdentityresolutionIntegrationsFacebookIntegrationId calls the PUT /api/v2/conversations/messaging/identityresolution/integrations/facebook/{integrationId} endpoint. Create an identity resolution settings for a Facebook messaging integration
 */
export declare function putConversationsMessagingIdentityresolutionIntegrationsFacebookIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  body: FacebookIdentityResolutionConfig,
  options?: putConversationsMessagingIdentityresolutionIntegrationsFacebookIntegrationIdOptions
): Promise<FacebookIdentityResolutionConfig>;

/** Options for {@link putConversationsMessagingIdentityresolutionIntegrationsInstagramIntegrationId}. */
export interface putConversationsMessagingIdentityresolutionIntegrationsInstagramIntegrationIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putConversationsMessagingIdentityresolutionIntegrationsInstagramIntegrationId calls the PUT /api/v2/conversations/messaging/identityresolution/integrations/instagram/{integrationId} endpoint. Create identity resolution settings for an Instagram messaging integration
 */
export declare function putConversationsMessagingIdentityresolutionIntegrationsInstagramIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  body: InstagramIdentityResolutionConfig,
  options?: putConversationsMessagingIdentityresolutionIntegrationsInstagramIntegrationIdOptions
): Promise<InstagramIdentityResolutionConfig>;

/** Options for {@link putConversationsMessagingIdentityresolutionIntegrationsOpenIntegrationId}. */
export interface putConversationsMessagingIdentityresolutionIntegrationsOpenIntegrationIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putConversationsMessagingIdentityresolutionIntegrationsOpenIntegrationId calls the PUT /api/v2/conversations/messaging/identityresolution/integrations/open/{integrationId} endpoint. Update an open messaging integration Identity Resolution settings
 */
export declare function putConversationsMessagingIdentityresolutionIntegrationsOpenIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  body: OpenMessagingIdentityResolutionConfig,
  options?: putConversationsMessagingIdentityresolutionIntegrationsOpenIntegrationIdOptions
): Promise<OpenMessagingIdentityResolutionConfig>;

/** Options for {@link putConversationsMessagingIdentityresolutionIntegrationsTwitterIntegrationId}. */
export interface putConversationsMessagingIdentityresolutionIntegrationsTwitterIntegrationIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putConversationsMessagingIdentityresolutionIntegrationsTwitterIntegrationId calls the PUT /api/v2/conversations/messaging/identityresolution/integrations/twitter/{integrationId} endpoint. Create an identity resolution settings for an X (Formally Twitter) messaging integration
 */
export declare function putConversationsMessagingIdentityresolutionIntegrationsTwitterIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  body: TwitterIdentityResolutionConfig,
  options?: putConversationsMessagingIdentityresolutionIntegrationsTwitterIntegrationIdOptions
): Promise<TwitterIdentityResolutionConfig>;

/** Options for {@link putConversationsMessagingIdentityresolutionIntegrationsWhatsappIntegrationId}. */
export interface putConversationsMessagingIdentityresolutionIntegrationsWhatsappIntegrationIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putConversationsMessagingIdentityresolutionIntegrationsWhatsappIntegrationId calls the PUT /api/v2/conversations/messaging/identityresolution/integrations/whatsapp/{integrationId} endpoint. Update a whatsApp integration Identity Resolution settings
 */
export declare function putConversationsMessagingIdentityresolutionIntegrationsWhatsappIntegrationId(
  client: GenesysPKCEClient,
  integrationId: string,
  body: WhatsAppIdentityResolutionConfig,
  options?: putConversationsMessagingIdentityresolutionIntegrationsWhatsappIntegrationIdOptions
): Promise<WhatsAppIdentityResolutionConfig>;

/** Options for {@link putConversationsMessagingSettingsDefault}. */
export interface putConversationsMessagingSettingsDefaultOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putConversationsMessagingSettingsDefault calls the PUT /api/v2/conversations/messaging/settings/default endpoint. Set the organization's default setting that may be applied to to integrations without settings
 * 
 * When an integration is created a settings ID may be assigned to it. If the settings ID is not supplied, the default settings will be assigned to it.
 */
export declare function putConversationsMessagingSettingsDefault(
  client: GenesysPKCEClient,
  body: MessagingSettingDefaultRequest,
  options?: putConversationsMessagingSettingsDefaultOptions
): Promise<MessagingSetting>;

/** Options for {@link putConversationsMessagingSupportedcontentDefault}. */
export interface putConversationsMessagingSupportedcontentDefaultOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putConversationsMessagingSupportedcontentDefault calls the PUT /api/v2/conversations/messaging/supportedcontent/default endpoint. Set the organization's default supported content profile that may be assigned to an integration when it is created.
 * 
 * When an integration is created a supported content ID may be assigned to it. If the supported content ID is not supplied, the default supported content profile will be assigned to it.
 */
export declare function putConversationsMessagingSupportedcontentDefault(
  client: GenesysPKCEClient,
  body: SupportedContentReference,
  options?: putConversationsMessagingSupportedcontentDefaultOptions
): Promise<SupportedContent>;

/** Options for {@link putConversationsMessagingThreadingtimeline}. */
export interface putConversationsMessagingThreadingtimelineOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putConversationsMessagingThreadingtimeline calls the PUT /api/v2/conversations/messaging/threadingtimeline endpoint. Update conversation threading window timeline for each messaging type
 * 
 * PUT Conversation messaging threading timeline is intended to set the conversation threading settings for ALL messengerTypes. If you omit a messengerType in the request body then the setting for that messengerType will use the platform default value. The PUT replaces the existing setting(s) that were previously set for each messengerType.
 */
export declare function putConversationsMessagingThreadingtimeline(
  client: GenesysPKCEClient,
  body: ConversationThreadingWindow,
  options?: putConversationsMessagingThreadingtimelineOptions
): Promise<ConversationThreadingWindow>;

/** Options for {@link putConversationsScreenshareRecordingstate}. */
export interface putConversationsScreenshareRecordingstateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putConversationsScreenshareRecordingstate calls the PUT /api/v2/conversations/screenshares/{conversationId}/recordingstate endpoint. Update a conversation by setting its recording state
 * 
 * This endpoint is deprecated. Please see the article https://help.genesys.cloud/articles/deprecation-legacy-co-browse-and-screenshare/
 * @deprecated
 */
export declare function putConversationsScreenshareRecordingstate(
  client: GenesysPKCEClient,
  conversationId: string,
  body: SetRecordingState,
  options?: putConversationsScreenshareRecordingstateOptions
): Promise<string>;

/** Options for {@link putConversationsSocialRecordingstate}. */
export interface putConversationsSocialRecordingstateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putConversationsSocialRecordingstate calls the PUT /api/v2/conversations/socials/{conversationId}/recordingstate endpoint. Update a conversation by setting its recording state
 */
export declare function putConversationsSocialRecordingstate(
  client: GenesysPKCEClient,
  conversationId: string,
  body: SetRecordingState,
  options?: putConversationsSocialRecordingstateOptions
): Promise<string>;

/** Options for {@link putConversationsVideoRecordingstate}. */
export interface putConversationsVideoRecordingstateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putConversationsVideoRecordingstate calls the PUT /api/v2/conversations/videos/{conversationId}/recordingstate endpoint. Update a conversation by setting its recording state
 */
export declare function putConversationsVideoRecordingstate(
  client: GenesysPKCEClient,
  conversationId: string,
  body: SetRecordingState,
  options?: putConversationsVideoRecordingstateOptions
): Promise<string>;

