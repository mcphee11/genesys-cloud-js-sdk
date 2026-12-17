import type { GenesysPKCEClient } from './client.min.js';

export interface AdditionalLanguagesIntent {
  /**
   * ID of the intent for respective additional language
   * @readonly
   */
  id?: string;
  /**
   * Utterances list for additional language
   */
  utterances?: NluUtterance[];
}

export interface AdditionalLanguagesSynonyms {
  /**
   * Synonyms for additional language
   * @readonly
   */
  synonyms?: string[];
}

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

/**
 * The settings for Agent Video
 */
export interface AgentVideoSettings {
  /**
   * whether or not agent camera is allowed
   */
  allowCamera?: boolean;
  /**
   * whether or not agent microphone is allowed
   */
  allowMicrophone?: boolean;
  /**
   * whether or not agent screen share is allowed
   */
  allowScreenShare?: boolean;
  /**
   * background for agent
   * Allowed values: BLUR, NONE, IMAGE
   */
  background?: "BLUR" | "NONE" | "IMAGE";
  /**
   * background image settings for agent
   */
  backgroundImage?: BackgroundImageSettings;
}

/**
 * Settings for authenticated webdeployments.
 */
export interface AuthenticationSettings {
  /**
   * Allow end-users to upgrade an anonymous session to authenticated conversation.
   */
  allowSessionUpgrade?: boolean;
  /**
   * Indicate if these auth is required for this deployment. If, for example, this flag is set to true then webmessaging sessions can not send messages unless the end-user is authenticated.
   */
  enabled: boolean;
  /**
   * The integration identifier which contains the auth settings required on the deployment.
   */
  integrationId: string;
}

export interface AutoStart {
  /**
   * whether or not auto start is enabled
   */
  enabled?: boolean;
}

/**
 * The settings to Agent Video background image
 */
