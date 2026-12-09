import type { GenesysPKCEClient } from './client.min.js';

export interface AsyncQueryResponse {
  jobId?: string;
}

export interface AsyncQueryStatus {
  completionDate?: string;
  errorMessage?: string;
  expirationDate?: string;
  state?: "QUEUED" | "PENDING" | "FAILED" | "CANCELLED" | "FULFILLED" | "EXPIRED";
  submissionDate?: string;
}

export interface ContentModeration {
  categories?: string[];
  flag: "NotSafeForWork" | "SafeForWork" | "Unknown";
}

export interface ContentReaction {
  count: number;
  reactionType: string;
}

export interface ConversationChannelMetadata {
  subType?: "None" | "GoogleBusinessProfile" | "RoadsideAssistance" | "YouTube";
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

export interface ConversationEnrichment {
  language?: ConversationEnrichmentLanguage;
  sentimentV2?: ConversationEnrichmentSentimentV2;
}

export interface ConversationEnrichmentLanguage {
  language: string;
}

export interface ConversationEnrichmentSentimentV2 {
  tag: "Unknown" | "Positive" | "Negative" | "Neutral";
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

export interface ConversationMessagingChannel {
  dateDeleted?: string;
  dateModified?: string;
  from?: ConversationMessagingFromRecipient;
  id?: string;
  messageId?: string;
  platform?: "Twitter" | "Facebook" | "Instagram" | "Line" | "Whatsapp" | "WebMessaging" | "Open" | "Apple" | "Sms" | "LinkedIn";
  publicMetadata?: ConversationPublicMetadata;
  time?: string;
  to?: ConversationMessagingToRecipient;
  type?: "Public" | "Private";
}

export interface ConversationMessagingFromRecipient {
  additionalIds?: ConversationRecipientAdditionalIdentifier[];
  email?: string;
  externalContactDivisionId?: string;
  externalContactId?: string;
  firstName?: string;
  id: string;
  idType?: "Email" | "Phone" | "Opaque";
  image?: string;
  lastName?: string;
  nickname?: string;
}

export interface ConversationMessagingToRecipient {
  additionalIds?: ConversationRecipientAdditionalIdentifier[];
  email?: string;
  externalContactDivisionId?: string;
  externalContactId?: string;
  firstName?: string;
  id: string;
  idType?: "Email" | "Phone" | "Opaque" | "Topic";
  image?: string;
  lastName?: string;
  nickname?: string;
}

export interface ConversationNormalizedMessage {
  byoSmsIntegrationId?: string;
  channel?: ConversationMessagingChannel;
  content?: ConversationMessageContent[];
  direction?: "Inbound" | "Outbound";
  enrichment?: ConversationEnrichment;
  events?: ConversationMessageEvent[];
  id?: string;
  isFinalReceipt?: boolean;
  metadata?: Record<string, string>;
  originatingEntity?: "Human" | "Bot";
  reasons?: ConversationReason[];
  relatedMessages?: ConversationNormalizedMessage[];
  status?: "Sent" | "Delivered" | "Read" | "Failed" | "Published" | "Removed" | "Modified";
  text?: string;
  type: "Text" | "Structured" | "Receipt" | "Event" | "Message" | "Unknown";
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

export interface ConversationPublicMetadata {
  replyToId?: string;
  rootId?: string;
  url?: string;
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

export interface ConversationReason {
  code?: string;
  message: string;
}

export interface ConversationRecipientAdditionalIdentifier {
  type: "Deployment" | "Subject" | "Unknown" | "Topic" | "IngestionRule" | "IngestionRuleVersion" | "PhoneNumber" | "Bsuid" | "ParentBsuid" | "Username";
  value: string;
}

export interface DataIngestionRuleStatusPatchRequest {
  status: "Active" | "Paused";
}

export interface DataIngestionRulesMetadata {
  countByStatus?: Record<string, number>;
  platform?: string;
  totalCount?: number;
}

export interface DomainEntityRef {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface EscalationRuleRequest {
  description?: string;
  divisionId: string;
  facebookEscalation?: EscalationTarget;
  googleBusinessProfileEscalation?: EscalationTarget;
  instagramEscalation?: EscalationTarget;
  matchCriteria: string;
  name: string;
  openEscalation?: EscalationTarget;
  priority: number;
  status?: "Active" | "Paused";
  twitterEscalation?: EscalationTarget;
}

export interface EscalationRuleResponse {
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  divisionId: string;
  facebookEscalation?: EscalationTarget;
  googleBusinessProfileEscalation?: EscalationTarget;
  id?: string;
  instagramEscalation?: EscalationTarget;
  matchCriteria: string;
  name?: string;
  openEscalation?: EscalationTarget;
  priority?: number;
  selfUri?: string;
  status?: "Active" | "Paused";
  twitterEscalation?: EscalationTarget;
}

export interface EscalationTarget {
  destination: "SourceIntegration" | "OverrideIntegration";
  override?: OverrideEscalationTarget;
  targetType: "Conversation";
}

export interface FacebookDataIngestionRuleRequest {
  description?: string;
  integrationId?: string;
  name: string;
}

export interface FacebookDataIngestionRuleResponse {
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  id?: string;
  ingestionRuleInfo?: MessageInfo;
  integrationId?: string;
  name?: string;
  platform?: string;
  selfUri?: string;
  status?: "Active" | "Deleted" | "Error" | "Paused" | "Pending" | "SystemPaused";
  version?: number;
}

export interface FacebookDataIngestionRuleVersionResponse {
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  id?: string;
  ingestionRuleInfo?: MessageInfo;
  integrationId?: string;
  name?: string;
  platform?: string;
  selfUri?: string;
  status?: "Active" | "Deleted" | "Error" | "Paused" | "Pending" | "SystemPaused";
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
  countries?: string[];
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  externalSource?: DomainEntityRef;
  hashtags?: InstagramHashtags;
  id?: string;
  ingestionRuleInfo?: MessageInfo;
  integrationId?: string;
  messageTypes?: string[];
  name?: string;
  nonOwnedAccount?: InstagramNonOwnedAccount;
  pageId?: string;
  platform?: string;
  searchTerms?: string;
  selfUri?: string;
  status?: "Active" | "Deleted" | "Error" | "Paused" | "Pending" | "SystemPaused";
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
  description?: string;
  integrationId: string;
  name: string;
}

export interface InstagramDataIngestionRuleResponse {
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  id?: string;
  ingestionRuleInfo?: MessageInfo;
  integrationId?: string;
  name?: string;
  platform?: string;
  selfUri?: string;
  status?: "Active" | "Deleted" | "Error" | "Paused" | "Pending" | "SystemPaused";
  version?: number;
}

export interface InstagramDataIngestionRuleVersionResponse {
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  id?: string;
  ingestionRuleInfo?: MessageInfo;
  integrationId?: string;
  name?: string;
  platform?: string;
  selfUri?: string;
  status?: "Active" | "Deleted" | "Error" | "Paused" | "Pending" | "SystemPaused";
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
  escalationTarget?: EscalationTarget;
  socialMediaNormalizedMessageId: string;
}

export interface ManualEscalationResponse {
  conversationNormalizedMessageId?: string;
  escalationStatus?: "Unknown" | "Manual" | "Throttled" | "PreviouslyEscalated" | "NotEscalated" | "Automatic";
  escalationTarget?: EscalationTarget;
  socialMediaNormalizedMessageId?: string;
}

export interface MessageInfo {
  localizableMessageCode?: string;
  message?: string;
  messageParams?: Record<string, string>;
  messageWithParams?: string;
}

export interface NumericRange {
  gt?: number;
  gte?: number;
  lt?: number;
  lte?: number;
}

export interface OpenDataIngestionRuleRequest {
  description?: string;
  externalSource: DomainEntityRef;
  name: string;
}

export interface OpenDataIngestionRuleResponse {
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  externalSource?: DomainEntityRef;
  id?: string;
  ingestionRuleInfo?: MessageInfo;
  name?: string;
  platform?: string;
  selfUri?: string;
  status?: "Active" | "Deleted" | "Error" | "Paused" | "Pending" | "SystemPaused";
  version?: number;
}

export interface OpenDataIngestionRuleVersionResponse {
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  externalSource?: DomainEntityRef;
  id?: string;
  ingestionRuleInfo?: MessageInfo;
  name?: string;
  platform?: string;
  selfUri?: string;
  status?: "Active" | "Deleted" | "Error" | "Paused" | "Pending" | "SystemPaused";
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

export interface OpenSocialMediaChannel {
  from: OpenSocialMediaRecipient;
  id?: string;
  messageId: string;
  metadata?: ConversationChannelMetadata;
  platform?: "Open";
  publicMetadata: OpenSocialMediaPublicMetadata;
  time: string;
  to?: OpenSocialMediaRecipient;
  type?: "Public";
}

export interface OpenSocialMediaMessageContent {
  attachment?: ConversationContentAttachment;
  contentType: "Attachment" | "Reactions" | "Text";
  reaction?: ConversationContentReaction;
  text?: ConversationContentText;
}

export interface OpenSocialMediaNormalizedMessage {
  channel: OpenSocialMediaChannel;
  content?: OpenSocialMediaMessageContent[];
  id?: string;
  metadata?: Record<string, string>;
  selfUri?: string;
  text?: string;
  type?: "Text";
}

export interface OpenSocialMediaPublicMetadata {
  mentionIds?: string[];
  replyToId?: string;
  rootId: string;
  source?: string;
  tagIds?: string[];
  url?: string;
}

export interface OpenSocialMediaReactionsChannel {
  id?: string;
  messageId: string;
  platform?: "Open";
  time: string;
  to?: OpenSocialMediaRecipient;
  type?: "Public";
}

export interface OpenSocialMediaReactionsEvent {
  reactions: ContentReaction[];
}

export interface OpenSocialMediaReactionsNormalizedEvent {
  channel: OpenSocialMediaReactionsChannel;
  events: OpenSocialMediaReactionsEvent[];
  id?: string;
  selfUri?: string;
}

export interface OpenSocialMediaReactionsRequest {
  events: OpenSocialMediaReactionsNormalizedEvent[];
}

export interface OpenSocialMediaRecipient {
  additionalIds?: OpenSocialMediaRecipientAdditionalIdentifier[];
  firstName?: string;
  id: string;
  idType?: "Email" | "Phone" | "Opaque" | "Topic";
  image?: string;
  lastName?: string;
  nickname?: string;
}

export interface OpenSocialMediaRecipientAdditionalIdentifier {
  type: "Topic" | "IngestionRule" | "IngestionRuleVersion" | "PhoneNumber";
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
  group?: Record<string, string>;
}

export interface SocialMediaAggregateMetricData {
  metric?: string;
  qualifier?: string;
  stats?: SocialMediaStatisticalSummary;
}

export interface SocialMediaAsyncAggregateQueryResponse {
  cursor?: string;
  results?: SocialMediaAggregateDataContainer[];
}

export interface SocialMediaAsyncAggregationQuery {
  filter?: SocialMediaQueryFilter;
  granularity?: string;
  groupBy?: string[];
  interval: string;
  metrics: string[];
  pageSize?: number;
  timeZone?: string;
}

export interface SocialMediaAsyncDetailQuery {
  filter?: SocialMediaQueryFilter;
  interval: string;
  order?: "asc" | "desc";
  pageSize?: number;
  timeZone?: string;
}

export interface SocialMediaAsyncDetailQueryResponse {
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
  escalationStatus?: "Unknown" | "Manual" | "Throttled" | "PreviouslyEscalated" | "NotEscalated" | "Automatic";
}

export interface SocialMediaQueryClause {
  predicates: SocialMediaQueryPredicate[];
  type: "and" | "or";
}

export interface SocialMediaQueryFilter {
  clauses?: SocialMediaQueryClause[];
  predicates?: SocialMediaQueryPredicate[];
  type: "and" | "or";
}

export interface SocialMediaQueryPredicate {
  dimension?: string;
  operator?: "matches" | "exists" | "notExists";
  range?: NumericRange;
  type?: "dimension" | "property" | "metric";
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
  description?: string;
  divisionId?: string;
  name?: string;
}

export interface SocialTopicRequest {
  description?: string;
  divisionId: string;
  name: string;
}

export interface SocialTopicResponse {
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  divisionId?: string;
  id?: string;
  name?: string;
  selfUri?: string;
  status?: "Active" | "Pending" | "Deleted";
}

export interface SocialTopicWithDataIngestionRuleMetadataResponse {
  dataIngestionRulesMetadata?: DataIngestionRulesMetadata[];
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  divisionId?: string;
  id?: string;
  name?: string;
  selfUri?: string;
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
  dateStart?: string;
  ingestionLimit?: number;
  tweetCount?: number;
}

export interface TwitterDataHistoricalTweetRequest {
  countries?: string[];
  searchTerms: string;
}

export interface TwitterDataHistoricalTweetResponse {
  matchingTweets?: number;
  previousNumberOfDays?: number;
  usageStatistics?: TweetUsage;
}

export interface TwitterDataIngestionRuleRequest {
  countries?: string[];
  description?: string;
  name: string;
  searchTerms: string;
}

export interface TwitterDataIngestionRuleResponse {
  countries?: string[];
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  id?: string;
  ingestionRuleInfo?: MessageInfo;
  name?: string;
  platform?: string;
  searchTerms?: string;
  selfUri?: string;
  status?: "Active" | "Deleted" | "Error" | "Paused" | "Pending" | "SystemPaused";
  version?: number;
}

export interface TwitterDataIngestionRuleVersionResponse {
  countries?: string[];
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  id?: string;
  ingestionRuleInfo?: MessageInfo;
  name?: string;
  platform?: string;
  searchTerms?: string;
  selfUri?: string;
  status?: "Active" | "Deleted" | "Error" | "Paused" | "Pending" | "SystemPaused";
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

export interface deleteSocialmediaEscalationruleOptions {
  signal?: AbortSignal;
}
export declare function deleteSocialmediaEscalationrule(
  client: GenesysPKCEClient,
  escalationRuleId: string,
  options?: deleteSocialmediaEscalationruleOptions
): Promise<void>;

export interface deleteSocialmediaTopicOptions {
  hardDelete?: boolean;
  signal?: AbortSignal;
}
export declare function deleteSocialmediaTopic(
  client: GenesysPKCEClient,
  topicId: string,
  options?: deleteSocialmediaTopicOptions
): Promise<void>;

export interface deleteSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdOptions {
  hardDelete?: boolean;
  signal?: AbortSignal;
}
export declare function deleteSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleId(
  client: GenesysPKCEClient,
  topicId: string,
  facebookIngestionRuleId: string,
  options?: deleteSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdOptions
): Promise<void>;

export interface deleteSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdOptions {
  hardDelete?: boolean;
  signal?: AbortSignal;
}
export declare function deleteSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleId(
  client: GenesysPKCEClient,
  topicId: string,
  instagramIngestionRuleId: string,
  options?: deleteSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdOptions
): Promise<void>;

export interface deleteSocialmediaTopicDataingestionrulesOpenOpenIdOptions {
  hardDelete?: boolean;
  signal?: AbortSignal;
}
export declare function deleteSocialmediaTopicDataingestionrulesOpenOpenId(
  client: GenesysPKCEClient,
  topicId: string,
  openId: string,
  options?: deleteSocialmediaTopicDataingestionrulesOpenOpenIdOptions
): Promise<void>;

export interface deleteSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdOptions {
  hardDelete?: boolean;
  signal?: AbortSignal;
}
export declare function deleteSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleId(
  client: GenesysPKCEClient,
  topicId: string,
  twitterIngestionRuleId: string,
  options?: deleteSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdOptions
): Promise<void>;

export interface getSocialmediaAnalyticsAggregatesJobOptions {
  signal?: AbortSignal;
}
export declare function getSocialmediaAnalyticsAggregatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getSocialmediaAnalyticsAggregatesJobOptions
): Promise<AsyncQueryStatus>;

export interface getSocialmediaAnalyticsAggregatesJobResultsOptions {
  cursor?: string;
  signal?: AbortSignal;
}
export declare function getSocialmediaAnalyticsAggregatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getSocialmediaAnalyticsAggregatesJobResultsOptions
): Promise<SocialMediaAsyncAggregateQueryResponse>;

export interface getSocialmediaAnalyticsMessagesJobOptions {
  signal?: AbortSignal;
}
export declare function getSocialmediaAnalyticsMessagesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getSocialmediaAnalyticsMessagesJobOptions
): Promise<AsyncQueryStatus>;

export interface getSocialmediaAnalyticsMessagesJobResultsOptions {
  cursor?: string;
  signal?: AbortSignal;
}
export declare function getSocialmediaAnalyticsMessagesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getSocialmediaAnalyticsMessagesJobResultsOptions
): Promise<SocialMediaAsyncDetailQueryResponse>;

export interface getSocialmediaEscalationruleOptions {
  expand?: string;
  signal?: AbortSignal;
}
export declare function getSocialmediaEscalationrule(
  client: GenesysPKCEClient,
  escalationRuleId: string,
  options?: getSocialmediaEscalationruleOptions
): Promise<EscalationRuleResponse>;

export interface getSocialmediaEscalationrulesOptions {
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getSocialmediaEscalationrules(
  client: GenesysPKCEClient,
  divisionId: string,
  options?: getSocialmediaEscalationrulesOptions
): Promise<SocialEscalationResponseEntityListing>;

export declare function getSocialmediaEscalationrulesAllPages(
  client: GenesysPKCEClient,
  divisionId: string,
  options?: getSocialmediaEscalationrulesOptions
): Promise<EscalationRuleResponse[]>;

export interface getSocialmediaTopicOptions {
  includeDeleted?: boolean;
  signal?: AbortSignal;
}
export declare function getSocialmediaTopic(
  client: GenesysPKCEClient,
  topicId: string,
  options?: getSocialmediaTopicOptions
): Promise<SocialTopicWithDataIngestionRuleMetadataResponse>;

export interface getSocialmediaTopicDataingestionrulesOptions {
  pageNumber?: number;
  pageSize?: number;
  includeDeleted?: boolean;
  signal?: AbortSignal;
}
export declare function getSocialmediaTopicDataingestionrules(
  client: GenesysPKCEClient,
  topicId: string,
  options?: getSocialmediaTopicDataingestionrulesOptions
): Promise<GenericDataIngestionRuleResponseEntityListing>;

export declare function getSocialmediaTopicDataingestionrulesAllPages(
  client: GenesysPKCEClient,
  topicId: string,
  options?: getSocialmediaTopicDataingestionrulesOptions
): Promise<GenericDataIngestionRuleResponse[]>;

export interface getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdOptions {
  includeDeleted?: boolean;
  signal?: AbortSignal;
}
export declare function getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleId(
  client: GenesysPKCEClient,
  topicId: string,
  facebookIngestionRuleId: string,
  options?: getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdOptions
): Promise<FacebookDataIngestionRuleResponse>;

export interface getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdVersionOptions {
  includeDeleted?: boolean;
  signal?: AbortSignal;
}
export declare function getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdVersion(
  client: GenesysPKCEClient,
  topicId: string,
  facebookIngestionRuleId: string,
  dataIngestionRuleVersion: string,
  options?: getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdVersionOptions
): Promise<FacebookDataIngestionRuleVersionResponse>;

export interface getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdVersionsOptions {
  pageNumber?: number;
  pageSize?: number;
  includeDeleted?: boolean;
  signal?: AbortSignal;
}
export declare function getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdVersions(
  client: GenesysPKCEClient,
  topicId: string,
  facebookIngestionRuleId: string,
  options?: getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdVersionsOptions
): Promise<FacebookDataIngestionRuleVersionResponseEntityListing>;

export declare function getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdVersionsAllPages(
  client: GenesysPKCEClient,
  topicId: string,
  facebookIngestionRuleId: string,
  options?: getSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdVersionsOptions
): Promise<FacebookDataIngestionRuleVersionResponse[]>;

export interface getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdOptions {
  includeDeleted?: boolean;
  signal?: AbortSignal;
}
export declare function getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleId(
  client: GenesysPKCEClient,
  topicId: string,
  instagramIngestionRuleId: string,
  options?: getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdOptions
): Promise<InstagramDataIngestionRuleResponse>;

export interface getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdVersionOptions {
  includeDeleted?: boolean;
  signal?: AbortSignal;
}
export declare function getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdVersion(
  client: GenesysPKCEClient,
  topicId: string,
  instagramIngestionRuleId: string,
  dataIngestionRuleVersion: string,
  options?: getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdVersionOptions
): Promise<InstagramDataIngestionRuleVersionResponse>;

export interface getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdVersionsOptions {
  pageNumber?: number;
  pageSize?: number;
  includeDeleted?: boolean;
  signal?: AbortSignal;
}
export declare function getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdVersions(
  client: GenesysPKCEClient,
  topicId: string,
  instagramIngestionRuleId: string,
  options?: getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdVersionsOptions
): Promise<InstagramDataIngestionRuleVersionResponseEntityListing>;

export declare function getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdVersionsAllPages(
  client: GenesysPKCEClient,
  topicId: string,
  instagramIngestionRuleId: string,
  options?: getSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdVersionsOptions
): Promise<InstagramDataIngestionRuleVersionResponse[]>;

export interface getSocialmediaTopicDataingestionrulesOpenOpenIdOptions {
  includeDeleted?: boolean;
  signal?: AbortSignal;
}
export declare function getSocialmediaTopicDataingestionrulesOpenOpenId(
  client: GenesysPKCEClient,
  topicId: string,
  openId: string,
  options?: getSocialmediaTopicDataingestionrulesOpenOpenIdOptions
): Promise<OpenDataIngestionRuleResponse>;

export interface getSocialmediaTopicDataingestionrulesOpenOpenIdVersionOptions {
  includeDeleted?: boolean;
  signal?: AbortSignal;
}
export declare function getSocialmediaTopicDataingestionrulesOpenOpenIdVersion(
  client: GenesysPKCEClient,
  topicId: string,
  openId: string,
  dataIngestionRuleVersion: string,
  options?: getSocialmediaTopicDataingestionrulesOpenOpenIdVersionOptions
): Promise<OpenDataIngestionRuleVersionResponse>;

export interface getSocialmediaTopicDataingestionrulesOpenOpenIdVersionsOptions {
  pageNumber?: number;
  pageSize?: number;
  includeDeleted?: boolean;
  signal?: AbortSignal;
}
export declare function getSocialmediaTopicDataingestionrulesOpenOpenIdVersions(
  client: GenesysPKCEClient,
  topicId: string,
  openId: string,
  options?: getSocialmediaTopicDataingestionrulesOpenOpenIdVersionsOptions
): Promise<OpenDataIngestionRuleVersionResponseEntityListing>;

export declare function getSocialmediaTopicDataingestionrulesOpenOpenIdVersionsAllPages(
  client: GenesysPKCEClient,
  topicId: string,
  openId: string,
  options?: getSocialmediaTopicDataingestionrulesOpenOpenIdVersionsOptions
): Promise<OpenDataIngestionRuleVersionResponse[]>;

export interface getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdOptions {
  includeDeleted?: boolean;
  signal?: AbortSignal;
}
export declare function getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleId(
  client: GenesysPKCEClient,
  topicId: string,
  twitterIngestionRuleId: string,
  options?: getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdOptions
): Promise<TwitterDataIngestionRuleResponse>;

export interface getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdVersionOptions {
  includeDeleted?: boolean;
  signal?: AbortSignal;
}
export declare function getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdVersion(
  client: GenesysPKCEClient,
  topicId: string,
  twitterIngestionRuleId: string,
  dataIngestionRuleVersion: string,
  options?: getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdVersionOptions
): Promise<TwitterDataIngestionRuleVersionResponse>;

export interface getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdVersionsOptions {
  pageNumber?: number;
  pageSize?: number;
  includeDeleted?: boolean;
  signal?: AbortSignal;
}
export declare function getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdVersions(
  client: GenesysPKCEClient,
  topicId: string,
  twitterIngestionRuleId: string,
  options?: getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdVersionsOptions
): Promise<TwitterDataIngestionRuleVersionResponseEntityListing>;

export declare function getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdVersionsAllPages(
  client: GenesysPKCEClient,
  topicId: string,
  twitterIngestionRuleId: string,
  options?: getSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdVersionsOptions
): Promise<TwitterDataIngestionRuleVersionResponse[]>;

export interface getSocialmediaTopicsOptions {
  pageNumber?: number;
  pageSize?: number;
  divisionIds?: string[];
  includeDeleted?: boolean;
  name?: string;
  ids?: string[];
  signal?: AbortSignal;
}
export declare function getSocialmediaTopics(
  client: GenesysPKCEClient,
  options?: getSocialmediaTopicsOptions
): Promise<SocialTopicWithDataIngestionRuleMetadataResponseEntityListing>;

export declare function getSocialmediaTopicsAllPages(
  client: GenesysPKCEClient,
  options?: getSocialmediaTopicsOptions
): Promise<SocialTopicWithDataIngestionRuleMetadataResponse[]>;

export interface patchSocialmediaTopicOptions {
  signal?: AbortSignal;
}
export declare function patchSocialmediaTopic(
  client: GenesysPKCEClient,
  topicId: string,
  body: SocialTopicPatchRequest,
  options?: patchSocialmediaTopicOptions
): Promise<SocialTopicResponse>;

export interface patchSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdOptions {
  signal?: AbortSignal;
}
export declare function patchSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleId(
  client: GenesysPKCEClient,
  topicId: string,
  facebookIngestionRuleId: string,
  body: DataIngestionRuleStatusPatchRequest,
  options?: patchSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdOptions
): Promise<FacebookDataIngestionRuleResponse>;

export interface patchSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdOptions {
  signal?: AbortSignal;
}
export declare function patchSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleId(
  client: GenesysPKCEClient,
  topicId: string,
  instagramIngestionRuleId: string,
  body: DataIngestionRuleStatusPatchRequest,
  options?: patchSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdOptions
): Promise<InstagramDataIngestionRuleResponse>;

export interface patchSocialmediaTopicDataingestionrulesOpenOpenIdOptions {
  signal?: AbortSignal;
}
export declare function patchSocialmediaTopicDataingestionrulesOpenOpenId(
  client: GenesysPKCEClient,
  topicId: string,
  openId: string,
  body: DataIngestionRuleStatusPatchRequest,
  options?: patchSocialmediaTopicDataingestionrulesOpenOpenIdOptions
): Promise<OpenDataIngestionRuleResponse>;

export interface patchSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdOptions {
  signal?: AbortSignal;
}
export declare function patchSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleId(
  client: GenesysPKCEClient,
  topicId: string,
  twitterIngestionRuleId: string,
  body: DataIngestionRuleStatusPatchRequest,
  options?: patchSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdOptions
): Promise<TwitterDataIngestionRuleResponse>;

export interface postSocialmediaAnalyticsAggregatesJobsOptions {
  signal?: AbortSignal;
}
export declare function postSocialmediaAnalyticsAggregatesJobs(
  client: GenesysPKCEClient,
  body: SocialMediaAsyncAggregationQuery,
  options?: postSocialmediaAnalyticsAggregatesJobsOptions
): Promise<AsyncQueryResponse>;

export interface postSocialmediaAnalyticsMessagesJobsOptions {
  signal?: AbortSignal;
}
export declare function postSocialmediaAnalyticsMessagesJobs(
  client: GenesysPKCEClient,
  body: SocialMediaAsyncDetailQuery,
  options?: postSocialmediaAnalyticsMessagesJobsOptions
): Promise<AsyncQueryResponse>;

export interface postSocialmediaEscalationrulesOptions {
  signal?: AbortSignal;
}
export declare function postSocialmediaEscalationrules(
  client: GenesysPKCEClient,
  body: EscalationRuleRequest,
  options?: postSocialmediaEscalationrulesOptions
): Promise<EscalationRuleResponse>;

export interface postSocialmediaEscalationsMessagesOptions {
  signal?: AbortSignal;
}
export declare function postSocialmediaEscalationsMessages(
  client: GenesysPKCEClient,
  divisionId: string,
  body: ManualEscalationRequest,
  options?: postSocialmediaEscalationsMessagesOptions
): Promise<ManualEscalationResponse>;

export interface postSocialmediaTopicDataingestionrulesFacebookOptions {
  signal?: AbortSignal;
}
export declare function postSocialmediaTopicDataingestionrulesFacebook(
  client: GenesysPKCEClient,
  topicId: string,
  body: FacebookDataIngestionRuleRequest,
  options?: postSocialmediaTopicDataingestionrulesFacebookOptions
): Promise<FacebookDataIngestionRuleResponse>;

export interface postSocialmediaTopicDataingestionrulesInstagramOptions {
  signal?: AbortSignal;
}
export declare function postSocialmediaTopicDataingestionrulesInstagram(
  client: GenesysPKCEClient,
  topicId: string,
  body: InstagramDataIngestionRuleRequest,
  options?: postSocialmediaTopicDataingestionrulesInstagramOptions
): Promise<InstagramDataIngestionRuleResponse>;

export interface postSocialmediaTopicDataingestionrulesOpenOptions {
  signal?: AbortSignal;
}
export declare function postSocialmediaTopicDataingestionrulesOpen(
  client: GenesysPKCEClient,
  topicId: string,
  body: OpenDataIngestionRuleRequest,
  options?: postSocialmediaTopicDataingestionrulesOpenOptions
): Promise<OpenDataIngestionRuleResponse>;

export interface postSocialmediaTopicDataingestionrulesOpenRuleIdMessagesBulkOptions {
  signal?: AbortSignal;
}
export declare function postSocialmediaTopicDataingestionrulesOpenRuleIdMessagesBulk(
  client: GenesysPKCEClient,
  topicId: string,
  ruleId: string,
  body: OpenSocialMediaNormalizedMessage[],
  options?: postSocialmediaTopicDataingestionrulesOpenRuleIdMessagesBulkOptions
): Promise<OpenSocialNormalizedMessageEntityListing>;

export interface postSocialmediaTopicDataingestionrulesOpenRuleIdReactionsBulkOptions {
  signal?: AbortSignal;
}
export declare function postSocialmediaTopicDataingestionrulesOpenRuleIdReactionsBulk(
  client: GenesysPKCEClient,
  topicId: string,
  ruleId: string,
  body: OpenSocialMediaReactionsRequest,
  options?: postSocialmediaTopicDataingestionrulesOpenRuleIdReactionsBulkOptions
): Promise<OpenSocialReactionsNormalizedEventEntityListing>;

export interface postSocialmediaTopicDataingestionrulesTwitterOptions {
  signal?: AbortSignal;
}
export declare function postSocialmediaTopicDataingestionrulesTwitter(
  client: GenesysPKCEClient,
  topicId: string,
  body: TwitterDataIngestionRuleRequest,
  options?: postSocialmediaTopicDataingestionrulesTwitterOptions
): Promise<TwitterDataIngestionRuleResponse>;

export interface postSocialmediaTopicsOptions {
  signal?: AbortSignal;
}
export declare function postSocialmediaTopics(
  client: GenesysPKCEClient,
  body: SocialTopicRequest,
  options?: postSocialmediaTopicsOptions
): Promise<SocialTopicResponse>;

export interface postSocialmediaTwitterHistoricalTweetsOptions {
  signal?: AbortSignal;
}
export declare function postSocialmediaTwitterHistoricalTweets(
  client: GenesysPKCEClient,
  body: TwitterDataHistoricalTweetRequest,
  options?: postSocialmediaTwitterHistoricalTweetsOptions
): Promise<TwitterDataHistoricalTweetResponse>;

export interface putSocialmediaEscalationruleOptions {
  signal?: AbortSignal;
}
export declare function putSocialmediaEscalationrule(
  client: GenesysPKCEClient,
  escalationRuleId: string,
  body: EscalationRuleRequest,
  options?: putSocialmediaEscalationruleOptions
): Promise<EscalationRuleResponse>;

export interface putSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdOptions {
  signal?: AbortSignal;
}
export declare function putSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleId(
  client: GenesysPKCEClient,
  topicId: string,
  facebookIngestionRuleId: string,
  body: FacebookDataIngestionRuleRequest,
  options?: putSocialmediaTopicDataingestionrulesFacebookFacebookIngestionRuleIdOptions
): Promise<FacebookDataIngestionRuleResponse>;

export interface putSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdOptions {
  signal?: AbortSignal;
}
export declare function putSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleId(
  client: GenesysPKCEClient,
  topicId: string,
  instagramIngestionRuleId: string,
  body: InstagramDataIngestionRuleRequest,
  options?: putSocialmediaTopicDataingestionrulesInstagramInstagramIngestionRuleIdOptions
): Promise<InstagramDataIngestionRuleResponse>;

export interface putSocialmediaTopicDataingestionrulesOpenOpenIdOptions {
  signal?: AbortSignal;
}
export declare function putSocialmediaTopicDataingestionrulesOpenOpenId(
  client: GenesysPKCEClient,
  topicId: string,
  openId: string,
  body: OpenDataIngestionRuleRequest,
  options?: putSocialmediaTopicDataingestionrulesOpenOpenIdOptions
): Promise<OpenDataIngestionRuleResponse>;

export interface putSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdOptions {
  signal?: AbortSignal;
}
export declare function putSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleId(
  client: GenesysPKCEClient,
  topicId: string,
  twitterIngestionRuleId: string,
  body: TwitterDataIngestionRuleRequest,
  options?: putSocialmediaTopicDataingestionrulesTwitterTwitterIngestionRuleIdOptions
): Promise<TwitterDataIngestionRuleResponse>;

