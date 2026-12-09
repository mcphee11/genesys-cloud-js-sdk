import type { GenesysPKCEClient } from './client.min.js';

export interface AmazonLexRequest {
  requestAttributes?: Record<string, string>;
  sessionAttributes?: Record<string, string>;
}

export interface BotSearchResponse {
  botType: "GenesysBotConnector" | "GenesysDialogEngine" | "AmazonLex" | "GoogleDialogFlowES" | "GoogleDialogFlowCX" | "NuanceDlg" | "GenesysBotFlow" | "GenesysDigitalBotFlow" | "GenesysVoiceSurveyFlow" | "GenesysDigitalBotConnector";
  description?: string;
  id: string;
  name: string;
  selfUri?: string;
  virtualAgentEnabled?: boolean;
}

export interface BotSearchResponseEntityListing {
  entities?: BotSearchResponse[];
}

export interface ConversationContentAttachment {
  contentSizeBytes?: number;
  filename?: string;
  id?: string;
  mediaType: "Image" | "Video" | "Audio" | "File" | "Link";
  mime?: string;
  sha256?: string;
  text?: string;
  url?: string;
}

export interface ConversationContentButtonResponse {
  originatingMessageId?: string;
  payload: string;
  text: string;
  type?: "Button" | "QuickReply" | "DatePicker" | "ListPicker" | "Form";
}

export interface ConversationContentCard {
  actions: ConversationContentCardAction[];
  defaultAction?: ConversationContentCardAction;
  description?: string;
  image?: string;
  title: string;
  video?: string;
}

export interface ConversationContentCardAction {
  payload?: string;
  text?: string;
  type?: "Link" | "Postback" | "Unknown";
  url?: string;
}

