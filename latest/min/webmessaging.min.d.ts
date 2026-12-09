import type { GenesysPKCEClient } from './client.min.js';

export interface ButtonComponent {
  actions?: ContentActions;
  title?: string;
}

export interface ContentActions {
  textback?: string;
  url?: string;
  urlTarget?: string;
}

export interface ContentCard {
  actions: ContentCardAction[];
  defaultAction?: ContentCardAction;
  description?: string;
  image?: string;
  title: string;
  video?: string;
}

export interface ContentCardAction {
  payload?: string;
  text?: string;
  type?: "Link" | "Postback";
  url?: string;
}

export interface ContentCarousel {
  cards: ContentCard[];
}

export interface ContentDatePicker {
  availableTimes: ContentDatePickerAvailableTime[];
  dateMaximum?: string;
  dateMinimum?: string;
  imageUrl?: string;
  subtitle?: string;
  title?: string;
}

export interface ContentDatePickerAvailableTime {
  dateTime?: string;
  duration?: number;
}

export interface ConversationContentButtonResponse {
  originatingMessageId?: string;
  payload: string;
  text: string;
  type?: "Button" | "QuickReply" | "DatePicker" | "ListPicker" | "Form";
}

export interface ConversationContentDatePicker {
  availableTimes?: ConversationContentDatePickerAvailableTime[];
  dateDisplayFormat?: "dayMonthYear" | "monthDayYear" | "yearMonthDay";
  dateMaximum?: string;
  dateMinimum?: string;
  id?: string;
  imageUrl?: string;
  location?: ConversationContentLocation;
  subtitle?: string;
  title?: string;
}

export interface ConversationContentDatePickerAvailableTime {
  dateTime?: string;
  duration?: number;
}

export interface ConversationContentForm {
  cannedResponseId: string;
  formPages?: ConversationFormPage[];
  introduction?: ConversationContentIntroduction;
  originatingMessageId?: string;
  receivedMessage?: ConversationContentReceivedReplyMessage;
  replyMessage?: ConversationContentReceivedReplyMessage;
  response?: ConversationFormResponseComponent[];
  showSummary?: boolean;
}

export interface ConversationContentInput {
  autoCompleteType?: string;
  id?: string;
  isMultipleLine: boolean;
  isRequired: boolean;
  keyboardType?: "Default" | "NumberPunctuation" | "Number" | "Phone" | "Email" | "Decimal" | "Websearch" | "URL";
  placeholderText?: string;
  subtitle?: string;
  title?: string;
}

export interface ConversationContentIntroduction {
  buttonText: string;
  imageUrl?: string;
  subtitle?: string;
  title: string;
}

export interface ConversationContentListPicker {
  id?: string;
  receivedMessage?: ConversationContentReceivedReplyMessage;
  replyMessage?: ConversationContentReceivedReplyMessage;
  sections?: ConversationContentListPickerSection[];
}

export interface ConversationContentListPickerItem {
  id?: string;
  imageUrl?: string;
  subtitle?: string;
  title?: string;
}

export interface ConversationContentListPickerSection {
  items?: ConversationContentListPickerItem[];
  multipleSelection?: boolean;
  title?: string;
}

export interface ConversationContentLocation {
  address?: string;
  latitude?: number;
  longitude?: number;
  text?: string;
  url?: string;
}

export interface ConversationContentReceivedReplyMessage {
  buttonLabel?: string;
  header?: string;
  imageUrl?: string;
  subtitle?: string;
  title?: string;
}

export interface ConversationContentWheelPicker {
  id?: string;
  items: ConversationContentWheelPickerItem[];
}

export interface ConversationContentWheelPickerItem {
  id: string;
  title: string;
  value?: string;
}

export interface ConversationFormPage {
  pageComponents?: ConversationFormPageComponent[];
  subtitle: string;
  title: string;
}

export interface ConversationFormPageComponent {
  datePicker?: ConversationContentDatePicker;
  formComponentType?: "ListPicker" | "DatePicker" | "WheelPicker" | "Input";
  input?: ConversationContentInput;
  listPicker?: ConversationContentListPicker;
  wheelPicker?: ConversationContentWheelPicker;
}

export interface ConversationFormResponseComponent {
  component: ConversationFormResponseContent;
  id: string;
}

export interface ConversationFormResponseContent {
  buttonResponse?: ConversationContentButtonResponse;
  contentType?: "ButtonResponse";
}

export interface PushDeviceInsertRequest {
  deviceToken: string;
  deviceType: "android" | "ios";
  language: string;
  notificationProvider: "FCM" | "APNS";
}

export interface PushDeviceUpdateRequest {
  deviceToken?: string;
  language?: string;
}

export interface Reason {
  code?: string;
  message: string;
}

