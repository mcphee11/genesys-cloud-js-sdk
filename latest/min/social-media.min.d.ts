import type { GenesysPKCEClient } from './client.min.js';

export interface AsyncQueryResponse {
  /**
   * Unique identifier for the async query execution. Can be used to check the status of the query and retrieve results.
   */
  jobId?: string;
}

export interface AsyncQueryStatus {
  /**
   * The time at which the query completed. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  completionDate?: string;
  /**
   * The error associated with the current query, if the state is FAILED
   */
  errorMessage?: string;
  /**
   * The time at which results for this query will expire. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  expirationDate?: string;
  /**
   * The current state of the asynchronous query
   * Allowed values: QUEUED, PENDING, FAILED, CANCELLED, FULFILLED, EXPIRED
   */
  state?: "QUEUED" | "PENDING" | "FAILED" | "CANCELLED" | "FULFILLED" | "EXPIRED";
  /**
   * The time at which the query was submitted. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  submissionDate?: string;
}

export interface ContentModeration {
  /**
   * The Content Moderation Categories of the message.
   */
  categories?: string[];
  /**
   * The Content Moderation Flag of the message.
   * Allowed values: NotSafeForWork, SafeForWork, Unknown
   */
  flag: "NotSafeForWork" | "SafeForWork" | "Unknown";
}

/**
 * User reaction to public message.
 */