export interface ConversationContentCarousel {
  cards: ConversationContentCard[];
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

export interface ConversationContentInteractiveApplication {
  name?: string;
  receivedMessage?: ConversationContentReceivedReplyMessage;
  replyMessage?: ConversationContentReceivedReplyMessage;
  url?: string;
}

export interface ConversationContentIntroduction {
  buttonText: string;
  imageUrl?: string;
  subtitle?: string;
  title: string;
}

export interface ConversationContentLineItem {
  description?: string;
  identifier?: string;
  name: string;
  price: number;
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

export interface ConversationContentNotificationResponse {
  notificationStatus: "Accepted" | "Declined";
  notificationText?: string;
  originatingMessageId: string;
  referenceId?: string;
}

export interface ConversationContentNotificationTemplate {
  body: ConversationNotificationTemplateBody;
  buttons?: ConversationNotificationTemplateButton[];
  footer?: ConversationNotificationTemplateFooter;
  header?: ConversationNotificationTemplateHeader;
  id?: string;
  language?: string;
}

export interface ConversationContentPaymentRequest {
  countryCode: string;
  currencyCode: string;
  lineItems?: ConversationContentLineItem[];
  orderTotal: number;
  paymentPlatform: "ApplePay";
  receivedMessage?: ConversationContentReceivedReplyMessage;
  replyMessage?: ConversationContentReceivedReplyMessage;
  requiredContactFields?: ConversationContentRequiredContactField[];
  shippingOptions?: ConversationContentLineItem[];
}

export interface ConversationContentPaymentResponse {
  failureReason?: string;
  originatingMessageId: string;
  paymentStatus: "Completed" | "Failed";
}

export interface ConversationContentPush {
  deviceToken: string;
  deviceTokenId: string;
  deviceType: "Android" | "IOS";
  expiration: number;
  failedMessages: ConversationPushFailedMessageReferences[];
  notificationMessage: ConversationPushNotificationMessageLabel;
  pushProviderIntegration: ConversationPushProviderIntegration;
}

export interface ConversationContentQuickReply {
  action?: "Message";
  image?: string;
  payload: string;
  summaryText?: string;
  text: string;
}

export interface ConversationContentQuickReplyV2 {
  actions: ConversationContentQuickReply[];
  title: string;
}

export interface ConversationContentReaction {
  count: number;
  reactionType?: string;
}

export interface ConversationContentReceivedReplyMessage {
  buttonLabel?: string;
  header?: string;
  imageUrl?: string;
  subtitle?: string;
  title?: string;
}

export interface ConversationContentRequiredContactField {
  contactField: "Address" | "Name" | "Phone" | "Email";
}

export interface ConversationContentStory {
  replyToId?: string;
  type?: "Mention" | "Reply";
  url?: string;
}

export interface ConversationContentText {
  body: string;
  type?: "Text";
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

export interface ConversationEventCoBrowse {
  sessionId?: string;
  sessionJoinToken?: string;
  type: "Offering" | "OfferingExpired" | "OfferingAccepted" | "OfferingRejected";
}

export interface ConversationEventPresence {
  receivedMessage?: ConversationContentReceivedReplyMessage;
  replyMessage?: ConversationContentReceivedReplyMessage;
  type: "Join" | "Disconnect" | "Clear" | "SignIn" | "SessionExpired" | "Authenticate" | "AuthenticateFailure" | "AuthenticateCancel";
}

export interface ConversationEventTyping {
  duration?: number;
  type: "On";
}

export interface ConversationEventVideo {
  jwt?: string;
  offeringId?: string;
  type: "Offering" | "OfferingExpired" | "OfferingAccepted" | "OfferingRejected";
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

export interface ConversationMessageContent {
  attachment?: ConversationContentAttachment;
  buttonResponse?: ConversationContentButtonResponse;
  card?: ConversationContentCard;
  carousel?: ConversationContentCarousel;
  contentType: string;
  datePicker?: ConversationContentDatePicker;
  form?: ConversationContentForm;
  interactiveApplication?: ConversationContentInteractiveApplication;
  listPicker?: ConversationContentListPicker;
  location?: ConversationContentLocation;
  notificationResponse?: ConversationContentNotificationResponse;
  paymentRequest?: ConversationContentPaymentRequest;
  paymentResponse?: ConversationContentPaymentResponse;
  push?: ConversationContentPush;
  quickReply?: ConversationContentQuickReply;
  quickReplyV2?: ConversationContentQuickReplyV2;
  reactions?: ConversationContentReaction[];
  story?: ConversationContentStory;
  template?: ConversationContentNotificationTemplate;
  text?: ConversationContentText;
}

export interface ConversationMessageEvent {
  coBrowse?: ConversationEventCoBrowse;
  eventType: "CoBrowse" | "Typing" | "Presence" | "Video" | "Unknown";
  presence?: ConversationEventPresence;
  typing?: ConversationEventTyping;
  video?: ConversationEventVideo;
}

export interface ConversationNotificationTemplateBody {
  parameters: ConversationNotificationTemplateParameter[];
  text?: string;
}

export interface ConversationNotificationTemplateButton {
  index: number;
  parameters?: ConversationNotificationTemplateParameter[];
  payload?: string;
  phoneNumber?: string;
  text?: string;
  type: "QuickReply" | "PhoneNumber" | "Url";
  url?: string;
}

export interface ConversationNotificationTemplateFooter {
  text?: string;
}

export interface ConversationNotificationTemplateHeader {
  media?: ConversationContentAttachment;
  parameters?: ConversationNotificationTemplateParameter[];
  text?: string;
  type: "Text" | "Media";
}

export interface ConversationNotificationTemplateParameter {
  name?: string;
  text: string;
}

export interface ConversationPushFailedMessageReferences {
  id: string;
}

export interface ConversationPushNotificationMessageLabel {
  body: string;
  title: string;
}

export interface ConversationPushProviderIntegration {
  id: string;
  provider: "FCM" | "APNS";
}

export interface Format {
  flags?: string[];
}

export interface GenesysBotConnector {
  queryParameters?: Record<string, string>;
}

export interface GoogleDialogflowCustomSettings {
  environment?: string;
  eventInputParameters?: Record<string, string>;
  eventName?: string;
  webhookQueryParameters?: Record<string, string>;
}

export interface NuanceMixDlgSettings {
  channelId?: string;
  inputParameters?: Record<string, Record<string, unknown>>;
}

export interface PostTextMessage {
  content?: ConversationMessageContent[];
  text?: string;
  type: "Text" | "Structured" | "Receipt" | "Event" | "Message" | "Unknown";
}

export interface PostTextRequest {
  amazonLexRequest?: AmazonLexRequest;
  botAlias?: string;
  botChannels?: string[];
  botCorrelationId?: string;
  botId: string;
  botSessionId: string;
  botSessionTimeoutMinutes?: number;
  genesysBotConnector?: GenesysBotConnector;
  googleDialogflow?: GoogleDialogflowCustomSettings;
  integrationId: string;
  languageCode?: string;
  messagingPlatformType?: string;
  nuanceMixDlg?: NuanceMixDlgSettings;
  postTextMessage: PostTextMessage;
}

export interface PostTextResponse {
  amazonLex?: Record<string, Record<string, unknown>>;
  botCorrelationId?: string;
  botState: "Complete" | "Failed" | "MoreData";
  genesysBotConnector?: Record<string, Record<string, unknown>>;
  genesysDialogEngine?: Record<string, Record<string, unknown>>;
  googleDialogFlow?: Record<string, Record<string, unknown>>;
  intentName?: string;
  nuanceMixDlg?: Record<string, Record<string, unknown>>;
  replyMessages?: PostTextMessage[];
  slots?: Record<string, string>;
}

export interface TextBotChannel {
  inputModes: string[];
  name: "Chat" | "Call" | "Messaging";
  outputModes: string[];
  userAgent: TextBotUserAgent;
}

export interface TextBotDisconnectAction {
  flowLocation?: TextBotFlowLocation;
  flowOutcomes?: TextBotFlowOutcome[];
  reason: "TriggeredByUser" | "TriggeredByFlow" | "SessionExpired" | "Error" | "RecognitionFailure";
  reasonExtendedInfo?: string;
}

export interface TextBotErrorInputEvent {
  code: string;
  message: string;
}

export interface TextBotExitAction {
  activeIntent?: string;
  flowLocation?: TextBotFlowLocation;
  flowOutcomes?: TextBotFlowOutcome[];
  outputData?: TextBotInputOutputData;
  reason: "TriggeredByUser" | "AgentRequestedByUser" | "TriggeredByFlow" | "Error" | "RecognitionFailure";
  reasonExtendedInfo?: string;
}

export interface TextBotFlow {
  id: string;
}

export interface TextBotFlowLaunchRequest {
  channel: TextBotChannel;
  conversationId?: string;
  externalSessionId: string;
  flow: TextBotFlow;
  inputData?: TextBotInputOutputData;
  language?: string;
}

export interface TextBotFlowLaunchResponse {
  id: string;
}

export interface TextBotFlowLocation {
  actionName: string;
  actionNumber: number;
  sequenceName: string;
}

export interface TextBotFlowMilestone {
  dateReached: string;
  id: string;
  sequence: number;
}

export interface TextBotFlowOutcome {
  dateEnd?: string;
  dateStart?: string;
  milestones?: TextBotFlowMilestone[];
  outcomeId?: string;
  outcomeValue?: "SUCCESS" | "FAILURE";
}

export interface TextBotFlowTurnRequest {
  inputEventError?: TextBotErrorInputEvent;
  inputEventRichMedia?: TextBotsRichMediaInputEvent;
  inputEventType: "NoOp" | "UserInput" | "RichMediaInput" | "Error" | "NoMatch" | "NoInput" | "UserDisconnect" | "ClientSessionExpired";
  inputEventUserInput?: TextBotUserInputEvent;
  previousTurn?: TextBotTurnReference;
}

export interface TextBotFlowTurnResponse {
  id: string;
  nextActionDisconnect?: TextBotDisconnectAction;
  nextActionExit?: TextBotExitAction;
  nextActionType: "NoOp" | "Disconnect" | "WaitForInput" | "Exit";
  nextActionWaitForInput?: TextBotWaitForInputAction;
  previousTurn?: TextBotTurnReference;
  prompts?: TextBotOutputPrompts;
}

export interface TextBotInputOutputData {
  variables: Record<string, Record<string, unknown>>;
}

export interface TextBotModeConstraints {
  text?: TextBotTextModeConstraints;
}

export interface TextBotModeOutputPrompts {
  segments: TextBotPromptSegment[];
}

export interface TextBotOutputPrompts {
  outputLanguage: string;
  textPrompts?: TextBotModeOutputPrompts;
}

export interface TextBotPromptSegment {
  content?: ConversationMessageContent[];
  format?: Format;
  text: string;
  type: "Text" | "RichMedia" | "MessageEvent";
}

export interface TextBotTextModeConstraints {
  languagePreferences: string[];
  noInputTimeoutMilliseconds?: number;
}

export interface TextBotTranscript {
  confidence?: number;
  text: string;
}

export interface TextBotTurnReference {
  id: string;
}

export interface TextBotUserAgent {
  name: string;
}

export interface TextBotUserInputAlternative {
  transcript: TextBotTranscript;
}

export interface TextBotUserInputEvent {
  alternatives: TextBotUserInputAlternative[];
  mode: "Text";
}

export interface TextBotWaitForInputAction {
  modeConstraints: TextBotModeConstraints;
}

export interface TextBotsRichMediaInputEvent {
  inputs?: ConversationMessageContent[];
  messages?: ConversationMessageEvent[];
}

export interface getTextbotsBotsSearchOptions {
  botType?: string[];
  botName?: string;
  botId?: string[];
  virtualAgentEnabled?: boolean;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getTextbotsBotsSearch(
  client: GenesysPKCEClient,
  options?: getTextbotsBotsSearchOptions
): Promise<BotSearchResponseEntityListing>;

export interface postTextbotsBotflowsSessionTurnsOptions {
  signal?: AbortSignal;
}
export declare function postTextbotsBotflowsSessionTurns(
  client: GenesysPKCEClient,
  sessionId: string,
  body: TextBotFlowTurnRequest,
  options?: postTextbotsBotflowsSessionTurnsOptions
): Promise<TextBotFlowTurnResponse>;

export interface postTextbotsBotflowsSessionsOptions {
  signal?: AbortSignal;
}
export declare function postTextbotsBotflowsSessions(
  client: GenesysPKCEClient,
  body: TextBotFlowLaunchRequest,
  options?: postTextbotsBotflowsSessionsOptions
): Promise<TextBotFlowLaunchResponse>;

export interface postTextbotsBotsExecuteOptions {
  signal?: AbortSignal;
}
export declare function postTextbotsBotsExecute(
  client: GenesysPKCEClient,
  body: PostTextRequest,
  options?: postTextbotsBotsExecuteOptions
): Promise<PostTextResponse>;

