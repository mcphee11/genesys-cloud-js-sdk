import type { GenesysPKCEClient } from './client.min.js';

/**
 * Structured template button object.
 */
export interface ButtonComponent {
  /**
   * The button actions (Deprecated).
   */
  actions?: ContentActions;
  /**
   * Text to show inside the button.
   */
  title?: string;
}

/**
 * User actions available on the content. All actions are optional and all actions are executed simultaneously.
 */
export interface ContentActions {
  /**
   * Text to be returned as the payload from a ButtonResponse when a button is clicked. The textback and title are a combination which will have to be unique across each card and carousel in order to determine which button was clicked in that card or carousel.
   */
  textback?: string;
  /**
   * A URL of a web page to direct the user to.
   */
  url?: string;
  /**
   * The target window in which to open the URL. If empty will open a blank page or tab.
   */
  urlTarget?: string;
}

/**
 * Card content object.
 */
export interface ContentCard {
  /**
   * An array of action objects.
   */
  actions: ContentCardAction[];
  /**
   * The default button action.
   */
  defaultAction?: ContentCardAction;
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
export interface ContentCardAction {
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
   * Allowed values: Link, Postback
   */
  type?: "Link" | "Postback";
  /**
   * A URL of a web page to direct the user to.
   */
  url?: string;
}

/**
 * Carousel content object.
 */
export interface ContentCarousel {
  /**
   * An array of card objects.
   */
  cards: ContentCard[];
}

/**
 * DatePicker content object.
 */
export interface ContentDatePicker {
  /**
   * An array of available times objects.
   */
  availableTimes: ContentDatePickerAvailableTime[];
  /**
   * The maximum Date Enabled in the datepicker calendar. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateMaximum?: string;
  /**
   * The minimum Date Enabled in the datepicker calendar. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateMinimum?: string;
  /**
   * URL of an image
   */
  imageUrl?: string;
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
 * A datepicker available time that a user can take.
 */
export interface ContentDatePickerAvailableTime {
  /**
   * The date and times of the event being scheduled. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateTime?: string;
  /**
   * The duration of the scheduling event in seconds.
   */
  duration?: number;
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

export interface PushDeviceInsertRequest {
  /**
   * The device token generated by the network providers
   */
  deviceToken: string;
  /**
   * The type of the device (Android / IoS)
   * Allowed values: android, ios
   */
  deviceType: "android" | "ios";
  /**
   * The preferred language of the user (eg. en-us, de, fr)
   */
  language: string;
  /**
   * The notification provider for the device (FCM / APNS)
   * Allowed values: FCM, APNS
   */
  notificationProvider: "FCM" | "APNS";
}

export interface PushDeviceUpdateRequest {
  /**
   * The device token generated by the network providers
   */
  deviceToken?: string;
  /**
   * The preferred language of the user (eg. en-us, de, fr)
   */
  language?: string;
}

/**
 * Reasons for a failed message receipt.
 */
export interface Reason {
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
export interface RecipientAdditionalIdentifier {
  /**
   * Type of the Identifier
   * Allowed values: Deployment, Subject, Topic, IngestionRule, IngestionRuleVersion
   * @readonly
   */
  type: "Deployment" | "Subject" | "Topic" | "IngestionRule" | "IngestionRuleVersion";
  /**
   * The Identifier value.
   * @readonly
   */
  value: string;
}

/**
 * Attachment object.
 */
export interface WebMessagingAttachment {
  /**
   * The file size associated with the file
   * @readonly
   */
  fileSize?: number;
  /**
   * Suggested file name for attachment.
   * @readonly
   */
  filename?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The type of attachment this instance represents.
   * Allowed values: Image, Video, Audio, File, Link
   * @readonly
   */
  mediaType?: "Image" | "Video" | "Audio" | "File" | "Link";
  /**
   * Attachment mime type (https://www.iana.org/assignments/media-types/media-types.xhtml).
   * @readonly
   */
  mime?: string;
  /**
   * Secure hash of the attachment content.
   * @readonly
   */
  sha256?: string;
  /**
   * Text associated with attachment such as an image caption.
   * @readonly
   */
  text?: string;
  /**
   * URL of the attachment.
   * @readonly
   */
  url?: string;
}

/**
 * Button response object representing the click of a structured message button, such as a quick reply.
 */
export interface WebMessagingButtonResponse {
  /**
   * An ID assigned to the button response (Deprecated).
   */
  id?: string;
  /**
   * Id of original structured message that this message responds to.
   */
  originatingMessageId: string;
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
 * Channel-specific information that describes the message and the message channel/provider.
 */
export interface WebMessagingChannel {
  /**
   * Information about the recipient the message is received from.
   * @readonly
   */
  from?: WebMessagingRecipient;
  /**
   * Unique provider ID of the message.
   * @readonly
   */
  messageId?: string;
  /**
   * When the message was processed by Genesys Cloud. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  time?: string;
  /**
   * Information about the recipient the message is sent to.
   * @readonly
   */
  to?: WebMessagingRecipient;
}

/**
 * Message content element.
 */
export interface WebMessagingContent {
  /**
   * Attachment content.
   * @readonly
   */
  attachment?: WebMessagingAttachment;
  /**
   * Button response content.
   */
  buttonResponse?: WebMessagingButtonResponse;
  /**
   * Card content
   */
  card?: ContentCard;
  /**
   * Carousel content
   */
  carousel?: ContentCarousel;
  /**
   * Type of this content element. If contentType = "Attachment" only one item is allowed.
   * Allowed values: Attachment, QuickReply, ButtonResponse, GenericTemplate, Card, Carousel, DatePicker, ListPicker, Form
   * @readonly
   */
  contentType?: "Attachment" | "QuickReply" | "ButtonResponse" | "GenericTemplate" | "Card" | "Carousel" | "DatePicker" | "ListPicker" | "Form";
  /**
   * DatePicker content
   */
  datePicker?: ContentDatePicker;
  /**
   * Form content
   */
  form?: ConversationContentForm;
  /**
   * Generic content (Deprecated).
   */
  generic?: WebMessagingGeneric;
  /**
   * ListPicker content
   */
  listPicker?: ConversationContentListPicker;
  /**
   * Quick reply content.
   */
  quickReply?: WebMessagingQuickReply;
}

/**
 * Message event element.  Examples include: system messages, typing indicators, cobrowse offerings.
 */
export interface WebMessagingEvent {
  /**
   * Cobrowse event.
   */
  coBrowse?: WebMessagingEventCoBrowse;
  /**
   * Type of this event element
   * Allowed values: CoBrowse, Presence, Video
   */
  eventType: "CoBrowse" | "Presence" | "Video";
  /**
   * Presence event.
   */
  presence?: WebMessagingEventPresence;
  /**
   * Video event.
   */
  video?: WebMessagingEventVideo;
}

/**
 * A Cobrowse event.
 */
export interface WebMessagingEventCoBrowse {
  /**
   * The Cobrowse session ID.
   */
  sessionId?: string;
  /**
   * The Cobrowse session join token.
   */
  sessionJoinToken?: string;
  /**
   * Describes the type of Cobrowse event.
   * Allowed values: Offering, OfferingExpired, OfferingAccepted, OfferingRejected
   */
  type: "Offering" | "OfferingExpired" | "OfferingAccepted" | "OfferingRejected";
}

/**
 * A Presence event.
 */
export interface WebMessagingEventPresence {
  /**
   * Describes the type of Presence event.
   * Allowed values: Join, Disconnect, Clear, SignIn, SessionExpired
   */
  type: "Join" | "Disconnect" | "Clear" | "SignIn" | "SessionExpired";
}

/**
 * A Video event.
 */
export interface WebMessagingEventVideo {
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
 * Generic content object. (Deprecated
 */
export interface WebMessagingGeneric {
  /**
   * Actions to be taken.
   */
  actions?: ContentActions;
  /**
   * An array of component objects.
   */
  components?: ButtonComponent[];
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
  title?: string;
}

/**
 * A web messaging message
 */
export interface WebMessagingMessage {
  /**
   * Channel-specific information that describes the message and the message channel/provider.
   */
  channel?: WebMessagingChannel;
  /**
   * List of content elements.
   */
  content?: WebMessagingContent[];
  /**
   * The direction of the message.  Direction is always from the perspective of the Genesys Cloud platform.  An Inbound message is one sent from a guest to the Genesys Cloud Platform.  An Outbound message is one sent from the Genesys Cloud Platform to a guest.
   * Allowed values: Inbound, Outbound
   */
  direction?: "Inbound" | "Outbound";
  /**
   * List of event elements.
   */
  events?: WebMessagingEvent[];
  /**
   * Unique ID of the message. This ID is generated by Messaging Platform. Message receipts will have the same ID as the message they reference.
   */
  id?: string;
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
  reasons?: Reason[];
  /**
   * Message receipt status, only used with type Receipt.
   * Allowed values: Sent, Delivered, Read, Failed, Published, Removed
   * @readonly
   */
  status?: "Sent" | "Delivered" | "Read" | "Failed" | "Published" | "Removed";
  /**
   * Message text.
   */
  text?: string;
  /**
   * Message type.
   * Allowed values: Text, Structured, Receipt, Event
   */
  type?: "Text" | "Structured" | "Receipt" | "Event";
}

export interface WebMessagingMessageEntityList {
  entities?: WebMessagingMessage[];
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  total?: number;
}

/**
 * Quick reply object
 */
export interface WebMessagingQuickReply {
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
   * Text to show inside the quick reply. This is also used as the response text after clicking on the quick reply.
   */
  text: string;
}

/**
 * Information about the recipient the message is sent to or received from.
 */
export interface WebMessagingRecipient {
  /**
   * List of recipient additional identifiers
   * @readonly
   */
  additionalIds?: RecipientAdditionalIdentifier[];
  /**
   * First name of the recipient.
   * @readonly
   */
  firstName?: string;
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

/** Options for {@link deleteWebmessagingDeploymentPushdevice}. */
export interface deleteWebmessagingDeploymentPushdeviceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteWebmessagingDeploymentPushdevice calls the DELETE /api/v2/webmessaging/deployments/{deploymentId}/pushdevices/{tokenId} endpoint. Delete device information
 */
export declare function deleteWebmessagingDeploymentPushdevice(
  client: GenesysPKCEClient,
  deploymentId: string,
  tokenId: string,
  options?: deleteWebmessagingDeploymentPushdeviceOptions
): Promise<void>;

/** Options for {@link getWebmessagingMessages}. */
export interface getWebmessagingMessagesOptions {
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
 * getWebmessagingMessages calls the GET /api/v2/webmessaging/messages endpoint. Get the messages for a web messaging session.
 */
export declare function getWebmessagingMessages(
  client: GenesysPKCEClient,
  options?: getWebmessagingMessagesOptions
): Promise<WebMessagingMessageEntityList>;

/**
 * getWebmessagingMessagesAllPages calls the GET /api/v2/webmessaging/messages endpoint for every page and returns all entities. Get the messages for a web messaging session.
 */
export declare function getWebmessagingMessagesAllPages(
  client: GenesysPKCEClient,
  options?: getWebmessagingMessagesOptions
): Promise<WebMessagingMessage[]>;

/** Options for {@link patchWebmessagingDeploymentPushdevice}. */
export interface patchWebmessagingDeploymentPushdeviceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchWebmessagingDeploymentPushdevice calls the PATCH /api/v2/webmessaging/deployments/{deploymentId}/pushdevices/{tokenId} endpoint. Edit device information
 */
export declare function patchWebmessagingDeploymentPushdevice(
  client: GenesysPKCEClient,
  deploymentId: string,
  tokenId: string,
  body: PushDeviceUpdateRequest,
  options?: patchWebmessagingDeploymentPushdeviceOptions
): Promise<void>;

/** Options for {@link postWebmessagingDeploymentPushdevice}. */
export interface postWebmessagingDeploymentPushdeviceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postWebmessagingDeploymentPushdevice calls the POST /api/v2/webmessaging/deployments/{deploymentId}/pushdevices/{tokenId} endpoint. Add a new device information
 */
export declare function postWebmessagingDeploymentPushdevice(
  client: GenesysPKCEClient,
  deploymentId: string,
  tokenId: string,
  body: PushDeviceInsertRequest,
  options?: postWebmessagingDeploymentPushdeviceOptions
): Promise<void>;

