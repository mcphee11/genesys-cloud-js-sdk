import type { GenesysPKCEClient } from './client.min.js';

export interface AchievedOutcome {
  /**
   * The ID of the outcome achieved.
   */
  id: string;
  selfUri?: string;
}

export interface ActionEventActionMap {
  /**
   * Display name of the action map.
   */
  displayName: string;
  /**
   * The ID of the action map.
   */
  id: string;
  selfUri?: string;
  /**
   * The version of the action map.
   */
  version: number;
}

export interface ActionEventRequest {
  /**
   * UUID for the action, as returned by the Ping endpoint when the action was qualified.
   */
  actionId: string;
  /**
   * State the action is transitioning to.
   * Allowed values: accepted, rejected, timedout, errored, ignored, qualified, offered, started, engaged, qualifiedOutsideSchedule, offeredOutsideSchedule, abandoned, completed, frequencyCapReached
   */
  actionState: string;
  /**
   * Client defined error code (when state transitions to errored)
   */
  errorCode?: string;
  /**
   * Message of the error returned when the action fails (when state transitions to errored)
   */
  errorMessage?: string;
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
   * UUID of the customer session for this action.
   */
  sessionId: string;
}

export interface ActionMap {
  /**
   * The action that will be executed if this action map is triggered.
   */
  action?: ActionMapAction;
  /**
   * The action map's associated schedule groups.
   */
  actionMapScheduleGroups?: ActionMapScheduleGroups;
  /**
   * Type of activation.
   */
  activation?: Activation;
  /**
   * Timestamp indicating when the action map was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate?: string;
  /**
   * Display name of the action map.
   */
  displayName: string;
  /**
   * Timestamp at which the action map is scheduled to stop firing. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endDate?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Override organization-level frequency cap and always offer web engagements from this action map.
   */
  ignoreFrequencyCap?: boolean;
  /**
   * Whether the action map is active.
   */
  isActive?: boolean;
  /**
   * Timestamp indicating when the action map was last updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  modifiedDate?: string;
  /**
   * URL conditions that a page must match for web actions to be displayable.
   */
  pageUrlConditions?: UrlCondition[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Timestamp at which the action map is scheduled to start firing. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startDate?: string;
  /**
   * List of event conditions that must be satisfied to trigger the action map.
   */
  triggerWithEventConditions?: EventCondition[];
  /**
   * Trigger action map if any segment in the list is assigned to a given customer.
   */
  triggerWithSegments?: string[];
  /**
   * The version of the action map.
   */
  version?: number;
  /**
   * Weight of the action map with higher number denoting higher weight.
   */
  weight?: number;
}

export interface ActionMapAction {
  /**
   * Action template associated with the action map.
   */
  actionTemplate?: ActionMapActionTemplate;
  /**
   * Architect Flow Id and input contract.
   */
  architectFlowFields?: ArchitectFlowFields;
  /**
   * Media type of action.
   * Allowed values: webMessagingOffer, contentOffer, integrationAction, architectFlow, openAction
   */
  mediaType?: "webMessagingOffer" | "contentOffer" | "integrationAction" | "architectFlow" | "openAction";
  /**
   * Admin-configurable fields of an open action.
   */
  openActionFields?: OpenActionFields;
  /**
   * Admin-configurable fields of a web messaging offer action.
   */
  webMessagingOfferFields?: WebMessagingOfferFields;
}

export interface ActionMapActionTemplate {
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

export interface ActionMapEstimateOutcomeCriteria {
  /**
   * Probability value for the selected outcome at or above which the action map will trigger.
   */
  maxProbability?: number;
  /**
   * Represents the quantity of sessions that have a maximum probability less than the predicted session max probability.
   */
  maxQuantile?: number;
  /**
   * ID of outcome.
   */
  outcomeId: string;
  /**
   * Additional probability condition, where if set, the action map will trigger if the current outcome probability is lower or equal to the value.
   */
  probability?: number;
  /**
   * Represents the quantity of sessions that have a maximum probability less than the predicted probability.
   */
  quantile?: number;
}

export interface ActionMapEstimateRequest {
  /**
   * Outcome Criteria containing outcomeId and probability thresholds.
   */
  outcomeCriteria?: ActionMapEstimateOutcomeCriteria;
  /**
   * List of Segment IDs.
   */
  segmentIds?: string[];
}

export interface ActionMapEstimateResult {
  /**
   * Difference made by outcome criteria to number of sessions qualified for Action map.
   */
  outcomesScoresCount?: number;
  /**
   * Number of sessions qualified for Action map per segment.
   */
  perSegmentCounts?: SegmentEstimateCount[];
  /**
   * Number of sessions qualified for Action map.
   */
  qualifiedSessionCount?: number;
  /**
   * Total number of sessions.
   */
  totalSessionCount?: number;
}

export interface ActionMapListing {
  entities?: ActionMap[];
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

export interface ActionMapScheduleGroup {
  /**
   * The ID of the action maps's associated schedule group.
   */
  id: string;
}

export interface ActionMapScheduleGroups {
  /**
   * The actions map's associated schedule group.
   */
  actionMapScheduleGroup: ActionMapScheduleGroup;
  /**
   * The action map's associated emergency schedule group.
   */
  emergencyActionMapScheduleGroup?: ActionMapScheduleGroup;
}

export interface ActionTarget {
  /**
   * The date the target was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate?: string;
  /**
   * Description of the target.
   */
  description?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The date the target was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  modifiedDate?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Service Level of the action target. Chat offers for the target will be throttled with the aim of achieving this service level.
   */
  serviceLevel?: ServiceLevel;
  /**
   * Indicates the non-default short abandon threshold
   */
  shortAbandonThreshold?: number;
  /**
   * Indicates the state of the target.
   * Allowed values: active, inactive, deleted
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * Supported media types of the target.
   */
  supportedMediaTypes?: string[];
  /**
   * Additional user data associated with the target in key/value format.
   */
  userData?: KeyValue[];
}

export interface ActionTargetListing {
  entities?: ActionTarget[];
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

export interface ActionTemplate {
  /**
   * Properties used to configure an action of type content offer
   */
  contentOffer?: ContentOffer;
  /**
   * Date when action template was created in ISO-8601 format.
   * @readonly
   */
  createdDate?: string;
  /**
   * Description of the action template's functionality.
   */
  description?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Media type of action described by the action template.
   * Allowed values: webMessagingOffer, contentOffer, integrationAction, architectFlow, openAction
   */
  mediaType: "webMessagingOffer" | "contentOffer" | "integrationAction" | "architectFlow" | "openAction";
  /**
   * Date when action template was last modified in ISO-8601 format.
   * @readonly
   */
  modifiedDate?: string;
  /**
   * Name of the action template.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Whether the action template is currently active, inactive or deleted.
   * Allowed values: Active, Inactive, Deleted
   */
  state: "Active" | "Inactive" | "Deleted";
  /**
   * The version of the action template.
   * @readonly
   */
  version?: number;
}

export interface ActionTemplateListing {
  entities?: ActionTemplate[];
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
 * Request to activate an external event
 */
export interface ActivateExternalEventRequest {
  /**
   * The display name of the external event
   */
  displayName: string;
  /**
   * The rank of the external event
   */
  rank: number;
}

/**
 * Response for activation of an external event
 */
export interface ActivateExternalEventResponse {
  /**
   * The activation status of the external event
   * Allowed values: Activated, Deactivated
   * @readonly
   */
  activationStatus?: "Activated" | "Deactivated";
  /**
   * The display name of the external event
   * @readonly
   */
  displayName?: string;
  /**
   * The name of the external event
   * @readonly
   */
  eventName?: string;
  /**
   * The rank of the external event
   * @readonly
   */
  rank?: number;
  /**
   * The schema ID of the external event
   * @readonly
   */
  schemaId?: string;
}

export interface Activation {
  /**
   * Activation delay time amount.
   */
  delayInSeconds?: number;
  /**
   * Type of activation.
   */
  type: string;
}

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AppEvent {
  /**
   * Application that the customer is interacting with.
   */
  app: JourneyApp;
  /**
   * User-defined attributes associated with a particular event.
   */
  attributes: Record<string, CustomEventAttribute>;
  /**
   * Customer's device.
   */
  device: Device;
  /**
   * Represents the action the customer performed. A good event name is typically an object followed by the action performed in past tense (e.g. screen_viewed, order_completed, user_registered).
   */
  eventName: string;
  /**
   * Customer's geolocation.
   */
  geolocation?: JourneyGeolocation;
  /**
   * Customer's IP address. May be null if the business configures the tracker to not collect IP addresses.
   */
  ipAddress?: string;
  /**
   * Customer's IP-based organization or ISP name.
   */
  ipOrganization?: string;
  /**
   * Marketing / traffic source information.
   */
  mktCampaign?: JourneyCampaign;
  /**
   * Information relating to the device's network connectivity.
   */
  networkConnectivity?: NetworkConnectivity;
  /**
   * The name of the screen in the app that the event took place.
   */
  screenName: string;
  /**
   * SDK library used to generate the event.
   */
  sdkLibrary?: SdkLibrary;
  /**
   * Represents the keywords in a customer search query.
   */
  searchQuery?: string;
  /**
   * Traits are attributes intrinsic to the customer that may be sent in selected events. Examples are email, givenName, cellPhone.
   */
  traits: Record<string, CustomEventAttribute>;
}

export interface AppEventRequest {
  /**
   * Application that the customer is interacting with.
   */
  app: JourneyApp;
  /**
   * User-defined attributes associated with a particular event. These attributes provide additional context about the event. For example, items_in_cart or subscription_level.
   */
  attributes?: Record<string, CustomEventAttribute>;
  /**
   * UTC timestamp indicating when the event actually took place, events older than an hour will be rejected. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate: string;
  /**
   * A UUID representing the customer associated with the app event. This is expected to be set per application install or device and can be used to identify a single customer across multiple sessions. This identifier, along with others passed as traits, is used for identity resolution.
   */
  customerCookieId: string;
  /**
   * Customer's device.
   */
  device: RequestDevice;
  /**
   * Represents the action the customer performed. Event types are created for each unique event name and can be faceted on in segment conditions. A valid event name must only contain alphanumeric characters and underscores. A good event name is typically an object followed by the action performed in past tense, e.g. screen_viewed, search_performed, user_registered.
   */
  eventName: string;
  /**
   * An external identifier for the customer.
   */
  externalId?: string;
  /**
   * Information relating to the device's network connectivity.
   */
  networkConnectivity?: NetworkConnectivity;
  /**
   * The referrer URL of the first event in the app session.
   */
  referrerUrl?: string;
  /**
   * The name of the screen, view, or fragment in the app where the event took place.
   */
  screenName: string;
  /**
   * SDK library used to generate the event.
   */
  sdkLibrary?: SdkLibrary;
  /**
   * Represents the keywords in a customer search query.
   */
  searchQuery?: string;
  /**
   * Traits are attributes intrinsic to the customer that may be sent in selected events, (e.g. email, givenName, cellPhone). Traits are used to collect information for identity resolution. For example, the same person might be using an application on different devices which might create two sessions with different customerIds. Additional information can be provided as traits to help link those two sessions and customers to a single external contact through common identifiers that were submitted via a form fill, message, or other input in both sessions.
   */
  traits?: Record<string, CustomEventAttribute>;
}

export interface AppEventResponse {
  /**
   * Application that the customer is interacting with.
   */
  app: JourneyApp;
  /**
   * User-defined attributes associated with a particular event.
   */
  attributes: Record<string, CustomEventAttribute>;
  /**
   * UTC timestamp indicating when the event actually took place. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate: string;
  /**
   * Identifier of the customer in the source of the event.
   */
  customerId: string;
  /**
   * Type of identifier for the customer ID (cookie, email etc.).
   */
  customerIdType: string;
  /**
   * Customer's device.
   */
  device: Device;
  /**
   * Represents the action the customer performed. A good event name is typically an object followed by the action performed in past tense (e.g. screen_viewed, order_completed, user_registered).
   */
  eventName: string;
  /**
   * An external identifier for the customer.
   */
  externalId?: string;
  /**
   * Customer's geolocation.
   */
  geolocation?: JourneyGeolocation;
  /**
   * System-generated UUID for the event.
   */
  id: string;
  /**
   * Customer's IP-based organization or ISP name.
   */
  ipOrganization?: string;
  /**
   * Marketing / traffic source information.
   */
  mktCampaign?: JourneyCampaign;
  /**
   * Information relating to the device's network connectivity.
   */
  networkConnectivity?: NetworkConnectivity;
  /**
   * The name of the screen in the app that the event took place.
   */
  screenName: string;
  /**
   * SDK library used to generate the event.
   */
  sdkLibrary?: SdkLibrary;
  /**
   * Represents the keywords in a customer search query.
   */
  searchQuery?: string;
  /**
   * The app session the event belongs to.
   */
  session: AppEventResponseSession;
  /**
   * Traits are attributes intrinsic to the customer that may be sent in selected events (e.g. email, givenName, cellPhone).
   */
  traits: Record<string, CustomEventAttribute>;
}

export interface AppEventResponseSession {
  /**
   * UTC timestamp of the session's first event, that is when the session starts. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate: string;
  /**
   * Indicates how long the customer has been in the app within this session.
   */
  durationInSeconds: number;
  /**
   * The count of all events recorded during this session.
   */
  eventCount: number;
  /**
   * ID of the app session.
   */
  id: string;
  /**
   * The referrer of the first event in the app session.
   */
  referrer?: Referrer;
  /**
   * The count of all screen views recorded during this session.
   */
  screenviewCount: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface ArchitectFlowFields {
  /**
   * The architect flow.
   */
  architectFlow?: AddressableEntityRef;
  /**
   * Collection of Architect Flow Request Mappings to use.
   */
  flowRequestMappings?: RequestMapping[];
}

export interface AssignedSegment {
  /**
   * The ID of the segment assigned.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface Browser {
  /**
   * Browser family (e.g. Chrome, Safari, Firefox).
   */
  family: string;
  /**
   * Whether Flash is installed.
   */
  featuresFlash: boolean;
  /**
   * Whether Java is installed.
   */
  featuresJava: boolean;
  /**
   * Whether the browser recognizes PDFs.
   */
  featuresPdf: boolean;
  /**
   * Whether WebRTC is supported.
   */
  featuresWebrtc: boolean;
  /**
   * Fingerprint generated by looking at the individual browser features.
   */
  fingerprint?: string;
  /**
   * (Deprecated, use Device.isMobile instead) Flag that is true for mobile devices.
   */
  isMobile?: boolean;
  /**
   * Language the browser is set to. Must conform to BCP 47.
   */
  lang?: string;
  /**
   * Browser version (e.g. 68.0.3440.84).
   */
  version: string;
  /**
   * Browser's viewport height.
   */
  viewHeight?: number;
  /**
   * Browser's viewport width.
   */
  viewWidth?: number;
}

export interface CallToAction {
  /**
   * Where the URL should be opened when the user clicks on the call to action button.
   * Allowed values: Blank, Self
   */
  target?: "Blank" | "Self";
  /**
   * Text displayed on the call to action button.
   */
  text?: string;
  /**
   * URL to open when user clicks on the call to action button.
   */
  url: string;
}

export interface CloseButtonStyleProperties {
  /**
   * Color of button. (eg. #FF0000)
   */
  color?: string;
  /**
   * Opacity of button.
   */
  opacity?: number;
}

export interface ConnectedQueue {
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

export interface ConnectedUser {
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

export interface ContentOffer {
  /**
   * Body text of the content offer.
   */
  body?: string;
  /**
   * Properties customizing the call to action button on the content offer.
   */
  callToAction?: CallToAction;
  /**
   * The display mode of Genesys Widgets when displaying content offer.
   * Allowed values: Modal, Overlay, Toast
   */
  displayMode: "Modal" | "Overlay" | "Toast";
  /**
   * Headline displayed above the body text of the content offer.
   */
  headline?: string;
  /**
   * Image description text for accessibility compliance and assistive technology support.
   */
  imageAltText?: string;
  /**
   * URL for image displayed to the customer when displaying content offer.
   */
  imageUrl?: string;
  /**
   * The layout mode of the text shown to the user when displaying content offer.
   * Allowed values: TextOnly, ImageOnly, LeftText, RightText, TopText, BottomText
   */
  layoutMode: "TextOnly" | "ImageOnly" | "LeftText" | "RightText" | "TopText" | "BottomText";
  /**
   * Properties customizing the styling of the content offer.
   */
  style?: ContentOfferStylingConfiguration;
  /**
   * Title used in the header of the content offer.
   */
  title?: string;
}

export interface ContentOfferStyleProperties {
  /**
   * Background color of the offer. (eg. #000000)
   */
  backgroundColor?: string;
  /**
   * Text color of the offer. (eg. #FF0000)
   */
  color?: string;
  /**
   * Padding of the offer. (eg. 10px)
   */
  padding?: string;
}

export interface ContentOfferStylingConfiguration {
  /**
   * Properties for customizing the appearance of the body text.
   */
  body?: TextStyleProperties;
  /**
   * Properties for customizing the appearance of the close button.
   */
  closeButton?: CloseButtonStyleProperties;
  /**
   * Properties for customizing the appearance of the CTA button.
   */
  ctaButton?: CtaButtonStyleProperties;
  /**
   * Properties for customizing the appearance of the headline text.
   */
  headline?: TextStyleProperties;
  /**
   * Properties for customizing the appearance of the content offer.
   */
  offer?: ContentOfferStyleProperties;
  /**
   * Properties for customizing the positioning of the content offer.
   */
  position?: ContentPositionProperties;
  /**
   * Properties for customizing the appearance of the title text.
   */
  title?: TextStyleProperties;
}

export interface ContentPositionProperties {
  /**
   * Bottom positioning offset.
   */
  bottom?: string;
  /**
   * Left positioning offset.
   */
  left?: string;
  /**
   * Right positioning offset.
   */
  right?: string;
  /**
   * Top positioning offset.
   */
  top?: string;
}

export interface Context {
  /**
   * A list of one or more patterns to match.
   */
  patterns: ContextPattern[];
}

export interface ContextPattern {
  /**
   * A list of one or more criteria to satisfy.
   */
  criteria: EntityTypeCriteria[];
}

export interface ConversationChannel {
  /**
   * Message type for messaging conversations.
   * Allowed values: Unknown, Sms, Twitter, Facebook, Line, WhatsApp, WebMessaging, Open, Instagram, Apple
   */
  messageType?: "Unknown" | "Sms" | "Twitter" | "Facebook" | "Line" | "WhatsApp" | "WebMessaging" | "Open" | "Instagram" | "Apple";
  /**
   * The source provider for the conversation (e.g. Edge, PureCloud Messaging, PureCloud Email).
   */
  platform?: string;
  /**
   * The type or category of this channel.
   * Allowed values: Unknown, Call, Callback, Email, GenericObject, Messaging, Social, Webchat, Voice, Chat, Cobrowse, Video, Screenshare, Message, InternalMessage
   */
  type: string;
}

export interface ConversationUserDisposition {
  /**
   * User-defined wrap-up code for the conversation.
   */
  code: string;
  /**
   * Text entered by the user to describe the call or disposition.
   */
  notes?: string;
  /**
   * The user that wrapped up the conversation.
   */
  user: AddressableEntityRef;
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

export interface CreateExternalEventsConfigurationRequest {
  /**
   * A description of the external event configuration.
   */
  description: string;
  /**
   * The division ID associated with this configuration.
   */
  divisionId: string;
  /**
   * The name of the external event configuration.
   */
  name: string;
  /**
   * The dynamic schema ID that defines the structure of external events.
   */
  schemaId: string;
  /**
   * The source of the external events e.g. Adobe, Salesforce. This cannot be changed after creation.
   */
  source: string;
}

export interface Criteria {
  /**
   * The criteria key.
   */
  key: string;
  /**
   * The comparison operator.
   * Allowed values: containsAll, containsAny, notContainsAll, notContainsAny, equal, notEqual, greaterThan, greaterThanOrEqual, lessThan, lessThanOrEqual, startsWith, endsWith
   */
  operator: "containsAll" | "containsAny" | "notContainsAll" | "notContainsAny" | "equal" | "notEqual" | "greaterThan" | "greaterThanOrEqual" | "lessThan" | "lessThanOrEqual" | "startsWith" | "endsWith";
  /**
   * Should criteria be case insensitive.
   */
  shouldIgnoreCase: boolean;
  /**
   * The criteria values.
   */
  values: string[];
}

export interface CtaButtonStyleProperties {
  /**
   * Background color of the CTA button. (eg. #FF0000)
   */
  backgroundColor?: string;
  /**
   * Color of the text. (eg. #FFFFFF)
   */
  color?: string;
  /**
   * Font of the text. (eg. Helvetica)
   */
  font?: string;
  /**
   * Font size of the text. (eg. '12')
   */
  fontSize?: string;
  /**
   * Text alignment.
   * Allowed values: Left, Right, Center
   */
  textAlign?: "Left" | "Right" | "Center";
}

export interface CustomEventAttribute {
  /**
   * The data type of the custom attribute.
   */
  dataType: string;
  /**
   * The value of the custom attribute.
   */
  value: string;
}

export interface CustomEventAttributeList {
  /**
   * The data type of the custom attributes.
   */
  dataType: string;
  /**
   * The list of custom event attribute values.
   */
  values: string[];
}

export interface DataRange {
  /**
   * The last event timestamp found. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateMax?: string;
  /**
   * The first event timestamp found. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateMin?: string;
}

export interface DeploymentPing {
  /**
   * Collection of actions to be offered or displayed to the visitor.
   */
  actions?: DeploymentWebAction[];
  /**
   * Custom poll interval in milliseconds; when the return value is -1, disable pings.
   */
  pollIntervalMilliseconds?: number;
}

export interface DeploymentWebAction {
  /**
   * ID of the action map that triggered the action.
   */
  actionMapId: string;
  /**
   * Version of the action map that triggered the action.
   */
  actionMapVersion: number;
  /**
   * Content offer specific properties.
   */
  contentOfferProperties?: ContentOffer;
  /**
   * ID string of the customer that the action was triggered for.
   */
  customerId?: string;
  /**
   * Type of the customer ID that the action was triggered for.
   */
  customerIdType?: string;
  /**
   * System-generated UUID for the action.
   */
  id: string;
  /**
   * Action media type used to deliver the action.
   * Allowed values: webMessagingOffer, contentOffer, integrationAction, architectFlow, openAction
   */
  mediaType: "webMessagingOffer" | "contentOffer" | "integrationAction" | "architectFlow" | "openAction";
  /**
   * Open action specific properties.
   */
  openActionProperties?: OpenActionProperties;
  /**
   * ID of the session that the action was triggered for.
   */
  sessionId: string;
  /**
   * Web messaging offer specific properties.
   */
  webMessagingOfferProperties?: WebMessagingOfferProperties;
}

export interface Device {
  /**
   * Device category.
   * Allowed values: desktop, mobile, tablet, other
   */
  category: "desktop" | "mobile" | "tablet" | "other";
  /**
   * Fingerprint generated by looking at the individual device features.
   */
  fingerprint?: string;
  /**
   * Flag that is true for mobile devices.
   */
  isMobile: boolean;
  /**
   * Manufacturer of the device.
   */
  manufacturer?: string;
  /**
   * Operating system family.
   */
  osFamily: string;
  /**
   * Operating system version.
   */
  osVersion: string;
  /**
   * Device's screen density, measured as a scale factor where a value of 1 represents a baseline 1:1 ratio of pixels to logical (device-independent) pixels.
   */
  screenDensity?: number;
  /**
   * Device's screen height.
   */
  screenHeight?: number;
  /**
   * Device's screen width.
   */
  screenWidth?: number;
  /**
   * Device type (e.g. iPad, iPhone, Other).
   */
  type: string;
}

export interface DomainEntityRef {
  id?: string;
  name?: string;
  selfUri?: string;
}

/**
 * Effort score band boundaries for the org
 */
export interface EffortScoreBands {
  /**
   * Upper bound of the high band (inclusive)
   */
  high?: number;
  /**
   * Upper bound of the low band (inclusive)
   */
  low?: number;
  /**
   * Lower bound of the score range (inclusive), starts the veryLow band
   */
  min?: number;
  /**
   * Upper bound of the veryHigh band (inclusive)
   */
  veryHigh?: number;
  /**
   * Upper bound of the veryLow band (inclusive)
   */
  veryLow?: number;
}

/**
 * Effort score difference between the current and prior windows
 */
export interface EffortScoreChange {
  /**
   * Direction of the effort score change
   * Allowed values: Up, Down, Flat
   */
  direction?: "Up" | "Down" | "Flat";
  /**
   * Absolute score difference (current effortScore minus prior effortScore)
   */
  value?: number;
}

/**
 * Effort driver contribution percentages that sum to 100
 */
export interface EffortScoreContributors {
  /**
   * Percentage contribution of elapsed time to effort
   */
  elapsedTime?: number;
  /**
   * Percentage contribution of switches and transfers to effort
   */
  switchTransfers?: number;
  /**
   * Percentage contribution of wait time to effort
   */
  waitTime?: number;
  /**
   * Percentage contribution of wasted effort
   */
  wastedEffort?: number;
}

/**
 * A flow ranked within an effort score top flows panel
 */
export interface EffortScoreFlow {
  /**
   * Conversations or customers that used the flow, depending on the containing ranking
   */
  count?: number;
  /**
   * The flow
   */
  flow?: AddressableEntityRef;
  /**
   * The type of the flow
   * Allowed values: InboundShortMessage, InboundChat, InboundEmail, InboundCall, OutboundCall, SecureCall, Voice, DigitalBot, Bot
   */
  schemaFlowType?: "InboundShortMessage" | "InboundChat" | "InboundEmail" | "InboundCall" | "OutboundCall" | "SecureCall" | "Voice" | "DigitalBot" | "Bot";
}

/**
 * Effort score data
 */
export interface EffortScoreResponse {
  /**
   * Effort score band cutoffs for the org
   */
  bands?: EffortScoreBands;
  /**
   * Comparison of the current effort score against the prior window
   */
  change?: EffortScoreChange;
  /**
   * Effort driver contribution percentages that sum to 100
   */
  contributors?: EffortScoreContributors;
  /**
   * Conversation count after filters are applied
   */
  conversationCount?: number;
  /**
   * Percentage (0-100) of customers in the filtered band relative to all customers for the time range
   */
  customerBandRatio?: number;
  /**
   * Distinct customer count after filters are applied
   */
  customerCount?: number;
  /**
   * Inclusive end date of the filtered window. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateWindowEnd?: string;
  /**
   * Inclusive start date of the filtered window. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateWindowStart?: string;
  /**
   * Average effort score for the filtered window
   */
  effortScore?: number;
  /**
   * Top flows for the filtered window ranked by distinct conversations
   */
  topFlowsByConversation?: EffortScoreTopFlows;
  /**
   * Top flows for the filtered window ranked by distinct customers
   */
  topFlowsByCustomer?: EffortScoreTopFlows;
  /**
   * Per-day effort score trends for the filtered window
   */
  trends?: EffortScoreTrends;
}

/**
 * Top flows for the filtered window, grouped by panel
 */
export interface EffortScoreTopFlows {
  /**
   * Top digital flows, ordered by descending count. Empty when the panel has no qualifying flows; null only if the backend omitted the panel
   */
  digital?: EffortScoreFlow[];
  /**
   * Top digital bot flows, ordered by descending count. Empty when the panel has no qualifying flows; null only if the backend omitted the panel
   */
  digitalBot?: EffortScoreFlow[];
  /**
   * Limits applied to this ranking. Not a panel - do not iterate it as one
   */
  meta?: EffortScoreTopFlowsMeta;
  /**
   * Top voice flows, ordered by descending count. Empty when the panel has no qualifying flows; null only if the backend omitted the panel
   */
  voice?: EffortScoreFlow[];
}

/**
 * Limits applied to an effort score top flows ranking
 */
export interface EffortScoreTopFlowsMeta {
  /**
   * Maximum number of flows returned per panel
   */
  limit?: number;
  /**
   * True when any panel in this ranking had more flows than the limit
   */
  truncated?: boolean;
}

/**
 * Per-day effort score trends for the filtered window with dates and score aligned by position
 */
export interface EffortScoreTrends {
  /**
   * Dates for each day in the filtered window
   */
  dates?: string[];
  /**
   * Per-day average effort score
   */
  score?: number[];
}

export interface EntityListing {
  entities?: Record<string, unknown>[];
}

export interface EntityTypeCriteria {
  /**
   * The entity to match the pattern against.
   * Allowed values: visit
   */
  entityType: "visit";
  /**
   * The criteria key.
   */
  key: string;
  /**
   * The comparison operator.
   * Allowed values: containsAll, containsAny, notContainsAll, notContainsAny, equal, notEqual, greaterThan, greaterThanOrEqual, lessThan, lessThanOrEqual, startsWith, endsWith
   */
  operator: "containsAll" | "containsAny" | "notContainsAll" | "notContainsAny" | "equal" | "notEqual" | "greaterThan" | "greaterThanOrEqual" | "lessThan" | "lessThanOrEqual" | "startsWith" | "endsWith";
  /**
   * Should criteria be case insensitive.
   */
  shouldIgnoreCase: boolean;
  /**
   * The criteria values.
   */
  values: string[];
}

export interface EstimateJobAsyncResponse {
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

export interface Event {
  /**
   * Event that tracks user interactions with content in an application such as screen views, searches, etc.
   */
  appEvent?: AppEvent;
  /**
   * UUID corresponding to triggering action that caused this event (e.g. HTTP POST, SIP invite, another event).
   */
  correlationId: string;
  /**
   * Timestamp indicating when the event actually took place. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate: string;
  /**
   * Primary identifier of the customer in the source of the events.
   */
  customerId?: string;
  /**
   * Type of primary identifier (e.g. cookie, email, phone).
   */
  customerIdType?: string;
  /**
   * The name representing the type of event.
   */
  eventType: string;
  /**
   * System-generated UUID for the event.
   */
  id: string;
  /**
   * Deprecated. Event where a customer has achieved a specific outcome or goal. Journey Outcomes is being removed. See https://help.genesys.cloud/announcements/genesys-cloud/deprecation-journey-outcomes/
   */
  outcomeAchievedEvent?: OutcomeAchievedEvent;
  /**
   * Event that represents a segment being assigned.
   */
  segmentAssignmentEvent?: SegmentAssignmentEvent;
  /**
   * The session that the event belongs to.
   */
  session: EventSession;
  /**
   * Event triggered by web actions.
   */
  webActionEvent?: WebActionEvent;
  /**
   * Event that tracks user interactions with content in a browser such as pageviews, downloads, mobile ad clicks, etc.
   */
  webEvent?: WebEvent;
}

export interface EventAction {
  /**
   * Timestamp indicating when the action was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate: string;
  /**
   * ID of the action.
   */
  id: string;
  /**
   * The media type used to deliver the action (e.g. email, webhook).
   * Allowed values: webMessagingOffer, contentOffer, integrationAction, architectFlow, openAction
   */
  mediaType: "webMessagingOffer" | "contentOffer" | "integrationAction" | "architectFlow" | "openAction";
  /**
   * Prompt of the action to be displayed/sent to the visitor.
   */
  prompt: string;
  /**
   * Current state of the action (e.g. qualified, succeeded, errored).
   * Allowed values: accepted, rejected, timedout, errored, ignored, qualified, offered, started, engaged, qualifiedOutsideSchedule, offeredOutsideSchedule, abandoned, completed, frequencyCapReached
   */
  state: string;
}

export interface EventCondition {
  /**
   * The name of the event for which this condition can be satisfied.
   */
  eventName?: string;
  /**
   * The event key.
   */
  key: string;
  /**
   * The comparison operator.
   * Allowed values: containsAll, containsAny, notContainsAll, notContainsAny, equal, notEqual, greaterThan, greaterThanOrEqual, lessThan, lessThanOrEqual, startsWith, endsWith
   */
  operator?: "containsAll" | "containsAny" | "notContainsAll" | "notContainsAny" | "equal" | "notEqual" | "greaterThan" | "greaterThanOrEqual" | "lessThan" | "lessThanOrEqual" | "startsWith" | "endsWith";
  /**
   * The session type for which this condition can be satisfied.
   */
  sessionType: string;
  /**
   * The stream type for which this condition can be satisfied.
   * Allowed values: Web, Custom, Conversation, App
   */
  streamType: "Web" | "Custom" | "Conversation" | "App";
  /**
   * The event values.
   */
  values: string[];
}

export interface EventListing {
  entities?: Event[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface EventSession {
  /**
   * The ID of the session.
   */
  id: string;
  selfUri?: string;
  /**
   * Session types indicate the type or category of sessions (e.g. web, app).
   */
  type: string;
}

export interface ExternalEvent {
  /**
   * The event attributes.
   */
  attributes: Record<string, Record<string, unknown>>;
  /**
   * Timestamp indicating when the event actually took place. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated: string;
  /**
   * The ID of the event.
   */
  id: string;
  /**
   * The identifiers of the contact the event is for.
   */
  identifiers: ExternalEventIdentifiers;
}

/**
 * A change in an external event definition
 */
export interface ExternalEventChange {
  /**
   * The category of the change
   * Allowed values: Error, Updated, New
   * @readonly
   */
  changeCategory?: "Error" | "Updated" | "New";
  /**
   * The timestamp when the change was detected. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateDetected?: string;
  /**
   * A code representing the error, only present for ERROR category changes
   * @readonly
   */
  errorCode?: string;
  /**
   * A description of the error, only present for ERROR category changes
   * @readonly
   */
  errorDescription?: string;
  /**
   * The name of the event
   * @readonly
   */
  eventName?: string;
  /**
   * The unique identifier for the schema
   * @readonly
   */
  schemaId?: string;
  /**
   * The status of the change
   * Allowed values: New, Updated, Active, Inactive, Error
   * @readonly
   */
  systemStatus?: "New" | "Updated" | "Active" | "Inactive" | "Error";
}

/**
 * Response for getting changes in external event definitions
 */
export interface ExternalEventChangesResponse {
  /**
   * The list of changes
   * @readonly
   */
  changes?: ExternalEventChange[];
}

export interface ExternalEventExternalId {
  /**
   * The id of the external source.
   */
  externalSourceId: string;
  /**
   * The value of the identifier.
   */
  value: string;
}

export interface ExternalEventIdentifiers {
  /**
   * The list of identifiers of the contact
   */
  externalIds: ExternalEventExternalId[];
}

/**
 * Summary of an external event definition
 */
export interface ExternalEventSummary {
  /**
   * The activation status of the external event
   * Allowed values: Activated, Deactivated
   * @readonly
   */
  activationStatus?: "Activated" | "Deactivated";
  /**
   * The timestamp when the external event was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The timestamp when the external event was first activated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateFirstActivated?: string;
  /**
   * The timestamp when the external event was last updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The display name of the external event
   * @readonly
   */
  displayName?: string;
  /**
   * The name of the external event
   * @readonly
   */
  eventName?: string;
  /**
   * The rank of the external event
   * @readonly
   */
  rank?: number;
  /**
   * The schema ID of the external event
   * @readonly
   */
  schemaId?: string;
  /**
   * The system status of the external event
   * Allowed values: New, Updated, Active, Inactive, Error
   * @readonly
   */
  systemStatus?: "New" | "Updated" | "Active" | "Inactive" | "Error";
}

export interface ExternalEventsConfiguration {
  /**
   * The timestamp when the configuration was last modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateLastModified: string;
  /**
   * A description of the external event configuration.
   */
  description: string;
  /**
   * The division ID (UUID) associated with this configuration.
   */
  divisionId: string;
  /**
   * Indicates whether the divisionId field is valid.
   */
  divisionIdActive: boolean;
  /**
   * The unique identifier for the external event configuration.
   */
  id: string;
  name?: string;
  /**
   * Indicates whether the schema is active or inactive.
   */
  schemaActive: boolean;
  /**
   * The dynamic schema ID (UUID) that defines the structure of external events.
   */
  schemaId: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The source of the external events e.g. Adobe, Salesforce.
   */
  source: string;
}

export interface ExternalEventsConfigurationListing {
  entities?: ExternalEventsConfiguration[];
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

export interface ExternalEventsRequest {
  /**
   * External events to ingest.
   */
  entities: ExternalEvent[];
}

export interface ExternalEventsResponse {
  /**
   * List of events that failed processing.
   */
  unprocessedEntities: UnprocessedExternalEvent[];
}

export interface ExternalSegment {
  /**
   * Identifier for the external segment in the system where it originates from.
   */
  id: string;
  /**
   * Name for the external segment in the system where it originates from.
   */
  name: string;
  /**
   * The external system where the segment originates from.
   * Allowed values: AdobeExperiencePlatform, Custom
   */
  source: "AdobeExperiencePlatform" | "Custom";
}

export interface FlowPaths {
  /**
   * Category (use case) of the paths within a given domain.
   * Allowed values: All, Abandoned, AgentEscalation, Complete, Disconnect, Error, RecognitionFailure, Transfer
   */
  category: "All" | "Abandoned" | "AgentEscalation" | "Complete" | "Disconnect" | "Error" | "RecognitionFailure" | "Transfer";
  /**
   * End date of the date range included in the flow paths data. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateEnd?: string;
  /**
   * Start date of the date range included in the flow paths data. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStart?: string;
  /**
   * Unique element identifiers and their corresponding elements in the trie data structure representing the paths.
   */
  elements: Record<string, FlowPathsElement>;
}

export interface FlowPathsElement {
  /**
   * Count of all journeys that include this element.
   */
  count: number;
  /**
   * The flow milestone, set if the element type is Milestone.
   */
  flowMilestone?: AddressableEntityRef;
  /**
   * The flow outcome, set if the element type is Outcome or Milestone.
   */
  flowOutcome?: AddressableEntityRef;
  /**
   * The value of the flow outcome, if the element type is Outcome.
   * Allowed values: FAILURE, SUCCESS, UNKNOWN
   */
  flowOutcomeValue?: "FAILURE" | "SUCCESS" | "UNKNOWN";
  /**
   * Details of flows involved in journeys that include this element.
   */
  flows: FlowPathsFlowDetails[];
  /**
   * Unique identifier of the parent element. Will be null for the root element.
   */
  parentId?: string;
  /**
   * Type of the element.
   * Allowed values: Abandoned, AgentEscalation, Disconnect, Error, Exit, Milestone, Outcome, RecognitionFailure, Root, TransferReturnToAgent, TransferToAcd, TransferToAcdVoicemail, TransferToFlow, TransferToGroup, TransferToGroupVoicemail, TransferToNumber, TransferToSecureFlow, TransferToUser, TransferToUserVoicemail
   */
  type: string;
}

export interface FlowPathsFlowDetails {
  /**
   * Count of all journeys that include this element in the given flow.
   */
  count: number;
  /**
   * The identifier of the flow.
   */
  flow: AddressableEntityRef;
  /**
   * The type of the flow.
   * Allowed values: DigitalBot, Bot, InboundCall, SecureCall, InboundShortMessage, InboundEmail, OutboundCall
   */
  type: "DigitalBot" | "Bot" | "InboundCall" | "SecureCall" | "InboundShortMessage" | "InboundEmail" | "OutboundCall";
  /**
   * The version of the flow.
   */
  version: string;
}

export interface FlowPathsFlowFilter {
  /**
   * The identifier of the flow.
   */
  id: string;
}

export interface FlowPathsQuery {
  /**
   * Category (use case) of the paths within a given domain.
   * Allowed values: All, Abandoned, AgentEscalation, Complete, Disconnect, Error, RecognitionFailure, Transfer
   */
  category: "All" | "Abandoned" | "AgentEscalation" | "Complete" | "Disconnect" | "Error" | "RecognitionFailure" | "Transfer";
  /**
   * List of flows to query the paths result.
   */
  flows: FlowPathsFlowFilter[];
}

/**
 * Response for listing external events
 */
export interface GetExternalEventsResponse {
  entities?: ExternalEventSummary[];
}

export interface GroupByAttribute {
  /**
   * Group by attribute
   * @readonly
   */
  attribute?: string;
  /**
   * Value of this group by attribute
   * @readonly
   */
  value?: string;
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

export interface Journey {
  /**
   * A list of zero or more patterns to match.
   */
  patterns: JourneyPattern[];
}

export interface JourneyApp {
  /**
   * Build number of the application (e.g. 701).
   */
  buildNumber: string;
  /**
   * Name of the application (e.g. mybankingapp).
   */
  name: string;
  /**
   * Namespace of the application (e.g. com.genesys.bancodinero).
   */
  namespace: string;
  /**
   * Version of the application (e.g. 5.9.27).
   */
  version: string;
}

export interface JourneyCampaign {
  /**
   * The click ID (unique number that is generated when a potential customer clicks on an affiliate link).
   */
  clickId?: string;
  /**
   * Differentiate ads or links that point to the same URL (e.g. textlink).
   */
  content?: string;
  /**
   * Identify a medium such as email or cost-per-click (e.g. CPC).
   */
  medium?: string;
  /**
   * Identify a specific product promotion or strategic campaign (e.g. 320banner).
   */
  name?: string;
  /**
   * The ad network to which the click ID belongs.
   */
  network?: string;
  /**
   * Identify a search engine, newsletter name, or other source (e.g. Google).
   */
  source?: string;
  /**
   * Note the keywords for this ad (e.g. running+shoes).
   */
  term?: string;
}

/**
 * The representation of a case association on a journey session.
 */
export interface JourneyCaseAssociation {
  /**
   * The case that was associated with the journey session.
   */
  associatedCase?: AddressableEntityRef;
  /**
   * The reference for the case that was associated with the journey session.
   */
  caseReference?: string;
  /**
   * The date of the association. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateAssociated?: string;
  /**
   * The ID of the association.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

/**
 * An event definition used when creating journey views
 */
export interface JourneyEventDefinition {
  /**
   * The description of this event definition
   * @readonly
   */
  description: string;
  /**
   * The display name of the event definition
   * @readonly
   */
  displayName?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The JSON schema of this event definition
   * @readonly
   */
  jsonSchema: JsonSchemaDocument;
  /**
   * The name of the event definition
   * @readonly
   */
  name: string;
  /**
   * The rank of the event definition
   * @readonly
   */
  rank?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The source of the event definition
   * Allowed values: Native, External
   * @readonly
   */
  source: "Native" | "External";
}

export interface JourneyEventDefinitionListing {
  entities?: JourneyEventDefinition[];
  selfUri?: string;
  total?: number;
}

export interface JourneyExternalEventsSchema {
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
  jsonSchema?: JourneyJsonSchemaDocument;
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

export interface JourneyExternalEventsSchemaListing {
  entities?: JourneyExternalEventsSchema[];
  selfUri?: string;
  total?: number;
}

export interface JourneyGeolocation {
  /**
   * Geolocation's ISO 3166-1 alpha-2 country code.
   */
  country?: string;
  /**
   * Geolocation's country name.
   */
  countryName?: string;
  /**
   * Geolocation's latitude.
   */
  latitude?: number;
  /**
   * Geolocation's locality or city.
   */
  locality?: string;
  /**
   * Geolocation's longitude.
   */
  longitude?: number;
  /**
   * Geolocation's postal code or ZIP code.
   */
  postalCode?: string;
  /**
   * Geolocation's ISO-3166-2 region code.
   */
  region?: string;
  /**
   * Geolocation's region name.
   */
  regionName?: string;
  /**
   * The source that was used to determine the geolocation information.
   */
  source?: string;
  /**
   * Geolocation's timezone.
   */
  timezone?: string;
}

/**
 * An External Events JSON Schema
 */
export interface JourneyJsonSchemaDocument {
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
  properties?: Record<string, Record<string, unknown>>;
  /**
   * The list of required schema properties. All fields are optional unless listed. Optional fields can't be changed to required after the schema is saved.
   */
  required?: string[];
  /**
   * The title of the schema. Must be unique across all enabled External Event schemas.
   */
  title: string;
}

/**
 * A JSON Schema for create/update requests.
 */
export interface JourneyJsonSchemaRequest {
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
   * The list of required schema properties. All fields are optional unless listed. Optional fields can't be changed to required after the schema is saved.
   */
  required?: string[];
  /**
   * The title of the schema. Must be unique across all enabled External Event schemas.
   */
  title: string;
}

export interface JourneyPage {
  /**
   * Hierarchy of the current page in relation to the website's structure.
   */
  breadcrumb: string[];
  /**
   * Domain of the page's URL.
   */
  domain: string;
  /**
   * Fragment or hash of the page's URL.
   */
  fragment?: string;
  /**
   * Hostname of the page's URL.
   */
  hostname: string;
  /**
   * Keywords from the HTML {@code <meta>} tag of the page.
   */
  keywords?: string;
  /**
   * ISO 639-1 language code for the page as defined in the {@code <html>} tag.
   */
  lang?: string;
  /**
   * Path name of the page for the event.
   */
  pathname: string;
  /**
   * Query string that is passed to the page in the current event.
   */
  queryString?: string;
  /**
   * Title of the page.
   */
  title?: string;
  /**
   * The page URL.
   */
  url: string;
}

export interface JourneyPattern {
  /**
   * The number of times the pattern must match.
   */
  count: number;
  /**
   * A list of one or more criteria to satisfy.
   */
  criteria: Criteria[];
  /**
   * The name of the event for which this pattern can be matched on.
   */
  eventName?: string;
  /**
   * The session type for which this pattern can be matched on.
   */
  sessionType: string;
  /**
   * The stream type for which this pattern can be matched on.
   * Allowed values: Web, Custom, Conversation, App
   */
  streamType: "Web" | "Custom" | "Conversation" | "App";
}

/**
 * Update an external event schema
 */
export interface JourneySchemaUpdateRequest {
  /**
   * The schema's enabled/disabled status. A disabled schema cannot be assigned to any other entities, but the data on those entities from the schema still exists.
   */
  enabled: boolean;
  /**
   * A JSON schema defining the extension to the built-in entity type.
   */
  jsonSchema: JourneyJsonSchemaRequest;
  /**
   * The schema's version, a positive integer.
   */
  version: number;
}

export interface JourneySegment {
  /**
   * Time, in days, from when the segment is assigned until it is automatically unassigned.
   */
  assignmentExpirationDays?: number;
  /**
   * The hexadecimal color value of the segment.
   */
  color: string;
  /**
   * The context of the segment.
   */
  context: Context;
  /**
   * Timestamp indicating when the segment was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate: string;
  /**
   * A description of the segment.
   */
  description?: string;
  /**
   * The display name of the segment.
   */
  displayName: string;
  /**
   * Details of an entity corresponding to this segment in an external system.
   */
  externalSegment?: ExternalSegment;
  /**
   * The ID of the segment.
   */
  id: string;
  /**
   * Whether or not the segment is active.
   */
  isActive: boolean;
  /**
   * The pattern of rules defining the segment.
   */
  journey: Journey;
  /**
   * Timestamp indicating when the segment was last updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  modifiedDate: string;
  /**
   * The target entity that a segment applies to.
   * Allowed values: Session, Customer
   */
  scope: "Session" | "Customer";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Whether or not the segment should be displayed to agent/supervisor users.
   */
  shouldDisplayToAgent: boolean;
  /**
   * The version of the segment.
   */
  version: number;
}

export interface JourneySegmentRequest {
  /**
   * Time, in days, from when the segment is assigned until it is automatically unassigned.
   */
  assignmentExpirationDays?: number;
  /**
   * The hexadecimal color value of the segment. Defaults if not provided.
   */
  color?: string;
  /**
   * The context of the segment. Defaults if not provided.
   */
  context?: RequestContext;
  /**
   * A description of the segment.
   */
  description?: string;
  /**
   * The display name of the segment.
   */
  displayName: string;
  /**
   * Details of an entity corresponding to this segment in an external system.
   */
  externalSegment?: RequestExternalSegment;
  /**
   * Whether or not the segment is active.
   */
  isActive?: boolean;
  /**
   * The pattern of rules defining the segment. Defaults if not provided.
   */
  journey?: RequestJourney;
  /**
   * Whether or not the segment should be displayed to agent/supervisor users.
   */
  shouldDisplayToAgent?: boolean;
  /**
   * The version of the segment.
   */
  version?: number;
}

/**
 * A journey view
 */
export interface JourneyView {
  /**
   * A list of charts to measure within context of the elements of the the journey view
   */
  charts?: JourneyViewChart[];
  /**
   * User that has created the view.
   * @readonly
   */
  createdBy?: JourneyViewUser;
  /**
   * The date when the journey view was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The date when this version of the journey view was modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * A description of the journey view
   */
  description?: string;
  /**
   * A relative timeframe for the journey view, expressed as an ISO 8601 duration. Only one of interval or duration must be specified. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  duration?: string;
  /**
   * The elements within the journey view
   */
  elements: JourneyViewElement[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * An absolute timeframe for the journey view, expressed as an ISO 8601 interval. Only one of interval or duration must be specified. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval?: string;
  /**
   * User that has modified the view.
   * @readonly
   */
  modifiedBy?: JourneyViewUser;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The version of the journey view
   * @readonly
   */
  version?: number;
}

/**
 * A chart within the context of the elements of the the journey view
 */
export interface JourneyViewChart {
  /**
   * Optional display attributes for rendering the chart
   */
  displayAttributes?: JourneyViewChartDisplayAttributes;
  /**
   * A list of attributes to group the metrics by. There is a limit on the number of groupBy properties which can be specified.
   */
  groupByAttributes?: JourneyViewChartGroupByAttribute[];
  /**
   * A maximum on the number of values being grouped by
   */
  groupByMax?: number;
  /**
   * A time unit to group the metrics by. There is a limit on the number of groupBy properties which can be specified.
   * Allowed values: Day, Week, Month, Year
   */
  groupByTime?: "Day" | "Week" | "Month" | "Year";
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * A list of metrics to calculate within the chart by (aka the y axis)
   */
  metrics: JourneyViewChartMetric[];
  name?: string;
  /**
   * The rank of the journey view chart for ordering display
   */
  rank?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The version of the journey view chart
   * @readonly
   */
  version?: number;
}

/**
 * Display attributes for the chart, such as type, labels and legends
 */
export interface JourneyViewChartDisplayAttributes {
  /**
   * A title for the grouped by attributes (aka the x axis)
   */
  groupByTitle?: string;
  /**
   * A title for the metrics (aka the y axis)
   */
  metricsTitle?: string;
  /**
   * A title for the metrics on secondary axis
   */
  secondaryMetricsTitle?: string;
  /**
   * Whether to show a legend
   */
  showLegend?: boolean;
  /**
   * The type of chart to display
   * Allowed values: Column, Bar, Line
   */
  type?: "Column" | "Bar" | "Line";
}

/**
 * A journey element attribute to group by within the chart
 */
export interface JourneyViewChartGroupByAttribute {
  /**
   * The attribute of the element being grouped by
   */
  attribute: string;
  /**
   * The element in the list of elements which is being grouped by
   */
  elementId: string;
}

/**
 * A metric to measure within the chart
 */
export interface JourneyViewChartMetric {
  /**
   * How to aggregate the given element, defaults to CustomerCount
   * Allowed values: EventCount, CustomerCount, Minimum, Maximum, Average, Sum
   */
  aggregate?: "EventCount" | "CustomerCount" | "Minimum" | "Maximum" | "Average" | "Sum";
  /**
   * Attribute name
   */
  attribute?: string;
  /**
   * A display label for the metric
   */
  displayLabel?: string;
  /**
   * The element in the list of elements which the metric is measuring
   */
  elementId: string;
  /**
   * The unique identifier of the metric within the chart
   */
  id: string;
  /**
   * If true, this metric is plotted on the secondary (right) Y-axis
   */
  isSecondaryAxis?: boolean;
}

export interface JourneyViewChartMetricResult {
  /**
   * Id of the metric
   * @readonly
   */
  id?: string;
  /**
   * Metric result values
   * @readonly
   */
  values?: JourneyViewChartMetricResultValue[];
}

export interface JourneyViewChartMetricResultValue {
  /**
   * Group by attributes for this metric
   * @readonly
   */
  groupByAttributes?: GroupByAttribute[];
  /**
   * Value for this metric
   * @readonly
   */
  value?: Number;
}

export interface JourneyViewChartResult {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Metric results for this chart
   * @readonly
   */
  metrics?: JourneyViewChartMetricResult[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Version of the chart
   * @readonly
   */
  version?: number;
}

/**
 * An element within a journey view
 */
export interface JourneyViewElement {
  /**
   * Required attributes of the element
   */
  attributes: JourneyViewElementAttributes;
  /**
   * Attributes that defines the visualization of the element in the journey view
   */
  displayAttributes?: JourneyViewElementDisplayAttributes;
  /**
   * Any filters applied to this element
   */
  filter?: JourneyViewElementFilter;
  /**
   * A list of JourneyViewLink objects, listing the elements downstream of this element
   */
  followedBy?: JourneyViewLink[];
  /**
   * The unique identifier of the element within the elements list
   */
  id: string;
  /**
   * The unique name of the element within the view
   */
  name: string;
}

/**
 * Attributes on an element in a journey view
 */
export interface JourneyViewElementAttributes {
  /**
   * The identifier for the element based on its type
   */
  id?: string;
  /**
   * The source for the element (e.g. IVR, Voice, Chat). Used for informational purposes only
   */
  source?: string;
  /**
   * The type of the element (e.g. Event)
   * Allowed values: Event
   */
  type: "Event";
}

/**
 * Display attributes for an element in a journey view
 */
export interface JourneyViewElementDisplayAttributes {
  /**
   * The column position for the element in the journey view canvas
   */
  col: number;
  /**
   * The horizontal position (x-coordinate) of the element on the journey view canvas
   */
  x: number;
  /**
   * The vertical position (y-coordinate) of the element on the journey view canvas
   */
  y: number;
}

/**
 * A set of filters on an element within a journey view
 */
export interface JourneyViewElementFilter {
  /**
   * numberPredicates
   */
  numberPredicates?: JourneyViewElementFilterNumberPredicate[];
  /**
   * predicates
   */
  predicates?: JourneyViewElementFilterPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses. Valid values: And
   * Allowed values: And
   */
  type: "And";
}

/**
 * A numeric filter on an element within a journey view
 */
export interface JourneyViewElementFilterNumberPredicate {
  /**
   * the element's attribute being filtered on
   */
  dimension: string;
  /**
   * set this to true if no specific value to be considered
   */
  noValue?: boolean;
  /**
   * Optional operator, default is Matches. Valid values: Matches
   * Allowed values: Matches, NotMatches
   */
  operator?: "Matches" | "NotMatches";
  /**
   * the range of comparators to filter on
   */
  range: JourneyViewElementFilterRange;
}

/**
 * A filter on an element within a journey view
 */
export interface JourneyViewElementFilterPredicate {
  /**
   * Optional operator on how to match array attributes, default is MatchAny. Valid values: MatchAny, MatchAll, MatchOnly
   * Allowed values: MatchAny, MatchAll, MatchOnly
   */
  arrayOperator?: "MatchAny" | "MatchAll" | "MatchOnly";
  /**
   * the element's attribute being filtered on
   */
  dimension: string;
  /**
   * set this to true if no specific value to be considered
   */
  noValue?: boolean;
  /**
   * Optional operator, default is Matches. Valid values: Matches, NotMatches
   * Allowed values: Matches, NotMatches
   */
  operator?: "Matches" | "NotMatches";
  /**
   * the values of the attribute to filter on
   */
  values: string[];
}

/**
 * the range of attribute values to filter on. At least one comparator must be defined
 */
export interface JourneyViewElementFilterRange {
  /**
   * comparator: is equal to
   */
  eq?: JourneyViewElementFilterRangeData;
  /**
   * comparator: greater than
   */
  gt?: JourneyViewElementFilterRangeData;
  /**
   * comparator: greater than or equal
   */
  gte?: JourneyViewElementFilterRangeData;
  /**
   * comparator: less than
   */
  lt?: JourneyViewElementFilterRangeData;
  /**
   * comparator: less than or equal
   */
  lte?: JourneyViewElementFilterRangeData;
  /**
   * comparator: is not equal to
   */
  neq?: JourneyViewElementFilterRangeData;
}

export interface JourneyViewElementFilterRangeData {
  /**
   * An ISO 8601 time duration. Only one of number or duration must be specified.
   */
  duration?: string;
  /**
   * A numeric value. Only one of number or duration must be specified.
   */
  number?: number;
}

export interface JourneyViewJob {
  /**
   * Timestamp of completion. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCompleted: string;
  /**
   * Timestamp for the estimated time of completion. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCompletionEstimated: string;
  /**
   * Timestamp of execution. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated: string;
  /**
   * Margin of error of the estimated time of completion
   * @readonly
   */
  estimatedCompletionMargin: number;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The journey view for which the job is executed
   */
  journeyView: JourneyView;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the job
   * Allowed values: Accepted, Executing, Complete, Failed, Cancelled, Scheduled
   */
  status: "Accepted" | "Executing" | "Complete" | "Failed" | "Cancelled" | "Scheduled";
  /**
   * Id of the user who submitted the request
   * @readonly
   */
  userId: string;
}

export interface JourneyViewJobListing {
  entities?: JourneyViewJob[];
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
 * A link between elements in a journey view
 */
export interface JourneyViewLink {
  /**
   * A time constraint on this link, which requires a customer must complete the downstream element after this amount of time to be counted.
   */
  constraintAfter?: JourneyViewLinkTimeConstraint;
  /**
   * A time constraint on this link, which requires a customer to complete the downstream element within this amount of time to be counted.
   */
  constraintWithin?: JourneyViewLinkTimeConstraint;
  /**
   * The type of events that will be counted. Note: Concurrent will override any JourneyViewLinkTimeConstraint. Default is Sequential.
   * Allowed values: All, Concurrent, Sequential
   */
  eventCountType?: "All" | "Concurrent" | "Sequential";
  /**
   * The identifier of the element downstream
   */
  id: string;
  /**
   * Other (secondary) attributes on which this link should join the customers being counted
   */
  joinAttributes?: string[];
}

export interface JourneyViewLinkTimeConstraint {
  /**
   * The unit for the link's time constraint
   * Allowed values: Seconds, Minutes, Hours, Days, Weeks, Months
   */
  unit?: "Seconds" | "Minutes" | "Hours" | "Days" | "Weeks" | "Months";
  /**
   * The value for the link's time constraint
   */
  value?: number;
}

export interface JourneyViewListing {
  entities?: JourneyView[];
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
 * A journey view result
 */
export interface JourneyViewResult {
  /**
   * The chart results within the journey view result
   * @readonly
   */
  charts?: JourneyViewChartResult[];
  /**
   * The elements within the journey view result
   * @readonly
   */
  elements?: JourneyViewResultElement[];
}

/**
 * An element within a journey view result
 */
export interface JourneyViewResultElement {
  /**
   * the list of links following the current element in the journey
   * @readonly
   */
  followedBy?: JourneyViewResultLink[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * the metrics of the current element
   * @readonly
   */
  metrics?: JourneyViewResultMetrics;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

/**
 * Represents a link between 2 elements in a journey view result
 */
export interface JourneyViewResultLink {
  /**
   * the number of connections for the journey view link
   * @readonly
   */
  connectionCount?: number;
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

/**
 * The metrics of an element or a link in journey
 */
export interface JourneyViewResultMetrics {
  /**
   * number of external contacts who could still complete the journey
   * @readonly
   */
  activeCount?: number;
  /**
   * number of external contacts who completed the journey forward
   * @readonly
   */
  completedCount?: number;
  /**
   * number of external contacts who did not make it to the next element
   * @readonly
   */
  dropoutCount?: number;
  /**
   * number of external contacts who moved from one element to next element but did not complete the journey
   * @readonly
   */
  flowCount?: number;
  /**
   * number of external contacts who participated at the element
   * @readonly
   */
  participantCount?: number;
}

export interface JourneyViewSchedule {
  /**
   * Timestamp of last update. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified: string;
  /**
   * Frequency of execution
   * Allowed values: Daily, Weekly, Monthly
   */
  frequency: "Daily" | "Weekly" | "Monthly";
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
   * Last modified user
   * @readonly
   */
  user: AddressableEntityRef;
}

export interface JourneyViewScheduleListing {
  entities?: JourneyViewSchedule[];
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

export interface JourneyViewUser {
  /**
   * Email address of the user
   * @readonly
   */
  emailAddress?: string;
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

export interface KeyValue {
  /**
   * Key for free-form data.
   */
  key: string;
  /**
   * Value for free-form data.
   */
  value: string;
}

export interface Label {
  /**
   * Whether the label is encoded or not
   * @readonly
   */
  encoded: boolean;
  /**
   * Name of the label
   */
  name: string;
  /**
   * Value of the label
   */
  value: string;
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

export interface NetworkConnectivity {
  /**
   * Whether Bluetooth is enabled.
   */
  bluetoothEnabled: boolean;
  /**
   * The name of the network carrier.
   */
  carrier?: string;
  /**
   * Whether Cellular is enabled.
   */
  cellularEnabled: boolean;
  /**
   * Whether Wi-Fi is enabled.
   */
  wifiEnabled: boolean;
}

export interface Number {
  end?: string;
  start?: string;
}

export interface OpenActionFields {
  /**
   * Custom fields defined in the schema referenced by the open action type selected.
   */
  configurationFields?: Record<string, Record<string, unknown>>;
  /**
   * The specific type of the open action.
   */
  openAction: DomainEntityRef;
}

export interface OpenActionProperties {
  /**
   * Custom fields defined in the schema referenced by the open action type selected.
   */
  configurationFields?: Record<string, Record<string, unknown>>;
  /**
   * The specific type of the open action.
   */
  openActionName?: string;
}

export interface OutcomeAchievedEvent {
  /**
   * Customer's browser.
   */
  browser?: Browser;
  /**
   * Customer's device.
   */
  device?: Device;
  /**
   * Customer's geolocation.
   */
  geolocation?: JourneyGeolocation;
  /**
   * Visitor's IP address.
   */
  ipAddress?: string;
  /**
   * Visitor's IP-based organization or ISP name.
   */
  ipOrganization?: string;
  /**
   * Marketing / traffic source information.
   */
  mktCampaign?: JourneyCampaign;
  /**
   * The outcome achieved.
   */
  outcome: OutcomeAchievedEventOutcome;
  /**
   * HTTP User-Agent string (see https://tools.ietf.org/html/rfc1945#section-10.15).
   */
  userAgentString?: string;
  /**
   * When visit was created (e.g. timestamp of the first event in visit). Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  visitCreatedDate?: string;
  /**
   * Visit's referrer.
   */
  visitReferrer?: Referrer;
}

export interface OutcomeAchievedEventOutcome {
  /**
   * The display name of the outcome.
   */
  displayName: string;
  /**
   * ID of the outcome.
   */
  id: string;
  selfUri?: string;
  /**
   * The version of the outcome.
   */
  version: number;
}

export interface OutcomeAchievement {
  /**
   * Timestamp indicating when the outcome was achieved. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  achievedDate: string;
  /**
   * The outcome that was achieved.
   */
  outcome: AchievedOutcome;
}

export interface OutcomePredictor {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The outcome for which this predictor will provide predictions.
   */
  outcome?: OutcomeRef;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface OutcomePredictorListing {
  entities?: OutcomePredictor[];
}

export interface OutcomePredictorRequest {
  /**
   * The outcome for which this predictor will provide predictions.
   */
  outcome: OutcomeRefRequest;
}

export interface OutcomeRef {
  id?: string;
  selfUri?: string;
}

export interface OutcomeRefRequest {
  /**
   * ID of outcome.
   */
  id: string;
}

export interface OutcomeScore {
  /**
   * The outcome that the score was calculated for.
   */
  outcome?: AddressableEntityRef;
  /**
   * (Deprecated: use the 'quantile' field instead) Represents the predicted probability's percentile score when compared with all other generated probabilities for a given outcome.
   */
  percentile?: number;
  /**
   * Represents the likelihood of a customer reaching or achieving a given outcome.
   */
  probability?: number;
  /**
   * Represents the quantity of sessions that have a maximum probability less than the predicted probability.
   */
  quantile?: number;
  /**
   * (Deprecated: use the 'quantile' field instead) Represents the maximum likelihood percentile score reached for a given outcome by the current session.
   */
  sessionMaxPercentile?: number;
  /**
   * Represents the max probability reached in the session.
   */
  sessionMaxProbability?: number;
  /**
   * Represents the quantity of sessions that have a maximum probability less than the predicted session max probability.
   */
  sessionMaxQuantile?: number;
}

export interface OutcomeScoresResult {
  /**
   * Timestamp indicating the last time that the event was scored. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  modifiedDate?: string;
  /**
   * List of scored outcomes in the session.
   */
  outcomeScores?: OutcomeScore[];
}

export interface PatchAction {
  /**
   * Action template associated with the action map.
   */
  actionTemplate?: ActionMapActionTemplate;
  /**
   * Architect Flow Id and input contract.
   */
  architectFlowFields?: ArchitectFlowFields;
  /**
   * Media type of action.
   * Allowed values: webMessagingOffer, contentOffer, integrationAction, architectFlow, openAction
   */
  mediaType: "webMessagingOffer" | "contentOffer" | "integrationAction" | "architectFlow" | "openAction";
  /**
   * Admin-configurable fields of an open action.
   */
  openActionFields?: OpenActionFields;
  /**
   * Admin-configurable fields of a web messaging offer action.
   */
  webMessagingOfferFields?: PatchWebMessagingOfferFields;
}

export interface PatchActionMap {
  /**
   * The action that will be executed if this action map is triggered.
   */
  action?: PatchAction;
  /**
   * The action map's associated schedule groups.
   */
  actionMapScheduleGroups?: PatchActionMapScheduleGroups;
  /**
   * Type of activation.
   */
  activation?: Activation;
  /**
   * Timestamp indicating when the action map was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate?: string;
  /**
   * Display name of the action map.
   */
  displayName: string;
  /**
   * Timestamp at which the action map is scheduled to stop firing. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endDate?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Override organization-level frequency cap and always offer web engagements from this action map.
   */
  ignoreFrequencyCap?: boolean;
  /**
   * Whether the action map is active.
   */
  isActive?: boolean;
  /**
   * Timestamp indicating when the action map was last updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  modifiedDate?: string;
  /**
   * URL conditions that a page must match for web actions to be displayable.
   */
  pageUrlConditions: UrlCondition[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Timestamp at which the action map is scheduled to start firing. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startDate?: string;
  /**
   * List of event conditions that must be satisfied to trigger the action map.
   */
  triggerWithEventConditions?: EventCondition[];
  /**
   * Trigger action map if any segment in the list is assigned to a given customer.
   */
  triggerWithSegments: string[];
  /**
   * The version of the action map.
   */
  version?: number;
  /**
   * Weight of the action map with higher number denoting higher weight.
   */
  weight?: number;
}

export interface PatchActionMapScheduleGroups {
  /**
   * The actions map's associated schedule group.
   */
  actionMapScheduleGroup: ActionMapScheduleGroup;
  /**
   * The action map's associated emergency schedule group.
   */
  emergencyActionMapScheduleGroup?: ActionMapScheduleGroup;
}

export interface PatchActionTemplate {
  /**
   * Properties used to configure an action of type content offer
   */
  contentOffer?: PatchContentOffer;
  /**
   * Description of the action template's functionality.
   */
  description?: string;
  /**
   * Media type of action described by the action template.
   * Allowed values: webMessagingOffer, contentOffer, integrationAction, architectFlow, openAction
   */
  mediaType?: "webMessagingOffer" | "contentOffer" | "integrationAction" | "architectFlow" | "openAction";
  /**
   * Name of the action template.
   */
  name: string;
  /**
   * Whether the action template is currently active, inactive or deleted.
   * Allowed values: Active, Inactive, Deleted
   */
  state?: "Active" | "Inactive" | "Deleted";
  /**
   * The version of the action template.
   */
  version?: number;
}

export interface PatchCallToAction {
  /**
   * Where the URL should be opened when the user clicks on the call to action button.
   * Allowed values: Blank, Self
   */
  target?: "Blank" | "Self";
  /**
   * Text displayed on the call to action button.
   */
  text?: string;
  /**
   * URL to open when user clicks on the call to action button.
   */
  url?: string;
}

export interface PatchCloseButtonStyleProperties {
  /**
   * Color of button. (eg. #FF0000)
   */
  color?: string;
  /**
   * Opacity of button.
   */
  opacity?: number;
}

export interface PatchContentOffer {
  /**
   * Body text of the content offer.
   */
  body?: string;
  /**
   * Properties customizing the call to action button on the content offer.
   */
  callToAction?: PatchCallToAction;
  /**
   * The display mode of Genesys Widgets when displaying content offer.
   * Allowed values: Modal, Overlay, Toast
   */
  displayMode?: "Modal" | "Overlay" | "Toast";
  /**
   * Headline displayed above the body text of the content offer.
   */
  headline?: string;
  /**
   * Image description text for accessibility compliance and assistive technology support.
   */
  imageAltText?: string;
  /**
   * URL for image displayed to the customer when displaying content offer.
   */
  imageUrl?: string;
  /**
   * The layout mode of the text shown to the user when displaying content offer.
   * Allowed values: TextOnly, ImageOnly, LeftText, RightText, TopText, BottomText
   */
  layoutMode?: "TextOnly" | "ImageOnly" | "LeftText" | "RightText" | "TopText" | "BottomText";
  /**
   * Properties customizing the styling of the content offer.
   */
  style?: PatchContentOfferStylingConfiguration;
  /**
   * Title used in the header of the content offer.
   */
  title?: string;
}

export interface PatchContentOfferStyleProperties {
  /**
   * Background color of the offer. (eg. #000000)
   */
  backgroundColor?: string;
  /**
   * Text color of the offer. (eg. #FF0000)
   */
  color?: string;
  /**
   * Padding of the offer. (eg. 10px)
   */
  padding?: string;
}

export interface PatchContentOfferStylingConfiguration {
  /**
   * Properties for customizing the appearance of the body text.
   */
  body?: PatchTextStyleProperties;
  /**
   * Properties for customizing the appearance of the close button.
   */
  closeButton?: PatchCloseButtonStyleProperties;
  /**
   * Properties for customizing the appearance of the CTA button.
   */
  ctaButton?: PatchCtaButtonStyleProperties;
  /**
   * Properties for customizing the appearance of the headline text.
   */
  headline?: PatchTextStyleProperties;
  /**
   * Properties for customizing the appearance of the content offer.
   */
  offer?: PatchContentOfferStyleProperties;
  /**
   * Properties for customizing the positioning of the content offer.
   */
  position?: PatchContentPositionProperties;
  /**
   * Properties for customizing the appearance of the title text.
   */
  title?: PatchTextStyleProperties;
}

export interface PatchContentPositionProperties {
  /**
   * Bottom positioning offset.
   */
  bottom?: string;
  /**
   * Left positioning offset.
   */
  left?: string;
  /**
   * Right positioning offset.
   */
  right?: string;
  /**
   * Top positioning offset.
   */
  top?: string;
}

export interface PatchContext {
  /**
   * A list of one or more patterns to match.
   */
  patterns?: PatchContextPattern[];
}

export interface PatchContextPattern {
  /**
   * A list of one or more criteria to satisfy.
   */
  criteria?: PatchEntityTypeCriteria[];
}

export interface PatchCriteria {
  /**
   * The criteria key.
   */
  key?: string;
  /**
   * The comparison operator.
   * Allowed values: containsAll, containsAny, notContainsAll, notContainsAny, equal, notEqual, greaterThan, greaterThanOrEqual, lessThan, lessThanOrEqual, startsWith, endsWith
   */
  operator?: "containsAll" | "containsAny" | "notContainsAll" | "notContainsAny" | "equal" | "notEqual" | "greaterThan" | "greaterThanOrEqual" | "lessThan" | "lessThanOrEqual" | "startsWith" | "endsWith";
  /**
   * Should criteria be case insensitive.
   */
  shouldIgnoreCase?: boolean;
  /**
   * The criteria values.
   */
  values?: string[];
}

export interface PatchCtaButtonStyleProperties {
  /**
   * Background color of the CTA button. (eg. #A04033)
   */
  backgroundColor?: string;
  /**
   * Color of the text. (eg. #FFFFFF)
   */
  color?: string;
  /**
   * Font of the text. (eg. Helvetica)
   */
  font?: string;
  /**
   * Font size of the text. (eg. '12')
   */
  fontSize?: string;
  /**
   * Text alignment.
   * Allowed values: Left, Right, Center
   */
  textAlign?: "Left" | "Right" | "Center";
}

export interface PatchEntityTypeCriteria {
  /**
   * The entity to match the pattern against.
   * Allowed values: visit
   */
  entityType?: "visit";
  /**
   * The criteria key.
   */
  key?: string;
  /**
   * The comparison operator.
   * Allowed values: containsAll, containsAny, notContainsAll, notContainsAny, equal, notEqual, greaterThan, greaterThanOrEqual, lessThan, lessThanOrEqual, startsWith, endsWith
   */
  operator?: "containsAll" | "containsAny" | "notContainsAll" | "notContainsAny" | "equal" | "notEqual" | "greaterThan" | "greaterThanOrEqual" | "lessThan" | "lessThanOrEqual" | "startsWith" | "endsWith";
  /**
   * Should criteria be case insensitive.
   */
  shouldIgnoreCase?: boolean;
  /**
   * The criteria values.
   */
  values?: string[];
}

export interface PatchExternalSegment {
  /**
   * Name for the external segment in the system where it originates from.
   */
  name?: string;
}

export interface PatchJourney {
  /**
   * A list of zero or more patterns to match.
   */
  patterns?: PatchJourneyPattern[];
}

export interface PatchJourneyPattern {
  /**
   * The number of times the pattern must match.
   */
  count?: number;
  /**
   * A list of one or more criteria to satisfy.
   */
  criteria?: PatchCriteria[];
  /**
   * The name of the event for which this pattern can be matched on.
   */
  eventName?: string;
  /**
   * The session type for which this pattern can be matched on.
   */
  sessionType?: string;
  /**
   * The stream type for which this pattern can be matched on.
   * Allowed values: Web, Custom, Conversation, App
   */
  streamType?: "Web" | "Custom" | "Conversation" | "App";
}

export interface PatchSegment {
  /**
   * Time, in days, from when the segment is assigned until it is automatically unassigned.
   */
  assignmentExpirationDays?: number;
  /**
   * The hexadecimal color value of the segment.
   */
  color?: string;
  /**
   * The context of the segment.
   */
  context?: PatchContext;
  /**
   * A description of the segment.
   */
  description?: string;
  /**
   * The display name of the segment.
   */
  displayName?: string;
  /**
   * Details of an entity corresponding to this segment in an external system.
   */
  externalSegment?: PatchExternalSegment;
  /**
   * Whether or not the segment is active.
   */
  isActive?: boolean;
  /**
   * The pattern of rules defining the segment.
   */
  journey?: PatchJourney;
  /**
   * Whether or not the segment should be displayed to agent/supervisor users.
   */
  shouldDisplayToAgent?: boolean;
  /**
   * The version of the segment.
   */
  version?: number;
}

export interface PatchTextStyleProperties {
  /**
   * Color of the text. (eg. #FFFFFF)
   */
  color?: string;
  /**
   * Font of the text. (eg. Helvetica)
   */
  font?: string;
  /**
   * Font size of the text. (eg. '12')
   */
  fontSize?: string;
  /**
   * Text alignment.
   * Allowed values: Left, Right, Center
   */
  textAlign?: "Left" | "Right" | "Center";
}

export interface PatchWebMessagingOfferFields {
  /**
   * Flow to be invoked, overrides default flow when specified.
   */
  architectFlow?: AddressableEntityRef;
  /**
   * Text value to be used when inviting a visitor to engage with a web messaging offer.
   */
  offerText?: string;
}

export interface Referrer {
  /**
   * Referrer URL domain.
   */
  domain: string;
  /**
   * Referrer URL fragment.
   */
  fragment?: string;
  /**
   * Referrer URL hostname.
   */
  hostname: string;
  /**
   * Referrer keywords.
   */
  keywords?: string;
  /**
   * Type of referrer (e.g. search, social).
   * Allowed values: internal, search, social, email, unknown, paid
   */
  medium: "internal" | "search" | "social" | "email" | "unknown" | "paid";
  /**
   * Name of referrer (e.g. Yahoo!, Google, InfoSpace).
   */
  name?: string;
  /**
   * Referrer URL pathname.
   */
  pathname: string;
  /**
   * Referrer URL querystring.
   */
  queryString?: string;
  /**
   * Referrer URL.
   */
  url: string;
}

export interface RequestContext {
  /**
   * A list of one or more patterns to match. Defaults to an empty list if not provided.
   */
  patterns?: RequestContextPattern[];
}

export interface RequestContextPattern {
  /**
   * A list of one or more criteria to satisfy.
   */
  criteria: RequestEntityTypeCriteria[];
}

export interface RequestCriteria {
  /**
   * The criteria key.
   */
  key: string;
  /**
   * The comparison operator.
   * Allowed values: containsAll, containsAny, notContainsAll, notContainsAny, equal, notEqual, greaterThan, greaterThanOrEqual, lessThan, lessThanOrEqual, startsWith, endsWith
   */
  operator?: "containsAll" | "containsAny" | "notContainsAll" | "notContainsAny" | "equal" | "notEqual" | "greaterThan" | "greaterThanOrEqual" | "lessThan" | "lessThanOrEqual" | "startsWith" | "endsWith";
  /**
   * Should criteria be case insensitive.
   */
  shouldIgnoreCase?: boolean;
  /**
   * The criteria values.
   */
  values: string[];
}

export interface RequestDevice {
  /**
   * Device category.
   * Allowed values: desktop, mobile, tablet, other
   */
  category: "desktop" | "mobile" | "tablet" | "other";
  /**
   * Fingerprint generated by looking at the individual device features.
   */
  fingerprint?: string;
  /**
   * Flag that is true for mobile devices.
   */
  isMobile?: boolean;
  /**
   * Manufacturer of the device.
   */
  manufacturer?: string;
  /**
   * Operating system family.
   */
  osFamily: string;
  /**
   * Operating system version.
   */
  osVersion: string;
  /**
   * Device's screen density, measured as a scale factor where a value of 1 represents a baseline 1:1 ratio of pixels to logical (device-independent) pixels.
   */
  screenDensity?: number;
  /**
   * Device's screen height.
   */
  screenHeight?: number;
  /**
   * Device's screen width.
   */
  screenWidth?: number;
  /**
   * Device type (e.g. iPad, iPhone, Other).
   */
  type: string;
}

export interface RequestEntityTypeCriteria {
  /**
   * The entity to match the pattern against.
   * Allowed values: visit
   */
  entityType: "visit";
  /**
   * The criteria key.
   */
  key: string;
  /**
   * The comparison operator.
   * Allowed values: containsAll, containsAny, notContainsAll, notContainsAny, equal, notEqual, greaterThan, greaterThanOrEqual, lessThan, lessThanOrEqual, startsWith, endsWith
   */
  operator?: "containsAll" | "containsAny" | "notContainsAll" | "notContainsAny" | "equal" | "notEqual" | "greaterThan" | "greaterThanOrEqual" | "lessThan" | "lessThanOrEqual" | "startsWith" | "endsWith";
  /**
   * Should criteria be case insensitive.
   */
  shouldIgnoreCase?: boolean;
  /**
   * The criteria values.
   */
  values: string[];
}

export interface RequestExternalSegment {
  /**
   * Identifier for the external segment in the system where it originates from.
   */
  id: string;
  /**
   * Name for the external segment in the system where it originates from.
   */
  name: string;
  /**
   * The external system where the segment originates from.
   * Allowed values: AdobeExperiencePlatform, Custom
   */
  source?: "AdobeExperiencePlatform" | "Custom";
}

export interface RequestJourney {
  /**
   * A list of zero or more patterns to match. Defaults to an empty list if not provided.
   */
  patterns?: RequestJourneyPattern[];
}

export interface RequestJourneyPattern {
  /**
   * The number of times the pattern must match.
   */
  count: number;
  /**
   * A list of one or more criteria to satisfy.
   */
  criteria: RequestCriteria[];
  /**
   * The name of the event for which this pattern can be matched on.
   */
  eventName?: string;
  /**
   * The session type for which this pattern can be matched on.
   */
  sessionType: string;
  /**
   * The stream type for which this pattern can be matched on.
   * Allowed values: Web, Custom, Conversation, App
   */
  streamType: "Web" | "Custom" | "Conversation" | "App";
}

export interface RequestMapping {
  /**
   * Type of the value supplied
   * Allowed values: String, Number, Integer, Boolean
   */
  attributeType?: "String" | "Number" | "Integer" | "Boolean";
  /**
   * Method of finding value to use with Attribute
   * Allowed values: Lookup, HardCoded
   */
  mappingType?: "Lookup" | "HardCoded";
  /**
   * Name of the Integration Action Attribute to supply the value for
   */
  name?: string;
  /**
   * Value to supply for the specified Attribute
   */
  value?: string;
}

export interface RequestPage {
  /**
   * Keywords from the HTML <meta> tag of the page.
   */
  keywords?: string;
  /**
   * ISO 639-1 language code for the page as defined in the <html> tag.
   */
  lang?: string;
  /**
   * Title of the page.
   */
  title: string;
  /**
   * The page URL.
   */
  url: string;
}

export interface ResponsePage {
  /**
   * Domain of the page's URL.
   */
  domain: string;
  /**
   * Fragment or hash of the page's URL.
   */
  fragment?: string;
  /**
   * Hostname of the page's URL.
   */
  hostname: string;
  /**
   * Keywords from the HTML <meta> tag of the page.
   */
  keywords?: string;
  /**
   * ISO 639-1 language code for the page as defined in the <html> tag.
   */
  lang?: string;
  /**
   * Path name of the page for the event.
   */
  pathname: string;
  /**
   * Query string that is passed to the page in the current event.
   */
  queryString?: string;
  /**
   * Title of the page.
   */
  title: string;
  /**
   * The page URL.
   */
  url: string;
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

export interface SdkLibrary {
  /**
   * The name of the SDK.
   */
  name: string;
  /**
   * The version of the SDK.
   */
  version: string;
}

export interface SegmentAssignmentEvent {
  /**
   * The segment which was assigned.
   */
  segment: AddressableEntityRef;
}

export interface SegmentEstimateCount {
  /**
   * Estimate count per segment.
   */
  count?: number;
  /**
   * ID of Segment.
   */
  segmentId?: string;
}

export interface SegmentListing {
  entities?: JourneySegment[];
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

export interface Session {
  /**
   * Application that the customer is interacting with (for app sessions).
   */
  app?: JourneyApp;
  /**
   * List-type attributes projected from the session's event stream.
   */
  attributeLists?: Record<string, CustomEventAttributeList>;
  /**
   * Attributes projected from the session's event stream.
   */
  attributes?: Record<string, CustomEventAttribute>;
  /**
   * Indicates whether or not the session is authenticated.
   */
  authenticated: boolean;
  /**
   * Timestamp indicating when the visitor should be considered as away. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  awayDate?: string;
  /**
   * Customer's browser.
   */
  browser?: Browser;
  /**
   * Cases associated with the session - conversation and campaign only.
   */
  caseAssociations?: JourneyCaseAssociation[];
  /**
   * The case this session refers to.
   */
  caseEntity?: AddressableEntityRef;
  /**
   * The reference for this case.
   */
  caseReference?: string;
  /**
   * The status of this case.
   * Allowed values: Unknown, Open, InProgress, Terminated, Closed
   */
  caseStatus?: "Unknown" | "Open" | "InProgress" | "Terminated" | "Closed";
  /**
   * The conversation for this session.
   */
  conversation?: AddressableEntityRef;
  /**
   * Represents the channels used for this conversation.
   */
  conversationChannels?: ConversationChannel[];
  /**
   * The subject for the conversation, for example an email subject.
   */
  conversationSubject?: string;
  /**
   * Timestamp indicating when the session was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate: string;
  /**
   * Primary identifier of the customer in the source where the events for the session originate from.
   */
  customerId?: string;
  /**
   * Type of source customer identifier (e.g. cookie, email, phone).
   */
  customerIdType?: string;
  /**
   * Customer's device.
   */
  device?: Device;
  /**
   * List of division IDs associated with the session.
   */
  divisionIds?: string[];
  /**
   * Indicates how long the session has been active (valid for an individual device).
   */
  durationInSeconds?: number;
  /**
   * Timestamp indicating when the session was ended. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endedDate?: string;
  /**
   * The count of all events performed during the session.
   */
  eventCount: number;
  /**
   * The external contact associated with this session.
   */
  externalContact?: AddressableEntityRef;
  /**
   * Unique identifier in the external system where the events for the session originate from.
   */
  externalId?: string;
  /**
   * A URL that identifies an external system-of-record resource that may have more detailed information on the session.
   */
  externalUrl?: string;
  /**
   * Customer's geolocation.
   */
  geolocation?: JourneyGeolocation;
  /**
   * The ID of the session.
   */
  id: string;
  /**
   * Timestamp indicating when the visitor should be considered as idle. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  idleDate?: string;
  /**
   * Customer's IP address.
   */
  ipAddress?: string;
  /**
   * Customer's IP-based organization or ISP name.
   */
  ipOrganization?: string;
  /**
   * Last ACD outcome for the conversation.
   * Allowed values: Unknown, Abandon, Answered, FlowOut
   */
  lastAcdOutcome?: "Unknown" | "Abandon" | "Answered" | "FlowOut";
  /**
   * The last queue connected to this session.
   */
  lastConnectedQueue?: ConnectedQueue;
  /**
   * The last user connected to this session.
   */
  lastConnectedUser?: ConnectedUser;
  /**
   * Information about the most recent event in this session.
   */
  lastEvent: SessionLastEvent;
  /**
   * The webpage where the customer's last web interaction occurred.
   */
  lastPage?: JourneyPage;
  /**
   * The app screen name where the customer's last app interaction occurred.
   */
  lastScreen?: string;
  /**
   * Disconnect reason for the last user connected to the conversation.
   * Allowed values: Unknown, Endpoint, Client, System, Transfer, Error, Peer, Other, Spam, Timeout, TransportFailure, ConferenceTransfer, ConsultTransfer, ForwardTransfer, NoAnswerTransfer, NotAvailableTransfer, Uncallable, DoNotDisturbEndpoint, DoNotDisturbTransfer, SessionExpired, Takeover
   */
  lastUserDisconnectType?: string;
  /**
   * The last user disposition connected to this session.
   */
  lastUserDisposition?: ConversationUserDisposition;
  /**
   * Marketing / traffic source information.
   */
  mktCampaign?: JourneyCampaign;
  /**
   * Information relating to the device's network connectivity (for app sessions).
   */
  networkConnectivity?: NetworkConnectivity;
  /**
   * The original direction of the conversation.
   * Allowed values: Unknown, Inbound, Outbound
   */
  originatingDirection?: "Unknown" | "Inbound" | "Outbound";
  /**
   * Deprecated. List of the outcome achievements by the customer in this session. Journey Outcomes is being removed. See https://help.genesys.cloud/announcements/genesys-cloud/deprecation-journey-outcomes/
   */
  outcomeAchievements?: OutcomeAchievement[];
  /**
   * The count of all pageviews performed during the session.
   */
  pageviewCount?: number;
  /**
   * Identifies the page URL that originally generated the request for the current page being viewed.
   */
  referrer?: Referrer;
  /**
   * The count of all screenviews performed during the session.
   */
  screenviewCount?: number;
  /**
   * SDK library used to generate the events for the session (for app and web sessions).
   */
  sdkLibrary?: SdkLibrary;
  /**
   * Search terms associated with the session.
   */
  searchTerms?: string[];
  /**
   * List of the segment assignments to the customer in this session.
   */
  segmentAssignments?: SessionSegmentAssignment[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Shortened numeric identifier of 4-6 digits.
   */
  shortId?: string;
  /**
   * Session types indicate the type or category of sessions (e.g. web, app).
   */
  type: string;
  /**
   * String identifying the user agent.
   */
  userAgentString?: string;
}

export interface SessionLastEvent {
  /**
   * Timestamp indicating when the event was published. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate: string;
  /**
   * The name of the event.
   */
  eventName: string;
  /**
   * The ID of the last event.
   */
  id: string;
}

export interface SessionSegmentAssignment {
  /**
   * Timestamp indicating when the segment was assigned. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  assignedDate: string;
  /**
   * The segment that was assigned.
   */
  segment: AssignedSegment;
}

export interface TextStyleProperties {
  /**
   * Color of the text. (eg. #FFFFFF)
   */
  color?: string;
  /**
   * Font of the text. (eg. Helvetica)
   */
  font?: string;
  /**
   * Font size of the text. (eg. '12')
   */
  fontSize?: string;
  /**
   * Text alignment.
   * Allowed values: Left, Right, Center
   */
  textAlign?: "Left" | "Right" | "Center";
}

export interface UnprocessedExternalEvent {
  /**
   * The error message.
   */
  errorMessage: string;
  /**
   * The event that failed processing.
   */
  event: ExternalEvent;
  /**
   * Whether the error is retryable.
   */
  isRetryable: boolean;
  /**
   * The index of the event in the original request.
   */
  originalRequestIndex: number;
  /**
   * The HTTP status code associated with the error.
   */
  statusCode?: number;
}

/**
 * Request to update an external event
 */
export interface UpdateExternalEventRequest {
  /**
   * The display name of the external event
   */
  displayName: string;
  /**
   * The rank of the external event
   */
  rank: number;
}

/**
 * Response for updating an external event definition
 */
export interface UpdateExternalEventResponse {
  /**
   * The activation status of the external event
   * Allowed values: Activated, Deactivated
   * @readonly
   */
  activationStatus?: "Activated" | "Deactivated";
  /**
   * The display name of the external event
   * @readonly
   */
  displayName?: string;
  /**
   * The name of the external event
   * @readonly
   */
  eventName?: string;
  /**
   * The rank of the external event
   * @readonly
   */
  rank?: number;
  /**
   * The schema ID of the external event
   * @readonly
   */
  schemaId?: string;
}

export interface UpdateExternalEventsConfigurationRequest {
  /**
   * A description of the external event configuration.
   */
  description?: string;
  /**
   * The name of the external event configuration.
   */
  name?: string;
}

export interface UrlCondition {
  /**
   * The comparison operator.
   * Allowed values: containsAll, containsAny, notContainsAll, notContainsAny, equal, notEqual, greaterThan, greaterThanOrEqual, lessThan, lessThanOrEqual, startsWith, endsWith
   */
  operator: "containsAll" | "containsAny" | "notContainsAll" | "notContainsAny" | "equal" | "notEqual" | "greaterThan" | "greaterThanOrEqual" | "lessThan" | "lessThanOrEqual" | "startsWith" | "endsWith";
  /**
   * The URL condition value.
   */
  values: string[];
}

export interface ValidationLimits {
  maxItems?: MaxLength;
  maxLength?: MaxLength;
  maximum?: MaxLength;
  minItems?: MinLength;
  minLength?: MinLength;
  minimum?: MinLength;
}

export interface WebActionEvent {
  /**
   * The action that triggered the event.
   */
  action: EventAction;
  /**
   * The action map that triggered the action.
   */
  actionMap: ActionEventActionMap;
  /**
   * Customer's browser.
   */
  browser: Browser;
  /**
   * Customer's device.
   */
  device: Device;
  /**
   * Code of the error returned when the action fails.
   */
  errorCode?: string;
  /**
   * Message of the error returned when the action fails.
   */
  errorMessage?: string;
  /**
   * Customer's geolocation.
   */
  geolocation?: JourneyGeolocation;
  /**
   * Visitor's IP address.
   */
  ipAddress?: string;
  /**
   * Visitor's IP-based organization or ISP name.
   */
  ipOrganization?: string;
  /**
   * Marketing / traffic source information.
   */
  mktCampaign?: JourneyCampaign;
  /**
   * Milliseconds elapsed until the action is disposed.
   */
  timeToDisposition?: number;
  /**
   * HTTP User-Agent string (see https://tools.ietf.org/html/rfc1945#section-10.15).
   */
  userAgentString: string;
  /**
   * Visit's referrer.
   */
  visitReferrer?: Referrer;
}

export interface WebEvent {
  /**
   * User-defined attributes associated with a particular event.
   */
  attributes: Record<string, CustomEventAttribute>;
  /**
   * Indicates whether the event was produced during an authenticated session.
   */
  authenticated: boolean;
  /**
   * Customer's browser.
   */
  browser: Browser;
  /**
   * Customer's device.
   */
  device: Device;
  /**
   * Represents the action the customer performed. A good event name is typically an object followed by the action performed in past tense (e.g. page_viewed, order_completed, user_registered).
   */
  eventName: string;
  /**
   * Customer's geolocation.
   */
  geolocation?: JourneyGeolocation;
  /**
   * Customer's IP address. May be null if the business configures the tracker to not collect IP addresses.
   */
  ipAddress?: string;
  /**
   * Customer's IP-based organization or ISP name.
   */
  ipOrganization?: string;
  /**
   * Marketing / traffic source information.
   */
  mktCampaign?: JourneyCampaign;
  /**
   * The webpage where the user interaction occurred.
   */
  page: JourneyPage;
  /**
   * Identifies the page URL that originally generated the request for the current page being viewed.
   */
  referrer?: Referrer;
  /**
   * Represents the keywords in a customer search query.
   */
  searchQuery?: string;
  /**
   * The total count of events performed by the customer across all sessions.
   */
  totalEventCount: number;
  /**
   * The total count of pageviews performed by the customer across all sessions.
   */
  totalPageviewCount: number;
  /**
   * User-defined traits associated with a particular event.
   */
  traits: Record<string, CustomEventAttribute>;
  /**
   * HTTP User-Agent string (see https://tools.ietf.org/html/rfc1945#section-10.15).
   */
  userAgentString: string;
}

export interface WebEventBrowser {
  /**
   * Browser family (e.g. Chrome, Safari, Firefox).
   */
  family: string;
  /**
   * Language the browser is set to. Must conform to BCP 47.
   */
  lang?: string;
  /**
   * Browser version (e.g. 68.0.3440.84).
   */
  version: string;
}

export interface WebEventDevice {
  /**
   * Device category.
   * Allowed values: desktop, mobile, tablet, other
   */
  category: "desktop" | "mobile" | "tablet" | "other";
  /**
   * Flag that is true for mobile devices.
   */
  isMobile?: boolean;
  /**
   * Manufacturer of the device.
   */
  manufacturer?: string;
  /**
   * Operating system family.
   */
  osFamily: string;
  /**
   * Operating system version.
   */
  osVersion: string;
  /**
   * Device's screen density, measured as a scale factor where a value of 1 represents a baseline 1:1 ratio of pixels to logical (device-independent) pixels.
   */
  screenDensity?: number;
  /**
   * Device's screen height.
   */
  screenHeight?: number;
  /**
   * Device's screen width.
   */
  screenWidth?: number;
  /**
   * Device type (e.g. iPad, iPhone, Other).
   */
  type: string;
}

export interface WebEventRequest {
  /**
   * User-defined attributes associated with a particular event. These attributes provide additional context about the event. For example, items_in_cart or subscription_level.
   */
  attributes?: Record<string, CustomEventAttribute>;
  /**
   * Customer's browser.
   */
  browser?: WebEventBrowser;
  /**
   * UTC timestamp indicating when the event actually took place, events older than an hour will be rejected. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate: string;
  /**
   * A UUID representing the customer making the request.
   */
  customerCookieId: string;
  /**
   * Customer's device.
   */
  device?: WebEventDevice;
  /**
   * Represents the action the customer performed. Event types are created for each unique event name and can be faceted on in segment conditions. A valid event name must only contain alphanumeric characters and underscores. A good event name is typically an object followed by the action performed in past tense, e.g. page_viewed, order_completed, user_registered.
   */
  eventName: string;
  /**
   * An external identifier for the customer.
   */
  externalId?: string;
  /**
   * Customer's IP address.
   */
  ipAddress?: string;
  /**
   * The webpage where the user interaction occurred.
   */
  page: RequestPage;
  /**
   * Identifies the referrer URL that originally generated the request for the current page being viewed.
   */
  referrerUrl?: string;
  /**
   * Represents the keywords in a customer search query.
   */
  searchQuery?: string;
  /**
   * Traits are attributes intrinsic to the customer that may be sent in selected events, e.g. email, givenName, cellPhone. Traits are used to collect information for identity resolution. For example, the same person might be using an application on different devices which might create two sessions with different customerIds. Additional information can be provided as traits to help link those two sessions and customers to a single external contact through common identifiers that were submitted via a form fill, message, or other input in both sessions.
   */
  traits?: Record<string, CustomEventAttribute>;
  /**
   * Override for HTTP User-Agent string from request header (see https://tools.ietf.org/html/rfc1945#section-10.15).
   */
  userAgentString?: string;
}

export interface WebEventResponse {
  /**
   * User-defined attributes associated with a particular event. These attributes provide additional context about the event. For example, items_in_cart or subscription_level.
   */
  attributes: Record<string, CustomEventAttribute>;
  /**
   * Indicates whether the event was produced during an authenticated session.
   */
  authenticated: boolean;
  /**
   * Customer's browser.
   */
  browser: WebEventBrowser;
  /**
   * UTC timestamp indicating when the event actually took place, events older than an hour will be rejected. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate: string;
  /**
   * Identifier of the customer in the source of the event.
   */
  customerId: string;
  /**
   * Type of identifier for the customer ID (e.g., cookie).
   */
  customerIdType: string;
  /**
   * Customer's device.
   */
  device: WebEventDevice;
  /**
   * Represents the action the customer performed. Event types are created for each unique event name and can be faceted on in segment conditions. A valid event name must only contain alphanumeric characters and underscores. A good event name is typically an object followed by the action performed in past tense, e.g. page_viewed, order_completed, user_registered.
   */
  eventName: string;
  /**
   * An external identifier for the customer.
   */
  externalId?: string;
  /**
   * Customer's geolocation.
   */
  geolocation?: JourneyGeolocation;
  /**
   * Customer's IP-based organization or ISP name.
   */
  ipOrganization?: string;
  /**
   * Urchin Tracking Module (UTM) parameters used to track the effectiveness of online marketing campaigns.
   */
  mktCampaign?: JourneyCampaign;
  /**
   * The webpage where the user interaction occurred.
   */
  page: ResponsePage;
  /**
   * Identifies the web page that originally generated the request for the current page being viewed.
   */
  referrer?: Referrer;
  /**
   * Represents the keywords in a customer search query.
   */
  searchQuery?: string;
  /**
   * The session that the event belongs to.
   */
  session: WebEventResponseSession;
  /**
   * Traits are attributes intrinsic to the customer that may be sent in selected events, (e.g. email, givenName, cellPhone). Traits are used to collect information for identity resolution. For example, the same person might be using an application on different devices which might create two sessions with different customerIds. Additional information can be provided as traits to help link those two sessions and customers to a single external contact through common identifiers that were submitted via a form fill, message, or other input in both sessions.
   */
  traits: Record<string, CustomEventAttribute>;
  /**
   * HTTP User-Agent string (see https://tools.ietf.org/html/rfc1945#section-10.15).
   */
  userAgentString: string;
}

export interface WebEventResponseSession {
  /**
   * Date of the session's first event, that is when the session starts. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate: string;
  /**
   * Indicates how long the customer has been on the site within this session.
   */
  durationInSeconds: number;
  /**
   * The count of all events recorded during this session.
   */
  eventCount: number;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The count of all pageviews performed during this session.
   */
  pageviewCount: number;
  /**
   * The referrer of the first event in the web session.
   */
  referrer?: Referrer;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface WebMessagingOfferFields {
  /**
   * Flow to be invoked, overrides default flow when specified.
   */
  architectFlow?: AddressableEntityRef;
  /**
   * Text value to be used when inviting a visitor to engage with a web messaging offer.
   */
  offerText?: string;
}

export interface WebMessagingOfferProperties {
  /**
   * Text value to be used when inviting a visitor to engage with a web messaging offer.
   */
  offerText?: string;
}

/** Options for {@link deleteJourneyActionmap}. */
export interface deleteJourneyActionmapOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteJourneyActionmap calls the DELETE /api/v2/journey/actionmaps/{actionMapId} endpoint. Delete single action map.
 */
export declare function deleteJourneyActionmap(
  client: GenesysPKCEClient,
  actionMapId: string,
  options?: deleteJourneyActionmapOptions
): Promise<void>;

/** Options for {@link deleteJourneyActiontemplate}. */
export interface deleteJourneyActiontemplateOptions {
  /**
   * Determines whether Action Template should be soft-deleted (have it's state set to deleted) or hard-deleted (permanently removed). Set to false (soft-delete) by default.
   */
  hardDelete?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteJourneyActiontemplate calls the DELETE /api/v2/journey/actiontemplates/{actionTemplateId} endpoint. Delete a single action template.
 */
export declare function deleteJourneyActiontemplate(
  client: GenesysPKCEClient,
  actionTemplateId: string,
  options?: deleteJourneyActiontemplateOptions
): Promise<void>;

/** Options for {@link deleteJourneyExternaleventsConfiguration}. */
export interface deleteJourneyExternaleventsConfigurationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteJourneyExternaleventsConfiguration calls the DELETE /api/v2/journey/externalevents/configurations/{configId} endpoint. Delete an external events configuration.
 */
export declare function deleteJourneyExternaleventsConfiguration(
  client: GenesysPKCEClient,
  configId: string,
  options?: deleteJourneyExternaleventsConfigurationOptions
): Promise<void>;

/** Options for {@link deleteJourneyExternaleventsSchema}. */
export interface deleteJourneyExternaleventsSchemaOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteJourneyExternaleventsSchema calls the DELETE /api/v2/journey/externalevents/schemas/{schemaId} endpoint. Delete a schema
 */
export declare function deleteJourneyExternaleventsSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: deleteJourneyExternaleventsSchemaOptions
): Promise<void>;

/** Options for {@link deleteJourneyOutcomesPredictor}. */
export interface deleteJourneyOutcomesPredictorOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteJourneyOutcomesPredictor calls the DELETE /api/v2/journey/outcomes/predictors/{predictorId} endpoint. Deprecated. Delete an outcome predictor.
 * 
 * Journey Outcomes is being removed. See https://help.genesys.cloud/announcements/genesys-cloud/deprecation-journey-outcomes/
 * @deprecated
 */
export declare function deleteJourneyOutcomesPredictor(
  client: GenesysPKCEClient,
  predictorId: string,
  options?: deleteJourneyOutcomesPredictorOptions
): Promise<void>;

/** Options for {@link deleteJourneySegment}. */
export interface deleteJourneySegmentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteJourneySegment calls the DELETE /api/v2/journey/segments/{segmentId} endpoint. Delete a segment.
 */
export declare function deleteJourneySegment(
  client: GenesysPKCEClient,
  segmentId: string,
  options?: deleteJourneySegmentOptions
): Promise<void>;

/** Options for {@link deleteJourneyView}. */
export interface deleteJourneyViewOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteJourneyView calls the DELETE /api/v2/journey/views/{viewId} endpoint. Delete a Journey View by ID
 * 
 * deletes all versions
 */
export declare function deleteJourneyView(
  client: GenesysPKCEClient,
  viewId: string,
  options?: deleteJourneyViewOptions
): Promise<void>;

/** Options for {@link deleteJourneyViewSchedules}. */
export interface deleteJourneyViewSchedulesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteJourneyViewSchedules calls the DELETE /api/v2/journey/views/{viewId}/schedules endpoint. Delete the Schedule of a JourneyView
 */
export declare function deleteJourneyViewSchedules(
  client: GenesysPKCEClient,
  viewId: string,
  options?: deleteJourneyViewSchedulesOptions
): Promise<JourneyViewSchedule>;

/** Options for {@link getJourneyActionmap}. */
export interface getJourneyActionmapOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyActionmap calls the GET /api/v2/journey/actionmaps/{actionMapId} endpoint. Retrieve a single action map.
 */
export declare function getJourneyActionmap(
  client: GenesysPKCEClient,
  actionMapId: string,
  options?: getJourneyActionmapOptions
): Promise<ActionMap>;

/** Options for {@link getJourneyActionmaps}. */
export interface getJourneyActionmapsOptions {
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
  /**
   * Field(s) to sort by. Prefix with '-' for descending (e.g. sortBy=displayName,-createdDate).
   */
  sortBy?: string;
  /**
   * Field to filter by (e.g. filterField=weight or filterField=action.actionTemplate.id). Requires 'filterField' to also be set.
   */
  filterField?: string;
  /**
   * Value to filter by. Requires 'filterValue' to also be set.
   */
  filterValue?: string;
  /**
   * IDs of action maps to return. Use of this parameter is not compatible with pagination, filtering, sorting or querying. A maximum of 100 action maps are allowed per request.
   */
  actionMapIds?: string[];
  /**
   * Action Map field(s) to query on. Requires 'queryValue' to also be set.
   */
  queryFields?: string[];
  /**
   * Value to query on using fuzzy matching. Requires 'queryFields' to also be set.
   */
  queryValue?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyActionmaps calls the GET /api/v2/journey/actionmaps endpoint. Retrieve all action maps.
 */
export declare function getJourneyActionmaps(
  client: GenesysPKCEClient,
  options?: getJourneyActionmapsOptions
): Promise<ActionMapListing>;

/**
 * getJourneyActionmapsAllPages calls the GET /api/v2/journey/actionmaps endpoint for every page and returns all entities. Retrieve all action maps.
 */
export declare function getJourneyActionmapsAllPages(
  client: GenesysPKCEClient,
  options?: getJourneyActionmapsOptions
): Promise<ActionMap[]>;

/** Options for {@link getJourneyActionmapsEstimatesJob}. */
export interface getJourneyActionmapsEstimatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyActionmapsEstimatesJob calls the GET /api/v2/journey/actionmaps/estimates/jobs/{jobId} endpoint. Deprecated. Get status of job.
 * 
 * Journey Outcomes is being removed. See https://help.genesys.cloud/announcements/genesys-cloud/deprecation-journey-outcomes/
 * @deprecated
 */
export declare function getJourneyActionmapsEstimatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getJourneyActionmapsEstimatesJobOptions
): Promise<string>;

/** Options for {@link getJourneyActionmapsEstimatesJobResults}. */
export interface getJourneyActionmapsEstimatesJobResultsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyActionmapsEstimatesJobResults calls the GET /api/v2/journey/actionmaps/estimates/jobs/{jobId}/results endpoint. Deprecated. Get estimates from completed job.
 * 
 * Journey Outcomes is being removed. See https://help.genesys.cloud/announcements/genesys-cloud/deprecation-journey-outcomes/
 * @deprecated
 */
export declare function getJourneyActionmapsEstimatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getJourneyActionmapsEstimatesJobResultsOptions
): Promise<ActionMapEstimateResult>;

/** Options for {@link getJourneyActiontarget}. */
export interface getJourneyActiontargetOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyActiontarget calls the GET /api/v2/journey/actiontargets/{actionTargetId} endpoint. Deprecated. Retrieve a single action target.
 * 
 * ACD Chat v2.0 in Genesys Predictive Engagement is deprecated and being removed. See https://community.genesys.com/discussion/deprecation-acd-chat-v20-support-in-genesys-predictive-engagement
 * @deprecated
 */
export declare function getJourneyActiontarget(
  client: GenesysPKCEClient,
  actionTargetId: string,
  options?: getJourneyActiontargetOptions
): Promise<ActionTarget>;

/** Options for {@link getJourneyActiontargets}. */
export interface getJourneyActiontargetsOptions {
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
 * getJourneyActiontargets calls the GET /api/v2/journey/actiontargets endpoint. Deprecated. Retrieve all action targets.
 * 
 * ACD Chat v2.0 in Genesys Predictive Engagement is deprecated and being removed. See https://community.genesys.com/discussion/deprecation-acd-chat-v20-support-in-genesys-predictive-engagement
 * @deprecated
 */
export declare function getJourneyActiontargets(
  client: GenesysPKCEClient,
  options?: getJourneyActiontargetsOptions
): Promise<ActionTargetListing>;

/**
 * getJourneyActiontargetsAllPages calls the GET /api/v2/journey/actiontargets endpoint for every page and returns all entities. Deprecated. Retrieve all action targets.
 * 
 * ACD Chat v2.0 in Genesys Predictive Engagement is deprecated and being removed. See https://community.genesys.com/discussion/deprecation-acd-chat-v20-support-in-genesys-predictive-engagement
 * @deprecated
 */
export declare function getJourneyActiontargetsAllPages(
  client: GenesysPKCEClient,
  options?: getJourneyActiontargetsOptions
): Promise<ActionTarget[]>;

/** Options for {@link getJourneyActiontemplate}. */
export interface getJourneyActiontemplateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyActiontemplate calls the GET /api/v2/journey/actiontemplates/{actionTemplateId} endpoint. Retrieve a single action template.
 */
export declare function getJourneyActiontemplate(
  client: GenesysPKCEClient,
  actionTemplateId: string,
  options?: getJourneyActiontemplateOptions
): Promise<ActionTemplate>;

/** Options for {@link getJourneyActiontemplates}. */
export interface getJourneyActiontemplatesOptions {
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
  /**
   * Field(s) to sort by. Prefix with '-' for descending (e.g. sortBy=name,-createdDate).
   */
  sortBy?: string;
  /**
   * Media type
   * Allowed values: webMessagingOffer, contentOffer, integrationAction, architectFlow, openAction
   */
  mediaType?: "webMessagingOffer" | "contentOffer" | "integrationAction" | "architectFlow" | "openAction";
  /**
   * Action template state.
   * Allowed values: Active, Inactive, Deleted
   */
  state?: "Active" | "Inactive" | "Deleted";
  /**
   * ActionTemplate field(s) to query on. Requires 'queryValue' to also be set.
   */
  queryFields?: string[];
  /**
   * Value to query on using fuzzy matching. Requires 'queryFields' to also be set.
   */
  queryValue?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyActiontemplates calls the GET /api/v2/journey/actiontemplates endpoint. Retrieve all action templates.
 */
export declare function getJourneyActiontemplates(
  client: GenesysPKCEClient,
  options?: getJourneyActiontemplatesOptions
): Promise<ActionTemplateListing>;

/**
 * getJourneyActiontemplatesAllPages calls the GET /api/v2/journey/actiontemplates endpoint for every page and returns all entities. Retrieve all action templates.
 */
export declare function getJourneyActiontemplatesAllPages(
  client: GenesysPKCEClient,
  options?: getJourneyActiontemplatesOptions
): Promise<ActionTemplate[]>;

/** Options for {@link getJourneyDeploymentCustomerPing}. */
export interface getJourneyDeploymentCustomerPingOptions {
  /**
   * Document Location: 1) Web Page URL if overridden or URL fragment identifier (window.location.hash). OR  2) Application screen name that the ping request was sent from in the app. e.g. 'home' or 'help. Pings without this parameter will not return actions.
   */
  dl?: string;
  /**
   * Document Title.  A human readable name for the page or screen
   */
  dt?: string;
  /**
   * Namespace of the application (e.g. com.genesys.bancodinero). Used for domain filtering in application sessions
   */
  appNamespace?: string;
  /**
   * UUID of the customer session. Use the same Session Id for all pings, AppEvents and ActionEvents in the session
   */
  sessionId?: string;
  /**
   * How long (milliseconds) since the last app event or beacon was sent. The response may return a pollInternvalMilliseconds to reduce the frequency of pings.
   */
  sinceLastBeaconMilliseconds?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyDeploymentCustomerPing calls the GET /api/v2/journey/deployments/{deploymentId}/customers/{customerCookieId}/ping endpoint. Send a ping.
 */
export declare function getJourneyDeploymentCustomerPing(
  client: GenesysPKCEClient,
  deploymentId: string,
  customerCookieId: string,
  options?: getJourneyDeploymentCustomerPingOptions
): Promise<DeploymentPing>;

/** Options for {@link getJourneyExternaleventsConfiguration}. */
export interface getJourneyExternaleventsConfigurationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyExternaleventsConfiguration calls the GET /api/v2/journey/externalevents/configurations/{configId} endpoint. Get an external events configuration
 */
export declare function getJourneyExternaleventsConfiguration(
  client: GenesysPKCEClient,
  configId: string,
  options?: getJourneyExternaleventsConfigurationOptions
): Promise<ExternalEventsConfiguration>;

/** Options for {@link getJourneyExternaleventsConfigurations}. */
export interface getJourneyExternaleventsConfigurationsOptions {
  /**
   * Page size
   * Default: 20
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
 * getJourneyExternaleventsConfigurations calls the GET /api/v2/journey/externalevents/configurations endpoint. Get all external event configurations.
 */
export declare function getJourneyExternaleventsConfigurations(
  client: GenesysPKCEClient,
  options?: getJourneyExternaleventsConfigurationsOptions
): Promise<ExternalEventsConfigurationListing>;

/**
 * getJourneyExternaleventsConfigurationsAllPages calls the GET /api/v2/journey/externalevents/configurations endpoint for every page and returns all entities. Get all external event configurations.
 */
export declare function getJourneyExternaleventsConfigurationsAllPages(
  client: GenesysPKCEClient,
  options?: getJourneyExternaleventsConfigurationsOptions
): Promise<ExternalEventsConfiguration[]>;

/** Options for {@link getJourneyExternaleventsSchema}. */
export interface getJourneyExternaleventsSchemaOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyExternaleventsSchema calls the GET /api/v2/journey/externalevents/schemas/{schemaId} endpoint. Get a schema
 */
export declare function getJourneyExternaleventsSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: getJourneyExternaleventsSchemaOptions
): Promise<JourneyExternalEventsSchema>;

/** Options for {@link getJourneyExternaleventsSchemaVersion}. */
export interface getJourneyExternaleventsSchemaVersionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyExternaleventsSchemaVersion calls the GET /api/v2/journey/externalevents/schemas/{schemaId}/versions/{versionId} endpoint. Get a specific version of a schema
 */
export declare function getJourneyExternaleventsSchemaVersion(
  client: GenesysPKCEClient,
  schemaId: string,
  versionId: string,
  options?: getJourneyExternaleventsSchemaVersionOptions
): Promise<JourneyExternalEventsSchema>;

/** Options for {@link getJourneyExternaleventsSchemaVersions}. */
export interface getJourneyExternaleventsSchemaVersionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyExternaleventsSchemaVersions calls the GET /api/v2/journey/externalevents/schemas/{schemaId}/versions endpoint. Get all versions of a External Events schema
 */
export declare function getJourneyExternaleventsSchemaVersions(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: getJourneyExternaleventsSchemaVersionsOptions
): Promise<JourneyExternalEventsSchemaListing>;

/** Options for {@link getJourneyExternaleventsSchemas}. */
export interface getJourneyExternaleventsSchemasOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyExternaleventsSchemas calls the GET /api/v2/journey/externalevents/schemas endpoint. Get a list of schemas.
 */
export declare function getJourneyExternaleventsSchemas(
  client: GenesysPKCEClient,
  options?: getJourneyExternaleventsSchemasOptions
): Promise<JourneyExternalEventsSchemaListing>;

/** Options for {@link getJourneyExternaleventsSchemasCoretype}. */
export interface getJourneyExternaleventsSchemasCoretypeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyExternaleventsSchemasCoretype calls the GET /api/v2/journey/externalevents/schemas/coretypes/{coreTypeName} endpoint. Get a core type from which all schemas are built
 */
export declare function getJourneyExternaleventsSchemasCoretype(
  client: GenesysPKCEClient,
  coreTypeName: string,
  options?: getJourneyExternaleventsSchemasCoretypeOptions
): Promise<Coretype>;

/** Options for {@link getJourneyExternaleventsSchemasCoretypes}. */
export interface getJourneyExternaleventsSchemasCoretypesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyExternaleventsSchemasCoretypes calls the GET /api/v2/journey/externalevents/schemas/coretypes endpoint. Get the list of core types enabled for a specific namespace.
 */
export declare function getJourneyExternaleventsSchemasCoretypes(
  client: GenesysPKCEClient,
  options?: getJourneyExternaleventsSchemasCoretypesOptions
): Promise<CoretypeListing>;

/** Options for {@link getJourneyExternaleventsSchemasLimits}. */
export interface getJourneyExternaleventsSchemasLimitsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyExternaleventsSchemasLimits calls the GET /api/v2/journey/externalevents/schemas/limits endpoint. Get quantitative limits on schemas
 */
export declare function getJourneyExternaleventsSchemasLimits(
  client: GenesysPKCEClient,
  options?: getJourneyExternaleventsSchemasLimitsOptions
): Promise<SchemaQuantityLimits>;

/** Options for {@link getJourneyOutcomesPredictor}. */
export interface getJourneyOutcomesPredictorOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyOutcomesPredictor calls the GET /api/v2/journey/outcomes/predictors/{predictorId} endpoint. Deprecated. Retrieve a single outcome predictor.
 * 
 * Journey Outcomes is being removed. See https://help.genesys.cloud/announcements/genesys-cloud/deprecation-journey-outcomes/
 * @deprecated
 */
export declare function getJourneyOutcomesPredictor(
  client: GenesysPKCEClient,
  predictorId: string,
  options?: getJourneyOutcomesPredictorOptions
): Promise<OutcomePredictor>;

/** Options for {@link getJourneyOutcomesPredictors}. */
export interface getJourneyOutcomesPredictorsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyOutcomesPredictors calls the GET /api/v2/journey/outcomes/predictors endpoint. Deprecated. Retrieve all outcome predictors.
 * 
 * Journey Outcomes is being removed. See https://help.genesys.cloud/announcements/genesys-cloud/deprecation-journey-outcomes/
 * @deprecated
 */
export declare function getJourneyOutcomesPredictors(
  client: GenesysPKCEClient,
  options?: getJourneyOutcomesPredictorsOptions
): Promise<OutcomePredictorListing>;

/** Options for {@link getJourneySegment}. */
export interface getJourneySegmentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneySegment calls the GET /api/v2/journey/segments/{segmentId} endpoint. Retrieve a single segment.
 */
export declare function getJourneySegment(
  client: GenesysPKCEClient,
  segmentId: string,
  options?: getJourneySegmentOptions
): Promise<JourneySegment>;

/** Options for {@link getJourneySegments}. */
export interface getJourneySegmentsOptions {
  /**
   * Field(s) to sort by. The response can be sorted by any first level property on the Segment response. Prefix with '-' for descending (e.g. sortBy=displayName,-createdDate).
   */
  sortBy?: string;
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
   * Determines whether or not to show only active segments.
   */
  isActive?: boolean;
  /**
   * IDs of segments to return. Use of this parameter is not compatible with pagination, sorting or querying. A maximum of 100 segments are allowed per request.
   */
  segmentIds?: string[];
  /**
   * Segment field(s) to query on. Requires 'queryValue' to also be set.
   */
  queryFields?: string[];
  /**
   * Value to query on using fuzzy matching. Requires 'queryFields' to also be set.
   */
  queryValue?: string;
  /**
   * Display names of segments to return. Case-insensitive matching. Maximum of 5. Must not contain exact duplicates (case-sensitive). Use of this parameter is not compatible with pagination or sorting or querying or segmentIds.
   */
  displayNames?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneySegments calls the GET /api/v2/journey/segments endpoint. Retrieve all segments.
 */
export declare function getJourneySegments(
  client: GenesysPKCEClient,
  options?: getJourneySegmentsOptions
): Promise<SegmentListing>;

/**
 * getJourneySegmentsAllPages calls the GET /api/v2/journey/segments endpoint for every page and returns all entities. Retrieve all segments.
 */
export declare function getJourneySegmentsAllPages(
  client: GenesysPKCEClient,
  options?: getJourneySegmentsOptions
): Promise<JourneySegment[]>;

/** Options for {@link getJourneySession}. */
export interface getJourneySessionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneySession calls the GET /api/v2/journey/sessions/{sessionId} endpoint. Retrieve a single session.
 */
export declare function getJourneySession(
  client: GenesysPKCEClient,
  sessionId: string,
  options?: getJourneySessionOptions
): Promise<Session>;

/** Options for {@link getJourneySessionEvents}. */
export interface getJourneySessionEventsOptions {
  /**
   * Number of entities to return. Maximum of 200.
   */
  pageSize?: string;
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * A comma separated list of journey event types to include in the results.
   * Allowed values: com.genesys.journey.OutcomeAchievedEvent, com.genesys.journey.SegmentAssignmentEvent, com.genesys.journey.WebActionEvent, com.genesys.journey.WebEvent, com.genesys.journey.AppEvent
   */
  eventType?: "com.genesys.journey.OutcomeAchievedEvent" | "com.genesys.journey.SegmentAssignmentEvent" | "com.genesys.journey.WebActionEvent" | "com.genesys.journey.WebEvent" | "com.genesys.journey.AppEvent";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneySessionEvents calls the GET /api/v2/journey/sessions/{sessionId}/events endpoint. Retrieve all events for a given session.
 */
export declare function getJourneySessionEvents(
  client: GenesysPKCEClient,
  sessionId: string,
  options?: getJourneySessionEventsOptions
): Promise<EventListing>;

/** Options for {@link getJourneySessionOutcomescores}. */
export interface getJourneySessionOutcomescoresOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneySessionOutcomescores calls the GET /api/v2/journey/sessions/{sessionId}/outcomescores endpoint. Deprecated. Retrieve latest outcome score associated with a session for all outcomes.
 * 
 * Journey Outcomes is being removed. See https://help.genesys.cloud/announcements/genesys-cloud/deprecation-journey-outcomes/
 * @deprecated
 */
export declare function getJourneySessionOutcomescores(
  client: GenesysPKCEClient,
  sessionId: string,
  options?: getJourneySessionOutcomescoresOptions
): Promise<OutcomeScoresResult>;

/** Options for {@link getJourneyView}. */
export interface getJourneyViewOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyView calls the GET /api/v2/journey/views/{viewId} endpoint. Get a Journey View by ID
 * 
 * returns the latest version
 */
export declare function getJourneyView(
  client: GenesysPKCEClient,
  viewId: string,
  options?: getJourneyViewOptions
): Promise<JourneyView>;

/** Options for {@link getJourneyViewSchedules}. */
export interface getJourneyViewSchedulesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyViewSchedules calls the GET /api/v2/journey/views/{viewId}/schedules endpoint. Get the Schedule for a JourneyView
 */
export declare function getJourneyViewSchedules(
  client: GenesysPKCEClient,
  viewId: string,
  options?: getJourneyViewSchedulesOptions
): Promise<JourneyViewSchedule>;

/** Options for {@link getJourneyViewVersion}. */
export interface getJourneyViewVersionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyViewVersion calls the GET /api/v2/journey/views/{viewId}/versions/{versionId} endpoint. Get a Journey View by ID and version
 */
export declare function getJourneyViewVersion(
  client: GenesysPKCEClient,
  viewId: string,
  versionId: string,
  options?: getJourneyViewVersionOptions
): Promise<JourneyView>;

/** Options for {@link getJourneyViewVersionChart}. */
export interface getJourneyViewVersionChartOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyViewVersionChart calls the GET /api/v2/journey/views/{viewId}/versions/{journeyViewVersion}/charts/{chartId} endpoint. Get a Chart by ID
 * 
 * returns the latest version
 */
export declare function getJourneyViewVersionChart(
  client: GenesysPKCEClient,
  viewId: string,
  journeyViewVersion: string,
  chartId: string,
  options?: getJourneyViewVersionChartOptions
): Promise<JourneyViewChart>;

/** Options for {@link getJourneyViewVersionChartVersion}. */
export interface getJourneyViewVersionChartVersionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyViewVersionChartVersion calls the GET /api/v2/journey/views/{viewId}/versions/{journeyViewVersion}/charts/{chartId}/versions/{chartVersion} endpoint. Get a Chart by ID and version
 */
export declare function getJourneyViewVersionChartVersion(
  client: GenesysPKCEClient,
  viewId: string,
  journeyViewVersion: string,
  chartId: string,
  chartVersion: string,
  options?: getJourneyViewVersionChartVersionOptions
): Promise<JourneyViewChart>;

/** Options for {@link getJourneyViewVersionJob}. */
export interface getJourneyViewVersionJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyViewVersionJob calls the GET /api/v2/journey/views/{viewId}/versions/{journeyVersionId}/jobs/{jobId} endpoint. Get the job for a journey view version.
 */
export declare function getJourneyViewVersionJob(
  client: GenesysPKCEClient,
  viewId: string,
  journeyVersionId: string,
  jobId: string,
  options?: getJourneyViewVersionJobOptions
): Promise<JourneyViewJob>;

/** Options for {@link getJourneyViewVersionJobResults}. */
export interface getJourneyViewVersionJobResultsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyViewVersionJobResults calls the GET /api/v2/journey/views/{viewId}/versions/{journeyViewVersion}/jobs/{jobId}/results endpoint. Get the result of a job for a journey view version.
 */
export declare function getJourneyViewVersionJobResults(
  client: GenesysPKCEClient,
  viewId: string,
  journeyViewVersion: string,
  jobId: string,
  options?: getJourneyViewVersionJobResultsOptions
): Promise<JourneyViewResult>;

/** Options for {@link getJourneyViewVersionJobResultsChart}. */
export interface getJourneyViewVersionJobResultsChartOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyViewVersionJobResultsChart calls the GET /api/v2/journey/views/{viewId}/versions/{journeyVersionId}/jobs/{jobId}/results/charts/{chartId} endpoint. Get the chart result associated with a journey view job.
 */
export declare function getJourneyViewVersionJobResultsChart(
  client: GenesysPKCEClient,
  viewId: string,
  journeyVersionId: string,
  jobId: string,
  chartId: string,
  options?: getJourneyViewVersionJobResultsChartOptions
): Promise<JourneyViewChartResult>;

/** Options for {@link getJourneyViewVersionJobsLatest}. */
export interface getJourneyViewVersionJobsLatestOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyViewVersionJobsLatest calls the GET /api/v2/journey/views/{viewId}/versions/{journeyVersionId}/jobs/latest endpoint. Get the latest job of a journey view version.
 */
export declare function getJourneyViewVersionJobsLatest(
  client: GenesysPKCEClient,
  viewId: string,
  journeyVersionId: string,
  options?: getJourneyViewVersionJobsLatestOptions
): Promise<JourneyViewJob>;

/** Options for {@link getJourneyViews}. */
export interface getJourneyViewsOptions {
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
  /**
   * Journey View Name or Created By
   */
  nameOrCreatedBy?: string;
  /**
   * Parameter to request additional data to return in Journey payload
   * Allowed values: charts
   */
  expand?: "charts";
  /**
   * Parameter to request a list of Journey Views by id, separated by commas. Limit of 100 items.
   */
  id?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyViews calls the GET /api/v2/journey/views endpoint. Get a list of Journey Views
 */
export declare function getJourneyViews(
  client: GenesysPKCEClient,
  options?: getJourneyViewsOptions
): Promise<JourneyViewListing>;

/**
 * getJourneyViewsAllPages calls the GET /api/v2/journey/views endpoint for every page and returns all entities. Get a list of Journey Views
 */
export declare function getJourneyViewsAllPages(
  client: GenesysPKCEClient,
  options?: getJourneyViewsOptions
): Promise<JourneyView[]>;

/** Options for {@link getJourneyViewsDataDetails}. */
export interface getJourneyViewsDataDetailsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyViewsDataDetails calls the GET /api/v2/journey/views/data/details endpoint. Get details about the data available for journey queries including oldest and newest event dates
 */
export declare function getJourneyViewsDataDetails(
  client: GenesysPKCEClient,
  options?: getJourneyViewsDataDetailsOptions
): Promise<DataRange>;

/** Options for {@link getJourneyViewsEffortScores}. */
export interface getJourneyViewsEffortScoresOptions {
  /**
   * Trailing window length, in days (window always includes today)
   * Default: 30
   */
  days?: number;
  /**
   * Effort score band to filter by
   * Allowed values: VeryLow, Low, High, VeryHigh, All
   * Default: All
   */
  band?: "VeryLow" | "Low" | "High" | "VeryHigh" | "All";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyViewsEffortScores calls the GET /api/v2/journey/views/effort/scores endpoint. Get effort score data
 */
export declare function getJourneyViewsEffortScores(
  client: GenesysPKCEClient,
  options?: getJourneyViewsEffortScoresOptions
): Promise<EffortScoreResponse>;

/** Options for {@link getJourneyViewsEventdefinition}. */
export interface getJourneyViewsEventdefinitionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyViewsEventdefinition calls the GET /api/v2/journey/views/eventdefinitions/{eventDefinitionId} endpoint. Get an Event Definition
 */
export declare function getJourneyViewsEventdefinition(
  client: GenesysPKCEClient,
  eventDefinitionId: string,
  options?: getJourneyViewsEventdefinitionOptions
): Promise<JourneyEventDefinition>;

/** Options for {@link getJourneyViewsEventdefinitions}. */
export interface getJourneyViewsEventdefinitionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyViewsEventdefinitions calls the GET /api/v2/journey/views/eventdefinitions endpoint. Get a list of Event Definitions
 */
export declare function getJourneyViewsEventdefinitions(
  client: GenesysPKCEClient,
  options?: getJourneyViewsEventdefinitionsOptions
): Promise<JourneyEventDefinitionListing>;

/** Options for {@link getJourneyViewsEventdefinitionsExternal}. */
export interface getJourneyViewsEventdefinitionsExternalOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyViewsEventdefinitionsExternal calls the GET /api/v2/journey/views/eventdefinitions/external endpoint. Get external events for journey views
 */
export declare function getJourneyViewsEventdefinitionsExternal(
  client: GenesysPKCEClient,
  options?: getJourneyViewsEventdefinitionsExternalOptions
): Promise<GetExternalEventsResponse>;

/** Options for {@link getJourneyViewsEventdefinitionsExternalChanges}. */
export interface getJourneyViewsEventdefinitionsExternalChangesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyViewsEventdefinitionsExternalChanges calls the GET /api/v2/journey/views/eventdefinitions/external/changes endpoint. Get changes in external event definitions
 */
export declare function getJourneyViewsEventdefinitionsExternalChanges(
  client: GenesysPKCEClient,
  options?: getJourneyViewsEventdefinitionsExternalChangesOptions
): Promise<ExternalEventChangesResponse>;

/** Options for {@link getJourneyViewsJobs}. */
export interface getJourneyViewsJobsOptions {
  /**
   * The number of the page to return
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Max number of entities to return
   * Default: 25
   */
  pageSize?: number;
  /**
   * An absolute timeframe for filtering the jobs, expressed as an ISO 8601 interval.
   */
  interval?: string;
  /**
   * Job statuses to filter for
   */
  statuses?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyViewsJobs calls the GET /api/v2/journey/views/jobs endpoint. Get the jobs for an organization.
 */
export declare function getJourneyViewsJobs(
  client: GenesysPKCEClient,
  options?: getJourneyViewsJobsOptions
): Promise<JourneyViewJobListing>;

/**
 * getJourneyViewsJobsAllPages calls the GET /api/v2/journey/views/jobs endpoint for every page and returns all entities. Get the jobs for an organization.
 */
export declare function getJourneyViewsJobsAllPages(
  client: GenesysPKCEClient,
  options?: getJourneyViewsJobsOptions
): Promise<JourneyViewJob[]>;

/** Options for {@link getJourneyViewsJobsMe}. */
export interface getJourneyViewsJobsMeOptions {
  /**
   * The number of the page to return
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Max number of entities to return
   * Default: 25
   */
  pageSize?: number;
  /**
   * An absolute timeframe for filtering the jobs, expressed as an ISO 8601 interval.
   */
  interval?: string;
  /**
   * Job statuses to filter for
   */
  statuses?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyViewsJobsMe calls the GET /api/v2/journey/views/jobs/me endpoint. Get my jobs
 */
export declare function getJourneyViewsJobsMe(
  client: GenesysPKCEClient,
  options?: getJourneyViewsJobsMeOptions
): Promise<JourneyViewJobListing>;

/**
 * getJourneyViewsJobsMeAllPages calls the GET /api/v2/journey/views/jobs/me endpoint for every page and returns all entities. Get my jobs
 */
export declare function getJourneyViewsJobsMeAllPages(
  client: GenesysPKCEClient,
  options?: getJourneyViewsJobsMeOptions
): Promise<JourneyViewJob[]>;

/** Options for {@link getJourneyViewsSchedules}. */
export interface getJourneyViewsSchedulesOptions {
  /**
   * The number of the page to return
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Max number of entities to return
   * Default: 25
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getJourneyViewsSchedules calls the GET /api/v2/journey/views/schedules endpoint. Get the journey schedules for an organization.
 */
export declare function getJourneyViewsSchedules(
  client: GenesysPKCEClient,
  options?: getJourneyViewsSchedulesOptions
): Promise<JourneyViewScheduleListing>;

/**
 * getJourneyViewsSchedulesAllPages calls the GET /api/v2/journey/views/schedules endpoint for every page and returns all entities. Get the journey schedules for an organization.
 */
export declare function getJourneyViewsSchedulesAllPages(
  client: GenesysPKCEClient,
  options?: getJourneyViewsSchedulesOptions
): Promise<JourneyViewSchedule[]>;

/** Options for {@link patchJourneyActionmap}. */
export interface patchJourneyActionmapOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchJourneyActionmap calls the PATCH /api/v2/journey/actionmaps/{actionMapId} endpoint. Update single action map.
 */
export declare function patchJourneyActionmap(
  client: GenesysPKCEClient,
  actionMapId: string,
  body: PatchActionMap,
  options?: patchJourneyActionmapOptions
): Promise<ActionMap>;

/** Options for {@link patchJourneyActiontemplate}. */
export interface patchJourneyActiontemplateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchJourneyActiontemplate calls the PATCH /api/v2/journey/actiontemplates/{actionTemplateId} endpoint. Update a single action template.
 */
export declare function patchJourneyActiontemplate(
  client: GenesysPKCEClient,
  actionTemplateId: string,
  body: PatchActionTemplate,
  options?: patchJourneyActiontemplateOptions
): Promise<ActionTemplate>;

/** Options for {@link patchJourneyExternaleventsConfiguration}. */
export interface patchJourneyExternaleventsConfigurationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchJourneyExternaleventsConfiguration calls the PATCH /api/v2/journey/externalevents/configurations/{configId} endpoint. Update an external events configuration.
 */
export declare function patchJourneyExternaleventsConfiguration(
  client: GenesysPKCEClient,
  configId: string,
  body: UpdateExternalEventsConfigurationRequest,
  options?: patchJourneyExternaleventsConfigurationOptions
): Promise<ExternalEventsConfiguration>;

/** Options for {@link patchJourneySegment}. */
export interface patchJourneySegmentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchJourneySegment calls the PATCH /api/v2/journey/segments/{segmentId} endpoint. Update a segment.
 */
export declare function patchJourneySegment(
  client: GenesysPKCEClient,
  segmentId: string,
  body: PatchSegment,
  options?: patchJourneySegmentOptions
): Promise<JourneySegment>;

/** Options for {@link patchJourneyViewVersionJob}. */
export interface patchJourneyViewVersionJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchJourneyViewVersionJob calls the PATCH /api/v2/journey/views/{viewId}/versions/{journeyVersionId}/jobs/{jobId} endpoint. Update the job for a journey view version. Only the status can be changed and only to Cancelled
 */
export declare function patchJourneyViewVersionJob(
  client: GenesysPKCEClient,
  viewId: string,
  journeyVersionId: string,
  jobId: string,
  body: JourneyViewJob,
  options?: patchJourneyViewVersionJobOptions
): Promise<JourneyViewJob>;

/** Options for {@link postJourneyActionmaps}. */
export interface postJourneyActionmapsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postJourneyActionmaps calls the POST /api/v2/journey/actionmaps endpoint. Create an action map.
 */
export declare function postJourneyActionmaps(
  client: GenesysPKCEClient,
  body: ActionMap,
  options?: postJourneyActionmapsOptions
): Promise<ActionMap>;

/** Options for {@link postJourneyActionmapsEstimatesJobs}. */
export interface postJourneyActionmapsEstimatesJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postJourneyActionmapsEstimatesJobs calls the POST /api/v2/journey/actionmaps/estimates/jobs endpoint. Deprecated. Query for estimates
 * 
 * Journey Outcomes is being removed. See https://help.genesys.cloud/announcements/genesys-cloud/deprecation-journey-outcomes/
 * @deprecated
 */
export declare function postJourneyActionmapsEstimatesJobs(
  client: GenesysPKCEClient,
  body: ActionMapEstimateRequest,
  options?: postJourneyActionmapsEstimatesJobsOptions
): Promise<EstimateJobAsyncResponse>;

/** Options for {@link postJourneyActiontemplates}. */
export interface postJourneyActiontemplatesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postJourneyActiontemplates calls the POST /api/v2/journey/actiontemplates endpoint. Create a single action template.
 */
export declare function postJourneyActiontemplates(
  client: GenesysPKCEClient,
  body: ActionTemplate,
  options?: postJourneyActiontemplatesOptions
): Promise<ActionTemplate>;

/** Options for {@link postJourneyDeploymentActionevent}. */
export interface postJourneyDeploymentActioneventOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postJourneyDeploymentActionevent calls the POST /api/v2/journey/deployments/{deploymentId}/actionevent endpoint. Sends an action event, which is used for changing the state of actions that have been offered to the user.
 */
export declare function postJourneyDeploymentActionevent(
  client: GenesysPKCEClient,
  deploymentId: string,
  body: ActionEventRequest,
  options?: postJourneyDeploymentActioneventOptions
): Promise<void>;

/** Options for {@link postJourneyDeploymentAppevents}. */
export interface postJourneyDeploymentAppeventsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postJourneyDeploymentAppevents calls the POST /api/v2/journey/deployments/{deploymentId}/appevents endpoint. Send a journey app event, used for tracking customer activity on an application.
 */
export declare function postJourneyDeploymentAppevents(
  client: GenesysPKCEClient,
  deploymentId: string,
  body: AppEventRequest,
  options?: postJourneyDeploymentAppeventsOptions
): Promise<AppEventResponse>;

/** Options for {@link postJourneyDeploymentWebevents}. */
export interface postJourneyDeploymentWebeventsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postJourneyDeploymentWebevents calls the POST /api/v2/journey/deployments/{deploymentId}/webevents endpoint. Send a journey web event, used for tracking customer activity on a website.
 */
export declare function postJourneyDeploymentWebevents(
  client: GenesysPKCEClient,
  deploymentId: string,
  body: WebEventRequest,
  options?: postJourneyDeploymentWebeventsOptions
): Promise<WebEventResponse>;

/** Options for {@link postJourneyExternaleventsConfigurationEvents}. */
export interface postJourneyExternaleventsConfigurationEventsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postJourneyExternaleventsConfigurationEvents calls the POST /api/v2/journey/externalevents/configurations/{configurationId}/events endpoint. Create external events
 */
export declare function postJourneyExternaleventsConfigurationEvents(
  client: GenesysPKCEClient,
  configurationId: string,
  body: ExternalEventsRequest,
  options?: postJourneyExternaleventsConfigurationEventsOptions
): Promise<ExternalEventsResponse>;

/** Options for {@link postJourneyExternaleventsConfigurations}. */
export interface postJourneyExternaleventsConfigurationsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postJourneyExternaleventsConfigurations calls the POST /api/v2/journey/externalevents/configurations endpoint. Create an external events configuration.
 */
export declare function postJourneyExternaleventsConfigurations(
  client: GenesysPKCEClient,
  body: CreateExternalEventsConfigurationRequest,
  options?: postJourneyExternaleventsConfigurationsOptions
): Promise<ExternalEventsConfiguration>;

/** Options for {@link postJourneyExternaleventsSchemas}. */
export interface postJourneyExternaleventsSchemasOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postJourneyExternaleventsSchemas calls the POST /api/v2/journey/externalevents/schemas endpoint. Create a schema
 */
export declare function postJourneyExternaleventsSchemas(
  client: GenesysPKCEClient,
  body: JourneyJsonSchemaRequest,
  options?: postJourneyExternaleventsSchemasOptions
): Promise<JourneyExternalEventsSchema>;

/** Options for {@link postJourneyFlowsPathsQuery}. */
export interface postJourneyFlowsPathsQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postJourneyFlowsPathsQuery calls the POST /api/v2/journey/flows/paths/query endpoint. Query for flow paths.
 */
export declare function postJourneyFlowsPathsQuery(
  client: GenesysPKCEClient,
  body: FlowPathsQuery,
  options?: postJourneyFlowsPathsQueryOptions
): Promise<FlowPaths>;

/** Options for {@link postJourneyOutcomesPredictors}. */
export interface postJourneyOutcomesPredictorsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postJourneyOutcomesPredictors calls the POST /api/v2/journey/outcomes/predictors endpoint. Deprecated. Create an outcome predictor.
 * 
 * Journey Outcomes is being removed. See https://help.genesys.cloud/announcements/genesys-cloud/deprecation-journey-outcomes/
 * @deprecated
 */
export declare function postJourneyOutcomesPredictors(
  client: GenesysPKCEClient,
  body: OutcomePredictorRequest,
  options?: postJourneyOutcomesPredictorsOptions
): Promise<OutcomePredictor>;

/** Options for {@link postJourneySegments}. */
export interface postJourneySegmentsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postJourneySegments calls the POST /api/v2/journey/segments endpoint. Create a segment.
 */
export declare function postJourneySegments(
  client: GenesysPKCEClient,
  body: JourneySegmentRequest,
  options?: postJourneySegmentsOptions
): Promise<JourneySegment>;

/** Options for {@link postJourneyViewSchedules}. */
export interface postJourneyViewSchedulesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postJourneyViewSchedules calls the POST /api/v2/journey/views/{viewId}/schedules endpoint. Add a new Schedule to a JourneyView
 */
export declare function postJourneyViewSchedules(
  client: GenesysPKCEClient,
  viewId: string,
  body: JourneyViewSchedule,
  options?: postJourneyViewSchedulesOptions
): Promise<JourneyViewSchedule>;

/** Options for {@link postJourneyViewVersionJobs}. */
export interface postJourneyViewVersionJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postJourneyViewVersionJobs calls the POST /api/v2/journey/views/{viewId}/versions/{journeyVersionId}/jobs endpoint. Submit a job request for a journey view version.
 */
export declare function postJourneyViewVersionJobs(
  client: GenesysPKCEClient,
  viewId: string,
  journeyVersionId: string,
  options?: postJourneyViewVersionJobsOptions
): Promise<JourneyViewJob>;

/** Options for {@link postJourneyViewVersions}. */
export interface postJourneyViewVersionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postJourneyViewVersions calls the POST /api/v2/journey/views/{viewId}/versions endpoint. Update a Journey View by ID
 * 
 * creates a new version
 */
export declare function postJourneyViewVersions(
  client: GenesysPKCEClient,
  viewId: string,
  body: JourneyView,
  options?: postJourneyViewVersionsOptions
): Promise<JourneyView>;

/** Options for {@link postJourneyViews}. */
export interface postJourneyViewsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postJourneyViews calls the POST /api/v2/journey/views endpoint. Create a new Journey View
 */
export declare function postJourneyViews(
  client: GenesysPKCEClient,
  body: JourneyView,
  options?: postJourneyViewsOptions
): Promise<JourneyView>;

/** Options for {@link postJourneyViewsEncodingsValidate}. */
export interface postJourneyViewsEncodingsValidateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postJourneyViewsEncodingsValidate calls the POST /api/v2/journey/views/encodings/validate endpoint. Validate whether an encoding exist for a label/value combination.
 * 
 * True indicates a valid encoding
 */
export declare function postJourneyViewsEncodingsValidate(
  client: GenesysPKCEClient,
  body: Label[],
  options?: postJourneyViewsEncodingsValidateOptions
): Promise<EntityListing>;

/** Options for {@link putJourneyExternaleventsSchema}. */
export interface putJourneyExternaleventsSchemaOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putJourneyExternaleventsSchema calls the PUT /api/v2/journey/externalevents/schemas/{schemaId} endpoint. Update a schema
 */
export declare function putJourneyExternaleventsSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  body: JourneySchemaUpdateRequest,
  options?: putJourneyExternaleventsSchemaOptions
): Promise<JourneyExternalEventsSchema>;

/** Options for {@link putJourneyViewSchedules}. */
export interface putJourneyViewSchedulesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putJourneyViewSchedules calls the PUT /api/v2/journey/views/{viewId}/schedules endpoint. Update the Schedule for a JourneyView
 */
export declare function putJourneyViewSchedules(
  client: GenesysPKCEClient,
  viewId: string,
  body: JourneyViewSchedule,
  options?: putJourneyViewSchedulesOptions
): Promise<JourneyViewSchedule>;

/** Options for {@link putJourneyViewVersion}. */
export interface putJourneyViewVersionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putJourneyViewVersion calls the PUT /api/v2/journey/views/{viewId}/versions/{versionId} endpoint. Update a Journey View by ID and version
 * 
 * does not create a new version
 */
export declare function putJourneyViewVersion(
  client: GenesysPKCEClient,
  viewId: string,
  versionId: string,
  body: JourneyView,
  options?: putJourneyViewVersionOptions
): Promise<JourneyView>;

/** Options for {@link putJourneyViewsEventdefinition}. */
export interface putJourneyViewsEventdefinitionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putJourneyViewsEventdefinition calls the PUT /api/v2/journey/views/eventdefinitions/{eventDefinitionId} endpoint. Update external event for journey views
 */
export declare function putJourneyViewsEventdefinition(
  client: GenesysPKCEClient,
  eventDefinitionId: string,
  body: UpdateExternalEventRequest,
  options?: putJourneyViewsEventdefinitionOptions
): Promise<UpdateExternalEventResponse>;

/** Options for {@link putJourneyViewsEventdefinitionActivate}. */
export interface putJourneyViewsEventdefinitionActivateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putJourneyViewsEventdefinitionActivate calls the PUT /api/v2/journey/views/eventdefinitions/{eventDefinitionId}/activate endpoint. Activate external event for journey views
 */
export declare function putJourneyViewsEventdefinitionActivate(
  client: GenesysPKCEClient,
  eventDefinitionId: string,
  body: ActivateExternalEventRequest,
  options?: putJourneyViewsEventdefinitionActivateOptions
): Promise<ActivateExternalEventResponse>;

