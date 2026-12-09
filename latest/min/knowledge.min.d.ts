import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AnswerGenerationDocument {
  id?: string;
  selfUri?: string;
  title?: string;
}

export interface AuthenticationProperties {
  sharepoint?: SharepointAuthenticationProperties;
}

export interface BulkError {
  code?: string;
  message?: string;
}

export interface BulkResponse {
  errorCount?: number;
  errorIndexes?: number[];
  results?: BulkResult[];
}

export interface BulkResult {
  entity?: Record<string, unknown>;
  error?: BulkError;
}

export interface CategoryCreateRequest {
  description?: string;
  externalId?: string;
  id?: string;
  name: string;
  parentCategoryId?: string;
  selfUri?: string;
}

export interface CategoryReference {
  id: string;
  name?: string;
  parentCategory?: CategoryReference;
  selfUri?: string;
}

export interface CategoryResponse {
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  documentCount?: number;
  externalId?: string;
  id?: string;
  knowledgeBase?: KnowledgeBaseReference;
  name: string;
  parentCategory?: CategoryReference;
  selfUri?: string;
}

export interface CategoryResponseListing {
  entities?: CategoryResponse[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface CategoryUpdateRequest {
  description?: string;
  externalId?: string;
  id?: string;
  name?: string;
  parentCategoryId?: string;
  selfUri?: string;
}

export interface ChunkSearchRegisterRequest {
  answered: boolean;
  selectedAnswers?: SelectedAnswer[];
  sessionId?: string;
}

export interface ConnectionCreateRequest {
  integrationId: string;
  name?: string;
  redirectUrl: string;
}

export interface ConnectionCreateResponse {
  authenticationProperties?: AuthenticationProperties;
  createdBy?: UserReference;
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  integration?: KnowledgeIntegrationReference;
  modifiedBy?: UserReference;
  name?: string;
  selfUri?: string;
  status?: "Created" | "Connected" | "Expired" | "Failed";
  type?: "Sharepoint";
}

export interface ConnectionListing {
  entities?: ConnectionResponse[];
}

export interface ConnectionOption {
  id?: string;
  name?: string;
}

export interface ConnectionOptionListing {
  entities?: ConnectionOption[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface ConnectionResponse {
  authenticationProperties?: AuthenticationProperties;
  createdBy?: UserReference;
  dateCreated?: string;
  dateExpiry?: string;
  dateModified?: string;
  error?: ErrorBody;
  id?: string;
  integration?: KnowledgeIntegrationReference;
  modifiedBy?: UserReference;
  name?: string;
  selfUri?: string;
  status?: "Created" | "Connected" | "Expired" | "Failed";
  type?: "Sharepoint";
}

export interface ConnectionUpdateRequest {
  code: string;
  error?: string;
  errorDescription?: string;
}

export interface CreateUploadSourceUrlJobRequest {
  uploadUrl: string;
}

export interface CreateUploadSourceUrlJobResponse {
  id?: string;
  selfUri?: string;
}

export interface Detail {
  entityId?: string;
  entityName?: string;
  errorCode?: string;
  fieldName?: string;
}

export interface DocumentBody {
  blocks: DocumentBodyBlock[];
}

export interface DocumentBodyBlock {
  image?: DocumentBodyImage;
  list?: DocumentBodyList;
  paragraph?: DocumentBodyParagraph;
  table?: DocumentBodyTable;
  type: "Paragraph" | "Image" | "Video" | "OrderedList" | "UnorderedList" | "Table";
  video?: DocumentBodyVideo;
}

export interface DocumentBodyBlockWithHighlight {
  image?: DocumentBodyImage;
  list?: DocumentBodyListWithHighlight;
  paragraph?: DocumentBodyParagraphWithHighlight;
  table?: DocumentBodyTableWithHighlight;
  type: "Paragraph" | "Image" | "Video" | "OrderedList" | "UnorderedList" | "Table";
  video?: DocumentBodyVideo;
}

export interface DocumentBodyImage {
  hyperlink?: string;
  properties?: DocumentBodyImageProperties;
  url: string;
}

export interface DocumentBodyImageProperties {
  align?: "Center" | "Left" | "Right" | "Justify";
  altText?: string;
  backgroundColor?: string;
  indentation?: number;
  width?: number;
  widthWithUnit?: DocumentElementLength;
}

export interface DocumentBodyList {
  blocks: DocumentBodyListBlock[];
  properties?: DocumentBodyListBlockProperties;
}

export interface DocumentBodyListBlock {
  blocks: DocumentListContentBlock[];
  properties?: DocumentBodyListItemProperties;
  type: "ListItem";
}

export interface DocumentBodyListBlockProperties {
  orderedType?: "Number" | "LowerAlpha" | "LowerGreek" | "LowerRoman" | "UpperAlpha" | "UpperRoman" | "None";
  unorderedType?: "Normal" | "Square" | "Circle" | "None";
}

export interface DocumentBodyListBlockWithHighlight {
  blocks: DocumentListContentBlockWithHighlight[];
  properties?: DocumentBodyListItemProperties;
  type: "ListItem";
}

export interface DocumentBodyListItemProperties {
  align?: "Center" | "Left" | "Right" | "Justify";
  backgroundColor?: string;
  fontSize?: "XxSmall" | "XSmall" | "Small" | "Medium" | "Large" | "XLarge" | "XxLarge" | "XxxLarge";
  fontType?: "Paragraph" | "Heading1" | "Heading2" | "Heading3" | "Heading4" | "Heading5" | "Heading6" | "Preformatted";
  indentation?: number;
  orderedType?: "Number" | "LowerAlpha" | "LowerGreek" | "LowerRoman" | "UpperAlpha" | "UpperRoman" | "None";
  textColor?: string;
  unorderedType?: "Normal" | "Square" | "Circle" | "None";
}

export interface DocumentBodyListWithHighlight {
  blocks: DocumentBodyListBlockWithHighlight[];
  properties?: DocumentBodyListBlockProperties;
}

export interface DocumentBodyParagraph {
  blocks: DocumentContentBlock[];
  properties?: DocumentBodyParagraphProperties;
}

export interface DocumentBodyParagraphProperties {
  align?: "Center" | "Left" | "Right" | "Justify";
  backgroundColor?: string;
  fontSize?: "XxSmall" | "XSmall" | "Small" | "Medium" | "Large" | "XLarge" | "XxLarge" | "XxxLarge";
  fontType?: "Paragraph" | "Heading1" | "Heading2" | "Heading3" | "Heading4" | "Heading5" | "Heading6" | "Preformatted";
  indentation?: number;
  textColor?: string;
}

export interface DocumentBodyParagraphWithHighlight {
  blocks: DocumentContentBlockWithHighlight[];
  properties?: DocumentBodyParagraphProperties;
}

export interface DocumentBodyTable {
  properties?: DocumentBodyTableProperties;
  rows: DocumentBodyTableRowBlock[];
}

export interface DocumentBodyTableCaptionBlock {
  blocks: DocumentBodyTableCaptionItem[];
}

export interface DocumentBodyTableCaptionItem {
  image?: DocumentBodyImage;
  list?: DocumentBodyList;
  paragraph?: DocumentBodyParagraph;
  text?: DocumentText;
  type: "Text" | "Paragraph" | "Image" | "Video" | "OrderedList" | "UnorderedList";
  video?: DocumentBodyVideo;
}

export interface DocumentBodyTableCellBlock {
  blocks: DocumentTableContentBlock[];
  properties?: DocumentBodyTableCellBlockProperties;
}

export interface DocumentBodyTableCellBlockProperties {
  backgroundColor?: string;
  borderColor?: string;
  borderStyle?: "Solid" | "Dotted" | "Dashed" | "Double" | "Groove" | "Ridge" | "Inset" | "Outset" | "Hidden" | "None";
  borderWidth?: number;
  cellType?: "Cell" | "HeaderCell";
  colSpan?: number;
  height?: number;
  horizontalAlign?: "Center" | "Left" | "Right";
  rowSpan?: number;
  scope?: "Row" | "Column" | "RowGroup" | "ColumnGroup" | "None";
  verticalAlign?: "Top" | "Middle" | "Bottom";
  width?: number;
  widthWithUnit?: DocumentElementLength;
}

export interface DocumentBodyTableCellBlockWithHighlight {
  blocks: DocumentTableContentBlockWithHighlight[];
  properties?: DocumentBodyTableCellBlockProperties;
}

export interface DocumentBodyTableProperties {
  alignment?: "Center" | "Left" | "Right";
  backgroundColor?: string;
  borderColor?: string;
  borderStyle?: "Solid" | "Dotted" | "Dashed" | "Double" | "Groove" | "Ridge" | "Inset" | "Outset" | "Hidden" | "None";
  borderWidth?: number;
  caption?: DocumentBodyTableCaptionBlock;
  cellPadding?: number;
  cellSpacing?: number;
  height?: number;
  width?: number;
  widthWithUnit?: DocumentElementLength;
}

export interface DocumentBodyTableRowBlock {
  cells: DocumentBodyTableCellBlock[];
  properties?: DocumentBodyTableRowBlockProperties;
}

export interface DocumentBodyTableRowBlockProperties {
  alignment?: "Center" | "Left" | "Right";
  backgroundColor?: string;
  borderColor?: string;
  borderStyle?: "Solid" | "Dotted" | "Dashed" | "Double" | "Groove" | "Ridge" | "Inset" | "Outset" | "Hidden" | "None";
  height?: number;
  rowType?: "Header" | "Footer" | "Body";
}

export interface DocumentBodyTableRowBlockWithHighlight {
  cells: DocumentBodyTableCellBlockWithHighlight[];
  properties?: DocumentBodyTableRowBlockProperties;
}

export interface DocumentBodyTableWithHighlight {
  properties?: DocumentBodyTableProperties;
  rows: DocumentBodyTableRowBlockWithHighlight[];
}

export interface DocumentBodyVideo {
  properties?: DocumentBodyVideoProperties;
  url: string;
}

export interface DocumentBodyVideoProperties {
  align?: "Center" | "Left" | "Right" | "Justify";
  backgroundColor?: string;
  height?: DocumentElementLength;
  indentation?: number;
  width?: DocumentElementLength;
}

export interface DocumentBodyWithHighlight {
  blocks: DocumentBodyBlockWithHighlight[];
}

export interface DocumentChunkBlock {
  confidence?: number;
  document?: DocumentChunkReference;
  id: string;
  text: string;
}

export interface DocumentChunkReference {
  id: string;
  selfUri?: string;
  title?: string;
}

export interface DocumentContentBlock {
  image?: DocumentBodyImage;
  text?: DocumentText;
  type: "Text" | "Image" | "Video";
  video?: DocumentBodyVideo;
}

export interface DocumentContentBlockWithHighlight {
  answerHighlight?: DocumentContentHighlightIndex;
  image?: DocumentBodyImage;
  text?: DocumentText;
  type: "Text" | "Image" | "Video";
  video?: DocumentBodyVideo;
}

export interface DocumentContentHighlightIndex {
  endIndex?: number;
  startIndex?: number;
}

export interface DocumentElementLength {
  unit: "Em" | "Percentage" | "Px";
  value: number;
}

export interface DocumentListContentBlock {
  image?: DocumentBodyImage;
  list?: DocumentBodyList;
  text?: DocumentText;
  type: "Text" | "Image" | "OrderedList" | "UnorderedList" | "Video";
  video?: DocumentBodyVideo;
}

export interface DocumentListContentBlockWithHighlight {
  answerHighlight?: DocumentContentHighlightIndex;
  image?: DocumentBodyImage;
  list?: DocumentBodyListWithHighlight;
  text?: DocumentText;
  type: "Text" | "Image" | "OrderedList" | "UnorderedList" | "Video";
  video?: DocumentBodyVideo;
}

export interface DocumentQuery {
  clauses: DocumentQueryClause[];
  operator: "Or" | "And";
}

export interface DocumentQueryClause {
  operator: "Or" | "And";
  predicates: DocumentQueryPredicate[];
}

export interface DocumentQueryInterval {
  field?: "dateCreated" | "dateModified" | "datePublished";
  value?: string;
}

export interface DocumentQueryPredicate {
  fields: string[];
  type: "Equals" | "NotEquals" | "Contains" | "MatchAll" | "MatchAny";
  values: string[];
}

export interface DocumentTableContentBlock {
  image?: DocumentBodyImage;
  list?: DocumentBodyList;
  paragraph?: DocumentBodyParagraph;
  table?: DocumentBodyTable;
  text?: DocumentText;
  type: "Paragraph" | "Text" | "Image" | "Video" | "OrderedList" | "UnorderedList" | "Table";
  video?: DocumentBodyVideo;
}

export interface DocumentTableContentBlockWithHighlight {
  answerHighlight?: DocumentContentHighlightIndex;
  image?: DocumentBodyImage;
  list?: DocumentBodyListWithHighlight;
  paragraph?: DocumentBodyParagraphWithHighlight;
  table?: DocumentBodyTableWithHighlight;
  text?: DocumentText;
  type: "Paragraph" | "Text" | "Image" | "Video" | "OrderedList" | "UnorderedList" | "Table";
  video?: DocumentBodyVideo;
}

export interface DocumentText {
  hyperlink?: string;
  marks?: string[];
  properties?: DocumentTextProperties;
  text: string;
}

export interface DocumentTextProperties {
  backgroundColor?: string;
  fontSize?: "XxSmall" | "XSmall" | "Small" | "Medium" | "Large" | "XLarge" | "XxLarge" | "XxxLarge";
  textColor?: string;
}

export interface DocumentVariationAnswer {
  body?: DocumentBodyWithHighlight;
  contexts: DocumentVariationContext[];
  dateCreated?: string;
  dateModified?: string;
  document?: KnowledgeDocumentReference;
  documentVersion?: AddressableEntityRef;
  id?: string;
  name?: string;
  priority?: number;
  selfUri?: string;
}

export interface DocumentVariationContext {
  context: KnowledgeContextReference;
  values: KnowledgeContextValueReference[];
}

export interface DocumentVariationQueryChunkBlock {
  id: string;
  text: string;
}

export interface DocumentVariationRequest {
  body?: DocumentBody;
  contexts: DocumentVariationContext[];
  dateCreated?: string;
  dateModified?: string;
  document?: KnowledgeDocumentReference;
  documentVersion?: AddressableEntityRef;
  id?: string;
  name?: string;
  priority?: number;
  selfUri?: string;
}

export interface DocumentVariationResponse {
  body?: DocumentBody;
  contexts: DocumentVariationContext[];
  dateCreated?: string;
  dateModified?: string;
  document?: KnowledgeDocumentReference;
  documentVersion?: AddressableEntityRef;
  id?: string;
  name?: string;
  priority?: number;
  selfUri?: string;
}

export interface DocumentVariationResponseListing {
  entities?: DocumentVariationResponse[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface DocumentVariationSearchChunkBlock {
  confidence?: number;
  id: string;
  text: string;
}

export interface Entity {
  id?: string;
}

export interface EntityReference {
  id: string;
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

export interface FabricTag {
  name?: string;
}

export interface GetUploadSourceUrlJobStatusResponse {
  errorInformation?: ErrorBody;
  id?: string;
  selfUri?: string;
  status?: "Created" | "InProgress" | "Completed" | "Failed";
  uploadKey?: string;
}

export interface GuestCategoryReference {
  id?: string;
  selfUri?: string;
}

export interface GuestCategoryResponseListing {
  entities?: GuestResponseCategory[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
  sessionId?: string;
}

export interface GuestResponseCategory {
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  externalId?: string;
  id?: string;
  name?: string;
  parentCategory?: GuestCategoryReference;
  selfUri?: string;
}

export interface ImportStatusRequest {
  status: string;
}

export interface KnowledgeAnswerDocumentResponse {
  answer?: string;
  id?: string;
  title?: string;
  variation?: DocumentVariationAnswer;
}

export interface KnowledgeAnswerDocumentsResponse {
  answerGeneration?: KnowledgeAnswerGenerationResponse;
  results?: KnowledgeAnswerDocumentResponse[];
}

export interface KnowledgeAnswerGenerationResponse {
  answer?: string;
  documents?: AnswerGenerationDocument[];
}

export interface KnowledgeBase {
  articleCount?: number;
  contentSearchEnabled?: boolean;
  coreLanguage: string;
  dateCreated?: string;
  dateDocumentLastModified?: string;
  dateModified?: string;
  description?: string;
  faqCount?: number;
  id?: string;
  name?: string;
  published?: boolean;
  selfUri?: string;
}

export interface KnowledgeBaseCreateRequest {
  contentSearchEnabled?: boolean;
  coreLanguage: string;
  description?: string;
  name: string;
}

export interface KnowledgeBaseListing {
  entities?: KnowledgeBase[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface KnowledgeBaseReference {
  contentSearchEnabled?: boolean;
  id: string;
  languageCode?: string;
  selfUri?: string;
}

export interface KnowledgeBaseUpdateRequest {
  description?: string;
  name?: string;
}

export interface KnowledgeContextReference {
  id: string;
  selfUri?: string;
}

export interface KnowledgeContextValueReference {
  id: string;
  selfUri?: string;
}

export interface KnowledgeConversationContext {
  conversationId: string;
  externalContactId?: string;
  mediaType?: "Unknown" | "Callback" | "Chat" | "Cobrowse" | "Email" | "Message" | "Screenshare" | "Video" | "Voice";
  messageType?: string;
  queueId?: string;
}

export interface KnowledgeConversationContextResponse {
  conversation: AddressableEntityRef;
  externalContact?: AddressableEntityRef;
  mediaType?: "Unknown" | "Callback" | "Chat" | "Cobrowse" | "Email" | "Message" | "Screenshare" | "Video" | "Voice";
  queue?: AddressableEntityRef;
}

export interface KnowledgeConversationTurn {
  participant?: "External" | "Internal";
  text?: string;
}

export interface KnowledgeDocumentAlternative {
  autocomplete: boolean;
  phrase: string;
}

export interface KnowledgeDocumentBulkRemoveRequest {
  entities: WritableEntity[];
}

export interface KnowledgeDocumentBulkUpdateEntity {
  categoryId?: string;
  id?: string;
  labelIds?: string[];
}

export interface KnowledgeDocumentBulkUpdateRequest {
  entities: KnowledgeDocumentBulkUpdateEntity[];
}

export interface KnowledgeDocumentBulkVersionAddEntity {
  id?: string;
  restoreFromVersionId?: string;
  restorePrevious?: boolean;
}

export interface KnowledgeDocumentBulkVersionAddRequest {
  entities: KnowledgeDocumentBulkVersionAddEntity[];
}

export interface KnowledgeDocumentChunkRequest {
  application?: KnowledgeSearchClientApplication;
  confidenceThreshold?: number;
  conversationContext?: KnowledgeConversationContext;
  filter?: DocumentQuery;
  includeDraftDocuments?: boolean;
  pageNumber?: number;
  pageSize?: number;
  preprocessQuery?: boolean;
  query: string;
  queryType?: "AutoSearch" | "ManualSearch" | "Suggestion";
}

export interface KnowledgeDocumentChunkResponse {
  application?: KnowledgeSearchClientApplication;
  confidenceThreshold?: number;
  conversationContext?: KnowledgeConversationContextResponse;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  preprocessQuery?: boolean;
  query?: string;
  queryType?: "AutoSearch" | "ManualSearch" | "Suggestion";
  results?: DocumentChunkBlock[];
  searchId?: string;
  total?: number;
}

export interface KnowledgeDocumentCopy {
  application: KnowledgeSearchClientApplication;
  conversationContext?: KnowledgeConversationContext;
  documentVariationId: string;
  documentVersionId: string;
  queryType?: "Unknown" | "Article" | "AutoSearch" | "Category" | "ManualSearch" | "Recommendation" | "Suggestion" | "ExpandedArticle";
  searchId?: string;
  sessionId?: string;
  surfacingMethod?: "Unknown" | "Article" | "Snippet" | "Highlight" | "Generative";
}

export interface KnowledgeDocumentFeedback {
  application: KnowledgeSearchClientApplication;
  comment?: string;
  conversationContext?: KnowledgeConversationContext;
  dateCreated?: string;
  document: KnowledgeDocumentVersionReference;
  documentVariation: EntityReference;
  id?: string;
  queryType?: "Unknown" | "Article" | "AutoSearch" | "Category" | "ManualSearch" | "Recommendation" | "Suggestion" | "ExpandedArticle";
  rating: "Negative" | "Positive";
  reason?: "DocumentContent" | "SearchResults";
  search?: EntityReference;
  selfUri?: string;
  sessionId?: string;
  state?: "Draft" | "Final";
  surfacingMethod?: "Unknown" | "Article" | "Snippet" | "Highlight" | "Generative";
  userId?: string;
}

export interface KnowledgeDocumentFeedbackResponse {
  application?: KnowledgeSearchClientApplication;
  comment?: string;
  conversationContext?: KnowledgeConversationContextResponse;
  dateCreated?: string;
  document?: KnowledgeDocumentVersionReference;
  documentVariation: EntityReference;
  id?: string;
  queryType?: "Unknown" | "Article" | "AutoSearch" | "Category" | "ManualSearch" | "Recommendation" | "Suggestion" | "ExpandedArticle";
  rating: "Negative" | "Positive";
  reason?: "DocumentContent" | "SearchResults";
  search?: EntityReference;
  selfUri?: string;
  sessionId?: string;
  state?: "Draft" | "Final";
  surfacingMethod?: "Unknown" | "Article" | "Snippet" | "Highlight" | "Generative";
  user?: AddressableEntityRef;
}

export interface KnowledgeDocumentFeedbackResponseListing {
  entities?: KnowledgeDocumentFeedbackResponse[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface KnowledgeDocumentFeedbackUpdateRequest {
  comment?: string;
  rating: "Negative" | "Positive";
  reason?: "DocumentContent" | "SearchResults";
  state?: "Draft" | "Final";
}

export interface KnowledgeDocumentGuestSearch {
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  query: string;
  queryType?: "AutoSearch" | "ManualSearch" | "Suggestion";
  results?: KnowledgeDocumentGuestSearchResult[];
  searchId?: string;
  sessionId?: string;
  total?: number;
}

export interface KnowledgeDocumentGuestSearchRequest {
  answerHighlightTopResults?: number;
  includeDraftDocuments?: boolean;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  query: string;
  queryType?: "AutoSearch" | "ManualSearch" | "Suggestion";
  searchId?: string;
  sessionId?: string;
  total?: number;
}

export interface KnowledgeDocumentGuestSearchResult {
  confidence?: number;
  document?: KnowledgeGuestSearchDocumentResponse;
}

export interface KnowledgeDocumentPresentation {
  application: KnowledgeSearchClientApplication;
  conversationContext?: KnowledgeConversationContext;
  documents: PresentedKnowledgeDocument[];
  queryType?: "Unknown" | "Article" | "AutoSearch" | "Category" | "ManualSearch" | "Recommendation" | "Suggestion" | "ExpandedArticle";
  searchId?: string;
  sessionId?: string;
  surfacingMethod?: "Unknown" | "Article" | "Snippet" | "Highlight" | "Generative";
}

export interface KnowledgeDocumentQuery {
  filter: DocumentQuery;
  includeDraftDocuments?: boolean;
  includeVariations?: "All" | "AllMatching" | "SingleMostRelevant";
  interval?: DocumentQueryInterval;
  pageNumber?: number;
  pageSize?: number;
  sortBy?: "DateCreated" | "DateModified" | "CategoryName" | "LabelName" | "ViewCount";
  sortOrder?: "Asc" | "Desc";
}

export interface KnowledgeDocumentQueryResponse {
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  results?: KnowledgeDocumentQueryResult[];
  total?: number;
}

export interface KnowledgeDocumentQueryResult {
  alternatives?: KnowledgeDocumentAlternative[];
  category?: CategoryResponse;
  createdBy?: UserReference;
  dateCreated?: string;
  dateImported?: string;
  dateModified?: string;
  datePublished?: string;
  documentVersion?: AddressableEntityRef;
  externalId?: string;
  externalUrl?: string;
  id?: string;
  knowledgeBase?: KnowledgeBaseReference;
  labels?: LabelResponse[];
  lastPublishedVersionNumber?: number;
  modifiedBy?: UserReference;
  readonly?: boolean;
  selfUri?: string;
  source?: AddressableEntityRef;
  state?: "Draft" | "Published" | "Archived";
  title?: string;
  variations?: KnowledgeDocumentQueryVariation[];
  visible?: boolean;
}

export interface KnowledgeDocumentQueryVariation {
  body?: DocumentBody;
  chunks?: DocumentVariationQueryChunkBlock[];
  contexts: DocumentVariationContext[];
  dateCreated?: string;
  dateModified?: string;
  document?: KnowledgeDocumentReference;
  documentVersion?: AddressableEntityRef;
  id?: string;
  name?: string;
  priority?: number;
  selfUri?: string;
}

export interface KnowledgeDocumentReference {
  id: string;
  knowledgeBase: KnowledgeBaseReference;
  selfUri?: string;
}

export interface KnowledgeDocumentReq {
  alternatives?: KnowledgeDocumentAlternative[];
  categoryId?: string;
  externalId?: string;
  externalUrl?: string;
  id?: string;
  labelIds?: string[];
  selfUri?: string;
  title: string;
  visible?: boolean;
}

export interface KnowledgeDocumentResponse {
  alternatives?: KnowledgeDocumentAlternative[];
  category?: CategoryResponse;
  createdBy?: UserReference;
  dateCreated?: string;
  dateImported?: string;
  dateModified?: string;
  datePublished?: string;
  documentVersion?: AddressableEntityRef;
  externalId?: string;
  externalUrl?: string;
  id?: string;
  knowledgeBase?: KnowledgeBaseReference;
  labels?: LabelResponse[];
  lastPublishedVersionNumber?: number;
  modifiedBy?: UserReference;
  readonly?: boolean;
  selfUri?: string;
  source?: AddressableEntityRef;
  state?: "Draft" | "Published" | "Archived";
  title?: string;
  variations?: DocumentVariationResponse[];
  visible?: boolean;
}

export interface KnowledgeDocumentResponseListing {
  entities?: KnowledgeDocumentResponse[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface KnowledgeDocumentSearch {
  answerGeneration?: KnowledgeAnswerGenerationResponse;
  application?: KnowledgeSearchClientApplication;
  confidenceThreshold?: number;
  conversationContext?: KnowledgeConversationContextResponse;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  preprocessQuery?: boolean;
  query: string;
  queryType?: "AutoSearch" | "ManualSearch" | "Suggestion";
  results?: KnowledgeDocumentSearchResult[];
  searchId?: string;
  total?: number;
}

export interface KnowledgeDocumentSearchRequest {
  answerHighlightTopResults?: number;
  answerMode?: string[];
  application?: KnowledgeSearchClientApplication;
  confidenceThreshold?: number;
  conversationContext?: KnowledgeConversationContext;
  filter?: DocumentQuery;
  includeDraftDocuments?: boolean;
  interval?: DocumentQueryInterval;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  preprocessQuery?: boolean;
  query: string;
  queryType?: "AutoSearch" | "ManualSearch" | "Suggestion";
  searchId?: string;
  sortBy?: "ConfidenceScore" | "DateCreated" | "DateModified" | "CategoryName" | "LabelName";
  sortOrder?: "Asc" | "Desc";
  total?: number;
}

export interface KnowledgeDocumentSearchResult {
  confidence?: number;
  document?: KnowledgeSearchDocumentResponse;
}

export interface KnowledgeDocumentSearchVariation {
  body?: DocumentBodyWithHighlight;
  chunks?: DocumentVariationSearchChunkBlock[];
  contexts: DocumentVariationContext[];
  dateCreated?: string;
  dateModified?: string;
  document?: KnowledgeDocumentReference;
  documentVersion?: AddressableEntityRef;
  id?: string;
  name?: string;
  priority?: number;
  selfUri?: string;
}

export interface KnowledgeDocumentSuggestion {
  pageSize?: number;
  query: string;
  results?: KnowledgeDocumentSuggestionResult[];
}

export interface KnowledgeDocumentSuggestionRequest {
  filter?: DocumentQuery;
  includeDraftDocuments?: boolean;
  interval?: DocumentQueryInterval;
  pageSize?: number;
  query: string;
}

export interface KnowledgeDocumentSuggestionResult {
  document?: KnowledgeDocumentSuggestionResultDocument;
  matchedPhrase?: string;
}

export interface KnowledgeDocumentSuggestionResultDocument {
  id: string;
  knowledgeBase: KnowledgeBaseReference;
  selfUri?: string;
  title: string;
}

export interface KnowledgeDocumentVersion {
  dateExpires?: string;
  datePublished?: string;
  document?: KnowledgeDocumentResponse;
  id?: string;
  restoreFromVersionId: string;
  selfUri?: string;
  versionNumber?: number;
}

export interface KnowledgeDocumentVersionListing {
  entities?: KnowledgeDocumentVersion[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface KnowledgeDocumentVersionReference {
  id?: string;
  knowledgeBase: KnowledgeBaseReference;
  selfUri?: string;
  versionId: string;
}

export interface KnowledgeDocumentVersionVariation {
  body?: DocumentBody;
  contexts: DocumentVariationContext[];
  dateCreated?: string;
  dateModified?: string;
  documentVersion?: AddressableEntityRef;
  id?: string;
  name?: string;
  priority?: number;
  selfUri?: string;
}

export interface KnowledgeDocumentVersionVariationListing {
  entities?: KnowledgeDocumentVersionVariation[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface KnowledgeDocumentView {
  application: KnowledgeSearchClientApplication;
  conversationContext?: KnowledgeConversationContext;
  documentVariationId: string;
  documentVersionId: string;
  queryType?: "Unknown" | "Article" | "AutoSearch" | "Category" | "ManualSearch" | "Recommendation" | "Suggestion" | "ExpandedArticle";
  searchId?: string;
  sessionId?: string;
  surfacingMethod?: "Unknown" | "Article" | "Snippet" | "Highlight" | "Generative";
}

export interface KnowledgeDocumentsAnswerFilter {
  answerMode?: string[];
  appType?: "Assistant" | "BotFlow" | "MessengerKnowledgeApp" | "SmartAdvisor" | "SupportCenter";
  insertHighlightIntoVariationContent?: boolean;
  language?: string;
  query?: string;
  queryType?: "Unknown" | "Article" | "AutoSearch" | "Category" | "ManualSearch" | "Recommendation" | "Suggestion" | "ExpandedArticle";
  searchId?: string;
  variationIds: string[];
}

export interface KnowledgeExportJobDocumentsFilter {
  entities?: Entity[];
  interval?: string;
  sourceId?: string;
}

export interface KnowledgeExportJobFilter {
  documentsFilter?: KnowledgeExportJobDocumentsFilter;
  exclude?: string[];
  versionFilter: "All" | "Latest";
}

export interface KnowledgeExportJobRequest {
  exportFilter: KnowledgeExportJobFilter;
  fileType: "Json" | "Csv" | "Xlsx";
  jsonFileVersion?: number;
  sourceId?: string;
}

export interface KnowledgeExportJobResponse {
  countDocumentProcessed?: number;
  createdBy?: UserReference;
  dateCreated?: string;
  dateModified?: string;
  downloadURL?: string;
  errorInformation?: ErrorBody;
  exportFilter?: KnowledgeExportJobFilter;
  fileType: "Json" | "Csv" | "Xlsx";
  id?: string;
  jsonFileVersion?: number;
  knowledgeBase?: KnowledgeBase;
  selfUri?: string;
  source?: KnowledgeOperationSource;
  status?: "Created" | "ValidationInProgress" | "ValidationCompleted" | "ValidationFailed" | "Started" | "InProgress" | "Completed" | "PartialCompleted" | "Failed" | "AbortRequested" | "Aborted";
}

export interface KnowledgeGenerationSetting {
  answerGeneration: boolean;
  generationLanguage?: string;
}

export interface KnowledgeGroupStatistics {
  totalPhraseHitCount?: number;
  unlinkedPhraseCount?: number;
  unlinkedPhraseHitCount?: number;
}

export interface KnowledgeGuestAnswerDocumentResponse {
  answer?: string;
  id?: string;
  title?: string;
  variation?: KnowledgeGuestDocumentVariationAnswer;
}

export interface KnowledgeGuestAnswerDocumentsResponse {
  results?: KnowledgeGuestAnswerDocumentResponse[];
}

export interface KnowledgeGuestDocumentCopy {
  application?: KnowledgeGuestSearchClientApplication;
  documentVariationId: string;
  documentVersionId: string;
  queryType?: "Unknown" | "Article" | "AutoSearch" | "Category" | "ManualSearch" | "Recommendation" | "Suggestion" | "ExpandedArticle";
  searchId?: string;
  sessionId?: string;
  surfacingMethod?: "Unknown" | "Article" | "Snippet" | "Highlight" | "Generative";
}

export interface KnowledgeGuestDocumentFeedback {
  application?: KnowledgeGuestSearchClientApplication;
  comment?: string;
  dateCreated?: string;
  document: KnowledgeGuestDocumentVersionReference;
  documentVariation: EntityReference;
  id?: string;
  queryType?: "Unknown" | "Article" | "AutoSearch" | "Category" | "ManualSearch" | "Recommendation" | "Suggestion" | "ExpandedArticle";
  rating: "Negative" | "Positive";
  reason?: "DocumentContent" | "SearchResults";
  search?: EntityReference;
  sessionId?: string;
  state?: "Draft" | "Final";
  surfacingMethod?: "Unknown" | "Article" | "Snippet" | "Highlight" | "Generative";
}

export interface KnowledgeGuestDocumentPresentation {
  application?: KnowledgeGuestSearchClientApplication;
  documents: PresentedKnowledgeDocument[];
  queryType?: "Unknown" | "Article" | "AutoSearch" | "Category" | "ManualSearch" | "Recommendation" | "Suggestion" | "ExpandedArticle";
  searchId?: string;
  sessionId?: string;
  surfacingMethod?: "Unknown" | "Article" | "Snippet" | "Highlight" | "Generative";
}

export interface KnowledgeGuestDocumentResponse {
  alternatives?: KnowledgeDocumentAlternative[];
  category?: GuestCategoryReference;
  createdBy?: UserReference;
  dateCreated?: string;
  dateImported?: string;
  dateModified?: string;
  datePublished?: string;
  documentVersion?: AddressableEntityRef;
  id?: string;
  lastPublishedVersionNumber?: number;
  modifiedBy?: UserReference;
  selfUri?: string;
  sessionId?: string;
  state?: "Draft" | "Published" | "Archived";
  title?: string;
  variations?: KnowledgeGuestDocumentVariation[];
  visible?: boolean;
}

export interface KnowledgeGuestDocumentResponseListing {
  entities?: KnowledgeGuestDocumentResponse[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface KnowledgeGuestDocumentSuggestion {
  pageSize?: number;
  query: string;
  results?: KnowledgeGuestDocumentSuggestionResult[];
  sessionId?: string;
}

export interface KnowledgeGuestDocumentSuggestionRequest {
  includeDraftDocuments?: boolean;
  pageSize?: number;
  query: string;
}

export interface KnowledgeGuestDocumentSuggestionResult {
  matchedPhrase?: string;
}

export interface KnowledgeGuestDocumentVariation {
  body?: DocumentBody;
  contexts: KnowledgeGuestDocumentVariationContext[];
  dateCreated?: string;
  dateModified?: string;
  document?: AddressableEntityRef;
  documentVersion?: AddressableEntityRef;
  id?: string;
  selfUri?: string;
}

export interface KnowledgeGuestDocumentVariationAnswer {
  body?: DocumentBodyWithHighlight;
  contexts: KnowledgeGuestDocumentVariationContext[];
  dateCreated?: string;
  dateModified?: string;
  document?: AddressableEntityRef;
  documentVersion?: AddressableEntityRef;
  id?: string;
  selfUri?: string;
}

export interface KnowledgeGuestDocumentVariationContext {
  context: AddressableEntityRef;
  values: AddressableEntityRef[];
}

export interface KnowledgeGuestDocumentVersionReference {
  id?: string;
  versionId: string;
}

export interface KnowledgeGuestDocumentView {
  documentVariationId: string;
  documentVersionId: string;
  queryType?: "Unknown" | "Article" | "AutoSearch" | "Category" | "ManualSearch" | "Recommendation" | "Suggestion" | "ExpandedArticle";
  searchId?: string;
  surfacingMethod?: "Unknown" | "Article" | "Snippet" | "Highlight" | "Generative";
}

export interface KnowledgeGuestSearchClientApplication {
  assistant?: EntityReference;
  botFlow?: EntityReference;
  deployment?: EntityReference;
  type: "Assistant" | "BotFlow" | "MessengerKnowledgeApp" | "SmartAdvisor" | "SupportCenter";
}

export interface KnowledgeGuestSearchDocumentResponse {
  alternatives?: KnowledgeDocumentAlternative[];
  answer?: string;
  category?: GuestCategoryReference;
  createdBy?: UserReference;
  dateCreated?: string;
  dateImported?: string;
  dateModified?: string;
  datePublished?: string;
  documentVersion?: AddressableEntityRef;
  id?: string;
  lastPublishedVersionNumber?: number;
  modifiedBy?: UserReference;
  selfUri?: string;
  sessionId?: string;
  state?: "Draft" | "Published" | "Archived";
  title?: string;
  variations?: KnowledgeGuestDocumentVariationAnswer[];
  visible?: boolean;
}

export interface KnowledgeGuestSession {
  app: KnowledgeGuestSessionApp;
  contexts?: KnowledgeGuestSessionContext[];
  customerId: string;
  id?: string;
  journeySessionId?: string;
  pageUrl?: string;
}

export interface KnowledgeGuestSessionApp {
  deploymentId: string;
  type: "MessengerKnowledgeApp" | "SupportCenter";
}

export interface KnowledgeGuestSessionContext {
  id: string;
  values: Entity[];
}

export interface KnowledgeImportJobError {
  code?: string;
  contextId?: string;
  details?: Detail[];
  documentIndex?: number;
  entityId?: string;
  entityName?: string;
  errors?: ErrorBody[];
  limit?: Limit;
  message?: string;
  messageParams?: Record<string, string>;
  messageWithParams?: string;
  status?: number;
}

export interface KnowledgeImportJobReport {
  errors?: KnowledgeImportJobError[];
  statistics?: KnowledgeImportJobStatistics;
}

export interface KnowledgeImportJobRequest {
  fileType: "Json" | "Csv" | "Xlsx";
  settings?: KnowledgeImportJobSettings;
  skipConfirmationStep?: boolean;
  uploadKey: string;
}

export interface KnowledgeImportJobResponse {
  createdBy?: UserReference;
  dateCreated?: string;
  dateModified?: string;
  downloadURL?: string;
  failedEntitiesURL?: string;
  fileType: "Json" | "Csv" | "Xlsx";
  id?: string;
  knowledgeBase?: KnowledgeBase;
  report?: KnowledgeImportJobReport;
  selfUri?: string;
  settings?: KnowledgeImportJobSettings;
  skipConfirmationStep?: boolean;
  status?: "Created" | "ValidationInProgress" | "ValidationCompleted" | "ValidationFailed" | "Started" | "InProgress" | "Completed" | "PartialCompleted" | "Failed" | "AbortRequested" | "Aborted";
  uploadKey: string;
}

export interface KnowledgeImportJobSettings {
  categoryId?: string;
  importAsNew?: boolean;
  labelIds?: string[];
  visible?: boolean;
}

export interface KnowledgeImportJobStatistics {
  countCategoryImportFailure?: number;
  countCategoryImportSuccess?: number;
  countCategoryValidationFailure?: number;
  countCategoryValidationSuccess?: number;
  countDocumentImportActivityCreate?: number;
  countDocumentImportActivityUpdate?: number;
  countDocumentImportFailure?: number;
  countDocumentImportSuccess?: number;
  countDocumentStateDraft?: number;
  countDocumentStatePublished?: number;
  countDocumentValidationFailure?: number;
  countDocumentValidationSuccess?: number;
  countLabelImportFailure?: number;
  countLabelImportSuccess?: number;
  countLabelValidationFailure?: number;
  countLabelValidationSuccess?: number;
  migrationDetected?: boolean;
}

export interface KnowledgeIntegrationFilter {
  action?: "None" | "FilterUpdate";
  name?: "categories" | "channel" | "knowledgeBaseIds";
  type?: "SingleSelect" | "MultiSelect";
  values?: KnowledgeIntegrationFilterValue[];
}

export interface KnowledgeIntegrationFilterValue {
  key?: string;
  value?: string;
}

export interface KnowledgeIntegrationOptionsResponse {
  filters?: KnowledgeIntegrationFilter[];
}

export interface KnowledgeIntegrationReference {
  id: string;
  selfUri?: string;
}

export interface KnowledgeOperationSource {
  id?: string;
  selfUri?: string;
  type?: "Salesforce" | "ServiceNow";
}

export interface KnowledgeParseImportResult {
  errors?: ErrorBody[];
  failure: number;
  success: number;
}

export interface KnowledgeParseJobRequest {
  hints?: string[];
  uploadKey: string;
}

export interface KnowledgeParseJobRequestImport {
  edits?: KnowledgeParseRecord[];
  excludes?: string[];
}

export interface KnowledgeParseJobRequestPatch {
  hints?: string[];
}

export interface KnowledgeParseJobResponse {
  createdBy?: UserReference;
  dateCreated?: string;
  dateModified?: string;
  downloadURL?: string;
  hints?: string[];
  id?: string;
  importResult?: KnowledgeParseImportResult;
  parseResults?: KnowledgeParseRecord[];
  selfUri?: string;
  status?: "ReadyToParse" | "ParseInProgress" | "ParseCompleted" | "ReadyToImport" | "ImportInProgress" | "ImportCompleted" | "ImportPartialCompleted" | "ImportFailed";
}

export interface KnowledgeParseRecord {
  body?: DocumentBody;
  id?: string;
  title?: string;
}

export interface KnowledgeRetrievedReference {
  confidence?: number;
  fileName?: string;
  text?: string;
  url?: string;
  usedForGeneration?: boolean;
}

export interface KnowledgeSearchClientApplication {
  assistant?: AddressableEntityRef;
  botFlow?: AddressableEntityRef;
  deployment?: AddressableEntityRef;
  type: "Assistant" | "BotFlow" | "MessengerKnowledgeApp" | "SmartAdvisor" | "SupportCenter";
}

export interface KnowledgeSearchDocumentResponse {
  alternatives?: KnowledgeDocumentAlternative[];
  answer?: string;
  category?: CategoryResponse;
  createdBy?: UserReference;
  dateCreated?: string;
  dateImported?: string;
  dateModified?: string;
  datePublished?: string;
  documentVersion?: AddressableEntityRef;
  externalId?: string;
  externalUrl?: string;
  id?: string;
  knowledgeBase?: KnowledgeBaseReference;
  labels?: LabelResponse[];
  lastPublishedVersionNumber?: number;
  modifiedBy?: UserReference;
  readonly?: boolean;
  selfUri?: string;
  source?: AddressableEntityRef;
  state?: "Draft" | "Published" | "Archived";
  title?: string;
  variations?: KnowledgeDocumentSearchVariation[];
  visible?: boolean;
}

export interface KnowledgeSearchPreviewRequest {
  application?: V3KnowledgeSearchPreviewClientApplication;
  conversationContext?: KnowledgeV3PreviewConversationContext;
  conversationTurns?: KnowledgeConversationTurn[];
  filter?: V3SourceTagFilter;
  generationSetting: KnowledgeGenerationSetting;
  query: string;
  sources: V3SourceRef[];
  stateful?: boolean;
}

export interface KnowledgeSearchPreviewResponse {
  application?: V3KnowledgeSearchPreviewClientApplication;
  conversationContext?: KnowledgeV3PreviewConversationContext;
  query?: string;
  result?: KnowledgeSearchResult;
  searchId?: string;
  sessionId?: string;
}

export interface KnowledgeSearchResult {
  failureReason?: string;
  generatedAnswer?: string;
  message?: string;
  retrievedReferences?: KnowledgeRetrievedReference[];
}

export interface KnowledgeSettingListing {
  entities?: KnowledgeSettingsResponse[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface KnowledgeSettingsRequest {
  description?: string;
  filter?: V3SourceTagFilter;
  generationSetting?: KnowledgeGenerationSetting;
  name: string;
  sources: V3SourceRef[];
  stateful?: boolean;
}

export interface KnowledgeSettingsResponse {
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  filter?: V3SourceTagFilter;
  generationSetting?: KnowledgeGenerationSetting;
  id?: string;
  modifiedBy?: UserReference;
  name?: string;
  selfUri?: string;
  sources?: V3SourceRef[];
  stateful?: boolean;
}

export interface KnowledgeSourcesSearchRequest {
  application?: V3KnowledgeSearchClientApplication;
  conversationContext?: KnowledgeV3ConversationContext;
  conversationTurns?: KnowledgeConversationTurn[];
  generationLanguage?: string;
  knowledgeSettingId: string;
  query: string;
  queryType?: "AutoSearch" | "ManualSearch";
  sessionId?: string;
}

export interface KnowledgeSourcesSearchResponse {
  answerGeneration?: boolean;
  application?: V3KnowledgeSearchClientApplication;
  conversationContext?: KnowledgeV3ConversationContextResponse;
  generationLanguage?: string;
  knowledgeSettingId?: string;
  query?: string;
  queryType?: "AutoSearch" | "ManualSearch";
  result?: KnowledgeSearchResult;
  searchId?: string;
  sessionId?: string;
}

export interface KnowledgeSyncJobReport {
  errors?: ErrorBody[];
  statistics?: KnowledgeSyncJobStatistics;
}

export interface KnowledgeSyncJobRequest {
  sourceId?: string;
  uploadKey: string;
}

export interface KnowledgeSyncJobResponse {
  createdBy?: UserReference;
  dateCreated?: string;
  dateModified?: string;
  downloadURL?: string;
  failedEntitiesURL?: string;
  id?: string;
  knowledgeBase?: KnowledgeBaseReference;
  report?: KnowledgeSyncJobReport;
  selfUri?: string;
  source?: KnowledgeOperationSource;
  status?: "Created" | "ValidationInProgress" | "ValidationCompleted" | "ValidationFailed" | "Started" | "InProgress" | "Completed" | "PartialCompleted" | "Failed" | "AbortRequested" | "Aborted";
  uploadKey?: string;
}

export interface KnowledgeSyncJobStatistics {
  countCategoryDeleteFailure?: number;
  countCategoryDeleteSuccess?: number;
  countCategoryImportFailure?: number;
  countCategoryImportSuccess?: number;
  countDocumentDeleteFailure?: number;
  countDocumentDeleteSuccess?: number;
  countDocumentImportActivityCreate?: number;
  countDocumentImportActivityUpdate?: number;
  countDocumentImportFailure?: number;
  countDocumentImportSuccess?: number;
  countDocumentStateDraft?: number;
  countDocumentStatePublished?: number;
  countLabelDeleteFailure?: number;
  countLabelDeleteSuccess?: number;
  countLabelImportFailure?: number;
  countLabelImportSuccess?: number;
}

export interface KnowledgeSyncRequest {
}

export interface KnowledgeV3ConversationContext {
  conversationId: string;
  externalContactId?: string;
  mediaType?: "Call" | "Chat" | "Email" | "Message" | "Voice";
  messageType?: string;
  queueId?: string;
}

export interface KnowledgeV3ConversationContextResponse {
  conversation: AddressableEntityRef;
  externalContact?: AddressableEntityRef;
  mediaType?: "Call" | "Chat" | "Email" | "Message" | "Voice";
  queue?: AddressableEntityRef;
}

export interface KnowledgeV3PreviewConversationContext {
  mediaType: "Voice" | "Message";
}

export interface LabelCreateRequest {
  color: string;
  externalId?: string;
  id?: string;
  name: string;
  selfUri?: string;
}

export interface LabelListing {
  entities?: LabelResponse[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface LabelResponse {
  color?: string;
  dateCreated?: string;
  dateModified?: string;
  documentCount?: number;
  externalId?: string;
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface LabelUpdateRequest {
  color?: string;
  externalId?: string;
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface Limit {
  key?: string;
  namespace?: string;
  value?: number;
}

export interface OperationCreatorUserResponse {
  id?: string;
  selfUri?: string;
  type?: "User" | "OAuthClient";
}

export interface OperationListing {
  entities?: OperationResponse[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface OperationResponse {
  createdBy?: UserReference;
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  selfUri?: string;
  source?: KnowledgeOperationSource;
  status?: string;
  type?: "Import" | "Export" | "Parse" | "Sync";
}

export interface OrgV3SourcesTagsResponse {
  entities?: V3SourceTagResponse[];
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  total?: number;
}

export interface PhraseAssociations {
  documentId: string;
  phraseId: string;
}

export interface PresentedKnowledgeDocument {
  documentId: string;
  documentVariationId: string;
  documentVersionId: string;
  surfacingMethod?: "Unknown" | "Article" | "Snippet" | "Highlight" | "Generative";
}

export interface SalesforceSettings {
  baseUrl?: string;
  categories?: string[];
  channel?: "App" | "Pkb" | "Csp" | "Prm";
  language?: string;
}

export interface SalesforceSourceRequest {
  id?: string;
  integrationId?: string;
  name: string;
  schedulePeriod?: number;
  selfUri?: string;
  settings?: SalesforceSettings;
}

export interface SalesforceSourceResponse {
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  integration?: KnowledgeIntegrationReference;
  lastSync?: SourceLastSync;
  name?: string;
  schedulePeriod?: number;
  selfUri?: string;
  settings?: SalesforceSettings;
  type?: "Salesforce" | "ServiceNow";
}

export interface SearchUpdateRequest {
  answered: boolean;
  selectedAnswer?: SelectedAnswer;
  selectedAnswers?: SelectedAnswer[];
  sessionId?: string;
}

export interface SelectedAnswer {
  document: AddressableEntityRef;
}

export interface ServiceNowSettings {
  baseUrl?: string;
  categories?: string[];
  knowledgeBaseIds?: string[];
  language?: string;
}

export interface ServiceNowSourceRequest {
  id?: string;
  integrationId?: string;
  name: string;
  schedulePeriod?: number;
  selfUri?: string;
  settings?: ServiceNowSettings;
}

export interface ServiceNowSourceResponse {
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  integration?: KnowledgeIntegrationReference;
  lastSync?: SourceLastSync;
  name?: string;
  schedulePeriod?: number;
  selfUri?: string;
  settings?: ServiceNowSettings;
  type?: "Salesforce" | "ServiceNow";
}

export interface SharepointAuthenticationProperties {
  authenticationUrl?: string;
  clientId?: string;
  redirectUrl?: string;
  tenantId?: string;
}

export interface SourceBaseResponse {
  dateCreated?: string;
  dateModified?: string;
  id?: string;
  integration?: KnowledgeIntegrationReference;
  lastSync?: SourceLastSync;
  name?: string;
  schedulePeriod?: number;
  selfUri?: string;
  type?: "Salesforce" | "ServiceNow";
}

export interface SourceLastSync {
  dateEnded?: string;
  dateStarted?: string;
  error?: ErrorBody;
  state?: "Success" | "Failed" | "InProgress" | "Unknown";
}

export interface SourceSyncResponse {
  dateCreated?: string;
  dateModified?: string;
  error?: ErrorBody;
  knowledgeBase?: AddressableEntityRef;
  source?: AddressableEntityRef;
  state?: "Success" | "Failed" | "InProgress" | "Unknown";
}

export interface SyncStatusRequest {
  status: "Created" | "ValidationInProgress" | "ValidationCompleted" | "ValidationFailed" | "Started" | "InProgress" | "Completed" | "PartialCompleted" | "Failed" | "AbortRequested" | "Aborted";
}

export interface UnansweredGroup {
  id?: string;
  label?: string;
  phraseGroups?: UnansweredPhraseGroup[];
  selfUri?: string;
  statistics?: KnowledgeGroupStatistics;
  suggestedDocuments?: UnansweredGroupSuggestedDocument[];
}

export interface UnansweredGroupSuggestedDocument {
  id?: string;
  selfUri?: string;
}

export interface UnansweredGroups {
  entities?: UnansweredGroup[];
}

export interface UnansweredPhrase {
  id?: string;
  text?: string;
  unlinkedPhraseHitCount?: number;
}

export interface UnansweredPhraseGroup {
  id?: string;
  label?: string;
  phrases?: UnansweredPhrase[];
  selfUri?: string;
  unlinkedPhraseCount?: number;
  unlinkedPhraseHitCount?: number;
}

export interface UnansweredPhraseGroupPatchRequestBody {
  dateEnd?: string;
  dateStart?: string;
  phraseAssociations: PhraseAssociations[];
}

export interface UnansweredPhraseGroupUpdateResponse {
  group?: UnansweredGroup;
  phraseAssociations?: PhraseAssociations[];
}

export interface UploadUrlRequest {
  contentMd5?: string;
  contentType?: string;
  fileName?: string;
  serverSideEncryption?: "AES256";
  signedUrlTimeoutSeconds?: number;
}

export interface UploadUrlResponse {
  headers?: Record<string, string>;
  uploadKey?: string;
  url?: string;
}

export interface UserReference {
  id?: string;
  selfUri?: string;
}

export interface V3KnowledgeSearchClientApplication {
  assistant?: AddressableEntityRef;
  botFlow?: AddressableEntityRef;
  type: "BotFlow" | "SmartAdvisor";
}

export interface V3KnowledgeSearchPreviewClientApplication {
  type: "BotFlow" | "SmartAdvisor";
}

export interface V3SourceCreateRequest {
  connectionId?: string;
  filters?: V3SourceFilter;
  name: string;
  scheduleSettings?: V3SourceScheduleSettings;
  triggerType?: "Scheduled" | "Manual";
  type?: "Sharepoint" | "FileUpload";
}

export interface V3SourceDetailedResponse {
  connectionId?: string;
  createdBy?: UserReference;
  dateCreated?: string;
  dateModified?: string;
  filterDetails?: V3SourceFilterDetails;
  filters?: V3SourceFilter;
  id?: string;
  lastSync?: V3SourceLastSynchronization;
  modifiedBy?: UserReference;
  name?: string;
  scheduleSettings?: V3SourceScheduleSettings;
  selfUri?: string;
  status?: "Active" | "Errored" | "Deleted";
  triggerType?: "Scheduled" | "Manual";
  type?: "Sharepoint" | "FileUpload";
}

export interface V3SourceExpandableListResponse {
  connection?: ConnectionResponse;
  connectionId?: string;
  createdBy?: UserReference;
  dateCreated?: string;
  dateModified?: string;
  error?: ErrorBody;
  id?: string;
  lastSync?: V3SourceLastSynchronization;
  modifiedBy?: UserReference;
  name?: string;
  selfUri?: string;
  status?: "Active" | "Errored" | "Deleted";
  triggerType?: "Scheduled" | "Manual";
  type?: "Sharepoint" | "FileUpload";
}

export interface V3SourceExpandableListing {
  entities?: V3SourceExpandableListResponse[];
}

export interface V3SourceExpandableResponse {
  connection?: ConnectionResponse;
  connectionId?: string;
  createdBy?: UserReference;
  dateCreated?: string;
  dateModified?: string;
  error?: ErrorBody;
  filterDetails?: V3SourceFilterDetails;
  filters?: V3SourceFilter;
  id?: string;
  lastSync?: V3SourceLastSynchronization;
  modifiedBy?: UserReference;
  name?: string;
  scheduleSettings?: V3SourceScheduleSettings;
  selfUri?: string;
  status?: "Active" | "Errored" | "Deleted";
  triggerType?: "Scheduled" | "Manual";
  type?: "Sharepoint" | "FileUpload";
}

export interface V3SourceFileCountEntry {
  fileNames?: string[];
  selectedTagsFileCount?: number;
  source?: V3SourceRef;
  totalFileCount?: number;
}

export interface V3SourceFileCountsRequest {
  filter?: V3SourceTagFilter;
  includeFileNames?: boolean;
  sourceIds: string[];
}

export interface V3SourceFileCountsResponse {
  entities?: V3SourceFileCountEntry[];
}

export interface V3SourceFilter {
  folders: string[];
  site: string;
}

export interface V3SourceFilterDetails {
  folders?: V3SourceFolderDetails[];
  site?: V3SourceSiteDetails;
}

export interface V3SourceFolderDetails {
  fullPath?: string;
  id?: string;
  name?: string;
}

export interface V3SourceLastSynchronization {
  dateEnd?: string;
  dateSourceIntervalEnd?: string;
  dateSourceIntervalStart?: string;
  dateStart?: string;
  error?: ErrorBody;
  id?: string;
  ingestionStatus?: "Unknown" | "InQueue" | "Starting" | "InProgress" | "Complete" | "Failed" | "Stopping" | "Stopped";
  selfUri?: string;
  statistics?: V3SynchronizationStatistics;
  status?: "InQueue" | "InProgress" | "PostProcessing" | "Completed" | "Failed" | "Unknown" | "Cancelled" | "Throttled";
  triggerType?: "Scheduled" | "Manual" | "Unknown";
}

export interface V3SourceRef {
  id: string;
  selfUri?: string;
}

export interface V3SourceScheduleSettings {
  dateStart: string;
  period: number;
}

export interface V3SourceSiteDetails {
  id?: string;
  name?: string;
}

export interface V3SourceTagFilter {
  allOf?: string[];
  anyOfGroups?: string[][];
  noneOf?: string[];
}

export interface V3SourceTagResponse {
  name?: string;
}

export interface V3SourceTagsGroupedEntry {
  source?: V3SourceRef;
  tags?: V3SourceTagResponse[];
}

export interface V3SourceTagsGroupedResponse {
  entities?: V3SourceTagsGroupedEntry[];
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  total?: number;
}

export interface V3SourceUpdateRequest {
  name: string;
  scheduleSettings?: V3SourceScheduleSettings;
  triggerType: "Scheduled" | "Manual";
}

export interface V3StartManualSyncRequest {
  type?: "Incremental" | "Full";
}

export interface V3Synchronization {
  createdBy?: UserReference;
  dateEnd?: string;
  dateSourceIntervalEnd?: string;
  dateSourceIntervalStart?: string;
  dateStart?: string;
  error?: ErrorBody;
  id?: string;
  ingestionStatus?: "Unknown" | "InQueue" | "Starting" | "InProgress" | "Complete" | "Failed" | "Stopping" | "Stopped";
  selfUri?: string;
  source?: V3SourceRef;
  statistics?: V3SynchronizationStatistics;
  status?: "InQueue" | "InProgress" | "PostProcessing" | "Completed" | "Failed" | "Unknown" | "Cancelled" | "Throttled";
  triggerType?: "Scheduled" | "Manual" | "Unknown";
  type?: "Incremental" | "Full";
}

export interface V3SynchronizationDeletion {
  fileId?: string;
  fileName?: string;
  selfUri?: string;
  synchronization?: V3SynchronizationRef;
}

export interface V3SynchronizationDeletionListing {
  entities?: V3SynchronizationDeletion[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface V3SynchronizationFileDeletionRequest {
  fileId?: string;
  fileName?: string;
}

export interface V3SynchronizationListing {
  entities?: V3Synchronization[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface V3SynchronizationRef {
  id: string;
  selfUri?: string;
  source: V3SourceRef;
}

export interface V3SynchronizationStatistics {
  failedItemCount?: number;
  synchronizedItemCount?: number;
}

export interface V3SynchronizationUpdateRequest {
  status?: "Completed" | "Cancelled";
}

export interface V3SynchronizationUpload {
  fileId?: string;
  fileName?: string;
  metadata?: V3SynchronizationUploadMetadata;
  selfUri?: string;
  synchronization?: V3SynchronizationRef;
}

export interface V3SynchronizationUploadListing {
  entities?: V3SynchronizationUpload[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface V3SynchronizationUploadMetadata {
  originUri?: string;
  tags?: FabricTag[];
}

export interface V3SynchronizationUploadUrlRequest {
  contentLength?: number;
  contentMd5?: string;
  contentType?: string;
  fileName: string;
  metadata?: V3SynchronizationUploadMetadata;
}

export interface V3SynchronizationUploadUrlResponse {
  fileId?: string;
  fileName?: string;
  headers?: Record<string, string>;
  metadata?: V3SynchronizationUploadMetadata;
  selfUri?: string;
  synchronization?: V3SynchronizationRef;
  url?: string;
}

export interface WritableEntity {
  id?: string;
}

export interface deleteKnowledgeConnectionOptions {
  signal?: AbortSignal;
}
export declare function deleteKnowledgeConnection(
  client: GenesysPKCEClient,
  connectionId: string,
  options?: deleteKnowledgeConnectionOptions
): Promise<ConnectionResponse>;

export interface deleteKnowledgeKnowledgebaseOptions {
  signal?: AbortSignal;
}
export declare function deleteKnowledgeKnowledgebase(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  options?: deleteKnowledgeKnowledgebaseOptions
): Promise<KnowledgeBase>;

export interface deleteKnowledgeKnowledgebaseCategoryOptions {
  signal?: AbortSignal;
}
export declare function deleteKnowledgeKnowledgebaseCategory(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  categoryId: string,
  options?: deleteKnowledgeKnowledgebaseCategoryOptions
): Promise<CategoryResponse>;

export interface deleteKnowledgeKnowledgebaseDocumentOptions {
  signal?: AbortSignal;
}
export declare function deleteKnowledgeKnowledgebaseDocument(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  documentId: string,
  options?: deleteKnowledgeKnowledgebaseDocumentOptions
): Promise<void>;

export interface deleteKnowledgeKnowledgebaseDocumentVariationOptions {
  signal?: AbortSignal;
}
export declare function deleteKnowledgeKnowledgebaseDocumentVariation(
  client: GenesysPKCEClient,
  documentVariationId: string,
  documentId: string,
  knowledgeBaseId: string,
  options?: deleteKnowledgeKnowledgebaseDocumentVariationOptions
): Promise<void>;

export interface deleteKnowledgeKnowledgebaseExportJobOptions {
  signal?: AbortSignal;
}
export declare function deleteKnowledgeKnowledgebaseExportJob(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  exportJobId: string,
  options?: deleteKnowledgeKnowledgebaseExportJobOptions
): Promise<void>;

export interface deleteKnowledgeKnowledgebaseImportJobOptions {
  signal?: AbortSignal;
}
export declare function deleteKnowledgeKnowledgebaseImportJob(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  importJobId: string,
  options?: deleteKnowledgeKnowledgebaseImportJobOptions
): Promise<void>;

export interface deleteKnowledgeKnowledgebaseLabelOptions {
  signal?: AbortSignal;
}
export declare function deleteKnowledgeKnowledgebaseLabel(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  labelId: string,
  options?: deleteKnowledgeKnowledgebaseLabelOptions
): Promise<LabelResponse>;

export interface deleteKnowledgeKnowledgebaseSourcesSalesforceSourceIdOptions {
  signal?: AbortSignal;
}
export declare function deleteKnowledgeKnowledgebaseSourcesSalesforceSourceId(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  sourceId: string,
  options?: deleteKnowledgeKnowledgebaseSourcesSalesforceSourceIdOptions
): Promise<void>;

export interface deleteKnowledgeKnowledgebaseSourcesServicenowSourceIdOptions {
  signal?: AbortSignal;
}
export declare function deleteKnowledgeKnowledgebaseSourcesServicenowSourceId(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  sourceId: string,
  options?: deleteKnowledgeKnowledgebaseSourcesServicenowSourceIdOptions
): Promise<void>;

export interface deleteKnowledgeKnowledgebaseSynchronizeJobOptions {
  signal?: AbortSignal;
}
export declare function deleteKnowledgeKnowledgebaseSynchronizeJob(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  syncJobId: string,
  options?: deleteKnowledgeKnowledgebaseSynchronizeJobOptions
): Promise<void>;

export interface deleteKnowledgeSettingOptions {
  signal?: AbortSignal;
}
export declare function deleteKnowledgeSetting(
  client: GenesysPKCEClient,
  knowledgeSettingId: string,
  options?: deleteKnowledgeSettingOptions
): Promise<void>;

export interface deleteKnowledgeSourceOptions {
  signal?: AbortSignal;
}
export declare function deleteKnowledgeSource(
  client: GenesysPKCEClient,
  sourceId: string,
  options?: deleteKnowledgeSourceOptions
): Promise<void>;

export interface deleteKnowledgeSourceSynchronizationDeletionOptions {
  signal?: AbortSignal;
}
export declare function deleteKnowledgeSourceSynchronizationDeletion(
  client: GenesysPKCEClient,
  sourceId: string,
  synchronizationId: string,
  fileId: string,
  options?: deleteKnowledgeSourceSynchronizationDeletionOptions
): Promise<void>;

export interface deleteKnowledgeSourceSynchronizationUploadOptions {
  signal?: AbortSignal;
}
export declare function deleteKnowledgeSourceSynchronizationUpload(
  client: GenesysPKCEClient,
  sourceId: string,
  synchronizationId: string,
  fileId: string,
  options?: deleteKnowledgeSourceSynchronizationUploadOptions
): Promise<void>;

export interface getKnowledgeConnectionOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getKnowledgeConnection(
  client: GenesysPKCEClient,
  connectionId: string,
  options?: getKnowledgeConnectionOptions
): Promise<ConnectionResponse>;

export interface getKnowledgeConnectionOptionsOptions {
  after?: string;
  pageSize?: string;
  parentId?: string;
  signal?: AbortSignal;
}
export declare function getKnowledgeConnectionOptions(
  client: GenesysPKCEClient,
  connectionId: string,
  options?: getKnowledgeConnectionOptionsOptions
): Promise<ConnectionOptionListing>;

export interface getKnowledgeConnectionsOptions {
  signal?: AbortSignal;
}
export declare function getKnowledgeConnections(
  client: GenesysPKCEClient,
  options?: getKnowledgeConnectionsOptions
): Promise<ConnectionListing>;

export interface getKnowledgeGuestSessionCategoriesOptions {
  before?: string;
  after?: string;
  pageSize?: string;
  parentId?: string;
  isRoot?: boolean;
  name?: string;
  sortBy?: string;
  expand?: string;
  includeDocumentCount?: boolean;
  signal?: AbortSignal;
}
export declare function getKnowledgeGuestSessionCategories(
  client: GenesysPKCEClient,
  sessionId: string,
  options?: getKnowledgeGuestSessionCategoriesOptions
): Promise<GuestCategoryResponseListing>;

export interface getKnowledgeGuestSessionDocumentOptions {
  signal?: AbortSignal;
}
export declare function getKnowledgeGuestSessionDocument(
  client: GenesysPKCEClient,
  sessionId: string,
  documentId: string,
  options?: getKnowledgeGuestSessionDocumentOptions
): Promise<KnowledgeGuestDocumentResponse>;

export interface getKnowledgeGuestSessionDocumentsOptions {
  categoryId?: string[];
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getKnowledgeGuestSessionDocuments(
  client: GenesysPKCEClient,
  sessionId: string,
  options?: getKnowledgeGuestSessionDocumentsOptions
): Promise<KnowledgeGuestDocumentResponseListing>;

export interface getKnowledgeIntegrationOptionsOptions {
  knowledgeBaseIds?: string[];
  signal?: AbortSignal;
}
export declare function getKnowledgeIntegrationOptions(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getKnowledgeIntegrationOptionsOptions
): Promise<KnowledgeIntegrationOptionsResponse>;

export interface getKnowledgeKnowledgebaseOptions {
  signal?: AbortSignal;
}
export declare function getKnowledgeKnowledgebase(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  options?: getKnowledgeKnowledgebaseOptions
): Promise<KnowledgeBase>;

export interface getKnowledgeKnowledgebaseCategoriesOptions {
  before?: string;
  after?: string;
  pageSize?: string;
  parentId?: string;
  isRoot?: boolean;
  name?: string;
  sortBy?: string;
  expand?: string;
  includeDocumentCount?: boolean;
  signal?: AbortSignal;
}
export declare function getKnowledgeKnowledgebaseCategories(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  options?: getKnowledgeKnowledgebaseCategoriesOptions
): Promise<CategoryResponseListing>;

export interface getKnowledgeKnowledgebaseCategoryOptions {
  signal?: AbortSignal;
}
export declare function getKnowledgeKnowledgebaseCategory(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  categoryId: string,
  options?: getKnowledgeKnowledgebaseCategoryOptions
): Promise<CategoryResponse>;

export interface getKnowledgeKnowledgebaseDocumentOptions {
  expand?: string[];
  state?: string;
  signal?: AbortSignal;
}
export declare function getKnowledgeKnowledgebaseDocument(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  documentId: string,
  options?: getKnowledgeKnowledgebaseDocumentOptions
): Promise<KnowledgeDocumentResponse>;

export interface getKnowledgeKnowledgebaseDocumentFeedbackOptions {
  before?: string;
  after?: string;
  pageSize?: string;
  onlyCommented?: boolean;
  documentVersionId?: string;
  documentVariationId?: string;
  appType?: string;
  queryType?: string;
  userId?: string;
  queueId?: string;
  state?: string;
  signal?: AbortSignal;
}
export declare function getKnowledgeKnowledgebaseDocumentFeedback(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  documentId: string,
  options?: getKnowledgeKnowledgebaseDocumentFeedbackOptions
): Promise<KnowledgeDocumentFeedbackResponseListing>;

export interface getKnowledgeKnowledgebaseDocumentFeedbackFeedbackIdOptions {
  signal?: AbortSignal;
}
export declare function getKnowledgeKnowledgebaseDocumentFeedbackFeedbackId(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  documentId: string,
  feedbackId: string,
  options?: getKnowledgeKnowledgebaseDocumentFeedbackFeedbackIdOptions
): Promise<KnowledgeDocumentFeedbackResponse>;

export interface getKnowledgeKnowledgebaseDocumentVariationOptions {
  documentState?: string;
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getKnowledgeKnowledgebaseDocumentVariation(
  client: GenesysPKCEClient,
  documentVariationId: string,
  documentId: string,
  knowledgeBaseId: string,
  options?: getKnowledgeKnowledgebaseDocumentVariationOptions
): Promise<DocumentVariationResponse>;

export interface getKnowledgeKnowledgebaseDocumentVariationsOptions {
  before?: string;
  after?: string;
  pageSize?: string;
  documentState?: string;
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getKnowledgeKnowledgebaseDocumentVariations(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  documentId: string,
  options?: getKnowledgeKnowledgebaseDocumentVariationsOptions
): Promise<DocumentVariationResponseListing>;

export interface getKnowledgeKnowledgebaseDocumentVersionOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getKnowledgeKnowledgebaseDocumentVersion(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  documentId: string,
  versionId: string,
  options?: getKnowledgeKnowledgebaseDocumentVersionOptions
): Promise<KnowledgeDocumentVersion>;

export interface getKnowledgeKnowledgebaseDocumentVersionVariationOptions {
  signal?: AbortSignal;
}
export declare function getKnowledgeKnowledgebaseDocumentVersionVariation(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  documentId: string,
  versionId: string,
  variationId: string,
  options?: getKnowledgeKnowledgebaseDocumentVersionVariationOptions
): Promise<KnowledgeDocumentVersionVariation>;

export interface getKnowledgeKnowledgebaseDocumentVersionVariationsOptions {
  before?: string;
  after?: string;
  pageSize?: string;
  signal?: AbortSignal;
}
export declare function getKnowledgeKnowledgebaseDocumentVersionVariations(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  documentId: string,
  versionId: string,
  options?: getKnowledgeKnowledgebaseDocumentVersionVariationsOptions
): Promise<KnowledgeDocumentVersionVariationListing>;

export interface getKnowledgeKnowledgebaseDocumentVersionsOptions {
  before?: string;
  after?: string;
  pageSize?: string;
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getKnowledgeKnowledgebaseDocumentVersions(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  documentId: string,
  options?: getKnowledgeKnowledgebaseDocumentVersionsOptions
): Promise<KnowledgeDocumentVersionListing>;

export interface getKnowledgeKnowledgebaseDocumentsOptions {
  before?: string;
  after?: string;
  pageSize?: string;
  interval?: string;
  documentId?: string[];
  categoryId?: string[];
  includeSubcategories?: boolean;
  includeDrafts?: boolean;
  labelIds?: string[];
  expand?: string[];
  externalIds?: string[];
  signal?: AbortSignal;
}
export declare function getKnowledgeKnowledgebaseDocuments(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  options?: getKnowledgeKnowledgebaseDocumentsOptions
): Promise<KnowledgeDocumentResponseListing>;

export interface getKnowledgeKnowledgebaseDocumentsFeedbackOptions {
  before?: string;
  after?: string;
  pageSize?: string;
  onlyCommented?: boolean;
  documentVersionId?: string;
  documentVariationId?: string;
  appType?: string;
  queryType?: string;
  userId?: string;
  queueId?: string;
  state?: string;
  signal?: AbortSignal;
}
export declare function getKnowledgeKnowledgebaseDocumentsFeedback(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  options?: getKnowledgeKnowledgebaseDocumentsFeedbackOptions
): Promise<KnowledgeDocumentFeedbackResponseListing>;

export interface getKnowledgeKnowledgebaseExportJobOptions {
  signal?: AbortSignal;
}
export declare function getKnowledgeKnowledgebaseExportJob(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  exportJobId: string,
  options?: getKnowledgeKnowledgebaseExportJobOptions
): Promise<KnowledgeExportJobResponse>;

export interface getKnowledgeKnowledgebaseImportJobOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getKnowledgeKnowledgebaseImportJob(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  importJobId: string,
  options?: getKnowledgeKnowledgebaseImportJobOptions
): Promise<KnowledgeImportJobResponse>;

export interface getKnowledgeKnowledgebaseLabelOptions {
  signal?: AbortSignal;
}
export declare function getKnowledgeKnowledgebaseLabel(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  labelId: string,
  options?: getKnowledgeKnowledgebaseLabelOptions
): Promise<LabelResponse>;

export interface getKnowledgeKnowledgebaseLabelsOptions {
  before?: string;
  after?: string;
  pageSize?: string;
  name?: string;
  includeDocumentCount?: boolean;
  signal?: AbortSignal;
}
export declare function getKnowledgeKnowledgebaseLabels(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  options?: getKnowledgeKnowledgebaseLabelsOptions
): Promise<LabelListing>;

export interface getKnowledgeKnowledgebaseOperationsOptions {
  before?: string;
  after?: string;
  pageSize?: string;
  userId?: string[];
  type?: string[];
  status?: string[];
  interval?: string;
  sourceId?: string[];
  signal?: AbortSignal;
}
export declare function getKnowledgeKnowledgebaseOperations(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  options?: getKnowledgeKnowledgebaseOperationsOptions
): Promise<OperationListing>;

export interface getKnowledgeKnowledgebaseOperationsUsersQueryOptions {
  signal?: AbortSignal;
}
export declare function getKnowledgeKnowledgebaseOperationsUsersQuery(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  options?: getKnowledgeKnowledgebaseOperationsUsersQueryOptions
): Promise<OperationCreatorUserResponse>;

export interface getKnowledgeKnowledgebaseParseJobOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getKnowledgeKnowledgebaseParseJob(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  parseJobId: string,
  options?: getKnowledgeKnowledgebaseParseJobOptions
): Promise<KnowledgeParseJobResponse>;

export interface getKnowledgeKnowledgebaseSourcesOptions {
  type?: string;
  expand?: string[];
  ids?: string[];
  signal?: AbortSignal;
}
export declare function getKnowledgeKnowledgebaseSources(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  options?: getKnowledgeKnowledgebaseSourcesOptions
): Promise<SourceBaseResponse[]>;

export interface getKnowledgeKnowledgebaseSourcesSalesforceSourceIdOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getKnowledgeKnowledgebaseSourcesSalesforceSourceId(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  sourceId: string,
  options?: getKnowledgeKnowledgebaseSourcesSalesforceSourceIdOptions
): Promise<SalesforceSourceResponse>;

export interface getKnowledgeKnowledgebaseSourcesServicenowSourceIdOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getKnowledgeKnowledgebaseSourcesServicenowSourceId(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  sourceId: string,
  options?: getKnowledgeKnowledgebaseSourcesServicenowSourceIdOptions
): Promise<ServiceNowSourceResponse>;

export interface getKnowledgeKnowledgebaseSynchronizeJobOptions {
  signal?: AbortSignal;
}
export declare function getKnowledgeKnowledgebaseSynchronizeJob(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  syncJobId: string,
  options?: getKnowledgeKnowledgebaseSynchronizeJobOptions
): Promise<KnowledgeSyncJobResponse>;

export interface getKnowledgeKnowledgebaseUnansweredGroupOptions {
  app?: string;
  dateStart?: string;
  dateEnd?: string;
  signal?: AbortSignal;
}
export declare function getKnowledgeKnowledgebaseUnansweredGroup(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  groupId: string,
  options?: getKnowledgeKnowledgebaseUnansweredGroupOptions
): Promise<UnansweredGroup>;

export interface getKnowledgeKnowledgebaseUnansweredGroupPhrasegroupOptions {
  app?: string;
  dateStart?: string;
  dateEnd?: string;
  signal?: AbortSignal;
}
export declare function getKnowledgeKnowledgebaseUnansweredGroupPhrasegroup(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  groupId: string,
  phraseGroupId: string,
  options?: getKnowledgeKnowledgebaseUnansweredGroupPhrasegroupOptions
): Promise<UnansweredPhraseGroup>;

export interface getKnowledgeKnowledgebaseUnansweredGroupsOptions {
  app?: string;
  dateStart?: string;
  dateEnd?: string;
  signal?: AbortSignal;
}
export declare function getKnowledgeKnowledgebaseUnansweredGroups(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  options?: getKnowledgeKnowledgebaseUnansweredGroupsOptions
): Promise<UnansweredGroups>;

export interface getKnowledgeKnowledgebaseUploadsUrlsJobOptions {
  signal?: AbortSignal;
}
export declare function getKnowledgeKnowledgebaseUploadsUrlsJob(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  jobId: string,
  options?: getKnowledgeKnowledgebaseUploadsUrlsJobOptions
): Promise<GetUploadSourceUrlJobStatusResponse>;

export interface getKnowledgeKnowledgebasesOptions {
  before?: string;
  after?: string;
  limit?: string;
  pageSize?: string;
  name?: string;
  coreLanguage?: string;
  published?: boolean;
  sortBy?: string;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getKnowledgeKnowledgebases(
  client: GenesysPKCEClient,
  options?: getKnowledgeKnowledgebasesOptions
): Promise<KnowledgeBaseListing>;

export interface getKnowledgeSettingOptions {
  signal?: AbortSignal;
}
export declare function getKnowledgeSetting(
  client: GenesysPKCEClient,
  knowledgeSettingId: string,
  options?: getKnowledgeSettingOptions
): Promise<KnowledgeSettingsResponse>;

export interface getKnowledgeSettingsOptions {
  before?: string;
  after?: string;
  pageSize?: string;
  name?: string;
  sourceId?: string;
  sortBy?: string;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getKnowledgeSettings(
  client: GenesysPKCEClient,
  options?: getKnowledgeSettingsOptions
): Promise<KnowledgeSettingListing>;

export interface getKnowledgeSourceOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getKnowledgeSource(
  client: GenesysPKCEClient,
  sourceId: string,
  options?: getKnowledgeSourceOptions
): Promise<V3SourceExpandableResponse>;

export interface getKnowledgeSourceSynchronizationOptions {
  signal?: AbortSignal;
}
export declare function getKnowledgeSourceSynchronization(
  client: GenesysPKCEClient,
  sourceId: string,
  synchronizationId: string,
  options?: getKnowledgeSourceSynchronizationOptions
): Promise<V3Synchronization>;

export interface getKnowledgeSourceSynchronizationDeletionOptions {
  signal?: AbortSignal;
}
export declare function getKnowledgeSourceSynchronizationDeletion(
  client: GenesysPKCEClient,
  sourceId: string,
  synchronizationId: string,
  fileId: string,
  options?: getKnowledgeSourceSynchronizationDeletionOptions
): Promise<V3SynchronizationDeletion>;

export interface getKnowledgeSourceSynchronizationDeletionsOptions {
  before?: string;
  after?: string;
  pageSize?: string;
  signal?: AbortSignal;
}
export declare function getKnowledgeSourceSynchronizationDeletions(
  client: GenesysPKCEClient,
  sourceId: string,
  synchronizationId: string,
  options?: getKnowledgeSourceSynchronizationDeletionsOptions
): Promise<V3SynchronizationDeletionListing>;

export interface getKnowledgeSourceSynchronizationUploadOptions {
  signal?: AbortSignal;
}
export declare function getKnowledgeSourceSynchronizationUpload(
  client: GenesysPKCEClient,
  sourceId: string,
  synchronizationId: string,
  fileId: string,
  options?: getKnowledgeSourceSynchronizationUploadOptions
): Promise<V3SynchronizationUpload>;

export interface getKnowledgeSourceSynchronizationUploadsOptions {
  before?: string;
  after?: string;
  pageSize?: string;
  signal?: AbortSignal;
}
export declare function getKnowledgeSourceSynchronizationUploads(
  client: GenesysPKCEClient,
  sourceId: string,
  synchronizationId: string,
  options?: getKnowledgeSourceSynchronizationUploadsOptions
): Promise<V3SynchronizationUploadListing>;

export interface getKnowledgeSourceSynchronizationsOptions {
  before?: string;
  after?: string;
  pageSize?: string;
  signal?: AbortSignal;
}
export declare function getKnowledgeSourceSynchronizations(
  client: GenesysPKCEClient,
  sourceId: string,
  options?: getKnowledgeSourceSynchronizationsOptions
): Promise<V3SynchronizationListing>;

export interface getKnowledgeSourcesOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getKnowledgeSources(
  client: GenesysPKCEClient,
  options?: getKnowledgeSourcesOptions
): Promise<V3SourceExpandableListing>;

export interface getKnowledgeSourcesSynchronizationsOptions {
  before?: string;
  after?: string;
  pageSize?: string;
  signal?: AbortSignal;
}
export declare function getKnowledgeSourcesSynchronizations(
  client: GenesysPKCEClient,
  options?: getKnowledgeSourcesSynchronizationsOptions
): Promise<V3SynchronizationListing>;

export interface getKnowledgeSourcesTagsOptions {
  pageNumber?: number;
  pageSize?: number;
  tagName?: string;
  sourceIds?: string;
  signal?: AbortSignal;
}
export declare function getKnowledgeSourcesTags(
  client: GenesysPKCEClient,
  options?: getKnowledgeSourcesTagsOptions
): Promise<OrgV3SourcesTagsResponse>;

export declare function getKnowledgeSourcesTagsAllPages(
  client: GenesysPKCEClient,
  options?: getKnowledgeSourcesTagsOptions
): Promise<V3SourceTagResponse[]>;

export interface getKnowledgeSourcesTagsGroupedOptions {
  pageNumber?: number;
  pageSize?: number;
  tagName?: string;
  signal?: AbortSignal;
}
export declare function getKnowledgeSourcesTagsGrouped(
  client: GenesysPKCEClient,
  options?: getKnowledgeSourcesTagsGroupedOptions
): Promise<V3SourceTagsGroupedResponse>;

export declare function getKnowledgeSourcesTagsGroupedAllPages(
  client: GenesysPKCEClient,
  options?: getKnowledgeSourcesTagsGroupedOptions
): Promise<V3SourceTagsGroupedEntry[]>;

export interface patchKnowledgeConnectionOptions {
  signal?: AbortSignal;
}
export declare function patchKnowledgeConnection(
  client: GenesysPKCEClient,
  connectionId: string,
  body: ConnectionUpdateRequest,
  options?: patchKnowledgeConnectionOptions
): Promise<ConnectionResponse>;

export interface patchKnowledgeGuestSessionDocumentsSearchSearchIdOptions {
  signal?: AbortSignal;
}
export declare function patchKnowledgeGuestSessionDocumentsSearchSearchId(
  client: GenesysPKCEClient,
  sessionId: string,
  searchId: string,
  body: SearchUpdateRequest,
  options?: patchKnowledgeGuestSessionDocumentsSearchSearchIdOptions
): Promise<void>;

export interface patchKnowledgeKnowledgebaseOptions {
  signal?: AbortSignal;
}
export declare function patchKnowledgeKnowledgebase(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: KnowledgeBaseUpdateRequest,
  options?: patchKnowledgeKnowledgebaseOptions
): Promise<KnowledgeBase>;

export interface patchKnowledgeKnowledgebaseCategoryOptions {
  signal?: AbortSignal;
}
export declare function patchKnowledgeKnowledgebaseCategory(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  categoryId: string,
  body: CategoryUpdateRequest,
  options?: patchKnowledgeKnowledgebaseCategoryOptions
): Promise<CategoryResponse>;

export interface patchKnowledgeKnowledgebaseChunksSearchSearchIdOptions {
  signal?: AbortSignal;
}
export declare function patchKnowledgeKnowledgebaseChunksSearchSearchId(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  searchId: string,
  body: ChunkSearchRegisterRequest,
  options?: patchKnowledgeKnowledgebaseChunksSearchSearchIdOptions
): Promise<void>;

export interface patchKnowledgeKnowledgebaseDocumentOptions {
  signal?: AbortSignal;
}
export declare function patchKnowledgeKnowledgebaseDocument(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  documentId: string,
  body: KnowledgeDocumentReq,
  options?: patchKnowledgeKnowledgebaseDocumentOptions
): Promise<KnowledgeDocumentResponse>;

export interface patchKnowledgeKnowledgebaseDocumentFeedbackFeedbackIdOptions {
  signal?: AbortSignal;
}
export declare function patchKnowledgeKnowledgebaseDocumentFeedbackFeedbackId(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  documentId: string,
  feedbackId: string,
  body: KnowledgeDocumentFeedbackUpdateRequest,
  options?: patchKnowledgeKnowledgebaseDocumentFeedbackFeedbackIdOptions
): Promise<KnowledgeDocumentFeedbackResponse>;

export interface patchKnowledgeKnowledgebaseDocumentVariationOptions {
  signal?: AbortSignal;
}
export declare function patchKnowledgeKnowledgebaseDocumentVariation(
  client: GenesysPKCEClient,
  documentVariationId: string,
  documentId: string,
  knowledgeBaseId: string,
  body: DocumentVariationRequest,
  options?: patchKnowledgeKnowledgebaseDocumentVariationOptions
): Promise<DocumentVariationResponse>;

export interface patchKnowledgeKnowledgebaseDocumentsSearchSearchIdOptions {
  signal?: AbortSignal;
}
export declare function patchKnowledgeKnowledgebaseDocumentsSearchSearchId(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  searchId: string,
  body: SearchUpdateRequest,
  options?: patchKnowledgeKnowledgebaseDocumentsSearchSearchIdOptions
): Promise<void>;

export interface patchKnowledgeKnowledgebaseImportJobOptions {
  signal?: AbortSignal;
}
export declare function patchKnowledgeKnowledgebaseImportJob(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  importJobId: string,
  body: ImportStatusRequest,
  options?: patchKnowledgeKnowledgebaseImportJobOptions
): Promise<KnowledgeImportJobResponse>;

export interface patchKnowledgeKnowledgebaseLabelOptions {
  signal?: AbortSignal;
}
export declare function patchKnowledgeKnowledgebaseLabel(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  labelId: string,
  body: LabelUpdateRequest,
  options?: patchKnowledgeKnowledgebaseLabelOptions
): Promise<LabelResponse>;

export interface patchKnowledgeKnowledgebaseParseJobOptions {
  signal?: AbortSignal;
}
export declare function patchKnowledgeKnowledgebaseParseJob(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  parseJobId: string,
  body: KnowledgeParseJobRequestPatch,
  options?: patchKnowledgeKnowledgebaseParseJobOptions
): Promise<void>;

export interface patchKnowledgeKnowledgebaseSynchronizeJobOptions {
  signal?: AbortSignal;
}
export declare function patchKnowledgeKnowledgebaseSynchronizeJob(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  syncJobId: string,
  body: SyncStatusRequest,
  options?: patchKnowledgeKnowledgebaseSynchronizeJobOptions
): Promise<KnowledgeSyncJobResponse>;

export interface patchKnowledgeKnowledgebaseUnansweredGroupPhrasegroupOptions {
  signal?: AbortSignal;
}
export declare function patchKnowledgeKnowledgebaseUnansweredGroupPhrasegroup(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  groupId: string,
  phraseGroupId: string,
  body: UnansweredPhraseGroupPatchRequestBody,
  options?: patchKnowledgeKnowledgebaseUnansweredGroupPhrasegroupOptions
): Promise<UnansweredPhraseGroupUpdateResponse>;

export interface patchKnowledgeSettingOptions {
  signal?: AbortSignal;
}
export declare function patchKnowledgeSetting(
  client: GenesysPKCEClient,
  knowledgeSettingId: string,
  body: KnowledgeSettingsRequest,
  options?: patchKnowledgeSettingOptions
): Promise<KnowledgeSettingsResponse>;

export interface patchKnowledgeSourceSynchronizationOptions {
  signal?: AbortSignal;
}
export declare function patchKnowledgeSourceSynchronization(
  client: GenesysPKCEClient,
  sourceId: string,
  synchronizationId: string,
  body: V3SynchronizationUpdateRequest,
  options?: patchKnowledgeSourceSynchronizationOptions
): Promise<V3Synchronization>;

export interface postKnowledgeConnectionsOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeConnections(
  client: GenesysPKCEClient,
  body: ConnectionCreateRequest,
  options?: postKnowledgeConnectionsOptions
): Promise<ConnectionCreateResponse>;

export interface postKnowledgeDocumentuploadsOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeDocumentuploads(
  client: GenesysPKCEClient,
  body: UploadUrlRequest,
  options?: postKnowledgeDocumentuploadsOptions
): Promise<UploadUrlResponse>;

export interface postKnowledgeGuestSessionDocumentCopiesOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeGuestSessionDocumentCopies(
  client: GenesysPKCEClient,
  sessionId: string,
  documentId: string,
  body: KnowledgeGuestDocumentCopy,
  options?: postKnowledgeGuestSessionDocumentCopiesOptions
): Promise<void>;

export interface postKnowledgeGuestSessionDocumentFeedbackOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeGuestSessionDocumentFeedback(
  client: GenesysPKCEClient,
  sessionId: string,
  documentId: string,
  body: KnowledgeGuestDocumentFeedback,
  options?: postKnowledgeGuestSessionDocumentFeedbackOptions
): Promise<KnowledgeGuestDocumentFeedback>;

export interface postKnowledgeGuestSessionDocumentViewsOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeGuestSessionDocumentViews(
  client: GenesysPKCEClient,
  sessionId: string,
  documentId: string,
  body: KnowledgeGuestDocumentView,
  options?: postKnowledgeGuestSessionDocumentViewsOptions
): Promise<void>;

export interface postKnowledgeGuestSessionDocumentsAnswersOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeGuestSessionDocumentsAnswers(
  client: GenesysPKCEClient,
  sessionId: string,
  body: KnowledgeDocumentsAnswerFilter,
  options?: postKnowledgeGuestSessionDocumentsAnswersOptions
): Promise<KnowledgeGuestAnswerDocumentsResponse>;

export interface postKnowledgeGuestSessionDocumentsPresentationsOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeGuestSessionDocumentsPresentations(
  client: GenesysPKCEClient,
  sessionId: string,
  body: KnowledgeGuestDocumentPresentation,
  options?: postKnowledgeGuestSessionDocumentsPresentationsOptions
): Promise<void>;

export interface postKnowledgeGuestSessionDocumentsSearchOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function postKnowledgeGuestSessionDocumentsSearch(
  client: GenesysPKCEClient,
  sessionId: string,
  body: KnowledgeDocumentGuestSearchRequest,
  options?: postKnowledgeGuestSessionDocumentsSearchOptions
): Promise<KnowledgeDocumentGuestSearch>;

export interface postKnowledgeGuestSessionDocumentsSearchSuggestionsOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeGuestSessionDocumentsSearchSuggestions(
  client: GenesysPKCEClient,
  sessionId: string,
  body: KnowledgeGuestDocumentSuggestionRequest,
  options?: postKnowledgeGuestSessionDocumentsSearchSuggestionsOptions
): Promise<KnowledgeGuestDocumentSuggestion>;

export interface postKnowledgeGuestSessionsOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeGuestSessions(
  client: GenesysPKCEClient,
  body: KnowledgeGuestSession,
  options?: postKnowledgeGuestSessionsOptions
): Promise<KnowledgeGuestSession>;

export interface postKnowledgeKnowledgebaseCategoriesOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeKnowledgebaseCategories(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: CategoryCreateRequest,
  options?: postKnowledgeKnowledgebaseCategoriesOptions
): Promise<CategoryResponse>;

export interface postKnowledgeKnowledgebaseChunksSearchOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeKnowledgebaseChunksSearch(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: KnowledgeDocumentChunkRequest,
  options?: postKnowledgeKnowledgebaseChunksSearchOptions
): Promise<KnowledgeDocumentChunkResponse>;

export interface postKnowledgeKnowledgebaseDocumentCopiesOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeKnowledgebaseDocumentCopies(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  documentId: string,
  body: KnowledgeDocumentCopy,
  options?: postKnowledgeKnowledgebaseDocumentCopiesOptions
): Promise<void>;

export interface postKnowledgeKnowledgebaseDocumentFeedbackOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeKnowledgebaseDocumentFeedback(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  documentId: string,
  body: KnowledgeDocumentFeedback,
  options?: postKnowledgeKnowledgebaseDocumentFeedbackOptions
): Promise<KnowledgeDocumentFeedbackResponse>;

export interface postKnowledgeKnowledgebaseDocumentVariationsOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeKnowledgebaseDocumentVariations(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  documentId: string,
  body: DocumentVariationRequest,
  options?: postKnowledgeKnowledgebaseDocumentVariationsOptions
): Promise<DocumentVariationResponse>;

export interface postKnowledgeKnowledgebaseDocumentVersionsOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeKnowledgebaseDocumentVersions(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  documentId: string,
  body: KnowledgeDocumentVersion,
  options?: postKnowledgeKnowledgebaseDocumentVersionsOptions
): Promise<KnowledgeDocumentVersion>;

export interface postKnowledgeKnowledgebaseDocumentViewsOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeKnowledgebaseDocumentViews(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  documentId: string,
  body: KnowledgeDocumentView,
  options?: postKnowledgeKnowledgebaseDocumentViewsOptions
): Promise<void>;

export interface postKnowledgeKnowledgebaseDocumentsOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeKnowledgebaseDocuments(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: KnowledgeDocumentReq,
  options?: postKnowledgeKnowledgebaseDocumentsOptions
): Promise<KnowledgeDocumentResponse>;

export interface postKnowledgeKnowledgebaseDocumentsAnswersOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeKnowledgebaseDocumentsAnswers(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: KnowledgeDocumentsAnswerFilter,
  options?: postKnowledgeKnowledgebaseDocumentsAnswersOptions
): Promise<KnowledgeAnswerDocumentsResponse>;

export interface postKnowledgeKnowledgebaseDocumentsBulkRemoveOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeKnowledgebaseDocumentsBulkRemove(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: KnowledgeDocumentBulkRemoveRequest,
  options?: postKnowledgeKnowledgebaseDocumentsBulkRemoveOptions
): Promise<BulkResponse>;

export interface postKnowledgeKnowledgebaseDocumentsBulkUpdateOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeKnowledgebaseDocumentsBulkUpdate(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: KnowledgeDocumentBulkUpdateRequest,
  options?: postKnowledgeKnowledgebaseDocumentsBulkUpdateOptions
): Promise<BulkResponse>;

export interface postKnowledgeKnowledgebaseDocumentsPresentationsOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeKnowledgebaseDocumentsPresentations(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: KnowledgeDocumentPresentation,
  options?: postKnowledgeKnowledgebaseDocumentsPresentationsOptions
): Promise<void>;

export interface postKnowledgeKnowledgebaseDocumentsQueryOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function postKnowledgeKnowledgebaseDocumentsQuery(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: KnowledgeDocumentQuery,
  options?: postKnowledgeKnowledgebaseDocumentsQueryOptions
): Promise<KnowledgeDocumentQueryResponse>;

export interface postKnowledgeKnowledgebaseDocumentsSearchOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function postKnowledgeKnowledgebaseDocumentsSearch(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: KnowledgeDocumentSearchRequest,
  options?: postKnowledgeKnowledgebaseDocumentsSearchOptions
): Promise<KnowledgeDocumentSearch>;

export interface postKnowledgeKnowledgebaseDocumentsSearchSuggestionsOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeKnowledgebaseDocumentsSearchSuggestions(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: KnowledgeDocumentSuggestionRequest,
  options?: postKnowledgeKnowledgebaseDocumentsSearchSuggestionsOptions
): Promise<KnowledgeDocumentSuggestion>;

export interface postKnowledgeKnowledgebaseDocumentsVersionsBulkAddOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeKnowledgebaseDocumentsVersionsBulkAdd(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: KnowledgeDocumentBulkVersionAddRequest,
  options?: postKnowledgeKnowledgebaseDocumentsVersionsBulkAddOptions
): Promise<BulkResponse>;

export interface postKnowledgeKnowledgebaseExportJobsOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeKnowledgebaseExportJobs(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: KnowledgeExportJobRequest,
  options?: postKnowledgeKnowledgebaseExportJobsOptions
): Promise<KnowledgeExportJobResponse>;

export interface postKnowledgeKnowledgebaseImportJobsOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeKnowledgebaseImportJobs(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: KnowledgeImportJobRequest,
  options?: postKnowledgeKnowledgebaseImportJobsOptions
): Promise<KnowledgeImportJobResponse>;

export interface postKnowledgeKnowledgebaseLabelsOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeKnowledgebaseLabels(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: LabelCreateRequest,
  options?: postKnowledgeKnowledgebaseLabelsOptions
): Promise<LabelResponse>;

export interface postKnowledgeKnowledgebaseParseJobImportOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeKnowledgebaseParseJobImport(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  parseJobId: string,
  body: KnowledgeParseJobRequestImport,
  options?: postKnowledgeKnowledgebaseParseJobImportOptions
): Promise<void>;

export interface postKnowledgeKnowledgebaseParseJobsOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeKnowledgebaseParseJobs(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: KnowledgeParseJobRequest,
  options?: postKnowledgeKnowledgebaseParseJobsOptions
): Promise<KnowledgeParseJobResponse>;

export interface postKnowledgeKnowledgebaseSourcesSalesforceOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeKnowledgebaseSourcesSalesforce(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: SalesforceSourceRequest,
  options?: postKnowledgeKnowledgebaseSourcesSalesforceOptions
): Promise<KnowledgeSyncJobResponse>;

export interface postKnowledgeKnowledgebaseSourcesSalesforceSourceIdSyncOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeKnowledgebaseSourcesSalesforceSourceIdSync(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  sourceId: string,
  body: KnowledgeSyncRequest,
  options?: postKnowledgeKnowledgebaseSourcesSalesforceSourceIdSyncOptions
): Promise<SourceSyncResponse>;

export interface postKnowledgeKnowledgebaseSourcesServicenowOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeKnowledgebaseSourcesServicenow(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: ServiceNowSourceRequest,
  options?: postKnowledgeKnowledgebaseSourcesServicenowOptions
): Promise<KnowledgeSyncJobResponse>;

export interface postKnowledgeKnowledgebaseSourcesServicenowSourceIdSyncOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeKnowledgebaseSourcesServicenowSourceIdSync(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  sourceId: string,
  body: KnowledgeSyncRequest,
  options?: postKnowledgeKnowledgebaseSourcesServicenowSourceIdSyncOptions
): Promise<SourceSyncResponse>;

export interface postKnowledgeKnowledgebaseSynchronizeJobsOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeKnowledgebaseSynchronizeJobs(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: KnowledgeSyncJobRequest,
  options?: postKnowledgeKnowledgebaseSynchronizeJobsOptions
): Promise<KnowledgeSyncJobResponse>;

export interface postKnowledgeKnowledgebaseUploadsUrlsJobsOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeKnowledgebaseUploadsUrlsJobs(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: CreateUploadSourceUrlJobRequest,
  options?: postKnowledgeKnowledgebaseUploadsUrlsJobsOptions
): Promise<CreateUploadSourceUrlJobResponse>;

export interface postKnowledgeKnowledgebasesOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeKnowledgebases(
  client: GenesysPKCEClient,
  body: KnowledgeBaseCreateRequest,
  options?: postKnowledgeKnowledgebasesOptions
): Promise<KnowledgeBase>;

export interface postKnowledgeSearchOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeSearch(
  client: GenesysPKCEClient,
  body: KnowledgeSourcesSearchRequest,
  options?: postKnowledgeSearchOptions
): Promise<KnowledgeSourcesSearchResponse>;

export interface postKnowledgeSearchPreviewOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeSearchPreview(
  client: GenesysPKCEClient,
  body: KnowledgeSearchPreviewRequest,
  options?: postKnowledgeSearchPreviewOptions
): Promise<KnowledgeSearchPreviewResponse>;

export interface postKnowledgeSettingsOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeSettings(
  client: GenesysPKCEClient,
  body: KnowledgeSettingsRequest,
  options?: postKnowledgeSettingsOptions
): Promise<KnowledgeSettingsResponse>;

export interface postKnowledgeSourceSynchronizationDeletionsOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeSourceSynchronizationDeletions(
  client: GenesysPKCEClient,
  sourceId: string,
  synchronizationId: string,
  body: V3SynchronizationFileDeletionRequest,
  options?: postKnowledgeSourceSynchronizationDeletionsOptions
): Promise<V3SynchronizationDeletion>;

export interface postKnowledgeSourceSynchronizationUploadsOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeSourceSynchronizationUploads(
  client: GenesysPKCEClient,
  sourceId: string,
  synchronizationId: string,
  body: V3SynchronizationUploadUrlRequest,
  options?: postKnowledgeSourceSynchronizationUploadsOptions
): Promise<V3SynchronizationUploadUrlResponse>;

export interface postKnowledgeSourceSynchronizationsOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeSourceSynchronizations(
  client: GenesysPKCEClient,
  sourceId: string,
  body: V3StartManualSyncRequest,
  options?: postKnowledgeSourceSynchronizationsOptions
): Promise<V3Synchronization>;

export interface postKnowledgeSourcesOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeSources(
  client: GenesysPKCEClient,
  body: V3SourceCreateRequest,
  options?: postKnowledgeSourcesOptions
): Promise<V3SourceDetailedResponse>;

export interface postKnowledgeSourcesFilesCountsOptions {
  signal?: AbortSignal;
}
export declare function postKnowledgeSourcesFilesCounts(
  client: GenesysPKCEClient,
  body: V3SourceFileCountsRequest,
  options?: postKnowledgeSourcesFilesCountsOptions
): Promise<V3SourceFileCountsResponse>;

export interface putKnowledgeKnowledgebaseSourcesSalesforceSourceIdOptions {
  signal?: AbortSignal;
}
export declare function putKnowledgeKnowledgebaseSourcesSalesforceSourceId(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  sourceId: string,
  body: SalesforceSourceRequest,
  options?: putKnowledgeKnowledgebaseSourcesSalesforceSourceIdOptions
): Promise<SalesforceSourceResponse>;

export interface putKnowledgeKnowledgebaseSourcesServicenowSourceIdOptions {
  signal?: AbortSignal;
}
export declare function putKnowledgeKnowledgebaseSourcesServicenowSourceId(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  sourceId: string,
  body: ServiceNowSourceRequest,
  options?: putKnowledgeKnowledgebaseSourcesServicenowSourceIdOptions
): Promise<ServiceNowSourceResponse>;

export interface putKnowledgeSourceOptions {
  signal?: AbortSignal;
}
export declare function putKnowledgeSource(
  client: GenesysPKCEClient,
  sourceId: string,
  body: V3SourceUpdateRequest,
  options?: putKnowledgeSourceOptions
): Promise<V3SourceDetailedResponse>;

