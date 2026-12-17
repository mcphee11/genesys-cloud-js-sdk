import type { GenesysPKCEClient } from './client.min.js';

export interface AmazonLexRequest {
  /**
   * AttributeName/AttributeValue pairs of User Defined Request Attributes to be sent to the amazon bot See - https://docs.aws.amazon.com/lex/latest/dg/context-mgmt.html#context-mgmt-request-attribs
   */
  requestAttributes?: Record<string, string>;
  /**
   * AttributeName/AttributeValue pairs of Session Attributes to be sent to the amazon bot. See - https://docs.aws.amazon.com/lex/latest/dg/context-mgmt.html#context-mgmt-session-attribs
   */
  sessionAttributes?: Record<string, string>;
}

export interface BotSearchResponse {
  /**
   * The provider of the bot
   * Allowed values: GenesysBotConnector, GenesysDialogEngine, AmazonLex, GoogleDialogFlowES, GoogleDialogFlowCX, NuanceDlg, GenesysBotFlow, GenesysDigitalBotFlow, GenesysVoiceSurveyFlow, GenesysDigitalBotConnector
   */
  botType: "GenesysBotConnector" | "GenesysDialogEngine" | "AmazonLex" | "GoogleDialogFlowES" | "GoogleDialogFlowCX" | "NuanceDlg" | "GenesysBotFlow" | "GenesysDigitalBotFlow" | "GenesysVoiceSurveyFlow" | "GenesysDigitalBotConnector";
  /**
   * The description of the bot
   */
  description?: string;
  /**
   * The id of the bot
   */
  id: string;
  /**
   * The name of the bot
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Whether the bot is a virtual agent or not
   */
  virtualAgentEnabled?: boolean;
}