export interface ContentReaction {
  /**
   * Number of users that reacted this way to the message.
   */
  count: number;
  /**
   * Type of reaction.
   * Allowed values: Like, Love, Wow, Haha, Sad, Angry, Thankful, Pride, Care, Share, Comment, View, Rating
   */
  reactionType: string;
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

export interface DataIngestionRuleStatusPatchRequest {
  /**
   * The status of the data ingestion rule.
   * Allowed values: Active, Paused
   */
  status: "Active" | "Paused";
}

export interface DataIngestionRulesMetadata {
  /**
   * Count of data ingestion rules by status
   */
  countByStatus?: Record<string, number>;
  /**
   * The platform for which the data ingestion rules are available
   */
  platform?: string;
  /**
   * The total count of data ingestion rule
   */
  totalCount?: number;
}

export interface DomainEntityRef {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface EscalationRuleRequest {
  /**
   * A description of the social escalation rule.
   */
  description?: string;
  /**
   * The ID of the division the social escalation rule belongs to.
   */
  divisionId: string;
  /**
   * The target integration configuration used for a Facebook message escalation.
   */
  facebookEscalation?: EscalationTarget;
  /**
   * The target integration configuration used for a Google Business Profile message escalation.
   */
  googleBusinessProfileEscalation?: EscalationTarget;
  /**
   * The target integration configuration used for an Instagram message escalation.
   */
  instagramEscalation?: EscalationTarget;
  /**
   * The criteria that defines when a social media message should be escalated.
   */
  matchCriteria: string;
  /**
   * The name of the escalation rule.
   */
  name: string;
  /**
   * The target integration configuration used for an open message escalation.
   */
  openEscalation?: EscalationTarget;
  /**
   * The priority of the escalation rule. The lower the number the higer the priority. Once a rule is matched others are skipped.
   * Minimum: 1
   */
  priority: number;
  /**
   * The status of the escalation rule.
   * Allowed values: Active, Paused
   */
  status?: "Active" | "Paused";
  /**
   * The target integration configuration used for a X (formerly Twitter) message escalation.
   */
  twitterEscalation?: EscalationTarget;
}

export interface EscalationRuleResponse {
  /**
   * Timestamp indicating when the escalation rule was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Timestamp indicating when the escalation rule was last updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * A description of the social escalation rule.
   */
  description?: string;
  /**
   * The ID of the division the social escalation rule belongs to.
   */
  divisionId: string;
  /**
   * The target integration configuration used for a Facebook message escalation.
   */
  facebookEscalation?: EscalationTarget;
  /**
   * The target integration configuration used for a Google Business Profile message escalation.
   */
  googleBusinessProfileEscalation?: EscalationTarget;
  /**
   * ID of the escalation rule.
   */
  id?: string;
  /**
   * The target integration configuration used for an Instagram message escalation.
   */
  instagramEscalation?: EscalationTarget;
  /**
   * The criteria that defines when a social media message should be escalated.
   */
  matchCriteria: string;
  /**
   * The name of the escalation rule.
   */
  name?: string;
  /**
   * The target integration configuration used for an open message escalation.
   */
  openEscalation?: EscalationTarget;
  /**
   * The priority of the escalation rule.
   */
  priority?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the escalation rule.
   * Allowed values: Active, Paused
   */
  status?: "Active" | "Paused";
  /**
   * The target integration configuration used for a X (formerly Twitter) message escalation.
   */
  twitterEscalation?: EscalationTarget;
}

export interface EscalationTarget {
  /**
   * Defines the destination of the escalation.SourceIntegration means use the SocialMedia Source Integration as the destination.OverrideIntegration means the set integration will be used regardless of the source.
   * Allowed values: SourceIntegration, OverrideIntegration
   */
  destination: "SourceIntegration" | "OverrideIntegration";
  /**
   * Set the integration ID.Only valid when type is OverrideIntegration.
   */
  override?: OverrideEscalationTarget;
  /**
   * Defines the target that the message will be escalated to.
   * Allowed values: Conversation
   */
  targetType: "Conversation";
}

export interface FacebookDataIngestionRuleRequest {
  /**
   * A description of the data ingestion rule.
   */
  description?: string;
  /**
   * Id of the Integration when source is owned (Authenticated). This entity is created using the /conversations/messaging/integrations/facebook resource. Optional when configuring non-owned pages.
   */
  integrationId?: string;
  /**
   * The name of the data ingestion rule.
   */
  name: string;
}

export interface FacebookDataIngestionRuleResponse {
  /**
   * Timestamp indicating when the data ingestion rule was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Timestamp indicating when the data ingestion rule was last updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * A description of the data ingestion rule.
   */
  description?: string;
  /**
   * ID of the Facebook data ingestion rule.
   */
  id?: string;
  /**
   * The Info about ingestion rule.
   */
  ingestionRuleInfo?: MessageInfo;
  /**
   * Id of the Integration when source is owned (Authenticated). This entity is created using the /conversations/messaging/integrations/facebook resource. Optional when configuring non-owned pages.
   */
  integrationId?: string;
  /**
   * The name of the data ingestion rule.
   */
  name?: string;
  /**
   * The platform of the data ingestion rule.
   * @readonly
   */
  platform?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the data ingestion rule.
   * Allowed values: Active, Deleted, Error, Paused, Pending, SystemPaused
   */
  status?: "Active" | "Deleted" | "Error" | "Paused" | "Pending" | "SystemPaused";
  /**
   * The version number of the data ingestion rule.
   */
  version?: number;
}

export interface FacebookDataIngestionRuleVersionResponse {
  /**
   * Timestamp indicating when the data ingestion rule was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Timestamp indicating when the data ingestion rule was last updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * A description of the data ingestion rule.
   */
  description?: string;
  /**
   * ID of the Facebook data ingestion rule.
   */
  id?: string;
  /**
   * The Info about ingestion rule.
   */
  ingestionRuleInfo?: MessageInfo;
  /**
   * Id of the Integration when source is owned (Authenticated). This entity is created using the /conversations/messaging/integrations/facebook resource. Optional when configuring non-owned pages.
   */
  integrationId?: string;
  /**
   * The name of the data ingestion rule.
   */
  name?: string;
  /**
   * The platform of the data ingestion rule.
   * @readonly
   */
  platform?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the data ingestion rule.
   * Allowed values: Active, Deleted, Error, Paused, Pending, SystemPaused
   */
  status?: "Active" | "Deleted" | "Error" | "Paused" | "Pending" | "SystemPaused";
  /**
   * The version number of the data ingestion rule.
   */
  version?: number;
}

export interface FacebookDataIngestionRuleVersionResponseEntityListing {
  entities?: FacebookDataIngestionRuleVersionResponse[];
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

export interface GenericDataIngestionRuleResponse {
  /**
   * ISO 3166-1 alpha-2 country codes where Data Ingestion Rules should apply. Defaults to worldwide.
   */
  countries?: string[];
  /**
   * Timestamp indicating when the data ingestion rule was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Timestamp indicating when the data ingestion rule was last updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * A description of the data ingestion rule.
   */
  description?: string;
  /**
   * The external source associated with this data ingestion rule, which is used when performing identity resolution.
   */
  externalSource?: DomainEntityRef;
  /**
   * The hashtags configuration for listening. Can be present when source is External.
   */
  hashtags?: InstagramHashtags;
  /**
   * ID of the data ingestion rule.
   */
  id?: string;
  /**
   * The Info about ingestion rule.
   */
  ingestionRuleInfo?: MessageInfo;
  /**
   * The Integration Id from which public social posts are ingested.
   */
  integrationId?: string;
  /**
   * Array of message types to fetch when source type is external.
   */
  messageTypes?: string[];
  /**
   * The name of the data ingestion rule.
   */
  name?: string;
  /**
   * The non-owned Instagram account for listening. Can be present when source is External.
   */
  nonOwnedAccount?: InstagramNonOwnedAccount;
  /**
   * The ID of the Facebook page when source is external.
   */
  pageId?: string;
  /**
   * The platform of the data ingestion rule.
   * @readonly
   */
  platform?: string;
  /**
   * Search terms for X (formally Twitter).
   */
  searchTerms?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the data ingestion rule.
   * Allowed values: Active, Deleted, Error, Paused, Pending, SystemPaused
   */
  status?: "Active" | "Deleted" | "Error" | "Paused" | "Pending" | "SystemPaused";
  /**
   * The version number of the data ingestion rule.
   */
  version?: number;
}

export interface GenericDataIngestionRuleResponseEntityListing {
  entities?: GenericDataIngestionRuleResponse[];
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

export interface InstagramDataIngestionRuleRequest {
  /**
   * A description of the data ingestion rule.
   */
  description?: string;
  /**
   * The Integration Id from which public social posts are ingested. This entity is created using the /conversations/messaging/integrations/instagram resource
   */
  integrationId: string;
  /**
   * The name of the data ingestion rule.
   */
  name: string;
}

export interface InstagramDataIngestionRuleResponse {
  /**
   * Timestamp indicating when the data ingestion rule was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Timestamp indicating when the data ingestion rule was last updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * A description of the data ingestion rule.
   */
  description?: string;
  /**
   * ID of the Instagram data ingestion rule.
   */
  id?: string;
  /**
   * The Info about ingestion rule.
   */
  ingestionRuleInfo?: MessageInfo;
  /**
   * The Integration Id from which public social posts are ingested. This entity is created using the /conversations/messaging/integrations/instagram resource
   */
  integrationId?: string;
  /**
   * The name of the data ingestion rule.
   */
  name?: string;
  /**
   * The platform of the data ingestion rule.
   * @readonly
   */
  platform?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the data ingestion rule.
   * Allowed values: Active, Deleted, Error, Paused, Pending, SystemPaused
   */
  status?: "Active" | "Deleted" | "Error" | "Paused" | "Pending" | "SystemPaused";
  /**
   * The version number of the data ingestion rule.
   */
  version?: number;
}

export interface InstagramDataIngestionRuleVersionResponse {
  /**
   * Timestamp indicating when the data ingestion rule was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Timestamp indicating when the data ingestion rule was last updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * A description of the data ingestion rule.
   */
  description?: string;
  /**
   * ID of the Instagram data ingestion rule.
   */
  id?: string;
  /**
   * The Info about ingestion rule.
   */
  ingestionRuleInfo?: MessageInfo;
  /**
   * The Integration Id from which public social posts are ingested. This entity is created using the /conversations/messaging/integrations/instagram resource
   */
  integrationId?: string;
  /**
   * The name of the data ingestion rule.
   */
  name?: string;
  /**
   * The platform of the data ingestion rule.
   * @readonly
   */
  platform?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the data ingestion rule.
   * Allowed values: Active, Deleted, Error, Paused, Pending, SystemPaused
   */
  status?: "Active" | "Deleted" | "Error" | "Paused" | "Pending" | "SystemPaused";
  /**
   * The version number of the data ingestion rule.
   */
  version?: number;
}

export interface InstagramDataIngestionRuleVersionResponseEntityListing {
  entities?: InstagramDataIngestionRuleVersionResponse[];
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

export interface InstagramHashtags {
}

export interface InstagramNonOwnedAccount {
}

export interface ManualEscalationRequest {
  /**
   * The escalation target to which the specified social media normalized message should be routed.
   */
  escalationTarget?: EscalationTarget;
  /**
   * The social media normalized message ID to be escalated.
   */
  socialMediaNormalizedMessageId: string;
}

export interface ManualEscalationResponse {
  /**
   * The ID of the message in the conversation.
   */
  conversationNormalizedMessageId?: string;
  /**
   * Escalation Status of the message.
   * Allowed values: Unknown, Manual, Throttled, PreviouslyEscalated, NotEscalated, Automatic
   */
  escalationStatus?: "Unknown" | "Manual" | "Throttled" | "PreviouslyEscalated" | "NotEscalated" | "Automatic";
  /**
   * The target integration configuration used for an social media message.
   */
  escalationTarget?: EscalationTarget;
  /**
   * The Id of the message that got escalated.
   */
  socialMediaNormalizedMessageId?: string;
}

export interface MessageInfo {
  /**
   * Key that can be used to localize the message.
   */
  localizableMessageCode?: string;
  /**
   * Description of the message.
   */
  message?: string;
  /**
   * Map with fields for variable replacement.
   */
  messageParams?: Record<string, string>;
  /**
   * Message with template fields for variable replacement.
   */
  messageWithParams?: string;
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

export interface OpenDataIngestionRuleRequest {
  /**
   * A description of the data ingestion rule.
   */
  description?: string;
  /**
   * The external source associated with this open data ingestion rule, which will be used when performing identity resolution
   */
  externalSource: DomainEntityRef;
  /**
   * The name of the data ingestion rule.
   */
  name: string;
}

export interface OpenDataIngestionRuleResponse {
  /**
   * Timestamp indicating when the data ingestion rule was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Timestamp indicating when the data ingestion rule was last updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * A description of the data ingestion rule.
   */
  description?: string;
  /**
   * The external source associated with this open data ingestion rule, which is used when performing identity resolution
   */
  externalSource?: DomainEntityRef;
  /**
   * ID of the open data ingestion rule.
   */
  id?: string;
  /**
   * The Info about ingestion rule.
   */
  ingestionRuleInfo?: MessageInfo;
  /**
   * The name of the data ingestion rule.
   */
  name?: string;
  /**
   * The platform of the data ingestion rule.
   * @readonly
   */
  platform?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the data ingestion rule.
   * Allowed values: Active, Deleted, Error, Paused, Pending, SystemPaused
   */
  status?: "Active" | "Deleted" | "Error" | "Paused" | "Pending" | "SystemPaused";
  /**
   * The version number of the data ingestion rule.
   */
  version?: number;
}

export interface OpenDataIngestionRuleVersionResponse {
  /**
   * Timestamp indicating when the data ingestion rule was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Timestamp indicating when the data ingestion rule was last updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * A description of the data ingestion rule.
   */
  description?: string;
  /**
   * The external source associated with this open data ingestion rule, which is used when performing identity resolution
   */
  externalSource?: DomainEntityRef;
  /**
   * ID of the open data ingestion rule.
   */
  id?: string;
  /**
   * The Info about ingestion rule.
   */
  ingestionRuleInfo?: MessageInfo;
  /**
   * The name of the data ingestion rule.
   */
  name?: string;
  /**
   * The platform of the data ingestion rule.
   * @readonly
   */
  platform?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the data ingestion rule.
   * Allowed values: Active, Deleted, Error, Paused, Pending, SystemPaused
   */
  status?: "Active" | "Deleted" | "Error" | "Paused" | "Pending" | "SystemPaused";
  /**
   * The version number of the data ingestion rule.
   */
  version?: number;
}

export interface OpenDataIngestionRuleVersionResponseEntityListing {
  entities?: OpenDataIngestionRuleVersionResponse[];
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
 * Channel-specific information that describes the message and the message channel/provider.
 */
export interface OpenSocialMediaChannel {
  /**
   * Information about the recipient the message is received from.
   */
  from: OpenSocialMediaRecipient;
  /**
   * The topic ID.
   * @readonly
   */
  id?: string;
  /**
   * Unique provider ID of the message such as a Facebook message ID.
   */
  messageId: string;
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
   * Meta data of this public post. For example, used to define where in the thread the post exists.
   */
  publicMetadata: OpenSocialMediaPublicMetadata;
  /**
   * Original time of the event. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  time: string;
  /**
   * Information about the recipient the message is sent to.
   */
  to?: OpenSocialMediaRecipient;
  /**
   * Specifies if this message is part of a private or public conversation.
   * Allowed values: Public
   * @readonly
   */
  type?: "Public";
}

/**
 * Message content element.
 */
export interface OpenSocialMediaMessageContent {
  /**
   * Attachment content.
   */
  attachment?: ConversationContentAttachment;
  /**
   * Type of this content element.
   * Allowed values: Attachment, Reactions, Text
   */
  contentType: "Attachment" | "Reactions" | "Text";
  /**
   * A set of reactions to a message.
   */
  reaction?: ConversationContentReaction;
  /**
   * A content type containing text.
   */
  text?: ConversationContentText;
}

/**
 * Open Social Messaging rich media message structure
 */
export interface OpenSocialMediaNormalizedMessage {
  /**
   * Channel-specific information that describes the message and the message channel/provider.
   */
  channel: OpenSocialMediaChannel;
  /**
   * List of content elements.
   */
  content?: OpenSocialMediaMessageContent[];
  /**
   * Unique ID of the message generated by Genesys Platform.
   * @readonly
   */
  id?: string;
  /**
   * Additional metadata about this message.
   */
  metadata?: Record<string, string>;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Message text.
   */
  text?: string;
  /**
   * Message type.
   * Allowed values: Text
   * @readonly
   */
  type?: "Text";
}

/**
 * Information about a public message.
 */
export interface OpenSocialMediaPublicMetadata {
  /**
   * IDs of accounts referenced by name within the message text or caption (for example '@brandpage' in a post body or comment). A 'mention' here uses the same convention as Meta (Facebook, Instagram) and LinkedIn, where it denotes a textual reference to an account. Distinct from tagIds, which represent explicit associations with the message. Null or absent when no accounts are referenced in the text.
   */
  mentionIds?: string[];
  /**
   * The id of the message this public message is replying to.
   */
  replyToId?: string;
  /**
   * The id of the root public message.
   */
  rootId: string;
  /**
   * The source of the public message. Useful when there could be more than location. Channel specific, e.g., for Facebook it's a source page.
   */
  source?: string;
  /**
   * IDs of accounts attached to the message itself, independent of the text (for example a person tagged in an Instagram photo so their profile is linked from the image). A 'tag' here uses the same convention as Meta (Facebook, Instagram) and LinkedIn, where it denotes an explicit association with content rather than a textual reference. Distinct from mentionIds, which represent in-text/caption references. Null or absent when no accounts are tagged on the message.
   */
  tagIds?: string[];
  /**
   * The URL of the social post on the native platform.
   */
  url?: string;
}

/**
 * Channel-specific information that describes the message and the message channel/provider.
 */
export interface OpenSocialMediaReactionsChannel {
  /**
   * The topic ID.
   * @readonly
   */
  id?: string;
  /**
   * Unique provider ID of the message such as a Open message ID.
   */
  messageId: string;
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
   * @readonly
   */
  to?: OpenSocialMediaRecipient;
  /**
   * Specifies if this message is part of a private or public conversation.
   * Allowed values: Public
   * @readonly
   */
  type?: "Public";
}

/**
 * Social Message event element.
 */
export interface OpenSocialMediaReactionsEvent {
  /**
   * List of reactions for this event.
   */
  reactions: ContentReaction[];
}

/**
 * Open Social Messaging rich media event structure
 */
export interface OpenSocialMediaReactionsNormalizedEvent {
  /**
   * Channel-specific information that describes the message and the message channel/provider.
   */
  channel: OpenSocialMediaReactionsChannel;
  /**
   * List of event elements.
   */
  events: OpenSocialMediaReactionsEvent[];
  /**
   * Unique ID of the message generated by Genesys Platform.
   * @readonly
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface OpenSocialMediaReactionsRequest {
  /**
   * List of open social media reaction events
   */
  events: OpenSocialMediaReactionsNormalizedEvent[];
}

/**
 * Information about the recipient the message is sent to or received from.
 */
export interface OpenSocialMediaRecipient {
  /**
   * List of recipient additional identifiers
   */
  additionalIds?: OpenSocialMediaRecipientAdditionalIdentifier[];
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
   * Allowed values: Email, Phone, Opaque, Topic
   */
  idType?: "Email" | "Phone" | "Opaque" | "Topic";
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
   */
  nickname?: string;
}

export interface OpenSocialMediaRecipientAdditionalIdentifier {
  /**
   * Type of the Identifier
   * Allowed values: Topic, IngestionRule, IngestionRuleVersion, PhoneNumber
   * @readonly
   */
  type: "Topic" | "IngestionRule" | "IngestionRuleVersion" | "PhoneNumber";
  /**
   * The Identifier value.
   * @readonly
   */
  value: string;
}

export interface OpenSocialNormalizedMessageEntityListing {
  entities?: OpenSocialMediaNormalizedMessage[];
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

export interface OpenSocialReactionsNormalizedEventEntityListing {
  entities?: OpenSocialMediaReactionsNormalizedEvent[];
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

export interface OverrideEscalationTarget {
  /**
   * The ID of the integration.
   */
  integrationId: string;
}

export interface SocialEscalationResponseEntityListing {
  entities?: EscalationRuleResponse[];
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

export interface SocialMediaAggregateDataContainer {
  data?: SocialMediaStatisticalResponse[];
  /**
   * A mapping from dimension to value
   */
  group?: Record<string, string>;
}

export interface SocialMediaAggregateMetricData {
  metric?: string;
  qualifier?: string;
  stats?: SocialMediaStatisticalSummary;
}

export interface SocialMediaAsyncAggregateQueryResponse {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  results?: SocialMediaAggregateDataContainer[];
}

export interface SocialMediaAsyncAggregationQuery {
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: SocialMediaQueryFilter;
  /**
   * Granularity metrics into subpartitions within the time interval specified. The default granularity is the same duration as the interval. Periods are represented as an ISO-8601 string. For example: P1D or P1DT12H
   */
  granularity?: string;
  /**
   * Behaves like a SQL GROUPBY. Allows for multiple levels of grouping as a list of dimensions. Partitions resulting computations into distinct named subgroups rather than across the entire result set as if it were one group.
   */
  groupBy?: string[];
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Behaves like a SQL SELECT clause. Only named metrics will be retrieved.
   */
  metrics: string[];
  /**
   * The number of results per page
   */
  pageSize?: number;
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
}

export interface SocialMediaAsyncDetailQuery {
  /**
   * Behaves like a SQL WHERE clause. This is ANDed with the interval parameter. Expresses boolean logical predicates as well as dimensional filters
   */
  filter?: SocialMediaQueryFilter;
  /**
   * Behaves like one clause in a SQL WHERE. Specifies the date and time range of data being queried. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval: string;
  /**
   * Deprecated: use 'sort' field instead. Sorting of results based on time
   * Allowed values: asc, desc
   */
  order?: "asc" | "desc";
  /**
   * The number of results per page
   */
  pageSize?: number;
  /**
   * Time zone context used to calculate response intervals (this allows resolving DST changes). The interval offset is used even when timeZone is specified. Default is UTC. Time zones are represented as a string of the zone name as found in the IANA time zone database. For example: UTC, Etc/UTC, or Europe/London
   */
  timeZone?: string;
}

export interface SocialMediaAsyncDetailQueryResponse {
  /**
   * Cursor token to retrieve next or previous page
   */
  cursor?: string;
  results?: SocialMediaDetailDataContainer[];
}

export interface SocialMediaDetailDataContainer {
  interval?: string;
  messages?: SocialMediaDetailMessageContainer[];
}

export interface SocialMediaDetailMessageContainer {
  contentModeration?: ContentModeration;
  escalationInfo?: SocialMediaMessageEscalationInfo;
  id?: string;
  normalizedMessage?: ConversationNormalizedMessage;
}

export interface SocialMediaMessageEscalationInfo {
  /**
   * Allowed values: Unknown, Manual, Throttled, PreviouslyEscalated, NotEscalated, Automatic
   */
  escalationStatus?: "Unknown" | "Manual" | "Throttled" | "PreviouslyEscalated" | "NotEscalated" | "Automatic";
}

export interface SocialMediaQueryClause {
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates: SocialMediaQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface SocialMediaQueryFilter {
  /**
   * Boolean 'and/or' logic with up to two-levels of nesting
   */
  clauses?: SocialMediaQueryClause[];
  /**
   * Like a three-word sentence: (attribute-name) (operator) (target-value).
   */
  predicates?: SocialMediaQueryPredicate[];
  /**
   * Boolean operation to apply to the provided predicates and clauses
   * Allowed values: and, or
   */
  type: "and" | "or";
}

export interface SocialMediaQueryPredicate {
  /**
   * Left hand side for dimension predicates
   * Allowed values: country, language, platform, topic, escalationStatus, messageContentType, sentiment, dataIngestionRule, text, moderationFlag, sourceType, verifiedUser, followerCount, likes, shares, comments, views, postType, reposts, saves
   */
  dimension?: string;
  /**
   * Optional operator, default is matches
   * Allowed values: matches, exists, notExists
   */
  operator?: "matches" | "exists" | "notExists";
  /**
   * Right hand side for dimension predicates
   */
  range?: NumericRange;
  /**
   * Optional type, can usually be inferred
   * Allowed values: dimension, property, metric
   */
  type?: "dimension" | "property" | "metric";
  /**
   * Right hand side for dimension predicates
   */
  value?: string;
}

export interface SocialMediaStatisticalResponse {
  interval?: string;
  metrics?: SocialMediaAggregateMetricData[];
}

export interface SocialMediaStatisticalSummary {
  average?: number;
  count?: number;
  countNegative?: number;
  countNeutral?: number;
  countPositive?: number;
  countUnknown?: number;
  current?: number;
  denominator?: number;
  max?: number;
  min?: number;
  numerator?: number;
  p95?: number;
  p99?: number;
  ratio?: number;
  sum?: number;
  target?: number;
}

export interface SocialTopicPatchRequest {
  /**
   * A description of the social topic.
   */
  description?: string;
  /**
   * The ID of the division the social topic currently belongs to OR which it should be moved to.
   */
  divisionId?: string;
  /**
   * Name of the social topic.
   */
  name?: string;
}

export interface SocialTopicRequest {
  /**
   * A description of the social topic.
   */
  description?: string;
  /**
   * The ID of the division the social topic belongs to.
   */
  divisionId: string;
  /**
   * Name of the social topic.
   */
  name: string;
}

export interface SocialTopicResponse {
  /**
   * Timestamp indicating when the social topic was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Timestamp indicating when the social topic was last updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * A description of the social topic.
   */
  description?: string;
  /**
   * The ID of the division to which the social topic belongs to.
   */
  divisionId?: string;
  /**
   * ID of the social topic.
   */
  id?: string;
  /**
   * The name of the social topic.
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the social topic.
   * Allowed values: Active, Pending, Deleted
   */
  status?: "Active" | "Pending" | "Deleted";
}

export interface SocialTopicWithDataIngestionRuleMetadataResponse {
  /**
   * The data ingestion rule metadata.
   */
  dataIngestionRulesMetadata?: DataIngestionRulesMetadata[];
  /**
   * Timestamp indicating when the social topic was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Timestamp indicating when the social topic was last updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * A description of the social topic.
   */
  description?: string;
  /**
   * The ID of the division to which the social topic belongs to.
   */
  divisionId?: string;
  /**
   * ID of the social topic.
   */
  id?: string;
  /**
   * The name of the social topic.
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the social topic.
   * Allowed values: Active, Pending, Deleted
   */
  status?: "Active" | "Pending" | "Deleted";
}

export interface SocialTopicWithDataIngestionRuleMetadataResponseEntityListing {
  entities?: SocialTopicWithDataIngestionRuleMetadataResponse[];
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

export interface TweetUsage {
  /**
   * The start of the usage period for the currently consumed tweets. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStart?: string;
  /**
   * Ingestion limit
   */
  ingestionLimit?: number;
  /**
   * The number of tweets consumed
   */
  tweetCount?: number;
}

export interface TwitterDataHistoricalTweetRequest {
  /**
   * ISO 3166-1 alpha-2 country codes to use for the search. Defaults to worldwide.
   */
  countries?: string[];
  /**
   * Search terms to use in the query
   */
  searchTerms: string;
}

export interface TwitterDataHistoricalTweetResponse {
  /**
   * The count of matching tweets using the searchTerms.
   */
  matchingTweets?: number;
  /**
   * The number of days used for the query
   */
  previousNumberOfDays?: number;
  /**
   * The tweet usage of the org
   */
  usageStatistics?: TweetUsage;
}

export interface TwitterDataIngestionRuleRequest {
  /**
   * ISO 3166-1 alpha-2 country codes. Ingestion of matching tweets will be restricted to tweets posted in the countries specified here. Defaults to worldwide.
   */
  countries?: string[];
  /**
   * A description of the data ingestion rule.
   */
  description?: string;
  /**
   * The name of the data ingestion rule.
   */
  name: string;
  /**
   * Search terms for X (formally Twitter).
   */
  searchTerms: string;
}

export interface TwitterDataIngestionRuleResponse {
  /**
   * ISO 3166-1 alpha-2 country codes where Data Ingestion Rules should apply. Defaults to worldwide.
   */
  countries?: string[];
  /**
   * Timestamp indicating when the data ingestion rule was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Timestamp indicating when the data ingestion rule was last updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * A description of the data ingestion rule.
   */
  description?: string;
  /**
   * ID of the data ingestion rule.
   */
  id?: string;
  /**
   * The Info about ingestion rule.
   */
  ingestionRuleInfo?: MessageInfo;
  /**
   * The name of the data ingestion rule.
   */
  name?: string;
  /**
   * The platform of the data ingestion rule.
   * @readonly
   */
  platform?: string;
  /**
   * Search terms for X (formally Twitter).
   */
  searchTerms?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the data ingestion rule.
   * Allowed values: Active, Deleted, Error, Paused, Pending, SystemPaused
   */
  status?: "Active" | "Deleted" | "Error" | "Paused" | "Pending" | "SystemPaused";
  /**
   * The version number of the data ingestion rule.
   */
  version?: number;
}

export interface TwitterDataIngestionRuleVersionResponse {
  /**
   * ISO 3166-1 alpha-2 country codes where Data Ingestion Rules should apply. Defaults to worldwide.
   */
  countries?: string[];
  /**
   * Timestamp indicating when the data ingestion rule was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Timestamp indicating when the data ingestion rule was last updated. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * A description of the data ingestion rule.
   */
  description?: string;
  /**
   * ID of the data ingestion rule.
   */
  id?: string;
  /**
   * The Info about ingestion rule.
   */
  ingestionRuleInfo?: MessageInfo;
  /**
   * The name of the data ingestion rule.
   */
  name?: string;
  /**
   * The platform of the data ingestion rule.
   * @readonly
   */
  platform?: string;
  /**
   * Search terms for X (formally Twitter).
   */
  searchTerms?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The status of the data ingestion rule.
   * Allowed values: Active, Deleted, Error, Paused, Pending, SystemPaused
   */
  status?: "Active" | "Deleted" | "Error" | "Paused" | "Pending" | "SystemPaused";
  /**
   * The version number of the data ingestion rule.
   */
  version?: number;
}

export interface TwitterDataIngestionRuleVersionResponseEntityListing {
  entities?: TwitterDataIngestionRuleVersionResponse[];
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

/** Options for {@link deleteSocialmediaEscalationrule}. */
export interface deleteSocialmediaEscalationruleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteSocialmediaEscalationrule calls the DELETE /api/v2/socialmedia/escalationrules/{escalationRuleId} endpoint. Delete an escalation rule.
 */
export declare function deleteSocialmediaEscalationrule(
  client: GenesysPKCEClient,
  escalationRuleId: string,
  options?: deleteSocialmediaEscalationruleOptions
): Promise<void>;

/** Options for {@link deleteSocialmediaTopic}. */
export interface deleteSocialmediaTopicOptions {
  /**
   * Determines whether a Social topic should be soft-deleted or hard-deleted (permanently removed). Set to false (soft-delete) by default.
   */
  hardDelete?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteSocialmediaTopic calls the DELETE /api/v2/socialmedia/topics/{topicId} endpoint. Delete a social topic.
 */
export declare function deleteSocialmediaTopic(
  client: GenesysPKCEClient,
  topicId: string,
  options?: deleteSocialmediaTopicOptions
): Promise<void>;

/** Options for {@link deleteSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleId}. */
export interface deleteSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdOptions {
  /**
   * Determines whether a Facebook data ingestion rule should be soft-deleted (have it's state set to deleted) or hard-deleted (permanently removed). Set to false (soft-delete) by default.
   * Default: false
   */
  hardDelete?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleId calls the DELETE /api/v2/socialmedia/topics/{topicId}/dataingestionrules/facebook/{facebookIngestionRuleId} endpoint. Delete a Facebook data ingestion rule.
 */
export declare function deleteSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleId(
  client: GenesysPKCEClient,
  topicId: string,
  facebookIngestionRuleId: string,
  options?: deleteSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdOptions
): Promise<void>;

/** Options for {@link deleteSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleId}. */
export interface deleteSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdOptions {
  /**
   * Determines whether a Instagram data ingestion rule should be soft-deleted (have it's state set to deleted) or hard-deleted (permanently removed). Set to false (soft-delete) by default.
   * Default: false
   */
  hardDelete?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleId calls the DELETE /api/v2/socialmedia/topics/{topicId}/dataingestionrules/instagram/{instagramIngestionRuleId} endpoint. Delete a Instagram data ingestion rule.
 */
export declare function deleteSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleId(
  client: GenesysPKCEClient,
  topicId: string,
  instagramIngestionRuleId: string,
  options?: deleteSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdOptions
): Promise<void>;

/** Options for {@link deleteSocialmediaTopicDataingestionrulesOpenOpenId}. */
export interface deleteSocialmediaTopicDataingestionrulesOpenOpenIdOptions {
  /**
   * Determines whether a open data ingestion rule should be soft-deleted (have it's state set to deleted) or hard-deleted (permanently removed). Set to false (soft-delete) by default.
   * Default: false
   */
  hardDelete?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteSocialmediaTopicDataingestionrulesOpenOpenId calls the DELETE /api/v2/socialmedia/topics/{topicId}/dataingestionrules/open/{openId} endpoint. Delete a open data ingestion rule.
 */
export declare function deleteSocialmediaTopicDataingestionrulesOpenOpenId(
  client: GenesysPKCEClient,
  topicId: string,
  openId: string,
  options?: deleteSocialmediaTopicDataingestionrulesOpenOpenIdOptions
): Promise<void>;

/** Options for {@link deleteSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleId}. */
export interface deleteSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdOptions {
  /**
   * Determines whether a X (formally Twitter) data ingestion rule should be soft-deleted (have it's state set to deleted) or hard-deleted (permanently removed). Set to false (soft-delete) by default.
   * Default: false
   */
  hardDelete?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleId calls the DELETE /api/v2/socialmedia/topics/{topicId}/dataingestionrules/twitter/{twitterIngestionRuleId} endpoint. Delete a X (formally Twitter) data ingestion rule.
 */
export declare function deleteSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleId(
  client: GenesysPKCEClient,
  topicId: string,
  twitterIngestionRuleId: string,
  options?: deleteSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdOptions
): Promise<void>;

/** Options for {@link getSocialmediaAnalyticsAggregatesJob}. */
export interface getSocialmediaAnalyticsAggregatesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSocialmediaAnalyticsAggregatesJob calls the GET /api/v2/socialmedia/analytics/aggregates/jobs/{jobId} endpoint. Get status for async query for social media aggregates
 */
export declare function getSocialmediaAnalyticsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getSocialmediaAnalyticsAggregatesJobOptions
): Promise<AsyncQueryStatus>;

/** Options for {@link getSocialmediaAnalyticsAggregatesJobResults}. */
export interface getSocialmediaAnalyticsAggregatesJobResultsOptions {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSocialmediaAnalyticsAggregatesJobResults calls the GET /api/v2/socialmedia/analytics/aggregates/jobs/{jobId}/results endpoint. Fetch a page of results for an async social media query
 */
export declare function getSocialmediaAnalyticsAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getSocialmediaAnalyticsAggregatesJobResultsOptions
): Promise<SocialMediaAsyncAggregateQueryResponse>;

/** Options for {@link getSocialmediaAnalyticsMessagesJob}. */
export interface getSocialmediaAnalyticsMessagesJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSocialmediaAnalyticsMessagesJob calls the GET /api/v2/socialmedia/analytics/messages/jobs/{jobId} endpoint. Get status for async query for social media messages job
 */
export declare function getSocialmediaAnalyticsMessagesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getSocialmediaAnalyticsMessagesJobOptions
): Promise<AsyncQueryStatus>;

/** Options for {@link getSocialmediaAnalyticsMessagesJobResults}. */
export interface getSocialmediaAnalyticsMessagesJobResultsOptions {
  /**
   * Cursor token to retrieve next page
   */
  cursor?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSocialmediaAnalyticsMessagesJobResults calls the GET /api/v2/socialmedia/analytics/messages/jobs/{jobId}/results endpoint. Fetch a page of results for an async social media messages query
 */
export declare function getSocialmediaAnalyticsMessagesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getSocialmediaAnalyticsMessagesJobResultsOptions
): Promise<SocialMediaAsyncDetailQueryResponse>;

/** Options for {@link getSocialmediaEscalationrule}. */
export interface getSocialmediaEscalationruleOptions {
  /**
   * which fields, if any, to expand
   * Allowed values: dataIngestionRule
   */
  expand?: "dataIngestionRule";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSocialmediaEscalationrule calls the GET /api/v2/socialmedia/escalationrules/{escalationRuleId} endpoint. Get a single escalation rule.
 */
export declare function getSocialmediaEscalationrule(
  client: GenesysPKCEClient,
  escalationRuleId: string,
  options?: getSocialmediaEscalationruleOptions
): Promise<EscalationRuleResponse>;

/** Options for {@link getSocialmediaEscalationrules}. */
export interface getSocialmediaEscalationrulesOptions {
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
 * getSocialmediaEscalationrules calls the GET /api/v2/socialmedia/escalationrules endpoint. Retrieve all escalation rules for a division.
 */
export declare function getSocialmediaEscalationrules(
  client: GenesysPKCEClient,
  divisionId: string,
  options?: getSocialmediaEscalationrulesOptions
): Promise<SocialEscalationResponseEntityListing>;

/**
 * getSocialmediaEscalationrulesAllPages calls the GET /api/v2/socialmedia/escalationrules endpoint for every page and returns all entities. Retrieve all escalation rules for a division.
 */
export declare function getSocialmediaEscalationrulesAllPages(
  client: GenesysPKCEClient,
  divisionId: string,
  options?: getSocialmediaEscalationrulesOptions
): Promise<EscalationRuleResponse[]>;

/** Options for {@link getSocialmediaTopic}. */
export interface getSocialmediaTopicOptions {
  /**
   * Determines whether to include soft-deleted items in the result.
   */
  includeDeleted?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSocialmediaTopic calls the GET /api/v2/socialmedia/topics/{topicId} endpoint. Get a single social topic.
 */
export declare function getSocialmediaTopic(
  client: GenesysPKCEClient,
  topicId: string,
  options?: getSocialmediaTopicOptions
): Promise<SocialTopicWithDataIngestionRuleMetadataResponse>;

/** Options for {@link getSocialmediaTopicDataingestionrules}. */
export interface getSocialmediaTopicDataingestionrulesOptions {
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
   * Determines whether to include soft-deleted items in the result.
   */
  includeDeleted?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSocialmediaTopicDataingestionrules calls the GET /api/v2/socialmedia/topics/{topicId}/dataingestionrules endpoint. Retrieve all social topic data ingestion rules with pagination.
 */
export declare function getSocialmediaTopicDataingestionrules(
  client: GenesysPKCEClient,
  topicId: string,
  options?: getSocialmediaTopicDataingestionrulesOptions
): Promise<GenericDataIngestionRuleResponseEntityListing>;

/**
 * getSocialmediaTopicDataingestionrulesAllPages calls the GET /api/v2/socialmedia/topics/{topicId}/dataingestionrules endpoint for every page and returns all entities. Retrieve all social topic data ingestion rules with pagination.
 */
export declare function getSocialmediaTopicDataingestionrulesAllPages(
  client: GenesysPKCEClient,
  topicId: string,
  options?: getSocialmediaTopicDataingestionrulesOptions
): Promise<GenericDataIngestionRuleResponse[]>;

/** Options for {@link getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleId}. */
export interface getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdOptions {
  /**
   * Determines whether to include soft-deleted items in the result.
   */
  includeDeleted?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleId calls the GET /api/v2/socialmedia/topics/{topicId}/dataingestionrules/facebook/{facebookIngestionRuleId} endpoint. Get a single Facebook data ingestion rule.
 */
export declare function getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleId(
  client: GenesysPKCEClient,
  topicId: string,
  facebookIngestionRuleId: string,
  options?: getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdOptions
): Promise<FacebookDataIngestionRuleResponse>;

/** Options for {@link getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdVersion}. */
export interface getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdVersionOptions {
  /**
   * Determines whether to include soft-deleted item in the result.
   */
  includeDeleted?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdVersion calls the GET /api/v2/socialmedia/topics/{topicId}/dataingestionrules/facebook/{facebookIngestionRuleId}/versions/{dataIngestionRuleVersion} endpoint. Get a single Facebook data ingestion rule version.
 */
export declare function getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdVersion(
  client: GenesysPKCEClient,
  topicId: string,
  facebookIngestionRuleId: string,
  dataIngestionRuleVersion: string,
  options?: getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdVersionOptions
): Promise<FacebookDataIngestionRuleVersionResponse>;

/** Options for {@link getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdVersions}. */
export interface getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdVersionsOptions {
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
   * Determines whether to include soft-deleted items in the result.
   */
  includeDeleted?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdVersions calls the GET /api/v2/socialmedia/topics/{topicId}/dataingestionrules/facebook/{facebookIngestionRuleId}/versions endpoint. Get the Facebook data ingestion rule versions.
 */
export declare function getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdVersions(
  client: GenesysPKCEClient,
  topicId: string,
  facebookIngestionRuleId: string,
  options?: getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdVersionsOptions
): Promise<FacebookDataIngestionRuleVersionResponseEntityListing>;

/**
 * getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdVersionsAllPages calls the GET /api/v2/socialmedia/topics/{topicId}/dataingestionrules/facebook/{facebookIngestionRuleId}/versions endpoint for every page and returns all entities. Get the Facebook data ingestion rule versions.
 */
export declare function getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdVersionsAllPages(
  client: GenesysPKCEClient,
  topicId: string,
  facebookIngestionRuleId: string,
  options?: getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdVersionsOptions
): Promise<FacebookDataIngestionRuleVersionResponse[]>;

/** Options for {@link getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleId}. */
export interface getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdOptions {
  /**
   * Determines whether to include soft-deleted items in the result.
   */
  includeDeleted?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleId calls the GET /api/v2/socialmedia/topics/{topicId}/dataingestionrules/instagram/{instagramIngestionRuleId} endpoint. Get a single Instagram data ingestion rule.
 */
export declare function getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleId(
  client: GenesysPKCEClient,
  topicId: string,
  instagramIngestionRuleId: string,
  options?: getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdOptions
): Promise<InstagramDataIngestionRuleResponse>;

/** Options for {@link getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdVersion}. */
export interface getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdVersionOptions {
  /**
   * Determines whether to include soft-deleted item in the result.
   */
  includeDeleted?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdVersion calls the GET /api/v2/socialmedia/topics/{topicId}/dataingestionrules/instagram/{instagramIngestionRuleId}/versions/{dataIngestionRuleVersion} endpoint. Get a single Instagram data ingestion rule version.
 */
export declare function getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdVersion(
  client: GenesysPKCEClient,
  topicId: string,
  instagramIngestionRuleId: string,
  dataIngestionRuleVersion: string,
  options?: getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdVersionOptions
): Promise<InstagramDataIngestionRuleVersionResponse>;

/** Options for {@link getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdVersions}. */
export interface getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdVersionsOptions {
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
   * Determines whether to include soft-deleted items in the result.
   */
  includeDeleted?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdVersions calls the GET /api/v2/socialmedia/topics/{topicId}/dataingestionrules/instagram/{instagramIngestionRuleId}/versions endpoint. Get the Instagram data ingestion rule versions.
 */
export declare function getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdVersions(
  client: GenesysPKCEClient,
  topicId: string,
  instagramIngestionRuleId: string,
  options?: getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdVersionsOptions
): Promise<InstagramDataIngestionRuleVersionResponseEntityListing>;

/**
 * getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdVersionsAllPages calls the GET /api/v2/socialmedia/topics/{topicId}/dataingestionrules/instagram/{instagramIngestionRuleId}/versions endpoint for every page and returns all entities. Get the Instagram data ingestion rule versions.
 */
export declare function getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdVersionsAllPages(
  client: GenesysPKCEClient,
  topicId: string,
  instagramIngestionRuleId: string,
  options?: getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdVersionsOptions
): Promise<InstagramDataIngestionRuleVersionResponse[]>;

/** Options for {@link getSocialmediaTopicDataingestionrulesOpenOpenId}. */
export interface getSocialmediaTopicDataingestionrulesOpenOpenIdOptions {
  /**
   * Determines whether to include soft-deleted items in the result.
   */
  includeDeleted?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSocialmediaTopicDataingestionrulesOpenOpenId calls the GET /api/v2/socialmedia/topics/{topicId}/dataingestionrules/open/{openId} endpoint. Get a single open data ingestion rule.
 */
export declare function getSocialmediaTopicDataingestionrulesOpenOpenId(
  client: GenesysPKCEClient,
  topicId: string,
  openId: string,
  options?: getSocialmediaTopicDataingestionrulesOpenOpenIdOptions
): Promise<OpenDataIngestionRuleResponse>;

/** Options for {@link getSocialmediaTopicDataingestionrulesOpenOpenIdVersion}. */
export interface getSocialmediaTopicDataingestionrulesOpenOpenIdVersionOptions {
  /**
   * Determines whether to include soft-deleted item in the result.
   */
  includeDeleted?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSocialmediaTopicDataingestionrulesOpenOpenIdVersion calls the GET /api/v2/socialmedia/topics/{topicId}/dataingestionrules/open/{openId}/versions/{dataIngestionRuleVersion} endpoint. Get a single Open data ingestion rule version.
 */
export declare function getSocialmediaTopicDataingestionrulesOpenOpenIdVersion(
  client: GenesysPKCEClient,
  topicId: string,
  openId: string,
  dataIngestionRuleVersion: string,
  options?: getSocialmediaTopicDataingestionrulesOpenOpenIdVersionOptions
): Promise<OpenDataIngestionRuleVersionResponse>;

/** Options for {@link getSocialmediaTopicDataingestionrulesOpenOpenIdVersions}. */
export interface getSocialmediaTopicDataingestionrulesOpenOpenIdVersionsOptions {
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
   * Determines whether to include soft-deleted items in the result.
   */
  includeDeleted?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSocialmediaTopicDataingestionrulesOpenOpenIdVersions calls the GET /api/v2/socialmedia/topics/{topicId}/dataingestionrules/open/{openId}/versions endpoint. Get the Open data ingestion rule versions.
 */
export declare function getSocialmediaTopicDataingestionrulesOpenOpenIdVersions(
  client: GenesysPKCEClient,
  topicId: string,
  openId: string,
  options?: getSocialmediaTopicDataingestionrulesOpenOpenIdVersionsOptions
): Promise<OpenDataIngestionRuleVersionResponseEntityListing>;

/**
 * getSocialmediaTopicDataingestionrulesOpenOpenIdVersionsAllPages calls the GET /api/v2/socialmedia/topics/{topicId}/dataingestionrules/open/{openId}/versions endpoint for every page and returns all entities. Get the Open data ingestion rule versions.
 */
export declare function getSocialmediaTopicDataingestionrulesOpenOpenIdVersionsAllPages(
  client: GenesysPKCEClient,
  topicId: string,
  openId: string,
  options?: getSocialmediaTopicDataingestionrulesOpenOpenIdVersionsOptions
): Promise<OpenDataIngestionRuleVersionResponse[]>;

/** Options for {@link getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleId}. */
export interface getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdOptions {
  /**
   * Determines whether to include soft-deleted items in the result.
   */
  includeDeleted?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleId calls the GET /api/v2/socialmedia/topics/{topicId}/dataingestionrules/twitter/{twitterIngestionRuleId} endpoint. Get a single X (formally Twitter) data ingestion rule.
 */
export declare function getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleId(
  client: GenesysPKCEClient,
  topicId: string,
  twitterIngestionRuleId: string,
  options?: getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdOptions
): Promise<TwitterDataIngestionRuleResponse>;

/** Options for {@link getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdVersion}. */
export interface getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdVersionOptions {
  /**
   * Determines whether to include soft-deleted item in the result.
   */
  includeDeleted?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdVersion calls the GET /api/v2/socialmedia/topics/{topicId}/dataingestionrules/twitter/{twitterIngestionRuleId}/versions/{dataIngestionRuleVersion} endpoint. Get a single X (formally Twitter) data ingestion rule version.
 */
export declare function getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdVersion(
  client: GenesysPKCEClient,
  topicId: string,
  twitterIngestionRuleId: string,
  dataIngestionRuleVersion: string,
  options?: getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdVersionOptions
): Promise<TwitterDataIngestionRuleVersionResponse>;

/** Options for {@link getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdVersions}. */
export interface getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdVersionsOptions {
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
   * Determines whether to include soft-deleted items in the result.
   */
  includeDeleted?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdVersions calls the GET /api/v2/socialmedia/topics/{topicId}/dataingestionrules/twitter/{twitterIngestionRuleId}/versions endpoint. Get the Open data ingestion rule versions.
 */
export declare function getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdVersions(
  client: GenesysPKCEClient,
  topicId: string,
  twitterIngestionRuleId: string,
  options?: getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdVersionsOptions
): Promise<TwitterDataIngestionRuleVersionResponseEntityListing>;

/**
 * getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdVersionsAllPages calls the GET /api/v2/socialmedia/topics/{topicId}/dataingestionrules/twitter/{twitterIngestionRuleId}/versions endpoint for every page and returns all entities. Get the Open data ingestion rule versions.
 */
export declare function getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdVersionsAllPages(
  client: GenesysPKCEClient,
  topicId: string,
  twitterIngestionRuleId: string,
  options?: getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdVersionsOptions
): Promise<TwitterDataIngestionRuleVersionResponse[]>;

/** Options for {@link getSocialmediaTopics}. */
export interface getSocialmediaTopicsOptions {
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
   * One or more division IDs. If nothing is provided, the social topics associated withthe list of divisions that the user has access to will be returned.
   */
  divisionIds?: string[];
  /**
   * Determines whether to include soft-deleted items in the result.
   */
  includeDeleted?: boolean;
  /**
   * Search for topic by name that contains the given search string, search is case insensitive
   */
  name?: string;
  /**
   * One or more topic IDs to search through the topics.
   */
  ids?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSocialmediaTopics calls the GET /api/v2/socialmedia/topics endpoint. Retrieve all social topics.
 */
export declare function getSocialmediaTopics(
  client: GenesysPKCEClient,
  options?: getSocialmediaTopicsOptions
): Promise<SocialTopicWithDataIngestionRuleMetadataResponseEntityListing>;

/**
 * getSocialmediaTopicsAllPages calls the GET /api/v2/socialmedia/topics endpoint for every page and returns all entities. Retrieve all social topics.
 */
export declare function getSocialmediaTopicsAllPages(
  client: GenesysPKCEClient,
  options?: getSocialmediaTopicsOptions
): Promise<SocialTopicWithDataIngestionRuleMetadataResponse[]>;

/** Options for {@link patchSocialmediaTopic}. */
export interface patchSocialmediaTopicOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchSocialmediaTopic calls the PATCH /api/v2/socialmedia/topics/{topicId} endpoint. Update a social topic.
 */
export declare function patchSocialmediaTopic(
  client: GenesysPKCEClient,
  topicId: string,
  body: SocialTopicPatchRequest,
  options?: patchSocialmediaTopicOptions
): Promise<SocialTopicResponse>;

/** Options for {@link patchSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleId}. */
export interface patchSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleId calls the PATCH /api/v2/socialmedia/topics/{topicId}/dataingestionrules/facebook/{facebookIngestionRuleId} endpoint. Update the status of a Facebook data ingestion rule.
 */
export declare function patchSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleId(
  client: GenesysPKCEClient,
  topicId: string,
  facebookIngestionRuleId: string,
  body: DataIngestionRuleStatusPatchRequest,
  options?: patchSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdOptions
): Promise<FacebookDataIngestionRuleResponse>;

/** Options for {@link patchSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleId}. */
export interface patchSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleId calls the PATCH /api/v2/socialmedia/topics/{topicId}/dataingestionrules/instagram/{instagramIngestionRuleId} endpoint. Update the status of a Instagram data ingestion rule.
 */
export declare function patchSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleId(
  client: GenesysPKCEClient,
  topicId: string,
  instagramIngestionRuleId: string,
  body: DataIngestionRuleStatusPatchRequest,
  options?: patchSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdOptions
): Promise<InstagramDataIngestionRuleResponse>;

/** Options for {@link patchSocialmediaTopicDataingestionrulesOpenOpenId}. */
export interface patchSocialmediaTopicDataingestionrulesOpenOpenIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchSocialmediaTopicDataingestionrulesOpenOpenId calls the PATCH /api/v2/socialmedia/topics/{topicId}/dataingestionrules/open/{openId} endpoint. Update the status of a open data ingestion rule.
 */
export declare function patchSocialmediaTopicDataingestionrulesOpenOpenId(
  client: GenesysPKCEClient,
  topicId: string,
  openId: string,
  body: DataIngestionRuleStatusPatchRequest,
  options?: patchSocialmediaTopicDataingestionrulesOpenOpenIdOptions
): Promise<OpenDataIngestionRuleResponse>;

/** Options for {@link patchSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleId}. */
export interface patchSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleId calls the PATCH /api/v2/socialmedia/topics/{topicId}/dataingestionrules/twitter/{twitterIngestionRuleId} endpoint. Update the status of a X (formally Twitter) data ingestion rule.
 */
export declare function patchSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleId(
  client: GenesysPKCEClient,
  topicId: string,
  twitterIngestionRuleId: string,
  body: DataIngestionRuleStatusPatchRequest,
  options?: patchSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdOptions
): Promise<TwitterDataIngestionRuleResponse>;

/** Options for {@link postSocialmediaAnalyticsAggregatesJobs}. */
export interface postSocialmediaAnalyticsAggregatesJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postSocialmediaAnalyticsAggregatesJobs calls the POST /api/v2/socialmedia/analytics/aggregates/jobs endpoint. Query for social media aggregates asynchronously
 */
export declare function postSocialmediaAnalyticsAggregatesJobs(
  client: GenesysPKCEClient,
  body: SocialMediaAsyncAggregationQuery,
  options?: postSocialmediaAnalyticsAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

/** Options for {@link postSocialmediaAnalyticsMessagesJobs}. */
export interface postSocialmediaAnalyticsMessagesJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postSocialmediaAnalyticsMessagesJobs calls the POST /api/v2/socialmedia/analytics/messages/jobs endpoint. Query for social media messages asynchronously
 */
export declare function postSocialmediaAnalyticsMessagesJobs(
  client: GenesysPKCEClient,
  body: SocialMediaAsyncDetailQuery,
  options?: postSocialmediaAnalyticsMessagesJobsOptions
): Promise<AsyncQueryResponse>;

/** Options for {@link postSocialmediaEscalationrules}. */
export interface postSocialmediaEscalationrulesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postSocialmediaEscalationrules calls the POST /api/v2/socialmedia/escalationrules endpoint. Create an escalation rule.
 */
export declare function postSocialmediaEscalationrules(
  client: GenesysPKCEClient,
  body: EscalationRuleRequest,
  options?: postSocialmediaEscalationrulesOptions
): Promise<EscalationRuleResponse>;

/** Options for {@link postSocialmediaEscalationsMessages}. */
export interface postSocialmediaEscalationsMessagesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postSocialmediaEscalationsMessages calls the POST /api/v2/socialmedia/escalations/messages endpoint. Escalate message to a conversation manually
 */
export declare function postSocialmediaEscalationsMessages(
  client: GenesysPKCEClient,
  divisionId: string,
  body: ManualEscalationRequest,
  options?: postSocialmediaEscalationsMessagesOptions
): Promise<ManualEscalationResponse>;

/** Options for {@link postSocialmediaTopicDataingestionrulesFacebook}. */
export interface postSocialmediaTopicDataingestionrulesFacebookOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postSocialmediaTopicDataingestionrulesFacebook calls the POST /api/v2/socialmedia/topics/{topicId}/dataingestionrules/facebook endpoint. Create an Facebook data ingestion rule.
 */
export declare function postSocialmediaTopicDataingestionrulesFacebook(
  client: GenesysPKCEClient,
  topicId: string,
  body: FacebookDataIngestionRuleRequest,
  options?: postSocialmediaTopicDataingestionrulesFacebookOptions
): Promise<FacebookDataIngestionRuleResponse>;

/** Options for {@link postSocialmediaTopicDataingestionrulesInstagram}. */
export interface postSocialmediaTopicDataingestionrulesInstagramOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postSocialmediaTopicDataingestionrulesInstagram calls the POST /api/v2/socialmedia/topics/{topicId}/dataingestionrules/instagram endpoint. Create an Instagram data ingestion rule.
 */
export declare function postSocialmediaTopicDataingestionrulesInstagram(
  client: GenesysPKCEClient,
  topicId: string,
  body: InstagramDataIngestionRuleRequest,
  options?: postSocialmediaTopicDataingestionrulesInstagramOptions
): Promise<InstagramDataIngestionRuleResponse>;

/** Options for {@link postSocialmediaTopicDataingestionrulesOpen}. */
export interface postSocialmediaTopicDataingestionrulesOpenOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postSocialmediaTopicDataingestionrulesOpen calls the POST /api/v2/socialmedia/topics/{topicId}/dataingestionrules/open endpoint. Create an open data ingestion rule.
 */
export declare function postSocialmediaTopicDataingestionrulesOpen(
  client: GenesysPKCEClient,
  topicId: string,
  body: OpenDataIngestionRuleRequest,
  options?: postSocialmediaTopicDataingestionrulesOpenOptions
): Promise<OpenDataIngestionRuleResponse>;

/** Options for {@link postSocialmediaTopicDataingestionrulesOpenRuleIdMessagesBulk}. */
export interface postSocialmediaTopicDataingestionrulesOpenRuleIdMessagesBulkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postSocialmediaTopicDataingestionrulesOpenRuleIdMessagesBulk calls the POST /api/v2/socialmedia/topics/{topicId}/dataingestionrules/open/{ruleId}/messages/bulk endpoint. Ingest a list of Open Social Messages
 * 
 * Ingest a list of open social messages to an ingestion rule on a topic. This endpoint will ingest and enrich these messages.  In order to call this endpoint you will need OAuth token generated using OAuth client credentials authorized with at least social scope.
 */
export declare function postSocialmediaTopicDataingestionrulesOpenRuleIdMessagesBulk(
  client: GenesysPKCEClient,
  topicId: string,
  ruleId: string,
  body: OpenSocialMediaNormalizedMessage[],
  options?: postSocialmediaTopicDataingestionrulesOpenRuleIdMessagesBulkOptions
): Promise<OpenSocialNormalizedMessageEntityListing>;

/** Options for {@link postSocialmediaTopicDataingestionrulesOpenRuleIdReactionsBulk}. */
export interface postSocialmediaTopicDataingestionrulesOpenRuleIdReactionsBulkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postSocialmediaTopicDataingestionrulesOpenRuleIdReactionsBulk calls the POST /api/v2/socialmedia/topics/{topicId}/dataingestionrules/open/{ruleId}/reactions/bulk endpoint. Ingest a list of Open Social Reactions
 * 
 * Ingest a list of open social reactions to an ingestion rule on a topic. This endpoint will ingest these reactions.  In order to call this endpoint you will need OAuth token generated using OAuth client credentials authorized with at least social scope.
 */
export declare function postSocialmediaTopicDataingestionrulesOpenRuleIdReactionsBulk(
  client: GenesysPKCEClient,
  topicId: string,
  ruleId: string,
  body: OpenSocialMediaReactionsRequest,
  options?: postSocialmediaTopicDataingestionrulesOpenRuleIdReactionsBulkOptions
): Promise<OpenSocialReactionsNormalizedEventEntityListing>;

/** Options for {@link postSocialmediaTopicDataingestionrulesTwitter}. */
export interface postSocialmediaTopicDataingestionrulesTwitterOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postSocialmediaTopicDataingestionrulesTwitter calls the POST /api/v2/socialmedia/topics/{topicId}/dataingestionrules/twitter endpoint. Create an twitter data ingestion rule.
 */
export declare function postSocialmediaTopicDataingestionrulesTwitter(
  client: GenesysPKCEClient,
  topicId: string,
  body: TwitterDataIngestionRuleRequest,
  options?: postSocialmediaTopicDataingestionrulesTwitterOptions
): Promise<TwitterDataIngestionRuleResponse>;

/** Options for {@link postSocialmediaTopics}. */
export interface postSocialmediaTopicsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postSocialmediaTopics calls the POST /api/v2/socialmedia/topics endpoint. Create a social topic.
 */
export declare function postSocialmediaTopics(
  client: GenesysPKCEClient,
  body: SocialTopicRequest,
  options?: postSocialmediaTopicsOptions
): Promise<SocialTopicResponse>;

/** Options for {@link postSocialmediaTwitterHistoricalTweets}. */
export interface postSocialmediaTwitterHistoricalTweetsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postSocialmediaTwitterHistoricalTweets calls the POST /api/v2/socialmedia/twitter/historical/tweets endpoint. Retrieves historical tweet count for search terms, optional countries list and the current limit and usage for the organization.
 */
export declare function postSocialmediaTwitterHistoricalTweets(
  client: GenesysPKCEClient,
  body: TwitterDataHistoricalTweetRequest,
  options?: postSocialmediaTwitterHistoricalTweetsOptions
): Promise<TwitterDataHistoricalTweetResponse>;

/** Options for {@link putSocialmediaEscalationrule}. */
export interface putSocialmediaEscalationruleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putSocialmediaEscalationrule calls the PUT /api/v2/socialmedia/escalationrules/{escalationRuleId} endpoint. Update the escalation rule.
 */
export declare function putSocialmediaEscalationrule(
  client: GenesysPKCEClient,
  escalationRuleId: string,
  body: EscalationRuleRequest,
  options?: putSocialmediaEscalationruleOptions
): Promise<EscalationRuleResponse>;

/** Options for {@link putSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleId}. */
export interface putSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleId calls the PUT /api/v2/socialmedia/topics/{topicId}/dataingestionrules/facebook/{facebookIngestionRuleId} endpoint. Update the Facebook data ingestion rule.
 */
export declare function putSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleId(
  client: GenesysPKCEClient,
  topicId: string,
  facebookIngestionRuleId: string,
  body: FacebookDataIngestionRuleRequest,
  options?: putSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdOptions
): Promise<FacebookDataIngestionRuleResponse>;

/** Options for {@link putSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleId}. */
export interface putSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleId calls the PUT /api/v2/socialmedia/topics/{topicId}/dataingestionrules/instagram/{instagramIngestionRuleId} endpoint. Update the Instagram data ingestion rule.
 */
export declare function putSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleId(
  client: GenesysPKCEClient,
  topicId: string,
  instagramIngestionRuleId: string,
  body: InstagramDataIngestionRuleRequest,
  options?: putSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdOptions
): Promise<InstagramDataIngestionRuleResponse>;

/** Options for {@link putSocialmediaTopicDataingestionrulesOpenOpenId}. */
export interface putSocialmediaTopicDataingestionrulesOpenOpenIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putSocialmediaTopicDataingestionrulesOpenOpenId calls the PUT /api/v2/socialmedia/topics/{topicId}/dataingestionrules/open/{openId} endpoint. Update the open data ingestion rule.
 */
export declare function putSocialmediaTopicDataingestionrulesOpenOpenId(
  client: GenesysPKCEClient,
  topicId: string,
  openId: string,
  body: OpenDataIngestionRuleRequest,
  options?: putSocialmediaTopicDataingestionrulesOpenOpenIdOptions
): Promise<OpenDataIngestionRuleResponse>;

/** Options for {@link putSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleId}. */
export interface putSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleId calls the PUT /api/v2/socialmedia/topics/{topicId}/dataingestionrules/twitter/{twitterIngestionRuleId} endpoint. Update the X (formally Twitter) data ingestion rule.
 */
export declare function putSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleId(
  client: GenesysPKCEClient,
  topicId: string,
  twitterIngestionRuleId: string,
  body: TwitterDataIngestionRuleRequest,
  options?: putSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdOptions
): Promise<TwitterDataIngestionRuleResponse>;