export interface RecipientAdditionalIdentifier {
  type: "Deployment" | "Subject" | "Topic" | "IngestionRule" | "IngestionRuleVersion";
  value: string;
}

export interface WebMessagingAttachment {
  fileSize?: number;
  filename?: string;
  id?: string;
  mediaType?: "Image" | "Video" | "Audio" | "File" | "Link";
  mime?: string;
  sha256?: string;
  text?: string;
  url?: string;
}

export interface WebMessagingButtonResponse {
  id?: string;
  originatingMessageId: string;
  payload: string;
  text: string;
  type?: "Button" | "QuickReply" | "DatePicker" | "ListPicker" | "Form";
}

export interface WebMessagingChannel {
  from?: WebMessagingRecipient;
  messageId?: string;
  time?: string;
  to?: WebMessagingRecipient;
}

export interface WebMessagingContent {
  attachment?: WebMessagingAttachment;
  buttonResponse?: WebMessagingButtonResponse;
  card?: ContentCard;
  carousel?: ContentCarousel;
  contentType?: "Attachment" | "QuickReply" | "ButtonResponse" | "GenericTemplate" | "Card" | "Carousel" | "DatePicker" | "ListPicker" | "Form";
  datePicker?: ContentDatePicker;
  form?: ConversationContentForm;
  generic?: WebMessagingGeneric;
  listPicker?: ConversationContentListPicker;
  quickReply?: WebMessagingQuickReply;
}

export interface WebMessagingEvent {
  coBrowse?: WebMessagingEventCoBrowse;
  eventType: "CoBrowse" | "Presence" | "Video";
  presence?: WebMessagingEventPresence;
  video?: WebMessagingEventVideo;
}

export interface WebMessagingEventCoBrowse {
  sessionId?: string;
  sessionJoinToken?: string;
  type: "Offering" | "OfferingExpired" | "OfferingAccepted" | "OfferingRejected";
}

export interface WebMessagingEventPresence {
  type: "Join" | "Disconnect" | "Clear" | "SignIn" | "SessionExpired";
}

export interface WebMessagingEventVideo {
  jwt?: string;
  offeringId?: string;
  type: "Offering" | "OfferingExpired" | "OfferingAccepted" | "OfferingRejected";
}

export interface WebMessagingGeneric {
  actions?: ContentActions;
  components?: ButtonComponent[];
  description?: string;
  image?: string;
  title?: string;
}

export interface WebMessagingMessage {
  channel?: WebMessagingChannel;
  content?: WebMessagingContent[];
  direction?: "Inbound" | "Outbound";
  events?: WebMessagingEvent[];
  id?: string;
  metadata?: Record<string, string>;
  originatingEntity?: "Human" | "Bot";
  reasons?: Reason[];
  status?: "Sent" | "Delivered" | "Read" | "Failed" | "Published" | "Removed";
  text?: string;
  type?: "Text" | "Structured" | "Receipt" | "Event";
}

export interface WebMessagingMessageEntityList {
  entities?: WebMessagingMessage[];
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  total?: number;
}

export interface WebMessagingQuickReply {
  action?: "Message";
  image?: string;
  payload: string;
  text: string;
}

export interface WebMessagingRecipient {
  additionalIds?: RecipientAdditionalIdentifier[];
  firstName?: string;
  image?: string;
  lastName?: string;
  nickname?: string;
}

export interface deleteWebmessagingDeploymentPushdeviceOptions {
  signal?: AbortSignal;
}
export declare function deleteWebmessagingDeploymentPushdevice(
  client: GenesysPKCEClient,
  deploymentId: string,
  tokenId: string,
  options?: deleteWebmessagingDeploymentPushdeviceOptions
): Promise<void>;

export interface getWebmessagingMessagesOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getWebmessagingMessages(
  client: GenesysPKCEClient,
  options?: getWebmessagingMessagesOptions
): Promise<WebMessagingMessageEntityList>;

export declare function getWebmessagingMessagesAllPages(
  client: GenesysPKCEClient,
  options?: getWebmessagingMessagesOptions
): Promise<WebMessagingMessage[]>;

export interface patchWebmessagingDeploymentPushdeviceOptions {
  signal?: AbortSignal;
}
export declare function patchWebmessagingDeploymentPushdevice(
  client: GenesysPKCEClient,
  deploymentId: string,
  tokenId: string,
  body: PushDeviceUpdateRequest,
  options?: patchWebmessagingDeploymentPushdeviceOptions
): Promise<void>;

export interface postWebmessagingDeploymentPushdeviceOptions {
  signal?: AbortSignal;
}
export declare function postWebmessagingDeploymentPushdevice(
  client: GenesysPKCEClient,
  deploymentId: string,
  tokenId: string,
  body: PushDeviceInsertRequest,
  options?: postWebmessagingDeploymentPushdeviceOptions
): Promise<void>;