export interface BackgroundImageSettings {
  /**
   * BackgroundImage URL for agent video settings
   */
  url?: string;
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

export interface BotMessengerProfile {
  /**
   * Avatar for Bot
   */
  avatarUrl?: string;
  /**
   * Name of the Bot
   */
  name?: string;
}

export interface Chat {
  jabberId?: string;
}

/**
 * Settings concerning cobrowse
 */
export interface CobrowseSettings {
  /**
   * Whether the viewer should have option to request control
   */
  allowAgentControl?: boolean;
  /**
   * Whether the viewer should have option to request navigation
   */
  allowAgentNavigation?: boolean;
  /**
   * Should cobrowse draw be enabled
   */
  allowDraw?: boolean;
  /**
   * Cobrowse channels for web messenger
   */
  channels?: string[];
  /**
   * Whether or not cobrowse is enabled
   */
  enabled?: boolean;
  /**
   * Mask patterns that will apply to pages being shared
   */
  maskSelectors?: string[];
  /**
   * Pause criteria that will pause cobrowse if some of them are met in the user's URL
   */
  pauseCriteria?: PauseCriteria[];
  /**
   * Readonly patterns that will apply to pages being shared
   */
  readonlySelectors?: string[];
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

/**
 * Conversation settings that handles chats within the messenger
 */
export interface ConversationAppSettings {
  /**
   * The auto start for the messenger conversation
   */
  autoStart?: AutoStart;
  /**
   * The conversation clear settings for the messenger app
   */
  conversationClear?: ConversationClearSettings;
  /**
   * The conversation disconnect settings for the messenger app
   */
  conversationDisconnect?: ConversationDisconnectSettings;
  /**
   * The toggle to enable or disable conversations
   */
  enabled?: boolean;
  /**
   * The humanize conversations settings for the messenger app
   */
  humanize?: Humanize;
  /**
   * The markdown for the messenger app
   */
  markdown?: Markdown;
  /**
   * The notification settings for messenger apps
   */
  notifications?: NotificationsSettings;
  /**
   * The guest session duration settings for messenger conversations
   */
  sessionDurationSeconds?: number;
  /**
   * The toggle to enable or disable typing indicator for messenger
   */
  showAgentTypingIndicator?: boolean;
  /**
   * The toggle to enable or disable typing indicator for messenger
   */
  showUserTypingIndicator?: boolean;
}

export interface ConversationClearSettings {
  /**
   * whether or not conversation clear setting is enabled
   */
  enabled?: boolean;
}

export interface ConversationDisconnectSettings {
  /**
   * whether or not conversation disconnect setting is enabled
   */
  enabled?: boolean;
  /**
   * Conversation disconnect type
   * Allowed values: Send, ReadOnly
   */
  type?: "Send" | "ReadOnly";
}

/**
 * The localization settings for homescreen and push notification
 */
export interface CustomI18nLabels {
  /**
   * Language of localized labels in homescreen app (eg. en-us, de-de) and push notification
   */
  language?: string;
  /**
   * Contains localized labels used in messenger apps and push notification. PushNotificationTitle and PushNotificationBody are required when notifications are enabled.
   */
  localizedLabels?: LocalizedLabels[];
}

export interface DeploymentIdentityResolutionConfig {
  /**
   * Whether automerging of contacts should be enabled for each channel.
   */
  automerge?: IdentityResolutionAutomergeConfig;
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

export interface EmployerInfo {
  dateHire?: string;
  employeeId?: string;
  employeeType?: string;
  officialName?: string;
}

export interface Empty {
}

/**
 * Details about a Web Deployment
 */
export interface ExpandableWebDeployment {
  /**
   * Property indicates whether all domains are allowed or not. allowedDomains must be empty when this is set as true.
   */
  allowAllDomains?: boolean;
  /**
   * The list of domains that are approved to use this deployment; the list will be added to CORS headers for ease of web use.
   */
  allowedDomains?: string[];
  /**
   * The config version this deployment uses
   */
  configuration: WebDeploymentConfigurationVersionResponse;
  /**
   * The date the deployment was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The date the deployment was most recently modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The description of the config
   */
  description?: string;
  /**
   * A reference to the inboundshortmessage flow used by this deployment
   */
  flow?: WebDeploymentFlowEntityRef;
  /**
   * The deployment ID
   * @readonly
   */
  id?: string;
  /**
   * A reference to the user who most recently modified the deployment
   * @readonly
   */
  lastModifiedUser?: AddressableEntityRef;
  /**
   * The deployment name
   */
  name: string;
  /**
   * The push integration objects associated with the deployment
   */
  pushIntegrations?: PushIntegration[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Javascript snippet used to load the config
   * @readonly
   */
  snippet?: string;
  /**
   * The current status of the deployment
   * Allowed values: Pending, Active, Inactive, Error, Deleting
   */
  status?: "Pending" | "Active" | "Inactive" | "Error" | "Deleting";
  /**
   * The supported content profile for a deployment
   */
  supportedContent?: SupportedContentReference;
}

export interface ExpandableWebDeploymentEntityListing {
  entities?: ExpandableWebDeployment[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
  total?: number;
}

export interface FileUploadMode {
  /**
   * A list of supported content types for uploading files.
   */
  fileTypes?: string[];
  /**
   * The maximum file size for file uploads in kilobytes. Default is 10240 (10 MB)
   */
  maxFileSizeKB?: number;
}

/**
 * File upload settings for messenger
 */
export interface FileUploadSettings {
  /**
   * whether or not attachments are enabled
   */
  enableAttachments?: boolean;
  /**
   * The list of supported file upload modes
   */
  modes?: FileUploadMode[];
}

export interface FlowVersion {
  commitVersion?: string;
  /**
   * Compatible flow types designate which flow types are allowed to embed a flow’s configuration within their own flow configuration.  Currently the only flows that can be embedded are Common Module flows and the embedding flow can invoke them using the Call Common Module action.
   * @readonly
   */
  compatibleFlowTypes?: string[];
  configurationUri?: string;
  configurationVersion?: string;
  createdBy?: User;
  createdByClient?: DomainEntityRef;
  dateCheckedIn?: number;
  dateCreated?: number;
  /**
   * The date this version became the published version of the flow. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  datePublished?: string;
  /**
   * The date this version was no longer the published version of the flow. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  datePublishedEnd?: string;
  dateSaved?: number;
  debug?: boolean;
  generationId?: string;
  /**
   * The flow version identifier
   */
  id?: string;
  inputSchema?: JsonSchemaDocument;
  name?: string;
  /**
   * Information about the natural language understanding configuration for the flow version
   * @readonly
   */
  nluInfo?: NluInfo;
  outputSchema?: JsonSchemaDocument;
  publishResultUri?: string;
  secure?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * List of supported languages for this version of the flow
   * @readonly
   */
  supportedLanguages?: SupportedLanguage[];
  /**
   * Allowed values: PUBLISH, CHECKIN, SAVE
   */
  type?: "PUBLISH" | "CHECKIN" | "SAVE";
  /**
   * Indicates whether virtual agent is enabled for this flow.
   */
  virtualAgentEnabled?: boolean;
}

/**
 * Details about a forms tracking event trigger
 */
export interface FormsTrackTrigger {
  /**
   * Whether to capture the form data in the form abandoned event.
   */
  captureDataOnFormAbandon: boolean;
  /**
   * Whether to capture the form data in the form submitted event.
   */
  captureDataOnFormSubmit: boolean;
  /**
   * Prefix for the form submitted or abandoned event name.
   */
  formName: string;
  /**
   * Form element that triggers the form submitted or abandoned event.
   */
  selector: string;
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

export interface Humanize {
  /**
   * Bot messenger profile setting
   */
  bot?: BotMessengerProfile;
  /**
   * Whether or not humanize conversations setting is enabled
   */
  enabled?: boolean;
}

/**
 * An icon used in messenger configuration
 */
export interface Icon {
  /**
   * URL for the icon image
   */
  url?: string;
}

export interface IdentityResolutionAutomergeConfig {
  /**
   * Whether automerging is enabled for Authenticated Webmessaging conversations in this channel.
   */
  authenticatedWebMessaging?: boolean;
  /**
   * Whether automerging is enabled for Web Tracking sessions in this channel.
   */
  webTracking?: boolean;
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

/**
 * Details about an idle event trigger
 */
export interface IdleEventTrigger {
  /**
   * Name of event triggered after period of inactivity.
   */
  eventName: string;
  /**
   * Number of seconds of inactivity before an event is triggered.
   */
  idleAfterSeconds?: number;
}

export interface Image {
  imageUri?: string;
  /**
   * Height and/or width of image. ex: 640x480 or x128
   */
  resolution?: string;
}

export interface Intent {
  description?: string;
  name?: string;
}

export interface IntentDefinition {
  /**
   * Additional languages for intents
   */
  additionalLanguages?: Record<string, AdditionalLanguagesIntent>;
  /**
   * The description of the intent.
   */
  description?: string;
  /**
   * The references for the named entity used in this intent.This field is mutually exclusive with entityTypeBindings
   * @readonly
   */
  entityNameReferences?: string[];
  /**
   * The bindings for the named entity types used in this intent.This field is mutually exclusive with entityNameReferences and entities
   */
  entityTypeBindings?: NamedEntityTypeBinding[];
  /**
   * ID of the intent.
   * @readonly
   */
  id?: string;
  /**
   * The name of the intent.
   */
  name: string;
  /**
   * The utterances that act as training phrases for the intent.
   */
  utterances: NluUtterance[];
}

export interface IntentReference {
  /**
   * ID of the intent.
   * @readonly
   */
  id?: string;
  /**
   * The name of the intent.
   */
  name: string;
}

/**
 * Configuration for filtering tracking based on IP addresses.
 */
export interface IpFilter {
  /**
   * IP address or CIDR range to filter (e.g. '192.168.1.0/24').
   */
  ipAddress?: string;
  /**
   * Descriptive name for the IP address filter.
   */
  name?: string;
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

/**
 * Settings concerning journey events
 */
export interface JourneyEventsSettings {
  /**
   * Tracks when and where a visitor clicks on a webpage.
   */
  clickEvents?: SelectorEventTrigger[];
  /**
   * Whether or not journey event collection is enabled.
   */
  enabled?: boolean;
  /**
   * (deprecated) List of parameters to be excluded from the query string.
   */
  excludedQueryParameters?: string[];
  /**
   * Controls how the form submitted and form abandoned events are tracked after a visitor interacts with a form element.
   */
  formsTrackEvents?: FormsTrackTrigger[];
  /**
   * Tracks when and where a visitor becomes inactive on a webpage.
   */
  idleEvents?: IdleEventTrigger[];
  /**
   * Tracks when elements become visible or hidden on screen.
   */
  inViewportEvents?: SelectorEventTrigger[];
  /**
   * Controls how the pageview events are tracked.
   * Allowed values: Auto, Once, Off
   */
  pageviewConfig?: "Auto" | "Once" | "Off";
  /**
   * Tracks when a visitor scrolls to a specific percentage of a webpage.
   */
  scrollDepthEvents?: ScrollPercentageEventTrigger[];
  /**
   * (deprecated) List of query parameters used for search (e.g. 'q').
   */
  searchQueryParameters?: string[];
  /**
   * (deprecated) Whether or not to keep the URL fragment.
   */
  shouldKeepUrlFragment?: boolean;
  /**
   * Configuration settings for tracking behavior and filtering
   */
  trackingSettings?: TrackingSettings;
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

export interface Knowledge {
  /**
   * whether or not knowledge base is enabled
   */
  enabled?: boolean;
  /**
   * The knowledge base for messenger
   */
  knowledgeBase?: AddressableEntityRef;
}

/**
 * The settings for the launcher button
 */
export interface LauncherButtonSettings {
  /**
   * The display type of the launcher button
   * Allowed values: IconAndText, Icon, Text
   */
  displayType?: "IconAndText" | "Icon" | "Text";
  /**
   * The icon for the launcher button
   */
  icon?: Icon;
  /**
   * The visibility settings for the button
   * Allowed values: On, Off, OnDemand
   */
  visibility?: "On" | "Off" | "OnDemand";
}

/**
 * Contains localized labels used in messenger apps
 */
export interface LocalizedLabels {
  /**
   * Contains localized label key used in messenger homescreen and push notification. PushNotificationTitle and PushNotificationBody keys are required when notifications are enabled.
   * Allowed values: MessengerHomeHeaderTitle, MessengerHomeHeaderSubTitle, PushNotificationTitle, PushNotificationBody, MessengerLauncherButtonText, VideoRecordingConsentDisclaimer, VideoRecordingConsentAcceptance
   */
  key?: "MessengerHomeHeaderTitle" | "MessengerHomeHeaderSubTitle" | "PushNotificationTitle" | "PushNotificationBody" | "MessengerLauncherButtonText" | "VideoRecordingConsentDisclaimer" | "VideoRecordingConsentAcceptance";
  /**
   * Contains localized label value used in messenger homescreen and push notification
   */
  value?: string;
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

export interface Markdown {
  /**
   * whether or not markdown is enabled
   */
  enabled?: boolean;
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

/**
 * The apps embedded in the messenger
 */
export interface MessengerApps {
  /**
   * The conversation settings that handles chats within the messenger
   */
  conversations?: ConversationAppSettings;
  /**
   * The knowledge base config for messenger
   */
  knowledge?: Knowledge;
}

export interface MessengerHomeScreen {
  /**
   * whether or not homescreen is enabled
   */
  enabled?: boolean;
  /**
   * to capture uploaded company logoUrl
   */
  logoUrl?: string;
}

/**
 * Settings concerning messenger
 */
export interface MessengerSettings {
  /**
   * The apps embedded in the messenger
   */
  apps?: MessengerApps;
  /**
   * Whether or not messenger is enabled
   */
  enabled?: boolean;
  /**
   * The file upload settings for messenger
   */
  fileUpload?: FileUploadSettings;
  /**
   * The homescreen settings for messenger
   */
  homeScreen?: MessengerHomeScreen;
  /**
   * The launcher button settings for messenger
   */
  launcherButton?: LauncherButtonSettings;
  /**
   * Whether or not rich in-app surveys are enabled for messenger
   */
  richSurveyEnabled?: boolean;
  /**
   * The session persistence type for messenger
   * Allowed values: AcrossSubdomains, DomainOrSubdomainOnly
   */
  sessionPersistenceType?: "AcrossSubdomains" | "DomainOrSubdomainOnly";
  /**
   * The style settings for messenger
   */
  styles?: MessengerStyles;
}

export interface MessengerStyles {
  /**
   * The primary color of messenger in hexadecimal
   */
  primaryColor?: string;
}

export interface NamedEntityAnnotation {
  /**
   * The name of the annotated named entity.
   */
  name: string;
}

export interface NamedEntityDefinition {
  /**
   * The name of the entity.
   */
  name: string;
  /**
   * The name of the entity type.
   */
  type: string;
}

export interface NamedEntityTypeBinding {
  /**
   * The name that this named entity type is bound to.
   */
  entityName: string;
  /**
   * The named entity type of the binding. It can be a built-in one such as builtin:number or a custom entity type such as BeverageType.
   */
  entityType: string;
}

export interface NamedEntityTypeDefinition {
  /**
   * Description of the of the named entity type.
   */
  description?: string;
  /**
   * The mechanism enabling detection of the named entity type.
   */
  mechanism: NamedEntityTypeMechanism;
  /**
   * The name of the entity type.
   */
  name: string;
}

export interface NamedEntityTypeItem {
  /**
   * Additional Language Synonyms for the given named entity value.
   */
  additionalLanguages?: Record<string, AdditionalLanguagesSynonyms>;
  /**
   * Synonyms for the given named entity value.
   */
  synonyms?: string[];
  /**
   * A value for an named entity type definition.
   */
  value: string;
}

export interface NamedEntityTypeMechanism {
  /**
   * Flag whether to allow for special characters during AI slot capture
   */
  allowSpecialChars?: boolean;
  /**
   * Examples for entity detection
   */
  examples?: NamedEntityTypeMechanismExample[];
  /**
   * The items that define the named entity type.
   */
  items: NamedEntityTypeItem[];
  /**
   * The maximum length of the entity resolved value
   */
  maxLength?: number;
  /**
   * The minimum length of the entity resolved value
   */
  minLength?: number;
  /**
   * Whether the named entity type is restricted to the items provided. Default: false
   */
  restricted?: boolean;
  /**
   * Subtype of detection mechanism
   * Allowed values: Alphanumeric, NumberSequence, FreeForm
   */
  subType?: "Alphanumeric" | "NumberSequence" | "FreeForm";
  /**
   * The type of the mechanism.
   * Allowed values: AI, DynamicDateTime, DynamicList, List, Regex, Unknown
   */
  type: "AI" | "DynamicDateTime" | "DynamicList" | "List" | "Regex" | "Unknown";
}

export interface NamedEntityTypeMechanismExample {
  /**
   * Resolved entity value
   */
  resolvedValue: string;
  /**
   * Example input text
   */
  text: string;
}

export interface NluDomain {
  /**
   * The date when the NLU domain was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The date when the NLU domain was updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The draft version of that NLU domain.
   * @readonly
   */
  draftVersion?: NluDomainVersionReference;
  /**
   * The version of the NLU engine to use.
   */
  engineVersion?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The language culture of the NLU domain, e.g. `en-us`, `de-de`.
   */
  language?: string;
  /**
   * The last published version of that NLU domain.
   * @readonly
   */
  lastPublishedVersion?: NluDomainVersionReference;
  /**
   * The name of the NLU domain.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface NluDomainVersion {
  /**
   * The date when the NLU domain version was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The date when the NLU domain version was updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The date when the NLU domain version was published. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  datePublished?: string;
  /**
   * The date when the NLU domain version was trained. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateTrained?: string;
  /**
   * The description of the NLU domain version.
   */
  description?: string;
  /**
   * The NLU domain of the version.
   * @readonly
   */
  domain?: NluDomain;
  /**
   * The entities defined for this NLU domain version.This field is mutually exclusive with entityTypeBindings
   */
  entities?: NamedEntityDefinition[];
  /**
   * The entity types defined for this NLU domain version.
   */
  entityTypes?: NamedEntityTypeDefinition[];
  /**
   * The evaluation status of the NLU domain version.
   * Allowed values: Unevaluated, Evaluating, Evaluated, Error
   * @readonly
   */
  evaluationStatus?: "Unevaluated" | "Evaluating" | "Evaluated" | "Error";
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The intents defined for this NLU domain version.
   */
  intents?: IntentDefinition[];
  /**
   * The language that the NLU domain version supports.
   */
  language: string;
  /**
   * Map of language code to NLU domain version UUID for multilingual domains.
   * @readonly
   */
  languageVersions?: Record<string, string>;
  /**
   * Whether this NLU domain version has been published.
   * @readonly
   */
  published?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The training status of the NLU domain version.
   * Allowed values: Untrained, Training, Trained, Error, Unknown
   * @readonly
   */
  trainingStatus?: "Untrained" | "Training" | "Trained" | "Error" | "Unknown";
}

export interface NluDomainVersionReference {
  /**
   * The NLU domain of the version.
   * @readonly
   */
  domain?: NluDomain;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The intents defined for this NLU domain version.
   */
  intents?: IntentReference[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface NluInfo {
  /**
   * @readonly
   */
  domain?: AddressableEntityRef;
  engineVersion?: string;
  intents?: Intent[];
  nluData?: NluDomainVersion;
  /**
   * @readonly
   */
  version?: NluDomainVersion;
}

export interface NluUtterance {
  /**
   * ID of the utterance.
   * @readonly
   */
  id?: string;
  /**
   * The list of segments that that constitute this utterance for the given intent.
   */
  segments: NluUtteranceSegment[];
  /**
   * The source of the utterance.
   * Allowed values: Generated, User
   */
  source?: "Generated" | "User";
}

export interface NluUtteranceSegment {
  /**
   * The entity annotation of the segment.
   */
  entity?: NamedEntityAnnotation;
  /**
   * The text of the segment.
   */
  text: string;
}

/**
 * Notification settings that handles messenger notifications
 */
export interface NotificationsSettings {
  /**
   * The toggle to enable or disable notifications. When enabled, PushNotificationTitle and PushNotificationBody localization keys are required.
   */
  enabled?: boolean;
  /**
   * The icon for the browser notification
   */
  icon?: Icon;
  /**
   * The notification content type settings for messenger
   * Allowed values: IncludeMessagesContent, ExcludeMessagesContent
   */
  notificationContentType?: "IncludeMessagesContent" | "ExcludeMessagesContent";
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

export interface PauseCriteria {
  /**
   * Allowed values: Includes, DoesNotInclude, StartsWith, EndsWith, Equals
   */
  condition?: "Includes" | "DoesNotInclude" | "StartsWith" | "EndsWith" | "Equals";
  urlFragment?: string;
}

/**
 * Settings concerning position
 */
export interface PositionSettings {
  /**
   * The alignment for position
   * Allowed values: Auto, Left, Right
   */
  alignment?: "Auto" | "Left" | "Right";
  /**
   * The bottomspace value for position
   */
  bottomSpace?: number;
  /**
   * The sidespace value for position
   */
  sideSpace?: number;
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

export interface PushIntegration {
  /**
   * The mobile push integration id associated with the deployment
   */
  id?: string;
  /**
   * The integration provider associated with the deployment
   * Allowed values: APNS, FCM
   */
  provider?: "APNS" | "FCM";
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

/**
 * Details about a scroll percentage event trigger
 */
export interface ScrollPercentageEventTrigger {
  /**
   * Name of event triggered after scrolling to the specified percentage.
   */
  eventName: string;
  /**
   * Percentage of a webpage at which an event is triggered.
   */
  percentage: number;
}

/**
 * Details about a selector event trigger
 */
export interface SelectorEventTrigger {
  /**
   * Name of event triggered when element matching selector is interacted with.
   */
  eventName: string;
  /**
   * Element that triggers event.
   */
  selector: string;
}

export interface SignedData {
  jwt?: string;
}

export interface SupportCenterCategory {
  id?: string;
  /**
   * Image attributes for a featured category
   */
  image?: SupportCenterImage;
  selfUri?: string;
}

export interface SupportCenterCompactCategoryModuleTemplate {
  /**
   * Whether this template is active or not. Required if support center is enabled
   */
  active?: boolean;
}

export interface SupportCenterCustomMessage {
  /**
   * Default value for the message. Required for each custom message entry
   */
  defaultValue?: string;
  /**
   * Type of the message. Required for each custom message entry
   * Allowed values: Welcome, Fallback
   */
  type?: "Welcome" | "Fallback";
}

export interface SupportCenterDetailedCategoryModuleSidebar {
  /**
   * Whether sidebar is enabled or not. Required if support center is enabled
   */
  enabled?: boolean;
}

export interface SupportCenterDetailedCategoryModuleTemplate {
  /**
   * Whether this template is active or not
   */
  active?: boolean;
  /**
   * Sidebar settings for the template. Required if support center is enabled
   */
  sidebar?: SupportCenterDetailedCategoryModuleSidebar;
}

export interface SupportCenterFeedbackSettings {
  /**
   * Whether or not requesting customer feedback on article content and article search results is enabled. Required if support center is enabled
   */
  enabled?: boolean;
}

export interface SupportCenterGlobalStyle {
  /**
   * Global background color, in hexadecimal format, eg #ffffff. Required when globalStyle is provided
   */
  backgroundColor?: string;
  /**
   * Global font family. Required when globalStyle is provided
   */
  fontFamily?: string;
  /**
   * Global primary color, in hexadecimal format, eg #ffffff. Required when globalStyle is provided
   */
  primaryColor?: string;
  /**
   * Global dark primary color, in hexadecimal format, eg #ffffff. Required when globalStyle is provided
   */
  primaryColorDark?: string;
  /**
   * Global light primary color, in hexadecimal format, eg #ffffff. Required when globalStyle is provided
   */
  primaryColorLight?: string;
  /**
   * Global text color, in hexadecimal format, eg #ffffff. Required when globalStyle is provided
   */
  textColor?: string;
}

export interface SupportCenterHeroStyle {
  /**
   * Background color for hero section, in hexadecimal format, eg #ffffff. Required when heroStyle is provided
   */
  backgroundColor?: string;
  /**
   * Background image for hero section
   */
  image?: SupportCenterImage;
  /**
   * Text color for hero section, in hexadecimal format, eg #ffffff. Required when heroStyle is provided
   */
  textColor?: string;
}

export interface SupportCenterImage {
  /**
   * Source URLs for image
   */
  source?: SupportCenterImageSource;
}

export interface SupportCenterImageSource {
  /**
   * Default URL for image
   */
  defaultUrl?: string;
}

export interface SupportCenterLabelFilter {
  /**
   * Labels to filter by.
   */
  labels?: AddressableEntityRef[];
}

export interface SupportCenterModuleSetting {
  /**
   * Compact category module template
   */
  compactCategoryModuleTemplate?: SupportCenterCompactCategoryModuleTemplate;
  /**
   * Detailed category module template
   */
  detailedCategoryModuleTemplate?: SupportCenterDetailedCategoryModuleTemplate;
  /**
   * Whether or not knowledge portal (previously support center) screen module is enabled. If not provided, the module is treated as hidden
   */
  enabled?: boolean;
  /**
   * Screen module type. Required if support center is enabled
   * Allowed values: Search, Categories, FAQ, Contact, Results, Article, TopViewedArticles
   */
  type?: "Search" | "Categories" | "FAQ" | "Contact" | "Results" | "Article" | "TopViewedArticles";
}

export interface SupportCenterScreen {
  /**
   * Module settings for the screen, valid modules for each screenType: Home: Search, Categories, TopViewedArticles; Category: Search, Categories; SearchResults: Search, Results; Article: Search, Article; Required if support center is enabled
   */
  moduleSettings?: SupportCenterModuleSetting[];
  /**
   * The type of the screen. Required if support center is enabled
   * Allowed values: Home, Category, SearchResults, Article
   */
  type?: "Home" | "Category" | "SearchResults" | "Article";
}

/**
 * Settings concerning knowledge portal (previously support center)
 */
export interface SupportCenterSettings {
  /**
   * Customizable display texts for knowledge portal (previously support center). Required if support center is enabled, must contain both Welcome and Fallback message entries
   */
  customMessages?: SupportCenterCustomMessage[];
  /**
   * Whether or not knowledge portal (previously support center) is enabled.
   */
  enabled?: boolean;
  /**
   * Featured categories for knowledge portal (previously support center) home screen. Required if support center is enabled
   */
  enabledCategories?: SupportCenterCategory[];
  /**
   * Customer feedback settings
   */
  feedback?: SupportCenterFeedbackSettings;
  /**
   * The knowledge base for knowledge portal (previously support center). Required if support center is enabled
   */
  knowledgeBase?: AddressableEntityRef;
  /**
   * Document label filter. If set, only documents having at least one of the specified labels will be returned by knowledge document query operations.
   */
  labelFilter?: SupportCenterLabelFilter;
  /**
   * Router type for knowledge portal (previously support center)
   * Allowed values: Hash, Browser
   */
  routerType?: "Hash" | "Browser";
  /**
   * Available screens for the knowledge portal (previously support center) with its modules. Required if support center is enabled
   */
  screens?: SupportCenterScreen[];
  /**
   * Style attributes for knowledge portal (previously support center). Required if support center is enabled
   */
  styleSetting?: SupportCenterStyleSetting;
}

export interface SupportCenterStyleSetting {
  /**
   * Knowledge portal (previously support center) global customizations. Required when styleSetting is provided
   */
  globalStyle?: SupportCenterGlobalStyle;
  /**
   * Knowledge portal (previously support center) hero customizations. Required when styleSetting is provided
   */
  heroStyle?: SupportCenterHeroStyle;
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

export interface SupportedLanguage {
  /**
   * Whether or not this language is the default language
   * @readonly
   */
  isDefault?: boolean;
  /**
   * Architect supported language tag, e.g. en-us, es-us
   * @readonly
   */
  language?: string;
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

/**
 * Settings that control how tracking data is collected and filtered.
 */
export interface TrackingSettings {
  /**
   * List of parameters to be excluded from the query string.
   */
  excludedQueryParameters?: string[];
  /**
   * IP address filtering configuration for tracking restrictions.
   */
  ipFilters?: IpFilter[];
  /**
   * List of query parameters used for search (e.g. 'query').
   */
  searchQueryParameters?: string[];
  /**
   * Whether or not to keep the URL fragment.
   */
  shouldKeepUrlFragment?: boolean;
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

/**
 * The settings for User Video
 */
export interface UserVideoSettings {
  /**
   * whether or not user camera is allowed
   */
  allowCamera?: boolean;
  /**
   * whether or not user microphone is allowed
   */
  allowMicrophone?: boolean;
  /**
   * whether or not user screen share is allowed
   */
  allowScreenShare?: boolean;
}

/**
 * The settings for video chat recording and customer consent
 */
export interface VideoRecordingSettings {
  /**
   * whether or not video chat recording is allowed. Defaults to false when not set
   */
  allowed?: boolean;
  /**
   * customer consent behaviour when recording is allowed. Required when allowed is true
   * Allowed values: Optional, Required, None
   */
  consentMode?: "Optional" | "Required" | "None";
}

/**
 * The settings to enable video chat
 */
export interface VideoSettings {
  /**
   * Video Settings for agent
   */
  agent?: AgentVideoSettings;
  /**
   * The channels on which video chat is available
   */
  channels?: string[];
  /**
   * whether or not video is enabled
   */
  enabled?: boolean;
  /**
   * Video chat recording and customer consent settings
   */
  recording?: VideoRecordingSettings;
  /**
   * Video Settings for user
   */
  user?: UserVideoSettings;
}

/**
 * Details about a Web Deployment
 */
export interface WebDeployment {
  /**
   * Property indicates whether all domains are allowed or not. allowedDomains must be empty when this is set as true.
   */
  allowAllDomains?: boolean;
  /**
   * The list of domains that are approved to use this deployment; the list will be added to CORS headers for ease of web use.
   */
  allowedDomains?: string[];
  /**
   * The config version this deployment uses
   */
  configuration: WebDeploymentConfigurationVersionEntityRef;
  /**
   * The date the deployment was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The date the deployment was most recently modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The description of the config
   */
  description?: string;
  /**
   * A reference to the inboundshortmessage flow used by this deployment
   */
  flow?: WebDeploymentFlowEntityRef;
  /**
   * The deployment ID
   * @readonly
   */
  id?: string;
  /**
   * A reference to the user who most recently modified the deployment
   * @readonly
   */
  lastModifiedUser?: AddressableEntityRef;
  /**
   * The deployment name
   */
  name: string;
  /**
   * The push integration objects associated with the deployment
   */
  pushIntegrations?: PushIntegration[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Javascript snippet used to load the config
   * @readonly
   */
  snippet?: string;
  /**
   * The current status of the deployment
   * Allowed values: Pending, Active, Inactive, Error, Deleting
   */
  status?: "Pending" | "Active" | "Inactive" | "Error" | "Deleting";
  /**
   * The supported content profile for a deployment
   */
  supportedContent?: SupportedContentReference;
}

/**
 * Details about the active configuration on a deployment
 */
export interface WebDeploymentActiveConfigurationOnDeployment {
  /**
   * The active configuration on a deployment
   */
  configurationVersion?: WebDeploymentConfigurationVersion;
  /**
   * The web deployment associated with the active configuration
   */
  deployment?: WebDeployment;
}

/**
 * Details about the configuration version of a Web Deployment
 */
export interface WebDeploymentConfigurationVersion {
  /**
   * The settings for authenticated deployments
   */
  authenticationSettings?: AuthenticationSettings;
  /**
   * The settings for cobrowse
   */
  cobrowse?: CobrowseSettings;
  /**
   * A reference to the user who created the configuration version
   * @readonly
   */
  createdUser?: AddressableEntityRef;
  /**
   * The localization settings for homescreen app
   */
  customI18nLabels?: CustomI18nLabels[];
  /**
   * The date the configuration version was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The date the configuration version was most recently modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The date the configuration version was most recently published. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  datePublished?: string;
  /**
   * The default language to use for the configuration required if the messenger is enabled
   */
  defaultLanguage?: string;
  /**
   * The description of the configuration
   */
  description?: string;
  /**
   * Headless Mode Support which Controls UI components. When enabled, native UI components will be disabled and allows for custom-built UI.
   */
  headlessMode?: WebDeploymentHeadlessMode;
  /**
   * The configuration version ID
   * @readonly
   */
  id?: string;
  /**
   * The settings for journey events
   */
  journeyEvents?: JourneyEventsSettings;
  /**
   * A list of languages supported on the configuration required if the messenger is enabled
   */
  languages?: string[];
  /**
   * A reference to the user who most recently modified the configuration version
   * @readonly
   */
  lastModifiedUser?: AddressableEntityRef;
  /**
   * The settings for messenger
   */
  messenger?: MessengerSettings;
  /**
   * The configuration version name
   */
  name: string;
  /**
   * The settings for position
   */
  position?: PositionSettings;
  /**
   * A reference to the user who published the configuration version
   * @readonly
   */
  publishedUser?: AddressableEntityRef;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The current status of the configuration version
   * Allowed values: Pending, Active, Inactive, Error, Deleting
   */
  status?: "Pending" | "Active" | "Inactive" | "Error" | "Deleting";
  /**
   * The settings for knowledge portal (previously support center)
   */
  supportCenter?: SupportCenterSettings;
  /**
   * The version of the configuration
   * @readonly
   */
  version?: string;
  /**
   * The settings for video
   */
  video?: VideoSettings;
}

export interface WebDeploymentConfigurationVersionEntityListing {
  entities?: WebDeploymentConfigurationVersion[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
  total?: number;
}

export interface WebDeploymentConfigurationVersionEntityRef {
  /**
   * The configuration version ID
   */
  id: string;
  /**
   * The configuration version name
   */
  name?: string;
  selfUri?: string;
  /**
   * The version of the configuration
   */
  version: string;
}

/**
 * Details about the configuration version of a Web Deployment
 */
export interface WebDeploymentConfigurationVersionResponse {
  /**
   * The settings for authenticated deployments
   */
  authenticationSettings?: AuthenticationSettings;
  /**
   * The settings for cobrowse
   */
  cobrowse?: CobrowseSettings;
  /**
   * A reference to the user who created the configuration version
   * @readonly
   */
  createdUser?: AddressableEntityRef;
  /**
   * The localization settings for homescreen app
   */
  customI18nLabels?: CustomI18nLabels[];
  /**
   * The date the configuration version was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The date the configuration version was most recently modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The date the configuration version was most recently published. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  datePublished?: string;
  /**
   * The default language to use for the configuration required if the messenger is enabled
   */
  defaultLanguage?: string;
  /**
   * The description of the configuration
   */
  description?: string;
  /**
   * Headless Mode Support which Controls UI components. When enabled, native UI components will be disabled and allows for custom-built UI.
   */
  headlessMode?: WebDeploymentHeadlessMode;
  /**
   * The configuration version ID
   */
  id?: string;
  /**
   * The settings for journey events
   */
  journeyEvents?: JourneyEventsSettings;
  /**
   * A list of languages supported on the configuration required if the messenger is enabled
   */
  languages?: string[];
  /**
   * A reference to the user who most recently modified the configuration version
   * @readonly
   */
  lastModifiedUser?: AddressableEntityRef;
  /**
   * The settings for messenger
   */
  messenger?: MessengerSettings;
  /**
   * The configuration version name
   */
  name: string;
  /**
   * The settings for position
   */
  position?: PositionSettings;
  /**
   * A reference to the user who published the configuration version
   * @readonly
   */
  publishedUser?: AddressableEntityRef;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The current status of the configuration version
   * Allowed values: Pending, Active, Inactive, Error, Deleting
   */
  status?: "Pending" | "Active" | "Inactive" | "Error" | "Deleting";
  /**
   * The settings for knowledge portal (previously support center)
   */
  supportCenter?: SupportCenterSettings;
  /**
   * The version of the configuration
   */
  version?: string;
  /**
   * The settings for video
   */
  video?: VideoSettings;
}

export interface WebDeploymentFlowEntityRef {
  /**
   * The flow description for the webdeployment
   */
  flowDescription?: string;
  /**
   * The Flow ID
   */
  id: string;
  /**
   * The Flow name
   */
  name?: string;
  /**
   * The published config version for the associated deployment
   */
  publishVersion?: FlowVersion;
  selfUri?: string;
}

export interface WebDeploymentHeadlessMode {
  /**
   * Whether or not Headless Mode is enabled
   */
  enabled?: boolean;
}

export interface WebDeploymentsAuthorizationResponse {
  jwt?: string;
  /**
   * Refresh token used to issue a new JWT.
   */
  refreshToken?: string;
}

export interface WebDeploymentsJourneyContext {
  /**
   * Journey customer information. Used for linking the authenticated customer with the journey.
   */
  customer?: JourneyCustomer;
  /**
   * Contains the Journey System's customer session details.
   */
  customerSession?: JourneyCustomerSession;
  /**
   * A subset of the Journey System's action data relevant to a part of a conversation (for external linkage and internal usage/context)
   */
  journeyAction?: JourneyAction;
}

export interface WebDeploymentsOAuthExchangeRequest {
  /**
   * The WebDeployment ID
   */
  deploymentId: string;
  /**
   * A Customer journey context.
   */
  journeyContext?: WebDeploymentsJourneyContext;
  oauth?: WebDeploymentsOAuthRequestParameters;
}

export interface WebDeploymentsOAuthRequestParameters {
  /**
   * The authorization code to be sent to the authentication server during the token request.
   * Refer to https://openid.net/specs/openid-connect-core-1_0.html#AuthRequest
   */
  code?: string;
  /**
   * Required if authorizing using Proof Key for Code Exchange (PKCE). Otherwise should be empty.Random URL-safe string with a minimum length of 43 characters generated at start of authorization flow to mitigate the threat of having the authorization code intercepted. Refer to https://datatracker.ietf.org/doc/html/rfc7636
   */
  codeVerifier?: string;
  /**
   * The implicit id_token to be sent to the authentication server during the token request.
   * Refer to https://openid.net/specs/openid-connect-core-1_0.html#AuthRequest
   */
  idToken?: string;
  /**
   * Optional parameter. Set it if authorization server discovery metadata authorization_response_iss_parameter_supported is enabled.
   * Refer to https://datatracker.ietf.org/doc/html/rfc9207
   */
  iss?: string;
  /**
   * Required if provided in the  "Authentication Request". Otherwise should be empty.Specifies the allowable elapsed time in seconds since the last time the End-User was actively authenticated.Refer to https://openid.net/specs/openid-connect-core-1_0.html#AuthRequest
   */
  maxAge?: number;
  /**
   * Required if provided in the "Authentication Request". Otherwise should be empty.String value used to associate a Client session with an ID Token, and to mitigate replay attacks. The value is passed through unmodified from the Authentication Request to the ID Token. Refer to https://openid.net/specs/openid-connect-core-1_0.html#AuthRequest
   */
  nonce?: string;
  /**
   * Redirect URI sent in the "Authentication Request"Refer to https://openid.net/specs/openid-connect-core-1_0.html#AuthRequest
   */
  redirectUri: string;
}

export interface WebDeploymentsRefreshJWTRequest {
  /**
   * The WebDeployment ID
   */
  deploymentId: string;
  /**
   * Refresh token used to issue a new JWT.
   */
  refreshToken: string;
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

/** Options for {@link deleteWebdeploymentsConfiguration}. */
export interface deleteWebdeploymentsConfigurationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteWebdeploymentsConfiguration calls the DELETE /api/v2/webdeployments/configurations/{configurationId} endpoint. Delete all versions of a configuration
 */
export declare function deleteWebdeploymentsConfiguration(
  client: GenesysPKCEClient,
  configurationId: string,
  options?: deleteWebdeploymentsConfigurationOptions
): Promise<void>;

/** Options for {@link deleteWebdeploymentsDeployment}. */
export interface deleteWebdeploymentsDeploymentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteWebdeploymentsDeployment calls the DELETE /api/v2/webdeployments/deployments/{deploymentId} endpoint. Delete a deployment
 */
export declare function deleteWebdeploymentsDeployment(
  client: GenesysPKCEClient,
  deploymentId: string,
  options?: deleteWebdeploymentsDeploymentOptions
): Promise<void>;

/** Options for {@link deleteWebdeploymentsDeploymentCobrowseSessionId}. */
export interface deleteWebdeploymentsDeploymentCobrowseSessionIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteWebdeploymentsDeploymentCobrowseSessionId calls the DELETE /api/v2/webdeployments/deployments/{deploymentId}/cobrowse/{sessionId} endpoint. Deletes a cobrowse session
 */
export declare function deleteWebdeploymentsDeploymentCobrowseSessionId(
  client: GenesysPKCEClient,
  deploymentId: string,
  sessionId: string,
  options?: deleteWebdeploymentsDeploymentCobrowseSessionIdOptions
): Promise<Empty>;

/** Options for {@link deleteWebdeploymentsTokenRevoke}. */
export interface deleteWebdeploymentsTokenRevokeOptions {
  /**
   * The Customer's journey sessionId.
   */
  xJourneySessionId?: string;
  /**
   * The Customer's journey session type.
   */
  xJourneySessionType?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteWebdeploymentsTokenRevoke calls the DELETE /api/v2/webdeployments/token/revoke endpoint. Invalidate JWT
 */
export declare function deleteWebdeploymentsTokenRevoke(
  client: GenesysPKCEClient,
  options?: deleteWebdeploymentsTokenRevokeOptions
): Promise<void>;

/** Options for {@link getWebdeploymentsConfigurationVersion}. */
export interface getWebdeploymentsConfigurationVersionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWebdeploymentsConfigurationVersion calls the GET /api/v2/webdeployments/configurations/{configurationId}/versions/{versionId} endpoint. Get a configuration version
 */
export declare function getWebdeploymentsConfigurationVersion(
  client: GenesysPKCEClient,
  configurationId: string,
  versionId: string,
  options?: getWebdeploymentsConfigurationVersionOptions
): Promise<WebDeploymentConfigurationVersion>;

/** Options for {@link getWebdeploymentsConfigurationVersions}. */
export interface getWebdeploymentsConfigurationVersionsOptions {
  /**
   * Number of entities to return. Defaults to 300.
   */
  pageSize?: string;
  /**
   * The cursor that points to the start of the set of entities that has been returned.
   */
  before?: string;
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWebdeploymentsConfigurationVersions calls the GET /api/v2/webdeployments/configurations/{configurationId}/versions endpoint. Get the versions of a configuration
 */
export declare function getWebdeploymentsConfigurationVersions(
  client: GenesysPKCEClient,
  configurationId: string,
  options?: getWebdeploymentsConfigurationVersionsOptions
): Promise<WebDeploymentConfigurationVersionEntityListing>;

/** Options for {@link getWebdeploymentsConfigurationVersionsDraft}. */
export interface getWebdeploymentsConfigurationVersionsDraftOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWebdeploymentsConfigurationVersionsDraft calls the GET /api/v2/webdeployments/configurations/{configurationId}/versions/draft endpoint. Get the configuration draft
 */
export declare function getWebdeploymentsConfigurationVersionsDraft(
  client: GenesysPKCEClient,
  configurationId: string,
  options?: getWebdeploymentsConfigurationVersionsDraftOptions
): Promise<WebDeploymentConfigurationVersion>;

/** Options for {@link getWebdeploymentsConfigurations}. */
export interface getWebdeploymentsConfigurationsOptions {
  /**
   * Number of entities to return. Defaults to 300.
   */
  pageSize?: string;
  /**
   * The cursor that points to the start of the set of entities that has been returned.
   */
  before?: string;
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Filter by published status.
   */
  showOnlyPublished?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWebdeploymentsConfigurations calls the GET /api/v2/webdeployments/configurations endpoint. View configuration drafts
 */
export declare function getWebdeploymentsConfigurations(
  client: GenesysPKCEClient,
  options?: getWebdeploymentsConfigurationsOptions
): Promise<WebDeploymentConfigurationVersionEntityListing>;

/** Options for {@link getWebdeploymentsDeployment}. */
export interface getWebdeploymentsDeploymentOptions {
  /**
   * The specified entity attributes will be filled. Comma separated values expected.
   * Allowed values: supportedContent, flowDetails
   */
  expand?: ("supportedContent" | "flowDetails")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWebdeploymentsDeployment calls the GET /api/v2/webdeployments/deployments/{deploymentId} endpoint. Get a deployment
 */
export declare function getWebdeploymentsDeployment(
  client: GenesysPKCEClient,
  deploymentId: string,
  options?: getWebdeploymentsDeploymentOptions
): Promise<WebDeployment>;

/** Options for {@link getWebdeploymentsDeploymentCobrowseSessionId}. */
export interface getWebdeploymentsDeploymentCobrowseSessionIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWebdeploymentsDeploymentCobrowseSessionId calls the GET /api/v2/webdeployments/deployments/{deploymentId}/cobrowse/{sessionId} endpoint. Retrieves a cobrowse session
 */
export declare function getWebdeploymentsDeploymentCobrowseSessionId(
  client: GenesysPKCEClient,
  deploymentId: string,
  sessionId: string,
  options?: getWebdeploymentsDeploymentCobrowseSessionIdOptions
): Promise<CobrowseWebMessagingSession>;

/** Options for {@link getWebdeploymentsDeploymentConfigurations}. */
export interface getWebdeploymentsDeploymentConfigurationsOptions {
  /**
   * Get active configuration on a deployment
   */
  type?: string;
  /**
   * Expand instructions for the return value
   * Allowed values: supportedContent
   */
  expand?: ("supportedContent")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWebdeploymentsDeploymentConfigurations calls the GET /api/v2/webdeployments/deployments/{deploymentId}/configurations endpoint. Get active configuration for a given deployment
 */
export declare function getWebdeploymentsDeploymentConfigurations(
  client: GenesysPKCEClient,
  deploymentId: string,
  options?: getWebdeploymentsDeploymentConfigurationsOptions
): Promise<WebDeploymentActiveConfigurationOnDeployment>;

/** Options for {@link getWebdeploymentsDeploymentIdentityresolution}. */
export interface getWebdeploymentsDeploymentIdentityresolutionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWebdeploymentsDeploymentIdentityresolution calls the GET /api/v2/webdeployments/deployments/{deploymentId}/identityresolution endpoint. Get a deployment identity resolution setting.
 */
export declare function getWebdeploymentsDeploymentIdentityresolution(
  client: GenesysPKCEClient,
  deploymentId: string,
  options?: getWebdeploymentsDeploymentIdentityresolutionOptions
): Promise<DeploymentIdentityResolutionConfig>;

/** Options for {@link getWebdeploymentsDeployments}. */
export interface getWebdeploymentsDeploymentsOptions {
  /**
   * Number of entities to return. Defaults to 300.
   */
  pageSize?: string;
  /**
   * The cursor that points to the start of the set of entities that has been returned.
   */
  before?: string;
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * The specified entity attributes will be filled. Comma separated values expected.
   * Allowed values: Configuration, SupportedContent, identityresolution
   */
  expand?: ("Configuration" | "SupportedContent" | "identityresolution")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getWebdeploymentsDeployments calls the GET /api/v2/webdeployments/deployments endpoint. Get deployments
 */
export declare function getWebdeploymentsDeployments(
  client: GenesysPKCEClient,
  options?: getWebdeploymentsDeploymentsOptions
): Promise<ExpandableWebDeploymentEntityListing>;

/** Options for {@link postWebdeploymentsConfigurationVersionsDraftPublish}. */
export interface postWebdeploymentsConfigurationVersionsDraftPublishOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWebdeploymentsConfigurationVersionsDraftPublish calls the POST /api/v2/webdeployments/configurations/{configurationId}/versions/draft/publish endpoint. Publish the configuration draft and create a new version
 */
export declare function postWebdeploymentsConfigurationVersionsDraftPublish(
  client: GenesysPKCEClient,
  configurationId: string,
  options?: postWebdeploymentsConfigurationVersionsDraftPublishOptions
): Promise<WebDeploymentConfigurationVersion>;

/** Options for {@link postWebdeploymentsConfigurations}. */
export interface postWebdeploymentsConfigurationsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWebdeploymentsConfigurations calls the POST /api/v2/webdeployments/configurations endpoint. Create a configuration draft
 */
export declare function postWebdeploymentsConfigurations(
  client: GenesysPKCEClient,
  body: WebDeploymentConfigurationVersion,
  options?: postWebdeploymentsConfigurationsOptions
): Promise<WebDeploymentConfigurationVersion>;

/** Options for {@link postWebdeploymentsDeployments}. */
export interface postWebdeploymentsDeploymentsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWebdeploymentsDeployments calls the POST /api/v2/webdeployments/deployments endpoint. Create a deployment
 */
export declare function postWebdeploymentsDeployments(
  client: GenesysPKCEClient,
  body: WebDeployment,
  options?: postWebdeploymentsDeploymentsOptions
): Promise<WebDeployment>;

/** Options for {@link postWebdeploymentsTokenOauthcodegrantjwtexchange}. */
export interface postWebdeploymentsTokenOauthcodegrantjwtexchangeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWebdeploymentsTokenOauthcodegrantjwtexchange calls the POST /api/v2/webdeployments/token/oauthcodegrantjwtexchange endpoint. Exchange an oAuth code (obtained using the Authorization Code Flow or Implicit flow) for a JWT that can be used by webdeployments.
 */
export declare function postWebdeploymentsTokenOauthcodegrantjwtexchange(
  client: GenesysPKCEClient,
  body: WebDeploymentsOAuthExchangeRequest,
  options?: postWebdeploymentsTokenOauthcodegrantjwtexchangeOptions
): Promise<WebDeploymentsAuthorizationResponse>;

/** Options for {@link postWebdeploymentsTokenRefresh}. */
export interface postWebdeploymentsTokenRefreshOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWebdeploymentsTokenRefresh calls the POST /api/v2/webdeployments/token/refresh endpoint. Refresh a JWT.
 */
export declare function postWebdeploymentsTokenRefresh(
  client: GenesysPKCEClient,
  body: WebDeploymentsRefreshJWTRequest,
  options?: postWebdeploymentsTokenRefreshOptions
): Promise<SignedData>;

/** Options for {@link putWebdeploymentsConfigurationVersionsDraft}. */
export interface putWebdeploymentsConfigurationVersionsDraftOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putWebdeploymentsConfigurationVersionsDraft calls the PUT /api/v2/webdeployments/configurations/{configurationId}/versions/draft endpoint. Update the configuration draft
 */
export declare function putWebdeploymentsConfigurationVersionsDraft(
  client: GenesysPKCEClient,
  configurationId: string,
  body: WebDeploymentConfigurationVersion,
  options?: putWebdeploymentsConfigurationVersionsDraftOptions
): Promise<WebDeploymentConfigurationVersion>;

/** Options for {@link putWebdeploymentsDeployment}. */
export interface putWebdeploymentsDeploymentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putWebdeploymentsDeployment calls the PUT /api/v2/webdeployments/deployments/{deploymentId} endpoint. Update a deployment
 */
export declare function putWebdeploymentsDeployment(
  client: GenesysPKCEClient,
  deploymentId: string,
  body: WebDeployment,
  options?: putWebdeploymentsDeploymentOptions
): Promise<WebDeployment>;

/** Options for {@link putWebdeploymentsDeploymentIdentityresolution}. */
export interface putWebdeploymentsDeploymentIdentityresolutionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putWebdeploymentsDeploymentIdentityresolution calls the PUT /api/v2/webdeployments/deployments/{deploymentId}/identityresolution endpoint. Update identity resolution settings for a deployment.
 */
export declare function putWebdeploymentsDeploymentIdentityresolution(
  client: GenesysPKCEClient,
  deploymentId: string,
  body: DeploymentIdentityResolutionConfig,
  options?: putWebdeploymentsDeploymentIdentityresolutionOptions
): Promise<DeploymentIdentityResolutionConfig>;