export interface BotSearchResponseEntityListing {
  entities?: BotSearchResponse[];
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

export interface Format {
  /**
   * The Set of prompt segment format flags i.e. each entry is a part of describing the overall format. E.g. "format": { "flags": [StringPlayChars] }
   */
  flags?: string[];
}

export interface GenesysBotConnector {
  /**
   * User defined name/value parameters passed to the BotConnector bot.
   */
  queryParameters?: Record<string, string>;
}

export interface GoogleDialogflowCustomSettings {
  /**
   * If set this environment will be used to initiate the dialogflow bot, otherwise the default configuration will be used.  See https://cloud.google.com/dialogflow/docs/agents-versions
   */
  environment?: string;
  /**
   * Parameters passed to the event input of the bot.
   */
  eventInputParameters?: Record<string, string>;
  /**
   * If set this eventName will be used to initiate the dialogflow bot rather than language processing on the input text.  See https://cloud.google.com/dialogflow/es/docs/events-overview
   */
  eventName?: string;
  /**
   * Parameters passed to the fulfillment webhook of the bot (if any).
   */
  webhookQueryParameters?: Record<string, string>;
}

export interface NuanceMixDlgSettings {
  /**
   * The Nuance channel ID to use when launching the Nuance bot, which must one of the code names of the bot's registered input channels.
   */
  channelId?: string;
  /**
   * Name/value pairs of input variables to be sent to the Nuance bot. The values must be in the appropriate format for the variable's type (see https://docs.mix.nuance.com/dialog-grpc/v1/#simple-variable-types for help)
   */
  inputParameters?: Record<string, Record<string, unknown>>;
}

export interface PostTextMessage {
  /**
   * A list of content elements in message
   */
  content?: ConversationMessageContent[];
  /**
   * Message text. If type is structured, used as fallback for clients that do not support particular structured content
   */
  text?: string;
  /**
   * Message type
   * Allowed values: Text, Structured, Receipt, Event, Message, Unknown
   */
  type: "Text" | "Structured" | "Receipt" | "Event" | "Message" | "Unknown";
}

export interface PostTextRequest {
  /**
   * Provider specific settings, if any
   */
  amazonLexRequest?: AmazonLexRequest;
  /**
   * Alias/Version of the bot
   */
  botAlias?: string;
  /**
   * The channels this bot is utilizing
   */
  botChannels?: string[];
  /**
   * Id for tracking the activity - this will be returned in the response
   */
  botCorrelationId?: string;
  /**
   * ID of the bot to send the text to.
   */
  botId: string;
  /**
   * GUID for this bot's session
   */
  botSessionId: string;
  /**
   * Override timeout for the bot session. This should be greater than 10 minutes.
   */
  botSessionTimeoutMinutes?: number;
  /**
   * Provider specific settings, if any
   */
  genesysBotConnector?: GenesysBotConnector;
  /**
   * Provider specific settings, if any
   */
  googleDialogflow?: GoogleDialogflowCustomSettings;
  /**
   * the integration service id for the bot's credentials
   */
  integrationId: string;
  /**
   * The language code the bot will run under
   */
  languageCode?: string;
  /**
   * If the channels list contains a 'Messaging' item and the messaging platform is known, include it here to get accurate analytics
   * Allowed values: Phone, SMS, GenesysWebWidget, FacebookMessenger, WeChat, Whatsapp, AppleBusinessChat, Apple, Telegram, Slack, Signal, Line, Discord, TwitterDirectMessage, Open, Instagram, LinkedIn, Other, Unknown
   */
  messagingPlatformType?: string;
  /**
   * Provider specific settings, if any
   */
  nuanceMixDlg?: NuanceMixDlgSettings;
  /**
   * Message to send to the bot
   */
  postTextMessage: PostTextMessage;
}

export interface PostTextResponse {
  /**
   * Raw data response from AWS (if called)
   */
  amazonLex?: Record<string, Record<string, unknown>>;
  /**
   * The optional ID specified in the request
   */
  botCorrelationId?: string;
  /**
   * The state of the bot after completion of the request
   * Allowed values: Complete, Failed, MoreData
   */
  botState: "Complete" | "Failed" | "MoreData";
  /**
   * Raw data response from Genesys' BotConnector (if called)
   */
  genesysBotConnector?: Record<string, Record<string, unknown>>;
  /**
   * Raw data response from Genesys' Dialogengine (if called)
   */
  genesysDialogEngine?: Record<string, Record<string, unknown>>;
  /**
   * Raw data response from Google Dialogflow (if called)
   */
  googleDialogFlow?: Record<string, Record<string, unknown>>;
  /**
   * The name of the intent the bot is either processing or has processed, this will be blank if no intent could be detected.
   */
  intentName?: string;
  /**
   * Raw data response from Nuance Mix Dlg (if called)
   */
  nuanceMixDlg?: Record<string, Record<string, unknown>>;
  /**
   * The list of messages to respond with, if any
   */
  replyMessages?: PostTextMessage[];
  /**
   * Data parameters detected and filled by the bot.
   */
  slots?: Record<string, string>;
}

/**
 * Channel information relevant to a bot flow.
 */
export interface TextBotChannel {
  /**
   * The input modes for the channel.
   */
  inputModes: string[];
  /**
   * The name of the channel.
   * Allowed values: Chat, Call, Messaging
   */
  name: "Chat" | "Call" | "Messaging";
  /**
   * The output modes for the channel.
   */
  outputModes: string[];
  /**
   * Information about the end user agent calling the bot flow.
   */
  userAgent: TextBotUserAgent;
}

/**
 * Settings for a next-action of disconnecting, including the reason code for the disconnect.
 */
export interface TextBotDisconnectAction {
  /**
   * Describes where in the Bot Flow the user was when the disconnect occurred.
   */
  flowLocation?: TextBotFlowLocation;
  /**
   * The list of Flow Outcomes for the bot flow and their details.
   */
  flowOutcomes?: TextBotFlowOutcome[];
  /**
   * The reason for the disconnect.
   * Allowed values: TriggeredByUser, TriggeredByFlow, SessionExpired, Error, RecognitionFailure
   */
  reason: "TriggeredByUser" | "TriggeredByFlow" | "SessionExpired" | "Error" | "RecognitionFailure";
  /**
   * Extended information related to the reason, if available.
   */
  reasonExtendedInfo?: string;
}

/**
 * Settings for an input event to the bot flow indicating an error has occurred.
 */
export interface TextBotErrorInputEvent {
  /**
   * The error code.
   */
  code: string;
  /**
   * The error message.
   */
  message: string;
}

/**
 * Settings for a next-action of exiting the bot flow. Any output variables are available in the details.
 */
export interface TextBotExitAction {
  /**
   * The active intent at the time of the exit.
   */
  activeIntent?: string;
  /**
   * Describes where in the Bot Flow the user was when the exit occurred.
   */
  flowLocation?: TextBotFlowLocation;
  /**
   * The list of Flow Outcomes for the bot flow and their details.
   */
  flowOutcomes?: TextBotFlowOutcome[];
  /**
   * The output data for the bot flow.
   */
  outputData?: TextBotInputOutputData;
  /**
   * The reason for the exit.
   * Allowed values: TriggeredByUser, AgentRequestedByUser, TriggeredByFlow, Error, RecognitionFailure
   */
  reason: "TriggeredByUser" | "AgentRequestedByUser" | "TriggeredByFlow" | "Error" | "RecognitionFailure";
  /**
   * Extended information related to the reason, if available.
   */
  reasonExtendedInfo?: string;
}

/**
 * Description of the Bot Flow.
 */
export interface TextBotFlow {
  /**
   * The Bot Flow ID.
   */
  id: string;
}

/**
 * Settings for launching an instance of a bot flow.
 */
export interface TextBotFlowLaunchRequest {
  /**
   * Channel information relevant to the bot flow.
   */
  channel: TextBotChannel;
  /**
   * A conversation ID to associate with the bot flow, if available.
   */
  conversationId?: string;
  /**
   * The ID of the external session that is associated with the bot flow.
   */
  externalSessionId: string;
  /**
   * Specifies which Bot Flow to launch.
   */
  flow: TextBotFlow;
  /**
   * Input values to the flow. Valid values are defined by the flow's input JSON schema.
   */
  inputData?: TextBotInputOutputData;
  /**
   * The language that the bot will use in the session. Validated against list of supported languages and if the value is omitted or is invalid, the default language will be used.
   */
  language?: string;
}

/**
 * Information related to a successful launch of a bot flow. The ID will be used in subsequent turn requests of the bot flow.
 */
export interface TextBotFlowLaunchResponse {
  /**
   * The session ID of the bot flow, used to send to subsequent turn requests
   */
  id: string;
}

/**
 * Describes a flow location.
 */
export interface TextBotFlowLocation {
  /**
   * The name of the action that was active when the event of interest happened.
   */
  actionName: string;
  /**
   * The number of the action that was active when the event of interest happened.
   */
  actionNumber: number;
  /**
   * The name of the state or task which was active when the event of interest happened.
   */
  sequenceName: string;
}

export interface TextBotFlowMilestone {
  /**
   * The timestamp of when the milestone was reached. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateReached: string;
  /**
   * The Milestone's ID.
   */
  id: string;
  /**
   * The sequence number of the milestone.
   */
  sequence: number;
}

/**
 * Flow Outcome data related to a bot flow which is exiting gracefully.
 */
export interface TextBotFlowOutcome {
  /**
   * The timestamp for when the Flow Outcome finished. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateEnd?: string;
  /**
   * The timestamp for when the Flow Outcome began. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStart?: string;
  /**
   * The Flow Milestones for the Flow Outcome.
   */
  milestones?: TextBotFlowMilestone[];
  /**
   * The Flow Outcome ID.
   */
  outcomeId?: string;
  /**
   * The value of the FlowOutcome.
   * Allowed values: SUCCESS, FAILURE
   */
  outcomeValue?: "SUCCESS" | "FAILURE";
}

/**
 * Settings for a turn request to a bot flow.
 */
export interface TextBotFlowTurnRequest {
  /**
   * The data for the input event of this turn if it is an error event. Only one inputEvent may be set.
   */
  inputEventError?: TextBotErrorInputEvent;
  /**
   * The data for the Rich Media input event of this turn if it is a Rich Media input event. Only one inputEvent may be set. Only ButtonResponse, PaymentResponse, Form, Presence are supported.
   */
  inputEventRichMedia?: TextBotsRichMediaInputEvent;
  /**
   * Indicates the type of input event being requested. If appropriate, fill out the matching user input object details on this request.
   * Allowed values: NoOp, UserInput, RichMediaInput, Error, NoMatch, NoInput, UserDisconnect, ClientSessionExpired
   */
  inputEventType: "NoOp" | "UserInput" | "RichMediaInput" | "Error" | "NoMatch" | "NoInput" | "UserDisconnect" | "ClientSessionExpired";
  /**
   * The data for the input event of this turn if it is a user input event. Only one inputEvent may be set.
   */
  inputEventUserInput?: TextBotUserInputEvent;
  /**
   * The reference to a previous turn if appropriate, used to avoid race conditions.
   */
  previousTurn?: TextBotTurnReference;
}

/**
 * Information related to a success bot flow turn request.
 */
export interface TextBotFlowTurnResponse {
  /**
   * The ID of the bot flow turn. If additional turns are needed, supply this ID as the previous turn in your next turn request.
   */
  id: string;
  /**
   * The next action directive for this turn if it is a Disconnect type.
   */
  nextActionDisconnect?: TextBotDisconnectAction;
  /**
   * The next action directive for this turn if it is an Exit type.
   */
  nextActionExit?: TextBotExitAction;
  /**
   * Indicates the suggested next action. If appropriate, the matching output event object includes additional information.
   * Allowed values: NoOp, Disconnect, WaitForInput, Exit
   */
  nextActionType: "NoOp" | "Disconnect" | "WaitForInput" | "Exit";
  /**
   * The next action directive for this turn if it is a WaitForInput type.
   */
  nextActionWaitForInput?: TextBotWaitForInputAction;
  /**
   * The reference to a previous turn, if applicable.
   */
  previousTurn?: TextBotTurnReference;
  /**
   * The output prompts for this turn.
   */
  prompts?: TextBotOutputPrompts;
}

/**
 * Input/Output data related to a bot flow which is exiting gracefully.
 */
export interface TextBotInputOutputData {
  /**
   * The input/output variables using the format as appropriate for the variable data type in the flow definition.
   */
  variables: Record<string, Record<string, unknown>>;
}

/**
 * Mode constraints to observe when operating on a bot flow.
 */
export interface TextBotModeConstraints {
  /**
   * Mode constraints that apply to text scenarios.
   */
  text?: TextBotTextModeConstraints;
}

/**
 * Prompt information related to a bot flow turn.
 */
export interface TextBotModeOutputPrompts {
  /**
   * The list of prompt segments.
   */
  segments: TextBotPromptSegment[];
}

/**
 * Prompt information related to a bot flow turn.
 */
export interface TextBotOutputPrompts {
  /**
   * The ISO code of the output language for this prompt item.
   */
  outputLanguage: string;
  /**
   * Text output prompts, if any.
   */
  textPrompts?: TextBotModeOutputPrompts;
}

/**
 * Data for a single bot flow prompt segment.
 */
export interface TextBotPromptSegment {
  /**
   * Details to display Rich Media content. This is only populated when the segment 'type' is 'Rich Media'.
   */
  content?: ConversationMessageContent[];
  /**
   * Additional details describing the segment’s contents, which the client should honour where possible.
   */
  format?: Format;
  /**
   * The text of this prompt segment.
   */
  text: string;
  /**
   * The segment type which describes any semantics about the 'text' and also indicates which other field might include additional relevant info.
   * Allowed values: Text, RichMedia, MessageEvent
   */
  type: "Text" | "RichMedia" | "MessageEvent";
}

/**
 * Mode constraints to observe when operating on a bot flow.
 */
export interface TextBotTextModeConstraints {
  /**
   * The list of language preferences by their ISO language code.
   */
  languagePreferences: string[];
  /**
   * The amount of time, in milliseconds, before the client should send the 'NoInput' event
   * to trigger the "no input" bot response and handling on digital channels.
   * Note: This optional field will only be returned for 'Digital Bot Flow' turns.
   */
  noInputTimeoutMilliseconds?: number;
}

/**
 * Data for a single bot flow transcript.
 */
export interface TextBotTranscript {
  /**
   * The confidence factor, expressed as a decimal between 0.0 and 1.0, of the transcript item.
   */
  confidence?: number;
  /**
   * The text of the transcript item.
   */
  text: string;
}

/**
 * A reference to a bot flow turn.
 */
export interface TextBotTurnReference {
  /**
   * The id of the turn.
   */
  id: string;
}

/**
 * Information about the caller executing a bot flow.
 */
export interface TextBotUserAgent {
  /**
   * The name of the user agent.
   * Allowed values: Phone, SMS, GenesysWebWidget, FacebookMessenger, WeChat, Whatsapp, AppleBusinessChat, Apple, Telegram, Slack, Signal, Line, Discord, TwitterDirectMessage, Open, Instagram, LinkedIn, Other, Unknown
   */
  name: string;
}

/**
 * User input data used in a bot flow turn.
 */
export interface TextBotUserInputAlternative {
  /**
   * The user input transcript.
   */
  transcript: TextBotTranscript;
}

/**
 * Settings for an input event to the bot flow indicating user input is available.
 */
export interface TextBotUserInputEvent {
  /**
   * The input alternatives.
   */
  alternatives: TextBotUserInputAlternative[];
  /**
   * The input mode.
   * Allowed values: Text
   */
  mode: "Text";
}

/**
 * Settings for a next-action of waiting for additional user input and sending the data as an input action to the bot flow.
 */
export interface TextBotWaitForInputAction {
  /**
   * The mode constraints for the user input.
   */
  modeConstraints: TextBotModeConstraints;
}

/**
 * RichMedia Input to the bot.
 */
export interface TextBotsRichMediaInputEvent {
  /**
   * The Rich Media content inputs.
   */
  inputs?: ConversationMessageContent[];
  /**
   * The Rich Media message events.
   */
  messages?: ConversationMessageEvent[];
}

/** Options for {@link getTextbotsBotsSearch}. */
export interface getTextbotsBotsSearchOptions {
  /**
   * Bot types
   * Allowed values: GenesysBotConnector, GenesysDialogEngine, AmazonLex, GoogleDialogFlowES, GoogleDialogFlowCX, NuanceDlg, GenesysBotFlow, GenesysDigitalBotFlow, GenesysVoiceSurveyFlow, GenesysDigitalBotConnector
   */
  botType?: ("GenesysBotConnector" | "GenesysDialogEngine" | "AmazonLex" | "GoogleDialogFlowES" | "GoogleDialogFlowCX" | "NuanceDlg" | "GenesysBotFlow" | "GenesysDigitalBotFlow" | "GenesysVoiceSurveyFlow" | "GenesysDigitalBotConnector")[];
  /**
   * Bot name
   */
  botName?: string;
  /**
   * Bot IDs. Maximum of 50
   */
  botId?: string[];
  /**
   * Include or exclude virtual agent flows, only applies to GenesysBotFlows or GenesysDigitalBotFlows
   */
  virtualAgentEnabled?: boolean;
  /**
   * The maximum results to return. Maximum of 100
   * Default: 25
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTextbotsBotsSearch calls the GET /api/v2/textbots/bots/search endpoint. Find bots using the currently configured friendly name or ID.
 * 
 * The name does allow case-insensitive partial string matches or by IDs (up to 50), but not both at the same time. Optionally you can limit the scope of the search by providing one or more bot types.  You can specify the maximum results to return, up to a limit of 100
 */
export declare function getTextbotsBotsSearch(
  client: GenesysPKCEClient,
  options?: getTextbotsBotsSearchOptions
): Promise<BotSearchResponseEntityListing>;

/** Options for {@link postTextbotsBotflowsSessionTurns}. */
export interface postTextbotsBotflowsSessionTurnsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTextbotsBotflowsSessionTurns calls the POST /api/v2/textbots/botflows/sessions/{sessionId}/turns endpoint. Issue a bot flow turn event
 * 
 * Send a turn event to an executing bot flow and produce the next action to take.
 */
export declare function postTextbotsBotflowsSessionTurns(
  client: GenesysPKCEClient,
  sessionId: string,
  body: TextBotFlowTurnRequest,
  options?: postTextbotsBotflowsSessionTurnsOptions
): Promise<TextBotFlowTurnResponse>;

/** Options for {@link postTextbotsBotflowsSessions}. */
export interface postTextbotsBotflowsSessionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTextbotsBotflowsSessions calls the POST /api/v2/textbots/botflows/sessions endpoint. Create an execution instance of a bot flow definition.
 * 
 * The launch is asynchronous; use the returned instance ID to post turns to it using 'POST /api/v2/textbots/botflows/sessions/{sessionId}/turns'.
 */
export declare function postTextbotsBotflowsSessions(
  client: GenesysPKCEClient,
  body: TextBotFlowLaunchRequest,
  options?: postTextbotsBotflowsSessionsOptions
): Promise<TextBotFlowLaunchResponse>;

/** Options for {@link postTextbotsBotsExecute}. */
export interface postTextbotsBotsExecuteOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTextbotsBotsExecute calls the POST /api/v2/textbots/bots/execute endpoint. Send an intent to a bot to start a dialog/interact with it via text
 * 
 * This will either start a bot with the given id or relay a communication to an existing bot session.
 */
export declare function postTextbotsBotsExecute(
  client: GenesysPKCEClient,
  body: PostTextRequest,
  options?: postTextbotsBotsExecuteOptions
): Promise<PostTextResponse>;

