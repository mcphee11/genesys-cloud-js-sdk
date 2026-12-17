import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AnswerGenerationDocument {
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
   * The document title.
   */
  title?: string;
}

export interface AuthenticationProperties {
  sharepoint?: SharepointAuthenticationProperties;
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

export interface BulkResponse {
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

export interface CategoryCreateRequest {
  /**
   * The description for the category.
   */
  description?: string;
  /**
   * The external id associated with the category.
   */
  externalId?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The name of the category.
   */
  name: string;
  parentCategoryId?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface CategoryReference {
  /**
   * The globally unique identifier for the category.
   */
  id: string;
  /**
   * Category name.
   */
  name?: string;
  /**
   * The reference to category to which this category belongs to.
   */
  parentCategory?: CategoryReference;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface CategoryResponse {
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
   * Number of documents assigned to this category.
   */
  documentCount?: number;
  externalId?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The reference to knowledge base to which the category belongs to.
   */
  knowledgeBase?: KnowledgeBaseReference;
  /**
   * The name of the category.
   */
  name: string;
  /**
   * The reference to category to which this category belongs to.
   */
  parentCategory?: CategoryReference;
  /**
   * The URI for this object
   * @readonly
   */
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
  /**
   * The external id associated with the category.
   */
  externalId?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The name of the category.
   */
  name?: string;
  /**
   * The category to which this category belongs.
   */
  parentCategoryId?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface ChunkSearchRegisterRequest {
  /**
   * Mark the chunks search as answered/unanswered
   */
  answered: boolean;
  /**
   * The search results selected as answers
   */
  selectedAnswers?: SelectedAnswer[];
  /**
   * The unique identifier of this session
   */
  sessionId?: string;
}

export interface ConnectionCreateRequest {
  /**
   * Integration ID of the Connection
   */
  integrationId: string;
  /**
   * The name of the Connection
   */
  name?: string;
  /**
   * Redirect Url for the Oauth flow
   */
  redirectUrl: string;
}

export interface ConnectionCreateResponse {
  /**
   * Authentication properties which can be used to initiate authentication of a user.
   */
  authenticationProperties?: AuthenticationProperties;
  /**
   * Reference of the creator.
   */
  createdBy?: UserReference;
  /**
   * Date of the creation of connection. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Date of the last modification made to the connection. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The reference to the integration associated with the connection.
   */
  integration?: KnowledgeIntegrationReference;
  /**
   * Reference of the user whom modified the connection.
   */
  modifiedBy?: UserReference;
  /**
   * The name of the connection.
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Current status of the connection.
   * Allowed values: Created, Connected, Expired, Failed
   */
  status?: "Created" | "Connected" | "Expired" | "Failed";
  /**
   * Type of the connection.
   * Allowed values: Sharepoint
   */
  type?: "Sharepoint";
}

export interface ConnectionListing {
  entities?: ConnectionResponse[];
}

export interface ConnectionOption {
  /**
   * The id of the connection option.
   */
  id?: string;
  /**
   * The name of the connection option.
   */
  name?: string;
}

export interface ConnectionOptionListing {
  entities?: ConnectionOption[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface ConnectionResponse {
  /**
   * Authentication properties which can be used to initiate authentication of a user.
   */
  authenticationProperties?: AuthenticationProperties;
  /**
   * Reference of the creator.
   */
  createdBy?: UserReference;
  /**
   * Date of the creation of connection. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Expiry date of the authentication credentials. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateExpiry?: string;
  /**
   * Date of the last modification made to the connection. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * Optional error message of the connection.
   */
  error?: ErrorBody;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The reference to the integration associated with the connection.
   */
  integration?: KnowledgeIntegrationReference;
  /**
   * Reference of the user whom modified the connection.
   */
  modifiedBy?: UserReference;
  /**
   * The name of the connection.
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Current status of the connection.
   * Allowed values: Created, Connected, Expired, Failed
   */
  status?: "Created" | "Connected" | "Expired" | "Failed";
  /**
   * Type of the connection.
   * Allowed values: Sharepoint
   */
  type?: "Sharepoint";
}

export interface ConnectionUpdateRequest {
  /**
   * Unique code that allows to be connected
   */
  code: string;
  /**
   * Name of the received error
   */
  error?: string;
  /**
   * Detailed description of the error
   */
  errorDescription?: string;
}

export interface CreateUploadSourceUrlJobRequest {
  /**
   * The URL of the content to upload.
   */
  uploadUrl: string;
}

export interface CreateUploadSourceUrlJobResponse {
  /**
   * Id of the upload from URL job.
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface Detail {
  entityId?: string;
  entityName?: string;
  errorCode?: string;
  fieldName?: string;
}

export interface DocumentBody {
  /**
   * The list of building blocks for the document body.
   */
  blocks: DocumentBodyBlock[];
}

export interface DocumentBodyBlock {
  /**
   * Image. It must contain a value if the type of the block is Image.
   */
  image?: DocumentBodyImage;
  /**
   * List. It must contain a value if the type of the block is UnorderedList or OrderedList.
   */
  list?: DocumentBodyList;
  /**
   * Paragraph. It must contain a value if the type of the block is Paragraph.
   */
  paragraph?: DocumentBodyParagraph;
  /**
   * Table. It must contain a value if type of the block is Table.
   */
  table?: DocumentBodyTable;
  /**
   * The type of the block for the body. This determines which body block object (paragraph, list, video, image or table) would have a value.
   * Allowed values: Paragraph, Image, Video, OrderedList, UnorderedList, Table
   */
  type: "Paragraph" | "Image" | "Video" | "OrderedList" | "UnorderedList" | "Table";
  /**
   * Video. It must contain a value if the type of the block is Video.
   */
  video?: DocumentBodyVideo;
}

export interface DocumentBodyBlockWithHighlight {
  /**
   * Image. It must contain a value if the type of the block is Image.
   */
  image?: DocumentBodyImage;
  /**
   * List. It must contain a value if the type of the block is UnorderedList or OrderedList.
   */
  list?: DocumentBodyListWithHighlight;
  /**
   * Paragraph. It must contain a value if the type of the block is Paragraph.
   */
  paragraph?: DocumentBodyParagraphWithHighlight;
  /**
   * Table. It must contain a value if type of the block is Table.
   */
  table?: DocumentBodyTableWithHighlight;
  /**
   * The type of the block for the body. This determines which body block object (paragraph, list, video, image or table) would have a value.
   * Allowed values: Paragraph, Image, Video, OrderedList, UnorderedList, Table
   */
  type: "Paragraph" | "Image" | "Video" | "OrderedList" | "UnorderedList" | "Table";
  /**
   * Video. It must contain a value if the type of the block is Video.
   */
  video?: DocumentBodyVideo;
}

export interface DocumentBodyImage {
  /**
   * The URL of the page OR an email OR the reference to the knowledge article that the hyperlink goes to. Possible URL value types are https://<url link> | mailto:<email> | grn:knowledge:::documentVariation/<knowledgeBaseId>/<documentId>/<variationId> | grn:knowledge:::document/<knowledgeBaseId>/<documentId> | grn:knowledge:::category/<knowledgeBaseId>/<categoryId> | grn:knowledge:::label/<knowledgeBaseId>/<labelId>
   */
  hyperlink?: string;
  /**
   * The properties for the image.
   */
  properties?: DocumentBodyImageProperties;
  /**
   * The URL for the image.
   */
  url: string;
}

export interface DocumentBodyImageProperties {
  /**
   * The align property for the image.
   * Allowed values: Center, Left, Right, Justify
   */
  align?: "Center" | "Left" | "Right" | "Justify";
  /**
   * Alternate text for the image for accessibility and when the image can't be loaded.
   */
  altText?: string;
  /**
   * The background color property for the image. The valid values in hex color code representation. For example black color - #000000
   */
  backgroundColor?: string;
  /**
   * The indentation property for the image. The valid values in 'em'.
   */
  indentation?: number;
  /**
   * The width of the image converted to em unit.
   */
  width?: number;
  /**
   * The width of the image in the specified unit.
   */
  widthWithUnit?: DocumentElementLength;
}

export interface DocumentBodyList {
  /**
   * The list of items for an OrderedList or an UnorderedList.
   */
  blocks: DocumentBodyListBlock[];
  /**
   * Properties for the UnorderedList or OrderedList.
   */
  properties?: DocumentBodyListBlockProperties;
}

export interface DocumentBodyListBlock {
  /**
   * The list of items for an OrderedList or an UnorderedList.
   */
  blocks: DocumentListContentBlock[];
  /**
   * The properties for the list block.
   */
  properties?: DocumentBodyListItemProperties;
  /**
   * The type of the list block.
   * Allowed values: ListItem
   */
  type: "ListItem";
}

export interface DocumentBodyListBlockProperties {
  /**
   * The type of icon for the ordered list.
   * Allowed values: Number, LowerAlpha, LowerGreek, LowerRoman, UpperAlpha, UpperRoman, None
   */
  orderedType?: "Number" | "LowerAlpha" | "LowerGreek" | "LowerRoman" | "UpperAlpha" | "UpperRoman" | "None";
  /**
   * The type of icon for the unordered list.
   * Allowed values: Normal, Square, Circle, None
   */
  unorderedType?: "Normal" | "Square" | "Circle" | "None";
}

export interface DocumentBodyListBlockWithHighlight {
  /**
   * The list of items for an OrderedList or an UnorderedList.
   */
  blocks: DocumentListContentBlockWithHighlight[];
  /**
   * The properties for the list block.
   */
  properties?: DocumentBodyListItemProperties;
  /**
   * The type of the list block.
   * Allowed values: ListItem
   */
  type: "ListItem";
}

export interface DocumentBodyListItemProperties {
  /**
   * The align type for the list item.
   * Allowed values: Center, Left, Right, Justify
   */
  align?: "Center" | "Left" | "Right" | "Justify";
  /**
   * The background color for the list item. The valid values in hex color code representation. For example black color - #000000
   */
  backgroundColor?: string;
  /**
   * The font size for the list item. The valid values in 'em'.
   * Allowed values: XxSmall, XSmall, Small, Medium, Large, XLarge, XxLarge, XxxLarge
   */
  fontSize?: "XxSmall" | "XSmall" | "Small" | "Medium" | "Large" | "XLarge" | "XxLarge" | "XxxLarge";
  /**
   * The font type for the list item.
   * Allowed values: Paragraph, Heading1, Heading2, Heading3, Heading4, Heading5, Heading6, Preformatted
   */
  fontType?: "Paragraph" | "Heading1" | "Heading2" | "Heading3" | "Heading4" | "Heading5" | "Heading6" | "Preformatted";
  /**
   * The indentation property for the list item. The valid values in 'em'.
   */
  indentation?: number;
  /**
   * The type of icon for the ordered list.
   * Allowed values: Number, LowerAlpha, LowerGreek, LowerRoman, UpperAlpha, UpperRoman, None
   */
  orderedType?: "Number" | "LowerAlpha" | "LowerGreek" | "LowerRoman" | "UpperAlpha" | "UpperRoman" | "None";
  /**
   * The text color for the list item. The valid values in hex color code representation. For example black color - #000000
   */
  textColor?: string;
  /**
   * The type of icon for the unordered list.
   * Allowed values: Normal, Square, Circle, None
   */
  unorderedType?: "Normal" | "Square" | "Circle" | "None";
}

export interface DocumentBodyListWithHighlight {
  /**
   * The list of items for an OrderedList or an UnorderedList.
   */
  blocks: DocumentBodyListBlockWithHighlight[];
  /**
   * Properties for the UnorderedList or OrderedList.
   */
  properties?: DocumentBodyListBlockProperties;
}

export interface DocumentBodyParagraph {
  /**
   * The list of blocks for the paragraph.
   */
  blocks: DocumentContentBlock[];
  /**
   * The properties for the paragraph.
   */
  properties?: DocumentBodyParagraphProperties;
}

export interface DocumentBodyParagraphProperties {
  /**
   * The align type for the paragraph.
   * Allowed values: Center, Left, Right, Justify
   */
  align?: "Center" | "Left" | "Right" | "Justify";
  /**
   * The background color for the paragraph. The valid values in hex color code representation. For example black color - #000000
   */
  backgroundColor?: string;
  /**
   * The font size for the paragraph. The valid values in 'em'.
   * Allowed values: XxSmall, XSmall, Small, Medium, Large, XLarge, XxLarge, XxxLarge
   */
  fontSize?: "XxSmall" | "XSmall" | "Small" | "Medium" | "Large" | "XLarge" | "XxLarge" | "XxxLarge";
  /**
   * The font type for the paragraph.
   * Allowed values: Paragraph, Heading1, Heading2, Heading3, Heading4, Heading5, Heading6, Preformatted
   */
  fontType?: "Paragraph" | "Heading1" | "Heading2" | "Heading3" | "Heading4" | "Heading5" | "Heading6" | "Preformatted";
  /**
   * The indentation color for the paragraph. The valid values in 'em'.
   */
  indentation?: number;
  /**
   * The text color for the paragraph. The valid values in hex color code representation. For example black color - #000000
   */
  textColor?: string;
}

export interface DocumentBodyParagraphWithHighlight {
  /**
   * The list of blocks for the paragraph.
   */
  blocks: DocumentContentBlockWithHighlight[];
  /**
   * The properties for the paragraph.
   */
  properties?: DocumentBodyParagraphProperties;
}

export interface DocumentBodyTable {
  /**
   * The properties for the table.
   */
  properties?: DocumentBodyTableProperties;
  /**
   * The list of rows for the table.
   */
  rows: DocumentBodyTableRowBlock[];
}

export interface DocumentBodyTableCaptionBlock {
  /**
   * The list of building blocks for the caption property.
   */
  blocks: DocumentBodyTableCaptionItem[];
}

export interface DocumentBodyTableCaptionItem {
  /**
   * Image. It must contain a value if the type of the block is Image.
   */
  image?: DocumentBodyImage;
  /**
   * List. It must contain a value if the type of the block is UnorderedList or OrderedList.
   */
  list?: DocumentBodyList;
  /**
   * Paragraph. It must contain a value if the type of the block is Paragraph.
   */
  paragraph?: DocumentBodyParagraph;
  /**
   * Text. It must contain a value if the type of the block is Text.
   */
  text?: DocumentText;
  /**
   * The type of the caption item.
   * Allowed values: Text, Paragraph, Image, Video, OrderedList, UnorderedList
   */
  type: "Text" | "Paragraph" | "Image" | "Video" | "OrderedList" | "UnorderedList";
  /**
   * Video. It must contain a value if the type of the block is Video.
   */
  video?: DocumentBodyVideo;
}

export interface DocumentBodyTableCellBlock {
  /**
   * The list of content blocks for the table.
   */
  blocks: DocumentTableContentBlock[];
  /**
   * The properties for the table cell.
   */
  properties?: DocumentBodyTableCellBlockProperties;
}

export interface DocumentBodyTableCellBlockProperties {
  /**
   * The background color for the table cell. For example black color - #000000
   */
  backgroundColor?: string;
  /**
   * The border color for the table cell. For example black color - #000000
   */
  borderColor?: string;
  /**
   * The border style for the table cell.
   * Allowed values: Solid, Dotted, Dashed, Double, Groove, Ridge, Inset, Outset, Hidden, None
   */
  borderStyle?: "Solid" | "Dotted" | "Dashed" | "Double" | "Groove" | "Ridge" | "Inset" | "Outset" | "Hidden" | "None";
  /**
   * The border width for the table cell. The valid values in 'em'
   */
  borderWidth?: number;
  /**
   * The type of the table cell.
   * Allowed values: Cell, HeaderCell
   */
  cellType?: "Cell" | "HeaderCell";
  /**
   * The colSpan for the table cell.
   */
  colSpan?: number;
  /**
   * The height for the table cell.
   */
  height?: number;
  /**
   * The horizontal alignment for the table cell.
   * Allowed values: Center, Left, Right
   */
  horizontalAlign?: "Center" | "Left" | "Right";
  /**
   * The rowSpan for the table cell.
   */
  rowSpan?: number;
  /**
   * The scope for the table cell.
   * Allowed values: Row, Column, RowGroup, ColumnGroup, None
   */
  scope?: "Row" | "Column" | "RowGroup" | "ColumnGroup" | "None";
  /**
   * The vertical alignment for the table cell.
   * Allowed values: Top, Middle, Bottom
   */
  verticalAlign?: "Top" | "Middle" | "Bottom";
  /**
   * The width of the table cell converted to em unit.
   */
  width?: number;
  /**
   * The width of the table cell in the specified unit.
   */
  widthWithUnit?: DocumentElementLength;
}

export interface DocumentBodyTableCellBlockWithHighlight {
  /**
   * The list of content blocks for the table.
   */
  blocks: DocumentTableContentBlockWithHighlight[];
  /**
   * The properties for the table cell.
   */
  properties?: DocumentBodyTableCellBlockProperties;
}

export interface DocumentBodyTableProperties {
  /**
   * The alignment for the table.
   * Allowed values: Center, Left, Right
   */
  alignment?: "Center" | "Left" | "Right";
  /**
   * The background color for the table. The valid values in hex color code representation. For example black color - #000000
   */
  backgroundColor?: string;
  /**
   * The border color for the table. The valid values in hex color code representation. For example black color - #000000
   */
  borderColor?: string;
  /**
   * The border style for the table.
   * Allowed values: Solid, Dotted, Dashed, Double, Groove, Ridge, Inset, Outset, Hidden, None
   */
  borderStyle?: "Solid" | "Dotted" | "Dashed" | "Double" | "Groove" | "Ridge" | "Inset" | "Outset" | "Hidden" | "None";
  /**
   * The border width for the table. The valid values in 'em'
   */
  borderWidth?: number;
  /**
   * The caption for the table. The valid values in hex color code representation. For example black color - #000000
   */
  caption?: DocumentBodyTableCaptionBlock;
  /**
   * The cell padding for the table. The valid values in 'em'.
   */
  cellPadding?: number;
  /**
   * The cell spacing for the table. The valid values in 'em'.
   */
  cellSpacing?: number;
  /**
   * The height for the table.
   */
  height?: number;
  /**
   * The width of the table converted to em unit.
   */
  width?: number;
  /**
   * The width of the table in the specified unit.
   */
  widthWithUnit?: DocumentElementLength;
}

export interface DocumentBodyTableRowBlock {
  /**
   * The list of cells for the table.
   */
  cells: DocumentBodyTableCellBlock[];
  /**
   * The properties for the table rows.
   */
  properties?: DocumentBodyTableRowBlockProperties;
}

export interface DocumentBodyTableRowBlockProperties {
  /**
   * The alignment for the table row.
   * Allowed values: Center, Left, Right
   */
  alignment?: "Center" | "Left" | "Right";
  /**
   * The background color for the table row. For example black color - #000000
   */
  backgroundColor?: string;
  /**
   * The border color for the table row. For example black color - #000000
   */
  borderColor?: string;
  /**
   * The border style for the table row.
   * Allowed values: Solid, Dotted, Dashed, Double, Groove, Ridge, Inset, Outset, Hidden, None
   */
  borderStyle?: "Solid" | "Dotted" | "Dashed" | "Double" | "Groove" | "Ridge" | "Inset" | "Outset" | "Hidden" | "None";
  /**
   * The height for the table row.
   */
  height?: number;
  /**
   * The type of the table row.
   * Allowed values: Header, Footer, Body
   */
  rowType?: "Header" | "Footer" | "Body";
}

export interface DocumentBodyTableRowBlockWithHighlight {
  /**
   * The list of cells for the table.
   */
  cells: DocumentBodyTableCellBlockWithHighlight[];
  /**
   * The properties for the table rows.
   */
  properties?: DocumentBodyTableRowBlockProperties;
}

export interface DocumentBodyTableWithHighlight {
  /**
   * The properties for the table.
   */
  properties?: DocumentBodyTableProperties;
  /**
   * The list of rows for the table.
   */
  rows: DocumentBodyTableRowBlockWithHighlight[];
}

export interface DocumentBodyVideo {
  /**
   * The properties for the video.
   */
  properties?: DocumentBodyVideoProperties;
  /**
   * The URL for the video.
   */
  url: string;
}

export interface DocumentBodyVideoProperties {
  /**
   * The align type for the video.
   * Allowed values: Center, Left, Right, Justify
   */
  align?: "Center" | "Left" | "Right" | "Justify";
  /**
   * The background color for the video. The valid values in hex color code representation. For example black color - #000000
   */
  backgroundColor?: string;
  /**
   * The height of the video in the specified unit.
   */
  height?: DocumentElementLength;
  /**
   * The indentation for the video. The valid values in 'em'.
   */
  indentation?: number;
  /**
   * The width of the video in the specified unit.
   */
  width?: DocumentElementLength;
}

export interface DocumentBodyWithHighlight {
  /**
   * The list of building blocks for the document body.
   */
  blocks: DocumentBodyBlockWithHighlight[];
}

export interface DocumentChunkBlock {
  /**
   * The confidence associated with a chunk with respect to a search query.
   */
  confidence?: number;
  /**
   * Reference to document associated with a chunk
   */
  document?: DocumentChunkReference;
  /**
   * The globally unique identifier for the chunk.
   */
  id: string;
  /**
   * The chunk text associated with the variation.
   */
  text: string;
}

export interface DocumentChunkReference {
  /**
   * The globally unique identifier for the document.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The title of the document.
   */
  title?: string;
}

export interface DocumentContentBlock {
  /**
   * Image. It must contain a value if the type of the block is Image.
   */
  image?: DocumentBodyImage;
  /**
   * Text. It must contain a value if the type of the block is Text.
   */
  text?: DocumentText;
  /**
   * The type of the paragraph block.
   * Allowed values: Text, Image, Video
   */
  type: "Text" | "Image" | "Video";
  /**
   * Video. It must contain a value if the type of the block is Video.
   */
  video?: DocumentBodyVideo;
}

export interface DocumentContentBlockWithHighlight {
  /**
   * The block highlight data.
   */
  answerHighlight?: DocumentContentHighlightIndex;
  /**
   * Image. It must contain a value if the type of the block is Image.
   */
  image?: DocumentBodyImage;
  /**
   * Text. It must contain a value if the type of the block is Text.
   */
  text?: DocumentText;
  /**
   * The type of the paragraph block.
   * Allowed values: Text, Image, Video
   */
  type: "Text" | "Image" | "Video";
  /**
   * Video. It must contain a value if the type of the block is Video.
   */
  video?: DocumentBodyVideo;
}

export interface DocumentContentHighlightIndex {
  /**
   * Highlight text end index.
   */
  endIndex?: number;
  /**
   * Highlight text start index.
   */
  startIndex?: number;
}

export interface DocumentElementLength {
  /**
   * The unit of length.
   * Allowed values: Em, Percentage, Px
   */
  unit: "Em" | "Percentage" | "Px";
  /**
   * The length value of the element in the selected unit.
   */
  value: number;
}

export interface DocumentListContentBlock {
  /**
   * Image. It must contain a value if the type of the block is Image.
   */
  image?: DocumentBodyImage;
  /**
   * List. It must contain a value if the type of the block is UnorderedList or OrderedList.
   */
  list?: DocumentBodyList;
  /**
   * Text. It must contain a value if the type of the block is Text.
   */
  text?: DocumentText;
  /**
   * The type of the list block.
   * Allowed values: Text, Image, OrderedList, UnorderedList, Video
   */
  type: "Text" | "Image" | "OrderedList" | "UnorderedList" | "Video";
  /**
   * Video. It must contain a value if the type of the block is Video.
   */
  video?: DocumentBodyVideo;
}

export interface DocumentListContentBlockWithHighlight {
  /**
   * The block highlight data.
   */
  answerHighlight?: DocumentContentHighlightIndex;
  /**
   * Image. It must contain a value if the type of the block is Image.
   */
  image?: DocumentBodyImage;
  /**
   * List. It must contain a value if the type of the block is UnorderedList or OrderedList.
   */
  list?: DocumentBodyListWithHighlight;
  /**
   * Text. It must contain a value if the type of the block is Text.
   */
  text?: DocumentText;
  /**
   * The type of the list block.
   * Allowed values: Text, Image, OrderedList, UnorderedList, Video
   */
  type: "Text" | "Image" | "OrderedList" | "UnorderedList" | "Video";
  /**
   * Video. It must contain a value if the type of the block is Video.
   */
  video?: DocumentBodyVideo;
}

export interface DocumentQuery {
  /**
   * Documents filter clauses/criteria. Limit of 20 clauses.
   */
  clauses: DocumentQueryClause[];
  /**
   * Specifies how the filter clauses will be applied together.
   * Allowed values: Or, And
   */
  operator: "Or" | "And";
}

export interface DocumentQueryClause {
  /**
   * Specifies how the predicates will be applied together.
   * Allowed values: Or, And
   */
  operator: "Or" | "And";
  /**
   * To apply multiple conditions. Limit of 10 predicates across all clauses.
   */
  predicates: DocumentQueryPredicate[];
}

export interface DocumentQueryInterval {
  /**
   * Specifies the date field to be used for date and time range.
   * Allowed values: dateCreated, dateModified, datePublished
   */
  field?: "dateCreated" | "dateModified" | "datePublished";
  /**
   * Specifies the date and time range for filtering the documents. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  value?: string;
}

export interface DocumentQueryPredicate {
  /**
   * Specifies the document fields to be matched against.
   */
  fields: string[];
  /**
   * Specifies the matching criteria between the fields and values.
   * Allowed values: Equals, NotEquals, Contains, MatchAll, MatchAny
   */
  type: "Equals" | "NotEquals" | "Contains" | "MatchAll" | "MatchAny";
  /**
   * Specifies the values of the fields to be matched against.
   */
  values: string[];
}

export interface DocumentTableContentBlock {
  /**
   * Image. It must contain a value if the type of the block is Image.
   */
  image?: DocumentBodyImage;
  /**
   * List. It must contain a value if the type of the block is UnorderedList or OrderedList.
   */
  list?: DocumentBodyList;
  /**
   * Paragraph. It must contain a value if the type of the block is Paragraph.
   */
  paragraph?: DocumentBodyParagraph;
  /**
   * Table. It must contain a value if the type of the block is Table.
   */
  table?: DocumentBodyTable;
  /**
   * Text. It must contain a value if the type of the block is Text.
   */
  text?: DocumentText;
  /**
   * The type of the block for the table cell. This determines which body block object (paragraph, list, video, image or table) would have a value.
   * Allowed values: Paragraph, Text, Image, Video, OrderedList, UnorderedList, Table
   */
  type: "Paragraph" | "Text" | "Image" | "Video" | "OrderedList" | "UnorderedList" | "Table";
  /**
   * Video. It must contain a value if the type of the block is Video.
   */
  video?: DocumentBodyVideo;
}

export interface DocumentTableContentBlockWithHighlight {
  /**
   * The block highlight data.
   */
  answerHighlight?: DocumentContentHighlightIndex;
  /**
   * Image. It must contain a value if the type of the block is Image.
   */
  image?: DocumentBodyImage;
  /**
   * List. It must contain a value if the type of the block is UnorderedList or OrderedList.
   */
  list?: DocumentBodyListWithHighlight;
  /**
   * Paragraph. It must contain a value if the type of the block is Paragraph.
   */
  paragraph?: DocumentBodyParagraphWithHighlight;
  /**
   * Table. It must contain a value if the type of the block is Table.
   */
  table?: DocumentBodyTableWithHighlight;
  /**
   * Text. It must contain a value if the type of the block is Text.
   */
  text?: DocumentText;
  /**
   * The type of the block for the table cell. This determines which body block object (paragraph, list, video, image or table) would have a value.
   * Allowed values: Paragraph, Text, Image, Video, OrderedList, UnorderedList, Table
   */
  type: "Paragraph" | "Text" | "Image" | "Video" | "OrderedList" | "UnorderedList" | "Table";
  /**
   * Video. It must contain a value if the type of the block is Video.
   */
  video?: DocumentBodyVideo;
}

export interface DocumentText {
  /**
   * The URL of the page OR an email OR the reference to the knowledge article that the hyperlink goes to. Possible URL value types are https://<url link> | mailto:<email> | grn:knowledge:::documentVariation/<knowledgeBaseId>/<documentId>/<variationId> | grn:knowledge:::document/<knowledgeBaseId>/<documentId> | grn:knowledge:::category/<knowledgeBaseId>/<categoryId> | grn:knowledge:::label/<knowledgeBaseId>/<labelId>
   */
  hyperlink?: string;
  /**
   * The unique list of marks (whether it is bold and/or underlined etc.) for the text.
   */
  marks?: string[];
  /**
   * The properties for the text.
   */
  properties?: DocumentTextProperties;
  /**
   * Text.
   */
  text: string;
}

export interface DocumentTextProperties {
  /**
   * The background color for the text. The valid values in hex color code representation. For example black color - #000000
   */
  backgroundColor?: string;
  /**
   * The font size for the text. The valid values in 'em'.
   * Allowed values: XxSmall, XSmall, Small, Medium, Large, XLarge, XxLarge, XxxLarge
   */
  fontSize?: "XxSmall" | "XSmall" | "Small" | "Medium" | "Large" | "XLarge" | "XxLarge" | "XxxLarge";
  /**
   * The text color for the text. The valid values in hex color code representation. For example black color - #000000
   */
  textColor?: string;
}

export interface DocumentVariationAnswer {
  /**
   * The content for the variation.
   */
  body?: DocumentBodyWithHighlight;
  /**
   * The context values associated with the variation.
   */
  contexts: DocumentVariationContext[];
  /**
   * The creation date-time for the document variation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The last modification date-time for the document variation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The reference to document to which the variation is associated.
   * @readonly
   */
  document?: KnowledgeDocumentReference;
  /**
   * The version of the document.
   */
  documentVersion?: AddressableEntityRef;
  /**
   * The globally unique identifier for the variation.
   * @readonly
   */
  id?: string;
  /**
   * The name of the variation.
   */
  name?: string;
  /**
   * The priority of the variation.
   */
  priority?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface DocumentVariationContext {
  /**
   * The knowledge context associated with the variation.
   */
  context: KnowledgeContextReference;
  /**
   * The list of knowledge context values associated with the variation.
   */
  values: KnowledgeContextValueReference[];
}

export interface DocumentVariationQueryChunkBlock {
  /**
   * The globally unique identifier for the chunk.
   */
  id: string;
  /**
   * The chunk text associated with the variation.
   */
  text: string;
}

export interface DocumentVariationRequest {
  /**
   * The content for the variation.
   */
  body?: DocumentBody;
  /**
   * The context values associated with the variation.
   */
  contexts: DocumentVariationContext[];
  /**
   * The creation date-time for the document variation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The last modification date-time for the document variation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The reference to document to which the variation is associated.
   * @readonly
   */
  document?: KnowledgeDocumentReference;
  /**
   * The version of the document.
   */
  documentVersion?: AddressableEntityRef;
  /**
   * The globally unique identifier for the variation.
   * @readonly
   */
  id?: string;
  /**
   * The name of the variation.
   */
  name?: string;
  /**
   * The priority of the variation.
   */
  priority?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface DocumentVariationResponse {
  /**
   * The content for the variation.
   */
  body?: DocumentBody;
  /**
   * The context values associated with the variation.
   */
  contexts: DocumentVariationContext[];
  /**
   * The creation date-time for the document variation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The last modification date-time for the document variation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The reference to document to which the variation is associated.
   * @readonly
   */
  document?: KnowledgeDocumentReference;
  /**
   * The version of the document.
   */
  documentVersion?: AddressableEntityRef;
  /**
   * The globally unique identifier for the variation.
   * @readonly
   */
  id?: string;
  /**
   * The name of the variation.
   */
  name?: string;
  /**
   * The priority of the variation.
   */
  priority?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface DocumentVariationResponseListing {
  entities?: DocumentVariationResponse[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface DocumentVariationSearchChunkBlock {
  /**
   * The confidence associated with a chunk with respect to a search query.
   */
  confidence?: number;
  /**
   * The globally unique identifier for the chunk.
   */
  id: string;
  /**
   * The chunk text associated with the variation.
   */
  text: string;
}

export interface Entity {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
}

export interface EntityReference {
  /**
   * The globally unique identifier for the object.
   */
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
  /**
   * The name of the tag
   */
  name?: string;
}

export interface GetUploadSourceUrlJobStatusResponse {
  /**
   * Any error information, or null of the processing is not in failed state.
   */
  errorInformation?: ErrorBody;
  /**
   * Id of the upload from URL job.
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Status of the upload job
   * Allowed values: Created, InProgress, Completed, Failed
   */
  status?: "Created" | "InProgress" | "Completed" | "Failed";
  /**
   * Key that identifies the file in the storage including the file name
   */
  uploadKey?: string;
}

export interface GuestCategoryReference {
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

export interface GuestCategoryResponseListing {
  entities?: GuestResponseCategory[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
  sessionId?: string;
}

export interface GuestResponseCategory {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  description?: string;
  externalId?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * The reference to category to which this category belongs.
   * @readonly
   */
  parentCategory?: GuestCategoryReference;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface ImportStatusRequest {
  /**
   * New status for existing import operation
   */
  status: string;
}

export interface KnowledgeAnswerDocumentResponse {
  /**
   * The answer found inside a variationContent.
   */
  answer?: string;
  /**
   * The document id.
   */
  id?: string;
  /**
   * The document title.
   */
  title?: string;
  /**
   * The variation with the answer's highlight data.
   */
  variation?: DocumentVariationAnswer;
}

export interface KnowledgeAnswerDocumentsResponse {
  /**
   * The results with AI-generated answer if the answerMode request property contains "AnswerGeneration".
   */
  answerGeneration?: KnowledgeAnswerGenerationResponse;
  /**
   * The results with answers if the answerMode request property is not set or contains "AnswerHighlight". Empty array otherwise.
   */
  results?: KnowledgeAnswerDocumentResponse[];
}

export interface KnowledgeAnswerGenerationResponse {
  /**
   * The AI-generated answer.
   */
  answer?: string;
  /**
   * The documents used for answer generation.
   */
  documents?: AnswerGenerationDocument[];
}

export interface KnowledgeBase {
  /**
   * The count representing the number of documents of type Article in the KnowledgeBase
   * @readonly
   */
  articleCount?: number;
  /**
   * Flag that indicates the search on content is enabled for the knowledge base.
   */
  contentSearchEnabled?: boolean;
  /**
   * Core language for knowledge base in which initial content must be created, language codes [en-US, en-UK, en-AU, de-DE] are supported currently. However, the new DX knowledge will support all these language codes, along with 'early preview' language codes [ca-ES, tr-TR, sv-SE, fi-FI, nb-NO, da-DK, ja-JP, ar-AE, zh-CN, zh-TW, zh-HK, ko-KR, pl-PL, hi-IN, th-TH, hu-HU, vi-VN, uk-UA] which might have a lower accuracy.
   * Allowed values: en-US, en-UK, en-AU, en-CA, en-HK, en-IN, en-IE, en-NZ, en-PH, en-SG, en-ZA, de-DE, de-AT, de-CH, es-AR, es-CO, es-MX, es-US, es-ES, fr-FR, fr-BE, fr-CA, fr-CH, pt-BR, pt-PT, nl-NL, nl-BE, it-IT, ca-ES, tr-TR, sv-SE, fi-FI, nb-NO, da-DK, ja-JP, ar-AE, zh-CN, zh-TW, zh-HK, ko-KR, pl-PL, hi-IN, th-TH, hu-HU, vi-VN, uk-UA, cs-CZ, fil-PH, ms-MY, he-IL, el-GR, ar-SA
   */
  coreLanguage: string;
  /**
   * Knowledge base creation date-time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The date representing when the last document is modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateDocumentLastModified?: string;
  /**
   * Knowledge base last modification date-time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * Knowledge base description
   */
  description?: string;
  /**
   * The count representing the number of documents of type FAQ in the KnowledgeBase
   * @readonly
   */
  faqCount?: number;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * Flag that indicates the knowledge base is published
   * @readonly
   */
  published?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface KnowledgeBaseCreateRequest {
  /**
   * Flag that indicates the search on content is enabled for the knowledge base.
   */
  contentSearchEnabled?: boolean;
  /**
   * Core language for knowledge base in which initial content must be created, language codes [en-US, en-UK, en-AU, de-DE] are supported currently. However, the new DX knowledge will support all these language codes, along with 'early preview' language codes [ca-ES, tr-TR, sv-SE, fi-FI, nb-NO, da-DK, ja-JP, ar-AE, zh-CN, zh-TW, zh-HK, ko-KR, pl-PL, hi-IN, th-TH, hu-HU, vi-VN, uk-UA] which might have a lower accuracy.
   * Allowed values: en-US, en-UK, en-AU, en-CA, en-HK, en-IN, en-IE, en-NZ, en-PH, en-SG, en-ZA, de-DE, de-AT, de-CH, es-AR, es-CO, es-MX, es-US, es-ES, fr-FR, fr-BE, fr-CA, fr-CH, pt-BR, pt-PT, nl-NL, nl-BE, it-IT, ca-ES, tr-TR, sv-SE, fi-FI, nb-NO, da-DK, ja-JP, ar-AE, zh-CN, zh-TW, zh-HK, ko-KR, pl-PL, hi-IN, th-TH, hu-HU, vi-VN, uk-UA, cs-CZ, fil-PH, ms-MY, he-IL, el-GR, ar-SA
   */
  coreLanguage: string;
  /**
   * Knowledge base description
   */
  description?: string;
  /**
   * Knowledge base name
   */
  name: string;
}

export interface KnowledgeBaseListing {
  entities?: KnowledgeBase[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface KnowledgeBaseReference {
  /**
   * Flag that indicates the search on content is enabled for the knowledge base.
   */
  contentSearchEnabled?: boolean;
  /**
   * The globally unique identifier for the knowledge base.
   */
  id: string;
  /**
   * Language of the knowledge base
   * Allowed values: en-US, en-UK, en-AU, en-CA, en-HK, en-IN, en-IE, en-NZ, en-PH, en-SG, en-ZA, de-DE, de-AT, de-CH, es-AR, es-CO, es-MX, es-US, es-ES, fr-FR, fr-BE, fr-CA, fr-CH, pt-BR, pt-PT, nl-NL, nl-BE, it-IT, ca-ES, tr-TR, sv-SE, fi-FI, nb-NO, da-DK, ja-JP, ar-AE, zh-CN, zh-TW, zh-HK, ko-KR, pl-PL, hi-IN, th-TH, hu-HU, vi-VN, uk-UA, cs-CZ, fil-PH, ms-MY, he-IL, el-GR, ar-SA
   */
  languageCode?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface KnowledgeBaseUpdateRequest {
  /**
   * Knowledge base description
   */
  description?: string;
  /**
   * Knowledge base name
   */
  name?: string;
}

export interface KnowledgeContextReference {
  /**
   * The globally unique identifier for the knowledge context.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface KnowledgeContextValueReference {
  /**
   * The globally unique identifier for the knowledge context value.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface KnowledgeConversationContext {
  /**
   * The unique identifier of the conversation.
   */
  conversationId: string;
  /**
   * The external contact identifier of the end-user participant.
   */
  externalContactId?: string;
  /**
   * The media type of the conversation.
   * Allowed values: Unknown, Callback, Chat, Cobrowse, Email, Message, Screenshare, Video, Voice
   */
  mediaType?: "Unknown" | "Callback" | "Chat" | "Cobrowse" | "Email" | "Message" | "Screenshare" | "Video" | "Voice";
  /**
   * The message type of the conversation.
   * Allowed values: Unknown, Phone, SMS, GenesysChatWidget, FacebookMessenger, WeChat, Whatsapp, AppleBusinessChat, Telegram, Slack, Signal, Line, Discord, TwitterDirectMessage, Other, Open, Instagram, Apple
   */
  messageType?: string;
  /**
   * The unique identifier of the queue used to assign the interaction to the user.
   */
  queueId?: string;
}

export interface KnowledgeConversationContextResponse {
  /**
   * The conversation.
   */
  conversation: AddressableEntityRef;
  /**
   * The end-user participant of the conversation.
   */
  externalContact?: AddressableEntityRef;
  /**
   * The media type of the conversation.
   * Allowed values: Unknown, Callback, Chat, Cobrowse, Email, Message, Screenshare, Video, Voice
   */
  mediaType?: "Unknown" | "Callback" | "Chat" | "Cobrowse" | "Email" | "Message" | "Screenshare" | "Video" | "Voice";
  /**
   * The queue used to assign the interaction to the user.
   */
  queue?: AddressableEntityRef;
}

export interface KnowledgeConversationTurn {
  /**
   * The participant type.
   * Allowed values: External, Internal
   */
  participant?: "External" | "Internal";
  /**
   * The message text.
   */
  text?: string;
}

export interface KnowledgeDocumentAlternative {
  /**
   * Autocomplete enabled for the alternate phrase.
   */
  autocomplete: boolean;
  /**
   * Alternate phrasing to the document title, having a limit of 500 words.
   */
  phrase: string;
}

export interface KnowledgeDocumentBulkRemoveRequest {
  /**
   * List of unique identifiers referencing documents that are to be deleted
   */
  entities: WritableEntity[];
}

export interface KnowledgeDocumentBulkUpdateEntity {
  /**
   * The category associated with the document.
   */
  categoryId?: string;
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
  /**
   * The ids of labels associated with the document.
   */
  labelIds?: string[];
}

export interface KnowledgeDocumentBulkUpdateRequest {
  /**
   * List of unique identifiers referencing documents that are to be updated
   */
  entities: KnowledgeDocumentBulkUpdateEntity[];
}

export interface KnowledgeDocumentBulkVersionAddEntity {
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
  /**
   * The globally unique identifier for the document version. If the value is provided, the document is restored to the given version.
   */
  restoreFromVersionId?: string;
  /**
   * Indicates if the document's previous version will be restored
   */
  restorePrevious?: boolean;
}

export interface KnowledgeDocumentBulkVersionAddRequest {
  /**
   * List of unique identifiers referencing documents that are to be versioned
   */
  entities: KnowledgeDocumentBulkVersionAddEntity[];
}

export interface KnowledgeDocumentChunkRequest {
  /**
   * The client application details from which chunks request was sent.
   */
  application?: KnowledgeSearchClientApplication;
  /**
   * The confidence threshold for the chunk results. If applied, the returned results will have an equal or higher confidence than the threshold. The value should be between 0 to 1.
   */
  confidenceThreshold?: number;
  /**
   * Conversation context information if the chunks search is initiated in the context of a conversation.
   */
  conversationContext?: KnowledgeConversationContext;
  /**
   * Filter for the document chunks.
   */
  filter?: DocumentQuery;
  /**
   * Indicates whether the chunk results would also include draft documents.
   */
  includeDraftDocuments?: boolean;
  /**
   * Page number of the returned results.
   */
  pageNumber?: number;
  /**
   * Page size of the returned results.
   */
  pageSize?: number;
  /**
   * Indicates whether the chunks search query should be preprocessed.
   */
  preprocessQuery?: boolean;
  /**
   * Query to search chunks in the knowledge base.
   */
  query: string;
  /**
   * The type of the query that initiates the chunks search.
   * Allowed values: AutoSearch, ManualSearch, Suggestion
   */
  queryType?: "AutoSearch" | "ManualSearch" | "Suggestion";
}

export interface KnowledgeDocumentChunkResponse {
  /**
   * The client application details from which chunks search happened.
   */
  application?: KnowledgeSearchClientApplication;
  /**
   * The confidence threshold for the chunk results. If applied, the returned results will have an equal or higher chunk confidence than the threshold.
   */
  confidenceThreshold?: number;
  /**
   * Conversation context information if the chunks search is initiated in the context of a conversation.
   */
  conversationContext?: KnowledgeConversationContextResponse;
  /**
   * Number of pages returned in the result calculated according to the pageSize and the total
   * @readonly
   */
  pageCount?: number;
  /**
   * Page number of the returned results.
   */
  pageNumber?: number;
  /**
   * Page size of the returned results.
   */
  pageSize?: number;
  /**
   * Indicates whether the chunks search query should be preprocessed.
   */
  preprocessQuery?: boolean;
  /**
   * Query to search chunks in the knowledge base.
   */
  query?: string;
  /**
   * The type of the query that initiates the chunks search.
   * Allowed values: AutoSearch, ManualSearch, Suggestion
   */
  queryType?: "AutoSearch" | "ManualSearch" | "Suggestion";
  /**
   * Chunks matching the search query.
   */
  results?: DocumentChunkBlock[];
  /**
   * The globally unique identifier for the chunks search.
   * @readonly
   */
  searchId?: string;
  /**
   * The total number of chunks matching the query.
   * @readonly
   */
  total?: number;
}

export interface KnowledgeDocumentCopy {
  /**
   * The client application in which the document content was copied.
   */
  application: KnowledgeSearchClientApplication;
  /**
   * Conversation context information, if the document content is copied in the context of a conversation.
   */
  conversationContext?: KnowledgeConversationContext;
  /**
   * The variation of the document whose content was copied.
   */
  documentVariationId: string;
  /**
   * The version of the document whose content was copied.
   */
  documentVersionId: string;
  /**
   * The type of the query that surfaced the document.
   * Allowed values: Unknown, Article, AutoSearch, Category, ManualSearch, Recommendation, Suggestion, ExpandedArticle
   */
  queryType?: "Unknown" | "Article" | "AutoSearch" | "Category" | "ManualSearch" | "Recommendation" | "Suggestion" | "ExpandedArticle";
  /**
   * The search that surfaced the document whose content was copied.
   */
  searchId?: string;
  /**
   * Knowledge session ID.
   * @readonly
   */
  sessionId?: string;
  /**
   * The method how knowledge was surfaced. Article: Full article was shown. Snippet: A snippet from the article was shown. Highlight: A highlighted answer in a snippet was shown.Generative: A generated answer in a snippet was shown.
   * Allowed values: Unknown, Article, Snippet, Highlight, Generative
   */
  surfacingMethod?: "Unknown" | "Article" | "Snippet" | "Highlight" | "Generative";
}

export interface KnowledgeDocumentFeedback {
  /**
   * The client application from which feedback was given.
   */
  application: KnowledgeSearchClientApplication;
  /**
   * Free-text comment of the feedback. Maximum length: 2000 characters.
   */
  comment?: string;
  /**
   * Conversation context information if the feedback is given in the context of a conversation.
   */
  conversationContext?: KnowledgeConversationContext;
  /**
   * The date and time of the feedback. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The document on which feedback was given.
   */
  document: KnowledgeDocumentVersionReference;
  /**
   * The variation of the document on which feedback was given.
   */
  documentVariation: EntityReference;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The type of the query that surfaced the document on which the feedback was given.
   * Allowed values: Unknown, Article, AutoSearch, Category, ManualSearch, Recommendation, Suggestion, ExpandedArticle
   */
  queryType?: "Unknown" | "Article" | "AutoSearch" | "Category" | "ManualSearch" | "Recommendation" | "Suggestion" | "ExpandedArticle";
  /**
   * Feedback rating.
   * Allowed values: Negative, Positive
   */
  rating: "Negative" | "Positive";
  /**
   * Feedback reason.
   * Allowed values: DocumentContent, SearchResults
   */
  reason?: "DocumentContent" | "SearchResults";
  /**
   * The search that surfaced the document on which feedback was given.
   */
  search?: EntityReference;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Knowledge guest session ID.
   * @readonly
   */
  sessionId?: string;
  /**
   * The state of the feedback.
   * Allowed values: Draft, Final
   */
  state?: "Draft" | "Final";
  /**
   * The method how knowledge was surfaced. Article: Full article was shown. Snippet: A snippet from the article was shown. Highlight: A highlighted answer in a snippet was shown.Generative: A generated answer in a snippet was shown.
   * Allowed values: Unknown, Article, Snippet, Highlight, Generative
   */
  surfacingMethod?: "Unknown" | "Article" | "Snippet" | "Highlight" | "Generative";
  /**
   * The ID of the user who created the feedback.
   * @readonly
   */
  userId?: string;
}

export interface KnowledgeDocumentFeedbackResponse {
  /**
   * The client application from which feedback was given.
   */
  application?: KnowledgeSearchClientApplication;
  /**
   * Free-text comment of the feedback. Maximum length: 2000 characters.
   */
  comment?: string;
  /**
   * Conversation context information if the feedback is given in the context of a conversation.
   */
  conversationContext?: KnowledgeConversationContextResponse;
  /**
   * The date and time of the feedback. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The document on which feedback was given.
   */
  document?: KnowledgeDocumentVersionReference;
  /**
   * The variation of the document on which feedback was given.
   */
  documentVariation: EntityReference;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The type of the query that surfaced the document on which the feedback was given.
   * Allowed values: Unknown, Article, AutoSearch, Category, ManualSearch, Recommendation, Suggestion, ExpandedArticle
   */
  queryType?: "Unknown" | "Article" | "AutoSearch" | "Category" | "ManualSearch" | "Recommendation" | "Suggestion" | "ExpandedArticle";
  /**
   * Feedback rating.
   * Allowed values: Negative, Positive
   */
  rating: "Negative" | "Positive";
  /**
   * Feedback reason.
   * Allowed values: DocumentContent, SearchResults
   */
  reason?: "DocumentContent" | "SearchResults";
  /**
   * The search that surfaced the document on which feedback was given.
   */
  search?: EntityReference;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Knowledge guest session ID.
   * @readonly
   */
  sessionId?: string;
  /**
   * The state of the feedback.
   * Allowed values: Draft, Final
   */
  state?: "Draft" | "Final";
  /**
   * The method how knowledge was surfaced. Article: Full article was shown. Snippet: A snippet from the article was shown. Highlight: A highlighted answer in a snippet was shown.Generative: A generated answer in a snippet was shown.
   * Allowed values: Unknown, Article, Snippet, Highlight, Generative
   */
  surfacingMethod?: "Unknown" | "Article" | "Snippet" | "Highlight" | "Generative";
  /**
   * The user who created the feedback.
   * @readonly
   */
  user?: AddressableEntityRef;
}

export interface KnowledgeDocumentFeedbackResponseListing {
  entities?: KnowledgeDocumentFeedbackResponse[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface KnowledgeDocumentFeedbackUpdateRequest {
  /**
   * Feedback comment
   */
  comment?: string;
  /**
   * Feedback rating.
   * Allowed values: Negative, Positive
   */
  rating: "Negative" | "Positive";
  /**
   * Feedback reason
   * Allowed values: DocumentContent, SearchResults
   */
  reason?: "DocumentContent" | "SearchResults";
  /**
   * Feedback state
   * Allowed values: Draft, Final
   */
  state?: "Draft" | "Final";
}

export interface KnowledgeDocumentGuestSearch {
  /**
   * Number of pages returned in the result calculated according to the pageSize and the total
   * @readonly
   */
  pageCount?: number;
  /**
   * Page number of the returned results.
   */
  pageNumber?: number;
  /**
   * Page size of the returned results.
   */
  pageSize?: number;
  /**
   * Query to search content in the knowledge base. Maximum of 30 records per query can be fetched.
   */
  query: string;
  /**
   * The type of the query that initiates the search.
   * Allowed values: AutoSearch, ManualSearch, Suggestion
   */
  queryType?: "AutoSearch" | "ManualSearch" | "Suggestion";
  /**
   * Documents that matched the search query.
   * @readonly
   */
  results?: KnowledgeDocumentGuestSearchResult[];
  /**
   * The globally unique identifier for the search.
   * @readonly
   */
  searchId?: string;
  /**
   * Session ID of the search.
   * @readonly
   */
  sessionId?: string;
  /**
   * The total number of documents matching the query.
   * @readonly
   */
  total?: number;
}

export interface KnowledgeDocumentGuestSearchRequest {
  /**
   * The number of articles to be sent for answer-highlighting. Can range from 1-5.
   * Minimum: 1
   * Maximum: 5
   */
  answerHighlightTopResults?: number;
  /**
   * Indicates whether the search results would also include draft documents.
   */
  includeDraftDocuments?: boolean;
  /**
   * Number of pages returned in the result calculated according to the pageSize and the total
   * @readonly
   */
  pageCount?: number;
  /**
   * Page number of the returned results.
   */
  pageNumber?: number;
  /**
   * Page size of the returned results.
   */
  pageSize?: number;
  /**
   * Query to search content in the knowledge base. Maximum of 30 records per query can be fetched.
   */
  query: string;
  /**
   * The type of the query that initiates the search.
   * Allowed values: AutoSearch, ManualSearch, Suggestion
   */
  queryType?: "AutoSearch" | "ManualSearch" | "Suggestion";
  /**
   * The globally unique identifier for the search.
   * @readonly
   */
  searchId?: string;
  /**
   * Session ID of the search.
   * @readonly
   */
  sessionId?: string;
  /**
   * The total number of documents matching the query.
   * @readonly
   */
  total?: number;
}

export interface KnowledgeDocumentGuestSearchResult {
  /**
   * The confidence associated with a document with respect to a search query.
   */
  confidence?: number;
  /**
   * Document that matched the query.
   */
  document?: KnowledgeGuestSearchDocumentResponse;
}

export interface KnowledgeDocumentPresentation {
  /**
   * The client application in which the documents were presented.
   */
  application: KnowledgeSearchClientApplication;
  /**
   * Conversation context information if the documents were presented in the context of a conversation.
   */
  conversationContext?: KnowledgeConversationContext;
  /**
   * The presented documents
   */
  documents: PresentedKnowledgeDocument[];
  /**
   * The type of the query that surfaced the documents.
   * Allowed values: Unknown, Article, AutoSearch, Category, ManualSearch, Recommendation, Suggestion, ExpandedArticle
   */
  queryType?: "Unknown" | "Article" | "AutoSearch" | "Category" | "ManualSearch" | "Recommendation" | "Suggestion" | "ExpandedArticle";
  /**
   * The search that surfaced the documents that were presented.
   */
  searchId?: string;
  /**
   * Knowledge session ID.
   * @readonly
   */
  sessionId?: string;
  /**
   * The method how knowledge was surfaced. Article: Full article was shown. Snippet: A snippet from the article was shown. Highlight: A highlighted answer in a snippet was shown.Generative: A generated answer in a snippet was shown.
   * Allowed values: Unknown, Article, Snippet, Highlight, Generative
   */
  surfacingMethod?: "Unknown" | "Article" | "Snippet" | "Highlight" | "Generative";
}

export interface KnowledgeDocumentQuery {
  /**
   * Filter for the document query.
   */
  filter: DocumentQuery;
  /**
   * Indicates whether the results would also include draft documents.
   */
  includeDraftDocuments?: boolean;
  /**
   * Indicates which document variations to include in returned documents. All: all variations regardless of the filter expression; AllMatching: all variations that match the filter expression; SingleMostRelevant: single variation that matches the filter expression and has the highest priority. The default is All.
   * Allowed values: All, AllMatching, SingleMostRelevant
   */
  includeVariations?: "All" | "AllMatching" | "SingleMostRelevant";
  /**
   * Retrieves the documents created/modified/published in specified date and time range.
   */
  interval?: DocumentQueryInterval;
  /**
   * Page number of the returned results.
   */
  pageNumber?: number;
  /**
   * Page size of the returned results.
   */
  pageSize?: number;
  /**
   * The field in the documents that you want to sort the results by.
   * Allowed values: DateCreated, DateModified, CategoryName, LabelName, ViewCount
   */
  sortBy?: "DateCreated" | "DateModified" | "CategoryName" | "LabelName" | "ViewCount";
  /**
   * The sort order for results.
   * Allowed values: Asc, Desc
   */
  sortOrder?: "Asc" | "Desc";
}

export interface KnowledgeDocumentQueryResponse {
  /**
   * The total number of pages of results, calculated according to the pageSize and the total matching documents.
   * @readonly
   */
  pageCount?: number;
  /**
   * Page number of the returned results.
   */
  pageNumber?: number;
  /**
   * Page size of the returned results.
   */
  pageSize?: number;
  /**
   * Documents matching the query.
   */
  results?: KnowledgeDocumentQueryResult[];
  /**
   * The total number of documents matching the query.
   * @readonly
   */
  total?: number;
}

export interface KnowledgeDocumentQueryResult {
  /**
   * List of alternate phrases related to the title which improves search results.
   */
  alternatives?: KnowledgeDocumentAlternative[];
  /**
   * The reference to category associated with the document.
   */
  category?: CategoryResponse;
  /**
   * The user who created the document.
   * @readonly
   */
  createdBy?: UserReference;
  /**
   * Document creation date-time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Document import date-time, or null if was not imported. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateImported?: string;
  /**
   * Document last modification date-time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The date on which the document was last published. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  datePublished?: string;
  /**
   * The version of the document.
   */
  documentVersion?: AddressableEntityRef;
  /**
   * The reference to external id associated with the document.
   */
  externalId?: string;
  /**
   * The URL to external document.
   */
  externalUrl?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Knowledge base to which the document belongs to.
   */
  knowledgeBase?: KnowledgeBaseReference;
  /**
   * The references to labels associated with the document.
   */
  labels?: LabelResponse[];
  /**
   * The last published version number of the document.
   */
  lastPublishedVersionNumber?: number;
  /**
   * The user who modified the document.
   * @readonly
   */
  modifiedBy?: UserReference;
  /**
   * Whether the document is read-only.
   */
  readonly?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The reference to source associated with the document.
   */
  source?: AddressableEntityRef;
  /**
   * State of the document.
   * Allowed values: Draft, Published, Archived
   */
  state?: "Draft" | "Published" | "Archived";
  /**
   * Document title, having a limit of 500 words.
   */
  title?: string;
  /**
   * Variations of the document.
   */
  variations?: KnowledgeDocumentQueryVariation[];
  /**
   * Indicates if the knowledge document should be included in search results.
   */
  visible?: boolean;
}

export interface KnowledgeDocumentQueryVariation {
  /**
   * The content for the variation.
   */
  body?: DocumentBody;
  /**
   * The chunk blocks associated with the variation.
   */
  chunks?: DocumentVariationQueryChunkBlock[];
  /**
   * The context values associated with the variation.
   */
  contexts: DocumentVariationContext[];
  /**
   * The creation date-time for the document variation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The last modification date-time for the document variation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The reference to document to which the variation is associated.
   * @readonly
   */
  document?: KnowledgeDocumentReference;
  /**
   * The version of the document.
   */
  documentVersion?: AddressableEntityRef;
  /**
   * The globally unique identifier for the variation.
   * @readonly
   */
  id?: string;
  /**
   * The name of the variation.
   */
  name?: string;
  /**
   * The priority of the variation.
   */
  priority?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface KnowledgeDocumentReference {
  /**
   * The globally unique identifier for the document.
   */
  id: string;
  /**
   * The knowledge base that the document belongs to.
   */
  knowledgeBase: KnowledgeBaseReference;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface KnowledgeDocumentReq {
  /**
   * List of alternate phrases related to the title which improves search results.
   */
  alternatives?: KnowledgeDocumentAlternative[];
  /**
   * The category associated with the document.
   */
  categoryId?: string;
  /**
   * The external id associated with the document.
   */
  externalId?: string;
  /**
   * The URL to external document.
   */
  externalUrl?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The ids of labels associated with the document.
   */
  labelIds?: string[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Document title.
   */
  title: string;
  /**
   * Indicates if the knowledge document should be included in search results.
   */
  visible?: boolean;
}

export interface KnowledgeDocumentResponse {
  /**
   * List of alternate phrases related to the title which improves search results.
   */
  alternatives?: KnowledgeDocumentAlternative[];
  /**
   * The reference to category associated with the document.
   */
  category?: CategoryResponse;
  /**
   * The user who created the document.
   * @readonly
   */
  createdBy?: UserReference;
  /**
   * Document creation date-time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Document import date-time, or null if was not imported. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateImported?: string;
  /**
   * Document last modification date-time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The date on which the document was last published. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  datePublished?: string;
  /**
   * The version of the document.
   */
  documentVersion?: AddressableEntityRef;
  /**
   * The reference to external id associated with the document.
   */
  externalId?: string;
  /**
   * The URL to external document.
   */
  externalUrl?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Knowledge base to which the document belongs to.
   */
  knowledgeBase?: KnowledgeBaseReference;
  /**
   * The references to labels associated with the document.
   */
  labels?: LabelResponse[];
  /**
   * The last published version number of the document.
   */
  lastPublishedVersionNumber?: number;
  /**
   * The user who modified the document.
   * @readonly
   */
  modifiedBy?: UserReference;
  /**
   * Whether the document is read-only.
   */
  readonly?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The reference to source associated with the document.
   */
  source?: AddressableEntityRef;
  /**
   * State of the document.
   * Allowed values: Draft, Published, Archived
   */
  state?: "Draft" | "Published" | "Archived";
  /**
   * Document title, having a limit of 500 words.
   */
  title?: string;
  /**
   * Variations of the document.
   */
  variations?: DocumentVariationResponse[];
  /**
   * Indicates if the knowledge document should be included in search results.
   */
  visible?: boolean;
}

export interface KnowledgeDocumentResponseListing {
  entities?: KnowledgeDocumentResponse[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface KnowledgeDocumentSearch {
  /**
   * The results with AI-generated answer if the answerMode request property contains "AnswerGeneration".
   */
  answerGeneration?: KnowledgeAnswerGenerationResponse;
  /**
   * The client application details from which search happened.
   */
  application?: KnowledgeSearchClientApplication;
  /**
   * The confidence threshold for the search results. If applied, the returned results will have an equal or higher confidence than the threshold.
   */
  confidenceThreshold?: number;
  /**
   * Conversation context information if the search is initiated in the context of a conversation.
   */
  conversationContext?: KnowledgeConversationContextResponse;
  /**
   * Number of pages returned in the result calculated according to the pageSize and the total
   * @readonly
   */
  pageCount?: number;
  /**
   * Page number of the returned results.
   */
  pageNumber?: number;
  /**
   * Page size of the returned results.
   */
  pageSize?: number;
  /**
   * Indicates whether the search query should be preprocessed.
   */
  preprocessQuery?: boolean;
  /**
   * Query to search content in the knowledge base. Maximum of 30 records per query can be fetched.
   */
  query: string;
  /**
   * The type of the query that initiates the search.
   * Allowed values: AutoSearch, ManualSearch, Suggestion
   */
  queryType?: "AutoSearch" | "ManualSearch" | "Suggestion";
  /**
   * Documents matching the search query.
   * @readonly
   */
  results?: KnowledgeDocumentSearchResult[];
  /**
   * The globally unique identifier for the search.
   * @readonly
   */
  searchId?: string;
  /**
   * The total number of documents matching the query.
   * @readonly
   */
  total?: number;
}

export interface KnowledgeDocumentSearchRequest {
  /**
   * The number of articles to be sent for answer-highlighting. Can range from 1-5.
   * Minimum: 1
   * Maximum: 5
   */
  answerHighlightTopResults?: number;
  /**
   * Allows extracted answers from an article (AnswerHighlight) and/or AI-generated answers (AnswerGeneration). Default mode: AnswerHighlight. Use this property with answerHighlightTopResults.
   */
  answerMode?: string[];
  /**
   * The client application details from which search request was sent.
   */
  application?: KnowledgeSearchClientApplication;
  /**
   * The confidence threshold for the search results. If applied, the returned results will have an equal or higher confidence than the threshold. The value should be between 0 to 1.
   */
  confidenceThreshold?: number;
  /**
   * Conversation context information if the search is initiated in the context of a conversation.
   */
  conversationContext?: KnowledgeConversationContext;
  /**
   * Filter for the document search.
   */
  filter?: DocumentQuery;
  /**
   * Indicates whether the search results would also include draft documents.
   */
  includeDraftDocuments?: boolean;
  /**
   * Retrieves the documents created/modified/published in specified date and time range.
   */
  interval?: DocumentQueryInterval;
  /**
   * Number of pages returned in the result calculated according to the pageSize and the total
   * @readonly
   */
  pageCount?: number;
  /**
   * Page number of the returned results.
   */
  pageNumber?: number;
  /**
   * Page size of the returned results.
   */
  pageSize?: number;
  /**
   * Indicates whether the search query should be preprocessed.
   */
  preprocessQuery?: boolean;
  /**
   * Query to search content in the knowledge base. Maximum of 30 records per query can be fetched.
   */
  query: string;
  /**
   * The type of the query that initiates the search.
   * Allowed values: AutoSearch, ManualSearch, Suggestion
   */
  queryType?: "AutoSearch" | "ManualSearch" | "Suggestion";
  /**
   * The globally unique identifier for the search.
   * @readonly
   */
  searchId?: string;
  /**
   * The field in the documents that you want to sort the search results by.
   * Allowed values: ConfidenceScore, DateCreated, DateModified, CategoryName, LabelName
   */
  sortBy?: "ConfidenceScore" | "DateCreated" | "DateModified" | "CategoryName" | "LabelName";
  /**
   * The sort order for search results.
   * Allowed values: Asc, Desc
   */
  sortOrder?: "Asc" | "Desc";
  /**
   * The total number of documents matching the query.
   * @readonly
   */
  total?: number;
}

export interface KnowledgeDocumentSearchResult {
  /**
   * The confidence associated with a document with respect to a search query.
   */
  confidence?: number;
  /**
   * Document that matched the query.
   */
  document?: KnowledgeSearchDocumentResponse;
}

export interface KnowledgeDocumentSearchVariation {
  /**
   * The content for the variation.
   */
  body?: DocumentBodyWithHighlight;
  /**
   * The chunk blocks associated with the variation.
   */
  chunks?: DocumentVariationSearchChunkBlock[];
  /**
   * The context values associated with the variation.
   */
  contexts: DocumentVariationContext[];
  /**
   * The creation date-time for the document variation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The last modification date-time for the document variation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The reference to document to which the variation is associated.
   * @readonly
   */
  document?: KnowledgeDocumentReference;
  /**
   * The version of the document.
   */
  documentVersion?: AddressableEntityRef;
  /**
   * The globally unique identifier for the variation.
   * @readonly
   */
  id?: string;
  /**
   * The name of the variation.
   */
  name?: string;
  /**
   * The priority of the variation.
   */
  priority?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface KnowledgeDocumentSuggestion {
  /**
   * Page size of the returned results.
   */
  pageSize?: number;
  /**
   * Query to get autocomplete suggestions for the matching knowledge documents.
   */
  query: string;
  /**
   * Documents matching to the autocomplete suggestions query.
   * @readonly
   */
  results?: KnowledgeDocumentSuggestionResult[];
}

export interface KnowledgeDocumentSuggestionRequest {
  /**
   * Filter for the document suggestions.
   */
  filter?: DocumentQuery;
  /**
   * Indicates whether the suggestion results would also include draft documents.
   */
  includeDraftDocuments?: boolean;
  /**
   * Retrieves the documents created/modified/published in specified date and time range.
   */
  interval?: DocumentQueryInterval;
  /**
   * Page size of the returned results.
   */
  pageSize?: number;
  /**
   * Query to get autocomplete suggestions for the matching knowledge documents.
   */
  query: string;
}

export interface KnowledgeDocumentSuggestionResult {
  document?: KnowledgeDocumentSuggestionResultDocument;
  /**
   * Matched phrase to the autocomplete suggestions query.
   */
  matchedPhrase?: string;
}

export interface KnowledgeDocumentSuggestionResultDocument {
  /**
   * The globally unique identifier for the document.
   */
  id: string;
  /**
   * The knowledge base that the document belongs to.
   */
  knowledgeBase: KnowledgeBaseReference;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The title of the document.
   */
  title: string;
}

export interface KnowledgeDocumentVersion {
  /**
   * Expiry date of document version, applicable only to the 'Archived' version of the document. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateExpires?: string;
  /**
   * Published date of document version. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  datePublished?: string;
  /**
   * The document which is versioned.
   * @readonly
   */
  document?: KnowledgeDocumentResponse;
  /**
   * Globally unique identifier for the document version.
   * @readonly
   */
  id?: string;
  /**
   * The globally unique identifier for the document version. If the value is provided, the document is restored to the given version. If not, it publishes the draft changes as a new version of the document.
   */
  restoreFromVersionId: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Version Number of the document.
   * @readonly
   */
  versionNumber?: number;
}

export interface KnowledgeDocumentVersionListing {
  entities?: KnowledgeDocumentVersion[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface KnowledgeDocumentVersionReference {
  /**
   * The globally unique identifier for the document.
   * @readonly
   */
  id?: string;
  /**
   * The knowledge base that the document belongs to.
   * @readonly
   */
  knowledgeBase: KnowledgeBaseReference;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The globally unique identifier for the version of the document.
   */
  versionId: string;
}

export interface KnowledgeDocumentVersionVariation {
  /**
   * The content for the variation.
   */
  body?: DocumentBody;
  /**
   * The context values associated with the variation.
   */
  contexts: DocumentVariationContext[];
  /**
   * The creation date-time for the document variation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The last modification date-time for the document variation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * Reference to the document version to which the variation is associated with.
   * @readonly
   */
  documentVersion?: AddressableEntityRef;
  /**
   * The globally unique identifier for the variation.
   * @readonly
   */
  id?: string;
  /**
   * The name of the variation.
   */
  name?: string;
  /**
   * The priority of the variation.
   */
  priority?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface KnowledgeDocumentVersionVariationListing {
  entities?: KnowledgeDocumentVersionVariation[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface KnowledgeDocumentView {
  /**
   * The client application from which the document was viewed.
   */
  application: KnowledgeSearchClientApplication;
  /**
   * Conversation context information if the document was viewed in the context of a conversation.
   */
  conversationContext?: KnowledgeConversationContext;
  /**
   * The variation of the viewed document.
   */
  documentVariationId: string;
  /**
   * The version of the viewed document.
   */
  documentVersionId: string;
  /**
   * The type of the query that surfaced the document.
   * Allowed values: Unknown, Article, AutoSearch, Category, ManualSearch, Recommendation, Suggestion, ExpandedArticle
   */
  queryType?: "Unknown" | "Article" | "AutoSearch" | "Category" | "ManualSearch" | "Recommendation" | "Suggestion" | "ExpandedArticle";
  /**
   * The search that surfaced the viewed document.
   */
  searchId?: string;
  /**
   * The unique identifier of the knowledge session in which the document was viewed.
   */
  sessionId?: string;
  /**
   * The method how knowledge was surfaced. Article: Full article was shown. Snippet: A snippet from the article was shown. Highlight: A highlighted answer in a snippet was shown.Generative: A generated answer in a snippet was shown.
   * Allowed values: Unknown, Article, Snippet, Highlight, Generative
   */
  surfacingMethod?: "Unknown" | "Article" | "Snippet" | "Highlight" | "Generative";
}

export interface KnowledgeDocumentsAnswerFilter {
  /**
   * Allows extracted answers from an article (AnswerHighlight) and/or AI-generated answers (AnswerGeneration). Default mode: AnswerHighlight
   */
  answerMode?: string[];
  /**
   * The appType
   * Allowed values: Assistant, BotFlow, MessengerKnowledgeApp, SmartAdvisor, SupportCenter
   */
  appType?: "Assistant" | "BotFlow" | "MessengerKnowledgeApp" | "SmartAdvisor" | "SupportCenter";
  /**
   * If specified - insert highlight data into the variation content.
   */
  insertHighlightIntoVariationContent?: boolean;
  /**
   * The language of the documents.
   * Allowed values: en-US, en-UK, en-AU, en-CA, en-HK, en-IN, en-IE, en-NZ, en-PH, en-SG, en-ZA, de-DE, de-AT, de-CH, es-AR, es-CO, es-MX, es-US, es-ES, fr-FR, fr-BE, fr-CA, fr-CH, pt-BR, pt-PT, nl-NL, nl-BE, it-IT, ca-ES, tr-TR, sv-SE, fi-FI, nb-NO, da-DK, ja-JP, ar-AE, zh-CN, zh-TW, zh-HK, ko-KR, pl-PL, hi-IN, th-TH, hu-HU, vi-VN, uk-UA, cs-CZ, fil-PH, ms-MY, he-IL, el-GR, ar-SA
   */
  language?: string;
  /**
   * The search query.
   */
  query?: string;
  /**
   * The query type
   * Allowed values: Unknown, Article, AutoSearch, Category, ManualSearch, Recommendation, Suggestion, ExpandedArticle
   */
  queryType?: "Unknown" | "Article" | "AutoSearch" | "Category" | "ManualSearch" | "Recommendation" | "Suggestion" | "ExpandedArticle";
  /**
   * The search id.
   */
  searchId?: string;
  /**
   * The variation Ids to answer.
   */
  variationIds: string[];
}

export interface KnowledgeExportJobDocumentsFilter {
  /**
   * Retrieves the documents with the given ids. Cannot be used together with internal filter.
   */
  entities?: Entity[];
  /**
   * Retrieves the documents modified in specified date and time range. Cannot be used together with entities filter. Intervals are represented as an ISO-8601 string. For example: YYYY-MM-DDThh:mm:ss/YYYY-MM-DDThh:mm:ss
   */
  interval?: string;
  sourceId?: string;
}

export interface KnowledgeExportJobFilter {
  /**
   * Filters for narrowing down which documents to export.
   */
  documentsFilter?: KnowledgeExportJobDocumentsFilter;
  /**
   * Reduce the size of the export file by excluding certain items.
   */
  exclude?: string[];
  /**
   * Specifies what version should be exported.
   * Allowed values: All, Latest
   */
  versionFilter: "All" | "Latest";
}

export interface KnowledgeExportJobRequest {
  /**
   * What to export.
   */
  exportFilter: KnowledgeExportJobFilter;
  /**
   * File type of the document
   * Allowed values: Json, Csv, Xlsx
   */
  fileType: "Json" | "Csv" | "Xlsx";
  /**
   * Requested version of the exported json file. Available versions are 2 and 3, default is 2
   */
  jsonFileVersion?: number;
  /**
   * Knowledge integration source id.
   */
  sourceId?: string;
}

export interface KnowledgeExportJobResponse {
  /**
   * The current count of the number of records processed.
   */
  countDocumentProcessed?: number;
  /**
   * The user who created the operation
   */
  createdBy?: UserReference;
  /**
   * The timestamp of when the export began. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The timestamp of when the export stopped. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The URL of the location at which the caller can download the export file, when available.
   */
  downloadURL?: string;
  /**
   * Any error information, or null of the processing is not in failed state.
   */
  errorInformation?: ErrorBody;
  /**
   * Filters to narrow down what to export.
   */
  exportFilter?: KnowledgeExportJobFilter;
  /**
   * File type of the document
   * Allowed values: Json, Csv, Xlsx
   */
  fileType: "Json" | "Csv" | "Xlsx";
  /**
   * Id of the export job.
   */
  id?: string;
  /**
   * Requested version of the exported json file.
   */
  jsonFileVersion?: number;
  /**
   * Knowledge base which document export belongs to.
   */
  knowledgeBase?: KnowledgeBase;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Source of the export job.
   */
  source?: KnowledgeOperationSource;
  /**
   * The status of the export job.
   * Allowed values: Created, ValidationInProgress, ValidationCompleted, ValidationFailed, Started, InProgress, Completed, PartialCompleted, Failed, AbortRequested, Aborted
   */
  status?: "Created" | "ValidationInProgress" | "ValidationCompleted" | "ValidationFailed" | "Started" | "InProgress" | "Completed" | "PartialCompleted" | "Failed" | "AbortRequested" | "Aborted";
}

export interface KnowledgeGenerationSetting {
  /**
   * Indicates if answer generation is enabled for the setting.
   */
  answerGeneration: boolean;
  /**
   * Answer generation language.
   * Allowed values: ar-AE, cs-CZ, da-DK, de-AT, de-CH, de-DE, en-AU, en-CA, en-GB, en-HK, en-IE, en-IN, en-NZ, en-PH, en-SG, en-US, en-ZA, es-AR, es-CO, es-ES, es-MX, es-US, fi-FI, fr-BE, fr-CA, fr-CH, fr-FR, hi-IN, hu-HU, it-IT, ja-JP, ko-KR, nb-NO, nl-BE, nl-NL, pt-BR, pt-PT, sv-SE, tr-TR, el-GR, fil-PH, he-IL, ms-MY, pl-PL, th-TH
   */
  generationLanguage?: string;
}

export interface KnowledgeGroupStatistics {
  /**
   * Total number of phrase hit counts of an unanswered group
   */
  totalPhraseHitCount?: number;
  /**
   * Knowledge Group unique phrase count
   */
  unlinkedPhraseCount?: number;
  /**
   * Knowledge Group unlinked phrases hit count
   */
  unlinkedPhraseHitCount?: number;
}

export interface KnowledgeGuestAnswerDocumentResponse {
  /**
   * The answer found inside a variationContent.
   */
  answer?: string;
  /**
   * The document id.
   */
  id?: string;
  /**
   * The document title.
   */
  title?: string;
  /**
   * The variation with the answer's highlight data.
   */
  variation?: KnowledgeGuestDocumentVariationAnswer;
}

export interface KnowledgeGuestAnswerDocumentsResponse {
  /**
   * The results with answers.
   */
  results?: KnowledgeGuestAnswerDocumentResponse[];
}

export interface KnowledgeGuestDocumentCopy {
  /**
   * The client application in which the document content was copied.
   * @readonly
   */
  application?: KnowledgeGuestSearchClientApplication;
  /**
   * The variation of the document whose content was copied.
   */
  documentVariationId: string;
  /**
   * The version of the document whose content was copied.
   */
  documentVersionId: string;
  /**
   * The type of the query that surfaced the document.
   * Allowed values: Unknown, Article, AutoSearch, Category, ManualSearch, Recommendation, Suggestion, ExpandedArticle
   */
  queryType?: "Unknown" | "Article" | "AutoSearch" | "Category" | "ManualSearch" | "Recommendation" | "Suggestion" | "ExpandedArticle";
  /**
   * The search that surfaced the document whose content was copied.
   */
  searchId?: string;
  /**
   * Knowledge session ID.
   * @readonly
   */
  sessionId?: string;
  /**
   * The method how knowledge was surfaced. Article: Full article was shown. Snippet: A snippet from the article was shown. Highlight: A highlighted answer in a snippet was shown.Generative: A generated answer in a snippet was shown.
   * Allowed values: Unknown, Article, Snippet, Highlight, Generative
   */
  surfacingMethod?: "Unknown" | "Article" | "Snippet" | "Highlight" | "Generative";
}

export interface KnowledgeGuestDocumentFeedback {
  /**
   * The client application from which feedback was given.
   * @readonly
   */
  application?: KnowledgeGuestSearchClientApplication;
  /**
   * Free-text comment of the feedback. Maximum length: 2000 characters.
   */
  comment?: string;
  /**
   * The date and time of the feedback. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The document on which feedback was given.
   */
  document: KnowledgeGuestDocumentVersionReference;
  /**
   * The variation of the document on which feedback was given.
   */
  documentVariation: EntityReference;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The type of the query that surfaced the document on which the feedback was given.
   * Allowed values: Unknown, Article, AutoSearch, Category, ManualSearch, Recommendation, Suggestion, ExpandedArticle
   */
  queryType?: "Unknown" | "Article" | "AutoSearch" | "Category" | "ManualSearch" | "Recommendation" | "Suggestion" | "ExpandedArticle";
  /**
   * Feedback rating.
   * Allowed values: Negative, Positive
   */
  rating: "Negative" | "Positive";
  /**
   * Feedback reason.
   * Allowed values: DocumentContent, SearchResults
   */
  reason?: "DocumentContent" | "SearchResults";
  /**
   * The search that surfaced the document on which feedback was given.
   */
  search?: EntityReference;
  /**
   * Knowledge guest session ID.
   * @readonly
   */
  sessionId?: string;
  /**
   * The state of the feedback.
   * Allowed values: Draft, Final
   */
  state?: "Draft" | "Final";
  /**
   * The method how knowledge was surfaced. Article: Full article was shown. Snippet: A snippet from the article was shown. Highlight: A highlighted answer in a snippet was shown.Generative: A generated answer in a snippet was shown.
   * Allowed values: Unknown, Article, Snippet, Highlight, Generative
   */
  surfacingMethod?: "Unknown" | "Article" | "Snippet" | "Highlight" | "Generative";
}

export interface KnowledgeGuestDocumentPresentation {
  /**
   * The client application in which the documents were presented.
   * @readonly
   */
  application?: KnowledgeGuestSearchClientApplication;
  /**
   * The presented documents
   */
  documents: PresentedKnowledgeDocument[];
  /**
   * The type of the query that surfaced the documents.
   * Allowed values: Unknown, Article, AutoSearch, Category, ManualSearch, Recommendation, Suggestion, ExpandedArticle
   */
  queryType?: "Unknown" | "Article" | "AutoSearch" | "Category" | "ManualSearch" | "Recommendation" | "Suggestion" | "ExpandedArticle";
  /**
   * The search that surfaced the documents that were presented.
   */
  searchId?: string;
  /**
   * Knowledge session ID.
   * @readonly
   */
  sessionId?: string;
  /**
   * The method how knowledge was surfaced. Article: Full article was shown. Snippet: A snippet from the article was shown. Highlight: A highlighted answer in a snippet was shown.Generative: A generated answer in a snippet was shown.
   * Allowed values: Unknown, Article, Snippet, Highlight, Generative
   */
  surfacingMethod?: "Unknown" | "Article" | "Snippet" | "Highlight" | "Generative";
}

export interface KnowledgeGuestDocumentResponse {
  /**
   * List of alternate phrases related to the title which improves search results.
   */
  alternatives?: KnowledgeDocumentAlternative[];
  /**
   * The reference to category associated with the document.
   * @readonly
   */
  category?: GuestCategoryReference;
  /**
   * The user who created the document.
   * @readonly
   */
  createdBy?: UserReference;
  /**
   * Document creation date-time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Document import date-time, or null if was not imported. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateImported?: string;
  /**
   * Document last modification date-time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The date on which the document was last published. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  datePublished?: string;
  /**
   * The version of the document.
   */
  documentVersion?: AddressableEntityRef;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The last published version number of the document.
   */
  lastPublishedVersionNumber?: number;
  /**
   * The user who modified the document.
   * @readonly
   */
  modifiedBy?: UserReference;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * ID of the guest session.
   * @readonly
   */
  sessionId?: string;
  /**
   * State of the document.
   * Allowed values: Draft, Published, Archived
   */
  state?: "Draft" | "Published" | "Archived";
  /**
   * Document title, having a limit of 500 words.
   */
  title?: string;
  /**
   * Variations of the document.
   */
  variations?: KnowledgeGuestDocumentVariation[];
  /**
   * Indicates if the knowledge document should be included in search results.
   */
  visible?: boolean;
}

export interface KnowledgeGuestDocumentResponseListing {
  entities?: KnowledgeGuestDocumentResponse[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface KnowledgeGuestDocumentSuggestion {
  /**
   * Page size of the returned results.
   */
  pageSize?: number;
  /**
   * Query to get autocomplete suggestions for the matching knowledge documents.
   */
  query: string;
  /**
   * Suggestions matching the query.
   * @readonly
   */
  results?: KnowledgeGuestDocumentSuggestionResult[];
  /**
   * Session ID of the guest suggestions.
   * @readonly
   */
  sessionId?: string;
}

export interface KnowledgeGuestDocumentSuggestionRequest {
  /**
   * Indicates whether the suggestion results would also include draft documents.
   */
  includeDraftDocuments?: boolean;
  /**
   * Page size of the returned results.
   */
  pageSize?: number;
  /**
   * Query to get autocomplete suggestions for the matching knowledge documents.
   */
  query: string;
}

export interface KnowledgeGuestDocumentSuggestionResult {
  /**
   * Matched phrase to the autocomplete suggestions query.
   */
  matchedPhrase?: string;
}

export interface KnowledgeGuestDocumentVariation {
  /**
   * The content for the variation.
   */
  body?: DocumentBody;
  /**
   * The context values associated with the variation.
   */
  contexts: KnowledgeGuestDocumentVariationContext[];
  /**
   * The creation date-time for the document variation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The last modification date-time for the document variation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The reference to document to which the variation is associated.
   * @readonly
   */
  document?: AddressableEntityRef;
  /**
   * The version of the document.
   */
  documentVersion?: AddressableEntityRef;
  /**
   * The globally unique identifier for the variation.
   * @readonly
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface KnowledgeGuestDocumentVariationAnswer {
  /**
   * The content for the variation.
   */
  body?: DocumentBodyWithHighlight;
  /**
   * The context values associated with the variation.
   */
  contexts: KnowledgeGuestDocumentVariationContext[];
  /**
   * The creation date-time for the document variation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The last modification date-time for the document variation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The reference to document to which the variation is associated.
   * @readonly
   */
  document?: AddressableEntityRef;
  /**
   * The version of the document.
   */
  documentVersion?: AddressableEntityRef;
  /**
   * The globally unique identifier for the variation.
   * @readonly
   */
  id?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface KnowledgeGuestDocumentVariationContext {
  /**
   * The knowledge context associated with the variation.
   */
  context: AddressableEntityRef;
  /**
   * The list of knowledge context values associated with the variation.
   */
  values: AddressableEntityRef[];
}

export interface KnowledgeGuestDocumentVersionReference {
  /**
   * The globally unique identifier for the document.
   * @readonly
   */
  id?: string;
  /**
   * The globally unique identifier for the version of the document.
   */
  versionId: string;
}

export interface KnowledgeGuestDocumentView {
  /**
   * The variation of the viewed document.
   */
  documentVariationId: string;
  /**
   * The version of the viewed document.
   */
  documentVersionId: string;
  /**
   * The type of the query that surfaced the document.
   * Allowed values: Unknown, Article, AutoSearch, Category, ManualSearch, Recommendation, Suggestion, ExpandedArticle
   */
  queryType?: "Unknown" | "Article" | "AutoSearch" | "Category" | "ManualSearch" | "Recommendation" | "Suggestion" | "ExpandedArticle";
  /**
   * The search that surfaced the viewed document.
   */
  searchId?: string;
  /**
   * The method how knowledge was surfaced. Article: Full article was shown. Snippet: A snippet from the article was shown. Highlight: A highlighted answer in a snippet was shown.Generative: A generated answer in a snippet was shown.
   * Allowed values: Unknown, Article, Snippet, Highlight, Generative
   */
  surfacingMethod?: "Unknown" | "Article" | "Snippet" | "Highlight" | "Generative";
}

export interface KnowledgeGuestSearchClientApplication {
  /**
   * Application details when type is Assistant.
   */
  assistant?: EntityReference;
  /**
   * Application details when type is BotFlow.
   */
  botFlow?: EntityReference;
  /**
   * Application details when type is MessengerKnowledgeApp or SupportCenter.
   */
  deployment?: EntityReference;
  /**
   * Application type.
   * Allowed values: Assistant, BotFlow, MessengerKnowledgeApp, SmartAdvisor, SupportCenter
   */
  type: "Assistant" | "BotFlow" | "MessengerKnowledgeApp" | "SmartAdvisor" | "SupportCenter";
}

export interface KnowledgeGuestSearchDocumentResponse {
  /**
   * List of alternate phrases related to the title which improves search results.
   */
  alternatives?: KnowledgeDocumentAlternative[];
  /**
   * The answer to the query.
   */
  answer?: string;
  /**
   * The reference to category associated with the document.
   * @readonly
   */
  category?: GuestCategoryReference;
  /**
   * The user who created the document.
   * @readonly
   */
  createdBy?: UserReference;
  /**
   * Document creation date-time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Document import date-time, or null if was not imported. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateImported?: string;
  /**
   * Document last modification date-time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The date on which the document was last published. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  datePublished?: string;
  /**
   * The version of the document.
   */
  documentVersion?: AddressableEntityRef;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The last published version number of the document.
   */
  lastPublishedVersionNumber?: number;
  /**
   * The user who modified the document.
   * @readonly
   */
  modifiedBy?: UserReference;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * ID of the guest session.
   * @readonly
   */
  sessionId?: string;
  /**
   * State of the document.
   * Allowed values: Draft, Published, Archived
   */
  state?: "Draft" | "Published" | "Archived";
  /**
   * Document title, having a limit of 500 words.
   */
  title?: string;
  /**
   * Variations of the document.
   */
  variations?: KnowledgeGuestDocumentVariationAnswer[];
  /**
   * Indicates if the knowledge document should be included in search results.
   */
  visible?: boolean;
}

export interface KnowledgeGuestSession {
  /**
   * The app where the session is started.
   */
  app: KnowledgeGuestSessionApp;
  /**
   * The session contexts.
   */
  contexts?: KnowledgeGuestSessionContext[];
  /**
   * An arbitrary ID for the customer starting the session. Used to track multiple sessions started by the same customer.
   */
  customerId: string;
  /**
   * Session ID.
   * @readonly
   */
  id?: string;
  /**
   * Journey session ID. Used to get the segments of the customer to filter search results.
   */
  journeySessionId?: string;
  /**
   * URL of the page where the session is started.
   */
  pageUrl?: string;
}

export interface KnowledgeGuestSessionApp {
  /**
   * App deployment ID.
   */
  deploymentId: string;
  /**
   * App type.
   * Allowed values: MessengerKnowledgeApp, SupportCenter
   */
  type: "MessengerKnowledgeApp" | "SupportCenter";
}

export interface KnowledgeGuestSessionContext {
  /**
   * The context id associated with the session.
   */
  id: string;
  /**
   * The list of knowledge context values associated with the session.
   */
  values: Entity[];
}

export interface KnowledgeImportJobError {
  code?: string;
  contextId?: string;
  details?: Detail[];
  /**
   * Index of the faulty document.
   */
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
  /**
   * List of errors occurred during processing import.
   */
  errors?: KnowledgeImportJobError[];
  /**
   * Statistics related to the import job.
   */
  statistics?: KnowledgeImportJobStatistics;
}

export interface KnowledgeImportJobRequest {
  /**
   * File type of the document
   * Allowed values: Json, Csv, Xlsx
   */
  fileType: "Json" | "Csv" | "Xlsx";
  /**
   * Additional optional settings
   */
  settings?: KnowledgeImportJobSettings;
  /**
   * If enabled pre-validation step will be skipped.
   */
  skipConfirmationStep?: boolean;
  /**
   * Upload key
   */
  uploadKey: string;
}

export interface KnowledgeImportJobResponse {
  /**
   * The user who created the operation
   * @readonly
   */
  createdBy?: UserReference;
  /**
   * Created date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Last modified date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The URL of the location at which the caller can download the imported file.
   */
  downloadURL?: string;
  /**
   * The URL of the location at which the caller can download the entities in json format that failed during the import.
   */
  failedEntitiesURL?: string;
  /**
   * File type of the document
   * Allowed values: Json, Csv, Xlsx
   */
  fileType: "Json" | "Csv" | "Xlsx";
  /**
   * Id of the import job
   * @readonly
   */
  id?: string;
  /**
   * Knowledge base which document import does belong to
   * @readonly
   */
  knowledgeBase?: KnowledgeBase;
  /**
   * Report of the import job
   * @readonly
   */
  report?: KnowledgeImportJobReport;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Additional optional settings
   */
  settings?: KnowledgeImportJobSettings;
  /**
   * If enabled pre-validation step will be skipped.
   */
  skipConfirmationStep?: boolean;
  /**
   * Status of the import job
   * Allowed values: Created, ValidationInProgress, ValidationCompleted, ValidationFailed, Started, InProgress, Completed, PartialCompleted, Failed, AbortRequested, Aborted
   * @readonly
   */
  status?: "Created" | "ValidationInProgress" | "ValidationCompleted" | "ValidationFailed" | "Started" | "InProgress" | "Completed" | "PartialCompleted" | "Failed" | "AbortRequested" | "Aborted";
  /**
   * Upload key
   */
  uploadKey: string;
}

export interface KnowledgeImportJobSettings {
  /**
   * If specified, import will override the category of the imported documents.
   */
  categoryId?: string;
  /**
   * If enabled import creates a new document even if update is available.
   */
  importAsNew?: boolean;
  /**
   * If specified, import will add this labels to the imported documents.
   */
  labelIds?: string[];
  /**
   * If specified, import will override the visibility of the imported documents.
   */
  visible?: boolean;
}

export interface KnowledgeImportJobStatistics {
  /**
   * Number of categories failed to import.
   */
  countCategoryImportFailure?: number;
  /**
   * Number of imported categories.
   */
  countCategoryImportSuccess?: number;
  /**
   * Number of categories that failed validation for import.
   */
  countCategoryValidationFailure?: number;
  /**
   * Number of categories that validated successfully for import.
   */
  countCategoryValidationSuccess?: number;
  /**
   * Number of documents will be created by the import.
   */
  countDocumentImportActivityCreate?: number;
  /**
   * Number of documents will be updated by the import.
   */
  countDocumentImportActivityUpdate?: number;
  /**
   * Number of documents failed to import.
   */
  countDocumentImportFailure?: number;
  /**
   * Number of imported documents.
   */
  countDocumentImportSuccess?: number;
  /**
   * Number of documents will be imported as draft.
   */
  countDocumentStateDraft?: number;
  /**
   * Number of documents will be imported as published.
   */
  countDocumentStatePublished?: number;
  /**
   * Number of documents that failed validation for import.
   */
  countDocumentValidationFailure?: number;
  /**
   * Number of documents that validated successfully for import.
   */
  countDocumentValidationSuccess?: number;
  /**
   * Number of labels failed to import.
   */
  countLabelImportFailure?: number;
  /**
   * Number of imported labels.
   */
  countLabelImportSuccess?: number;
  /**
   * Number of labels that failed validation for import.
   */
  countLabelValidationFailure?: number;
  /**
   * Number of labels that validated successfully for import.
   */
  countLabelValidationSuccess?: number;
  /**
   * Shows whether the import treated as migration or not.
   */
  migrationDetected?: boolean;
}

export interface KnowledgeIntegrationFilter {
  /**
   * Filter action.
   * Allowed values: None, FilterUpdate
   */
  action?: "None" | "FilterUpdate";
  /**
   * Filter name, which is the name of a setting in a knowledge source.
   * Allowed values: categories, channel, knowledgeBaseIds
   */
  name?: "categories" | "channel" | "knowledgeBaseIds";
  /**
   * Filter type.
   * Allowed values: SingleSelect, MultiSelect
   */
  type?: "SingleSelect" | "MultiSelect";
  /**
   * Available options of the filter setting.
   */
  values?: KnowledgeIntegrationFilterValue[];
}

export interface KnowledgeIntegrationFilterValue {
  /**
   * The key that can be used as a value of a filter setting in a knowledge source.
   */
  key?: string;
  /**
   * The display label of the filter value.
   */
  value?: string;
}

export interface KnowledgeIntegrationOptionsResponse {
  /**
   * Filter setting options available for a knowledge source.
   */
  filters?: KnowledgeIntegrationFilter[];
}

export interface KnowledgeIntegrationReference {
  /**
   * The globally unique identifier for the integration.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface KnowledgeOperationSource {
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
   * The source type.
   * Allowed values: Salesforce, ServiceNow
   */
  type?: "Salesforce" | "ServiceNow";
}

export interface KnowledgeParseImportResult {
  /**
   * Error information about the failures.
   */
  errors?: ErrorBody[];
  /**
   * Number of articles failed to import.
   */
  failure: number;
  /**
   * Number of imported articles.
   */
  success: number;
}

export interface KnowledgeParseJobRequest {
  /**
   * Hinted titles for the parser.
   */
  hints?: string[];
  /**
   * Upload key
   */
  uploadKey: string;
}

export interface KnowledgeParseJobRequestImport {
  /**
   * Override of the result of the parse.
   */
  edits?: KnowledgeParseRecord[];
  /**
   * Excluded results.
   */
  excludes?: string[];
}

export interface KnowledgeParseJobRequestPatch {
  /**
   * Hinted titles for the parser.
   */
  hints?: string[];
}

export interface KnowledgeParseJobResponse {
  /**
   * The user who created the operation
   */
  createdBy?: UserReference;
  /**
   * Created date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Last modified date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The URL of the location at which the caller can download the original html file.
   */
  downloadURL?: string;
  /**
   * Hinted titles for the parser.
   */
  hints?: string[];
  /**
   * Id of the parse job
   * @readonly
   */
  id?: string;
  /**
   * Result of the import phase
   * @readonly
   */
  importResult?: KnowledgeParseImportResult;
  /**
   * Results of the parse
   * @readonly
   */
  parseResults?: KnowledgeParseRecord[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Status of the parse job
   * Allowed values: ReadyToParse, ParseInProgress, ParseCompleted, ReadyToImport, ImportInProgress, ImportCompleted, ImportPartialCompleted, ImportFailed
   * @readonly
   */
  status?: "ReadyToParse" | "ParseInProgress" | "ParseCompleted" | "ReadyToImport" | "ImportInProgress" | "ImportCompleted" | "ImportPartialCompleted" | "ImportFailed";
}

export interface KnowledgeParseRecord {
  /**
   * Parsed article content.
   */
  body?: DocumentBody;
  /**
   * Unique id for the parsed data.
   */
  id?: string;
  /**
   * Parsed article title.
   */
  title?: string;
}

export interface KnowledgeRetrievedReference {
  /**
   * The confidence associated with retrieved reference respect to a search query.
   */
  confidence?: number;
  /**
   * The file name from which reference is retrieved
   */
  fileName?: string;
  /**
   * The matching text for search query.
   */
  text?: string;
  /**
   * The url of the file.
   */
  url?: string;
  /**
   * Indicates whether a retrieved reference is used for answer generation
   */
  usedForGeneration?: boolean;
}

export interface KnowledgeSearchClientApplication {
  /**
   * Application details when type is Assistant.
   */
  assistant?: AddressableEntityRef;
  /**
   * Application details when type is BotFlow.
   */
  botFlow?: AddressableEntityRef;
  /**
   * Application details when type is MessengerKnowledgeApp or SupportCenter.
   */
  deployment?: AddressableEntityRef;
  /**
   * Application type.
   * Allowed values: Assistant, BotFlow, MessengerKnowledgeApp, SmartAdvisor, SupportCenter
   */
  type: "Assistant" | "BotFlow" | "MessengerKnowledgeApp" | "SmartAdvisor" | "SupportCenter";
}

export interface KnowledgeSearchDocumentResponse {
  /**
   * List of alternate phrases related to the title which improves search results.
   */
  alternatives?: KnowledgeDocumentAlternative[];
  /**
   * The answer to the query.
   */
  answer?: string;
  /**
   * The reference to category associated with the document.
   */
  category?: CategoryResponse;
  /**
   * The user who created the document.
   * @readonly
   */
  createdBy?: UserReference;
  /**
   * Document creation date-time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Document import date-time, or null if was not imported. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateImported?: string;
  /**
   * Document last modification date-time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The date on which the document was last published. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  datePublished?: string;
  /**
   * The version of the document.
   */
  documentVersion?: AddressableEntityRef;
  /**
   * The reference to external id associated with the document.
   */
  externalId?: string;
  /**
   * The URL to external document.
   */
  externalUrl?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Knowledge base to which the document belongs to.
   */
  knowledgeBase?: KnowledgeBaseReference;
  /**
   * The references to labels associated with the document.
   */
  labels?: LabelResponse[];
  /**
   * The last published version number of the document.
   */
  lastPublishedVersionNumber?: number;
  /**
   * The user who modified the document.
   * @readonly
   */
  modifiedBy?: UserReference;
  /**
   * Whether the document is read-only.
   */
  readonly?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The reference to source associated with the document.
   */
  source?: AddressableEntityRef;
  /**
   * State of the document.
   * Allowed values: Draft, Published, Archived
   */
  state?: "Draft" | "Published" | "Archived";
  /**
   * Document title, having a limit of 500 words.
   */
  title?: string;
  /**
   * Variations of the document.
   */
  variations?: KnowledgeDocumentSearchVariation[];
  /**
   * Indicates if the knowledge document should be included in search results.
   */
  visible?: boolean;
}

export interface KnowledgeSearchPreviewRequest {
  /**
   * The touchpoint application to simulate for the preview.
   */
  application?: V3KnowledgeSearchPreviewClientApplication;
  /**
   * The channel context to simulate for the preview.
   */
  conversationContext?: KnowledgeV3PreviewConversationContext;
  /**
   * List of conversation turns to use for stateful search.
   */
  conversationTurns?: KnowledgeConversationTurn[];
  /**
   * Composite tag filter applied to the search preview.
   */
  filter?: V3SourceTagFilter;
  /**
   * Setting for answer generation.
   */
  generationSetting: KnowledgeGenerationSetting;
  /**
   * Query to search content in the knowledge sources.
   */
  query: string;
  /**
   * Source information to search upon.
   */
  sources: V3SourceRef[];
  /**
   * Indicates if stateful search and generation is enabled for the knowledge setting.
   */
  stateful?: boolean;
}

export interface KnowledgeSearchPreviewResponse {
  /**
   * The touchpoint application used for the preview.
   */
  application?: V3KnowledgeSearchPreviewClientApplication;
  /**
   * The channel context used for the preview.
   */
  conversationContext?: KnowledgeV3PreviewConversationContext;
  /**
   * Query to search content in the knowledge base.
   */
  query?: string;
  /**
   * Content matching the search query.
   * @readonly
   */
  result?: KnowledgeSearchResult;
  /**
   * The globally unique identifier for the search.
   * @readonly
   */
  searchId?: string;
  /**
   * The sessionId for search request.
   * @readonly
   */
  sessionId?: string;
}

export interface KnowledgeSearchResult {
  /**
   * Reason the search request did not produce an answer or relevant content.
   * Allowed values: unknown, invalidQuery, rateLimitExceeded, modelTimeout, promptInjection, noCitations, invalidAnswerFormat, unanswerable, postProcessingRejected, similarToConversation, ignorablePhrase, modelError, noChunksFound, answerGenerationTimeout
   */
  failureReason?: string;
  /**
   * The generated answer for search query.
   */
  generatedAnswer?: string;
  /**
   * A detailed error message describing the failureReason.
   */
  message?: string;
  /**
   * The retrieved references for the search query.
   */
  retrievedReferences?: KnowledgeRetrievedReference[];
}

export interface KnowledgeSettingListing {
  entities?: KnowledgeSettingsResponse[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface KnowledgeSettingsRequest {
  /**
   * Knowledge setting description.
   */
  description?: string;
  /**
   * Composite tag filter of search results.
   */
  filter?: V3SourceTagFilter;
  /**
   * Setting for answer generation.
   */
  generationSetting?: KnowledgeGenerationSetting;
  /**
   * Knowledge setting name.
   */
  name: string;
  /**
   * Knowledge source information to search upon.
   */
  sources: V3SourceRef[];
  /**
   * Indicates if stateful search and generation is enabled for the knowledge setting.
   */
  stateful?: boolean;
}

export interface KnowledgeSettingsResponse {
  /**
   * Knowledge setting created date-time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Knowledge setting last modification date-time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * Knowledge setting description.
   */
  description?: string;
  /**
   * Composite tag filter of search results.
   */
  filter?: V3SourceTagFilter;
  /**
   * Settings for answer generation.
   */
  generationSetting?: KnowledgeGenerationSetting;
  /**
   * Knowledge Setting Id.
   */
  id?: string;
  /**
   * The user who modified the knowledge setting.
   */
  modifiedBy?: UserReference;
  /**
   * Knowledge Setting Name.
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Knowledge source information searched upon.
   */
  sources?: V3SourceRef[];
  /**
   * Indicates if stateful search and generation is enabled for the knowledge setting.
   */
  stateful?: boolean;
}

export interface KnowledgeSourcesSearchRequest {
  /**
   * The client application details from which search requested.
   */
  application?: V3KnowledgeSearchClientApplication;
  /**
   * Conversation context information if the search is initiated in the context of a conversation.
   */
  conversationContext?: KnowledgeV3ConversationContext;
  /**
   * List of conversation turns to use for stateful search.
   */
  conversationTurns?: KnowledgeConversationTurn[];
  /**
   * The language to use for answer generation.
   * Allowed values: ar-AE, cs-CZ, da-DK, de-AT, de-CH, de-DE, en-AU, en-CA, en-GB, en-HK, en-IE, en-IN, en-NZ, en-PH, en-SG, en-US, en-ZA, es-AR, es-CO, es-ES, es-MX, es-US, fi-FI, fr-BE, fr-CA, fr-CH, fr-FR, hi-IN, hu-HU, it-IT, ja-JP, ko-KR, nb-NO, nl-BE, nl-NL, pt-BR, pt-PT, sv-SE, tr-TR, el-GR, fil-PH, he-IL, ms-MY, pl-PL, th-TH
   */
  generationLanguage?: string;
  /**
   * Knowledge Setting Id to use for search request.
   */
  knowledgeSettingId: string;
  /**
   * Input query to search content on the knowledge setting.
   */
  query: string;
  /**
   * The type of the query that initiates the search.
   * Allowed values: AutoSearch, ManualSearch
   */
  queryType?: "AutoSearch" | "ManualSearch";
  /**
   * The session id for search request.
   */
  sessionId?: string;
}

export interface KnowledgeSourcesSearchResponse {
  /**
   * Indicates if answer generation was enabled for the setting.
   * @readonly
   */
  answerGeneration?: boolean;
  /**
   * The client application details from which search happened.
   * @readonly
   */
  application?: V3KnowledgeSearchClientApplication;
  /**
   * Conversation context information if the search is initiated in the context of a conversation.
   * @readonly
   */
  conversationContext?: KnowledgeV3ConversationContextResponse;
  /**
   * The language used for answer generation.
   * Allowed values: ar-AE, cs-CZ, da-DK, de-AT, de-CH, de-DE, en-AU, en-CA, en-GB, en-HK, en-IE, en-IN, en-NZ, en-PH, en-SG, en-US, en-ZA, es-AR, es-CO, es-ES, es-MX, es-US, fi-FI, fr-BE, fr-CA, fr-CH, fr-FR, hi-IN, hu-HU, it-IT, ja-JP, ko-KR, nb-NO, nl-BE, nl-NL, pt-BR, pt-PT, sv-SE, tr-TR, el-GR, fil-PH, he-IL, ms-MY, pl-PL, th-TH
   * @readonly
   */
  generationLanguage?: string;
  /**
   * Knowledge Setting Id used for the search request.
   * @readonly
   */
  knowledgeSettingId?: string;
  /**
   * Query to search content in the knowledge base.
   */
  query?: string;
  /**
   * The type of the query that initiates the search.
   * Allowed values: AutoSearch, ManualSearch
   * @readonly
   */
  queryType?: "AutoSearch" | "ManualSearch";
  /**
   * Content matching the search query.
   * @readonly
   */
  result?: KnowledgeSearchResult;
  /**
   * The globally unique identifier for the search.
   * @readonly
   */
  searchId?: string;
  /**
   * The sessionId for search request.
   * @readonly
   */
  sessionId?: string;
}

export interface KnowledgeSyncJobReport {
  /**
   * List of errors occurred during processing sync.
   */
  errors?: ErrorBody[];
  /**
   * Statistics related to the sync job.
   */
  statistics?: KnowledgeSyncJobStatistics;
}

export interface KnowledgeSyncJobRequest {
  /**
   * Knowledge integration source id.
   */
  sourceId?: string;
  /**
   * Upload key
   */
  uploadKey: string;
}

export interface KnowledgeSyncJobResponse {
  /**
   * The user who created the operation
   */
  createdBy?: UserReference;
  /**
   * The timestamp of when the export began. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The timestamp of when the export stopped. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The URL of the location at which the caller can download the sync file, when available.
   */
  downloadURL?: string;
  /**
   * The URL of the location at which the caller can download the entities in json format that failed during the sync.
   */
  failedEntitiesURL?: string;
  /**
   * Id of the sync job.
   */
  id?: string;
  /**
   * Knowledge base which document export belongs to.
   */
  knowledgeBase?: KnowledgeBaseReference;
  /**
   * Report of the sync job
   */
  report?: KnowledgeSyncJobReport;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Source of the sync job.
   */
  source?: KnowledgeOperationSource;
  /**
   * The status of the export job.
   * Allowed values: Created, ValidationInProgress, ValidationCompleted, ValidationFailed, Started, InProgress, Completed, PartialCompleted, Failed, AbortRequested, Aborted
   */
  status?: "Created" | "ValidationInProgress" | "ValidationCompleted" | "ValidationFailed" | "Started" | "InProgress" | "Completed" | "PartialCompleted" | "Failed" | "AbortRequested" | "Aborted";
  uploadKey?: string;
}

export interface KnowledgeSyncJobStatistics {
  /**
   * Number of categories failed to delete.
   */
  countCategoryDeleteFailure?: number;
  /**
   * Number of successfully deleted categories.
   */
  countCategoryDeleteSuccess?: number;
  /**
   * Number of categories failed to import.
   */
  countCategoryImportFailure?: number;
  /**
   * Number of imported categories.
   */
  countCategoryImportSuccess?: number;
  /**
   * Number of documents failed to delete.
   */
  countDocumentDeleteFailure?: number;
  /**
   * Number of documents will be deleted by the sync.
   */
  countDocumentDeleteSuccess?: number;
  /**
   * Number of documents will be created by the sync.
   */
  countDocumentImportActivityCreate?: number;
  /**
   * Number of documents will be updated by the sync.
   */
  countDocumentImportActivityUpdate?: number;
  /**
   * Number of documents failed to import.
   */
  countDocumentImportFailure?: number;
  /**
   * Number of imported documents.
   */
  countDocumentImportSuccess?: number;
  /**
   * Number of documents will be imported as draft.
   */
  countDocumentStateDraft?: number;
  /**
   * Number of documents will be imported as published.
   */
  countDocumentStatePublished?: number;
  /**
   * Number of labels failed to delete.
   */
  countLabelDeleteFailure?: number;
  /**
   * Number of successfully deleted labels.
   */
  countLabelDeleteSuccess?: number;
  /**
   * Number of labels failed to import.
   */
  countLabelImportFailure?: number;
  /**
   * Number of imported labels.
   */
  countLabelImportSuccess?: number;
}

export interface KnowledgeSyncRequest {
}

export interface KnowledgeV3ConversationContext {
  /**
   * The unique identifier of the conversation.
   */
  conversationId: string;
  /**
   * The external contact identifier of the end-user participant.
   */
  externalContactId?: string;
  /**
   * The media type of the conversation.
   * Allowed values: Call, Chat, Email, Message, Voice
   */
  mediaType?: "Call" | "Chat" | "Email" | "Message" | "Voice";
  /**
   * The message type of the conversation.
   * Allowed values: Unknown, Phone, SMS, GenesysChatWidget, FacebookMessenger, WeChat, Whatsapp, AppleBusinessChat, Telegram, Slack, Signal, Line, Discord, TwitterDirectMessage, Other, Open, Instagram, Apple
   */
  messageType?: string;
  /**
   * The unique identifier of the queue used to assign the interaction to the user.
   */
  queueId?: string;
}

export interface KnowledgeV3ConversationContextResponse {
  /**
   * The conversation.
   */
  conversation: AddressableEntityRef;
  /**
   * The end-user participant of the conversation.
   */
  externalContact?: AddressableEntityRef;
  /**
   * The media type of the conversation.
   * Allowed values: Call, Chat, Email, Message, Voice
   */
  mediaType?: "Call" | "Chat" | "Email" | "Message" | "Voice";
  /**
   * The queue used to assign the interaction to the user.
   */
  queue?: AddressableEntityRef;
}

export interface KnowledgeV3PreviewConversationContext {
  /**
   * The media type to simulate for the preview.
   * Allowed values: Voice, Message
   */
  mediaType: "Voice" | "Message";
}

export interface LabelCreateRequest {
  /**
   * The color for the label.
   */
  color: string;
  /**
   * The external id associated with the label.
   */
  externalId?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The name of the label.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface LabelListing {
  entities?: LabelResponse[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface LabelResponse {
  /**
   * The color of the label.
   */
  color?: string;
  /**
   * The creation date and time of the label. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The last modification date and time of the label. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * Number of documents assigned to this label.
   */
  documentCount?: number;
  /**
   * The external id associated with the label.
   */
  externalId?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The name of the label.
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface LabelUpdateRequest {
  /**
   * The color for the label.
   */
  color?: string;
  /**
   * The external id associated with the label.
   */
  externalId?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The name of the label.
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface Limit {
  key?: string;
  /**
   * Allowed values: agent.assistant, agentic.intent.classifier, agentic.virtual.agents, ai.inference, analytics.agents, analytics.alerting, analytics.data.extraction, analytics, analytics.realtime, analytics.reporting.settings, anomaly.detection, architect, audiohook, audiohook.monitor, audit, auth.api, authorization, automation.testing, bots, bots.voice, business.rules, callback, case.management, cobrowse, content.management, conversation, copilot, dataactions, datatables, directory, dsar, email, employee.engagement, event.orchestration, external.contacts, external.events.data.ingestion, gamification, gcv, gdpr, groups, guides, historical.adherence, infrastructureascode, integrations, intent.miner, internal.messaging, journey, knowledge, language.understanding, learning, limit.registry, marketplace, mcp.analytics.aggregates, mcp, media.communications, messaging, micro.frontend, multi.org, notifications, onboarding, organization.notice, outbound, platform.api, predictive.routing, presence, quality, recording, response.management, routing, scim, screen.monitoring, sda, search, secondary.automation.testing, skills, social.media, speech.and.text.analytics, speech.integration, supportability, task.management, telephony.configuration, usage, users, users.rules, video, voice.transcription, web.deployments, web.messaging, webchat, webhooks, workforce.management.adherence, workforce.management.agent.availability, workforce.management.forecast, workforce.management, workforce.management.scheduling.preferences, workforce.management.self.schedule, workforce.management.shift.trading, system
   */
  namespace?: string;
  value?: number;
}

export interface OperationCreatorUserResponse {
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
   * Type of the operation creator entity: User or OAuthClient
   * Allowed values: User, OAuthClient
   */
  type?: "User" | "OAuthClient";
}

export interface OperationListing {
  entities?: OperationResponse[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface OperationResponse {
  /**
   * The user who created the operation.
   */
  createdBy?: UserReference;
  /**
   * Operation creation date-time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Operation last modification date-time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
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
   * Source of the operation.
   */
  source?: KnowledgeOperationSource;
  /**
   * Status of the operation.
   */
  status?: string;
  /**
   * Type of the operation.
   * Allowed values: Import, Export, Parse, Sync
   */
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
  /**
   * Id of the document to be linked
   */
  documentId: string;
  /**
   * Id of the phrase to be linked
   */
  phraseId: string;
}

export interface PresentedKnowledgeDocument {
  /**
   * The ID of the document.
   */
  documentId: string;
  /**
   * The variation of the document.
   */
  documentVariationId: string;
  /**
   * The version of the document.
   */
  documentVersionId: string;
  /**
   * The method how knowledge was surfaced. Article: Full article was shown. Snippet: A snippet from the article was shown. Highlight: A highlighted answer in a snippet was shown.Generative: A generated answer in a snippet was shown.
   * Allowed values: Unknown, Article, Snippet, Highlight, Generative
   */
  surfacingMethod?: "Unknown" | "Article" | "Snippet" | "Highlight" | "Generative";
}

export interface SalesforceSettings {
  /**
   * The base URL to resources.
   */
  baseUrl?: string;
  /**
   * Filter source by categories.
   */
  categories?: string[];
  /**
   * Filter source by channel.
   * Allowed values: App, Pkb, Csp, Prm
   */
  channel?: "App" | "Pkb" | "Csp" | "Prm";
  /**
   * Filter source by language.
   */
  language?: string;
}

export interface SalesforceSourceRequest {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The integration associated with the source.
   */
  integrationId?: string;
  /**
   * The name of the integration source.
   */
  name: string;
  /**
   * The schedule period of the source in hours. Must be at least 6 and at most 48 hours.
   * Minimum: 6
   * Maximum: 48
   */
  schedulePeriod?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The settings of the source.
   */
  settings?: SalesforceSettings;
}

export interface SalesforceSourceResponse {
  /**
   * Source creation date-time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Source last modification date-time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The reference to the integration associated with the source.
   */
  integration?: KnowledgeIntegrationReference;
  /**
   * Additional information about the last synchronization of the source.
   */
  lastSync?: SourceLastSync;
  /**
   * Name of the source.
   */
  name?: string;
  /**
   * The schedule period of the source in hours.
   */
  schedulePeriod?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The settings of the source.
   */
  settings?: SalesforceSettings;
  /**
   * The source type.
   * Allowed values: Salesforce, ServiceNow
   */
  type?: "Salesforce" | "ServiceNow";
}

export interface SearchUpdateRequest {
  /**
   * Mark the search as answered/unanswered
   */
  answered: boolean;
  /**
   * The selected search result chosen as the answer.
   */
  selectedAnswer?: SelectedAnswer;
  /**
   * The search results selected as answers
   */
  selectedAnswers?: SelectedAnswer[];
  /**
   * The unique identifier of this session
   * @readonly
   */
  sessionId?: string;
}

export interface SelectedAnswer {
  /**
   * The search result document chosen as the answer.
   */
  document: AddressableEntityRef;
}

export interface ServiceNowSettings {
  /**
   * The base URL to resources.
   */
  baseUrl?: string;
  /**
   * Filter source by categories.
   */
  categories?: string[];
  /**
   * Filter source by knowledge base ids.
   */
  knowledgeBaseIds?: string[];
  /**
   * Filter source by language.
   */
  language?: string;
}

export interface ServiceNowSourceRequest {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The integration associated with the source.
   */
  integrationId?: string;
  /**
   * The name of the integration source.
   */
  name: string;
  /**
   * The schedule period of the source in hours. Must be at least 6 and at most 48 hours.
   * Minimum: 6
   * Maximum: 48
   */
  schedulePeriod?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The settings of the source.
   */
  settings?: ServiceNowSettings;
}

export interface ServiceNowSourceResponse {
  /**
   * Source creation date-time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Source last modification date-time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The reference to the integration associated with the source.
   */
  integration?: KnowledgeIntegrationReference;
  /**
   * Additional information about the last synchronization of the source.
   */
  lastSync?: SourceLastSync;
  /**
   * Name of the source.
   */
  name?: string;
  /**
   * The schedule period of the source in hours.
   */
  schedulePeriod?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The settings of the source.
   */
  settings?: ServiceNowSettings;
  /**
   * The source type.
   * Allowed values: Salesforce, ServiceNow
   */
  type?: "Salesforce" | "ServiceNow";
}

export interface SharepointAuthenticationProperties {
  /**
   * The authentication URL for the connection.
   */
  authenticationUrl?: string;
  /**
   * The client ID for the connection.
   */
  clientId?: string;
  /**
   * The redirect URL for the connection.
   */
  redirectUrl?: string;
  /**
   * The tenant ID for the connection.
   */
  tenantId?: string;
}

export interface SourceBaseResponse {
  /**
   * Source creation date-time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Source last modification date-time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The reference to the integration associated with the source.
   */
  integration?: KnowledgeIntegrationReference;
  /**
   * Additional information about the last synchronization of the source.
   */
  lastSync?: SourceLastSync;
  /**
   * Name of the source.
   */
  name?: string;
  /**
   * The schedule period of the source in hours.
   */
  schedulePeriod?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The source type.
   * Allowed values: Salesforce, ServiceNow
   */
  type?: "Salesforce" | "ServiceNow";
}

export interface SourceLastSync {
  /**
   * Last synchronization end-time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateEnded?: string;
  /**
   * Last synchronization start-time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStarted?: string;
  /**
   * Optional error message of the last synchronization.
   */
  error?: ErrorBody;
  /**
   * State of the last synchronization.
   * Allowed values: Success, Failed, InProgress, Unknown
   */
  state?: "Success" | "Failed" | "InProgress" | "Unknown";
}

export interface SourceSyncResponse {
  /**
   * Synchronization creation date-time for this source. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Synchronization last modification date-time for this source. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * Sync error.
   */
  error?: ErrorBody;
  /**
   * Knowledge base to which this synchronization belongs.
   */
  knowledgeBase?: AddressableEntityRef;
  /**
   * Source to which this synchronization belongs.
   */
  source?: AddressableEntityRef;
  /**
   * Sync state.
   * Allowed values: Success, Failed, InProgress, Unknown
   */
  state?: "Success" | "Failed" | "InProgress" | "Unknown";
}

export interface SyncStatusRequest {
  /**
   * New status for an existing sync operation
   * Allowed values: Created, ValidationInProgress, ValidationCompleted, ValidationFailed, Started, InProgress, Completed, PartialCompleted, Failed, AbortRequested, Aborted
   */
  status: "Created" | "ValidationInProgress" | "ValidationCompleted" | "ValidationFailed" | "Started" | "InProgress" | "Completed" | "PartialCompleted" | "Failed" | "AbortRequested" | "Aborted";
}

export interface UnansweredGroup {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Knowledge base unanswered group label
   */
  label?: string;
  /**
   * Represents a list of phrase groups inside an unanswered group
   */
  phraseGroups?: UnansweredPhraseGroup[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Statistics object containing the various hit counts for an unanswered group
   */
  statistics?: KnowledgeGroupStatistics;
  /**
   * Represents a list of documents that may be linked to an unanswered group
   */
  suggestedDocuments?: UnansweredGroupSuggestedDocument[];
}

export interface UnansweredGroupSuggestedDocument {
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

export interface UnansweredGroups {
  entities?: UnansweredGroup[];
}

export interface UnansweredPhrase {
  /**
   * Id of an unanswered phrase
   */
  id?: string;
  /**
   * Phrase text of an unanswered phrase
   */
  text?: string;
  /**
   * Hit count of an unlinked phrase
   */
  unlinkedPhraseHitCount?: number;
}

export interface UnansweredPhraseGroup {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Knowledge base phrase group label
   */
  label?: string;
  /**
   * List of unanswered phrases in a phrase group
   */
  phrases?: UnansweredPhrase[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Unique phrase count of the unlinked phrase group
   */
  unlinkedPhraseCount?: number;
  /**
   * Hit count of the unlinked phrase group
   */
  unlinkedPhraseHitCount?: number;
}

export interface UnansweredPhraseGroupPatchRequestBody {
  /**
   * The end date to be used for filtering phrases. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateEnd?: string;
  /**
   * The start date to be used for filtering phrases. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateStart?: string;
  /**
   * List of phrases and documents to be linked
   */
  phraseAssociations: PhraseAssociations[];
}

export interface UnansweredPhraseGroupUpdateResponse {
  /**
   * Knowledge base unanswered group response
   */
  group?: UnansweredGroup;
  /**
   * List of phrases and documents linked in the patch request
   */
  phraseAssociations?: PhraseAssociations[];
}

export interface UploadUrlRequest {
  /**
   * Content MD5 of the file to upload
   */
  contentMd5?: string;
  /**
   * The content type of the file to upload. Allows all MIME types
   */
  contentType?: string;
  /**
   * Name of the file to upload. It must not start with a dot and not end with a forward slash. Whitespace and the following characters are not allowed: \{^}%`]">[~<#|
   */
  fileName?: string;
  /**
   * Allowed values: AES256
   */
  serverSideEncryption?: "AES256";
  /**
   * The number of seconds the presigned URL is valid for (from 1 to 604800 seconds). If none provided, defaults to 600 seconds
   */
  signedUrlTimeoutSeconds?: number;
}

export interface UploadUrlResponse {
  /**
   * Required headers when uploading a file through PUT request to the URL
   * @readonly
   */
  headers?: Record<string, string>;
  /**
   * Key that identifies the file in the storage including the file name
   * @readonly
   */
  uploadKey?: string;
  /**
   * Presigned URL to PUT the file to
   * @readonly
   */
  url?: string;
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

export interface V3KnowledgeSearchClientApplication {
  /**
   * Application details when type is Assistant.
   */
  assistant?: AddressableEntityRef;
  /**
   * Application details when type is BotFlow.
   */
  botFlow?: AddressableEntityRef;
  /**
   * Application type.
   * Allowed values: BotFlow, SmartAdvisor
   */
  type: "BotFlow" | "SmartAdvisor";
}

export interface V3KnowledgeSearchPreviewClientApplication {
  /**
   * The application type to simulate for the preview.
   * Allowed values: BotFlow, SmartAdvisor
   */
  type: "BotFlow" | "SmartAdvisor";
}

export interface V3SourceCreateRequest {
  /**
   * The id of the connection related to the source. Required if type is Sharepoint.
   */
  connectionId?: string;
  /**
   * Filters that determine what documents are synced.
   */
  filters?: V3SourceFilter;
  /**
   * The name of the source.
   */
  name: string;
  /**
   * Settings that determine when the source starts a sync. Required if triggerType is Scheduled.
   */
  scheduleSettings?: V3SourceScheduleSettings;
  /**
   * The trigger type of the source. Default is Manual.
   * Allowed values: Scheduled, Manual
   */
  triggerType?: "Scheduled" | "Manual";
  /**
   * The type of the source. Required if connectionId is not specified, inherits the connection type otherwise.
   * Allowed values: Sharepoint, FileUpload
   */
  type?: "Sharepoint" | "FileUpload";
}

export interface V3SourceDetailedResponse {
  /**
   * The connectionId of the source.
   */
  connectionId?: string;
  /**
   * The user who created the source.
   */
  createdBy?: UserReference;
  /**
   * Source creation date-time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Source last modification date-time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * Additional details to the source's filters.
   */
  filterDetails?: V3SourceFilterDetails;
  /**
   * Filters that determine what documents are synced.
   */
  filters?: V3SourceFilter;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The last synchronization of the source.
   */
  lastSync?: V3SourceLastSynchronization;
  /**
   * The user who modified the document.
   */
  modifiedBy?: UserReference;
  /**
   * The name of the source.
   */
  name?: string;
  /**
   * Settings that determine when the source starts a sync.
   */
  scheduleSettings?: V3SourceScheduleSettings;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The current status of the source.
   * Allowed values: Active, Errored, Deleted
   */
  status?: "Active" | "Errored" | "Deleted";
  /**
   * The trigger type of the source.
   * Allowed values: Scheduled, Manual
   */
  triggerType?: "Scheduled" | "Manual";
  /**
   * The type of the source.
   * Allowed values: Sharepoint, FileUpload
   */
  type?: "Sharepoint" | "FileUpload";
}

export interface V3SourceExpandableListResponse {
  /**
   * The connection associated with the source. Needs to be expanded.
   */
  connection?: ConnectionResponse;
  /**
   * The connectionId of the source.
   */
  connectionId?: string;
  /**
   * The user who created the source.
   */
  createdBy?: UserReference;
  /**
   * Source creation date-time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Source last modification date-time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * Optional error details of an errored source.
   */
  error?: ErrorBody;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The last synchronization of the source.
   */
  lastSync?: V3SourceLastSynchronization;
  /**
   * The user who modified the document.
   */
  modifiedBy?: UserReference;
  /**
   * The name of the source.
   */
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The current status of the source.
   * Allowed values: Active, Errored, Deleted
   */
  status?: "Active" | "Errored" | "Deleted";
  /**
   * The trigger type of the source.
   * Allowed values: Scheduled, Manual
   */
  triggerType?: "Scheduled" | "Manual";
  /**
   * The type of the source.
   * Allowed values: Sharepoint, FileUpload
   */
  type?: "Sharepoint" | "FileUpload";
}

export interface V3SourceExpandableListing {
  entities?: V3SourceExpandableListResponse[];
}

export interface V3SourceExpandableResponse {
  /**
   * The connection associated with the source. Needs to be expanded.
   */
  connection?: ConnectionResponse;
  /**
   * The connectionId of the source.
   */
  connectionId?: string;
  /**
   * The user who created the source.
   */
  createdBy?: UserReference;
  /**
   * Source creation date-time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Source last modification date-time. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * Optional error details of an errored source.
   */
  error?: ErrorBody;
  /**
   * Additional details to the source's filters.
   */
  filterDetails?: V3SourceFilterDetails;
  /**
   * Filters that determine what documents are synced.
   */
  filters?: V3SourceFilter;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The last synchronization of the source.
   */
  lastSync?: V3SourceLastSynchronization;
  /**
   * The user who modified the document.
   */
  modifiedBy?: UserReference;
  /**
   * The name of the source.
   */
  name?: string;
  /**
   * Settings that determine when the source starts a sync.
   */
  scheduleSettings?: V3SourceScheduleSettings;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The current status of the source.
   * Allowed values: Active, Errored, Deleted
   */
  status?: "Active" | "Errored" | "Deleted";
  /**
   * The trigger type of the source.
   * Allowed values: Scheduled, Manual
   */
  triggerType?: "Scheduled" | "Manual";
  /**
   * The type of the source.
   * Allowed values: Sharepoint, FileUpload
   */
  type?: "Sharepoint" | "FileUpload";
}

export interface V3SourceFileCountEntry {
  /**
   * File names when includeFileNames is enabled.
   */
  fileNames?: string[];
  /**
   * Unique file count matching the tag filter for this source.
   */
  selectedTagsFileCount?: number;
  /**
   * Knowledge source reference for this entry.
   */
  source?: V3SourceRef;
  /**
   * Total unique file count for this source without tag filters.
   */
  totalFileCount?: number;
}

export interface V3SourceFileCountsRequest {
  /**
   * Composite tag filter.
   */
  filter?: V3SourceTagFilter;
  /**
   * When true, response may include fileNames per source.
   */
  includeFileNames?: boolean;
  /**
   * Source IDs used to scope the file count response.
   */
  sourceIds: string[];
}

export interface V3SourceFileCountsResponse {
  /**
   * Per-source file counts.
   */
  entities?: V3SourceFileCountEntry[];
}

export interface V3SourceFilter {
  /**
   * The folders from which to sync data.
   */
  folders: string[];
  /**
   * The site from which to sync data.
   */
  site: string;
}

export interface V3SourceFilterDetails {
  /**
   * Details about the folders associated with the Fabric Source.
   */
  folders?: V3SourceFolderDetails[];
  /**
   * Details about the site associated with the Fabric Source.
   */
  site?: V3SourceSiteDetails;
}

export interface V3SourceFolderDetails {
  /**
   * The folder's full path from the root.
   */
  fullPath?: string;
  /**
   * The folder's id.
   */
  id?: string;
  /**
   * The folder's display name.
   */
  name?: string;
}

export interface V3SourceLastSynchronization {
  /**
   * The end time of the synchronization. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateEnd?: string;
  /**
   * The end time of the interval to be synchronized from the source. Source item changes during that interval are included in this synchronization. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateSourceIntervalEnd?: string;
  /**
   * The start time of the interval to be synchronized from the source. Source item changes during that interval are included in this synchronization. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateSourceIntervalStart?: string;
  /**
   * The start time of the synchronization. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStart?: string;
  /**
   * The error that occurred during the synchronization.
   */
  error?: ErrorBody;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The status of the ingestion.
   * Allowed values: Unknown, InQueue, Starting, InProgress, Complete, Failed, Stopping, Stopped
   */
  ingestionStatus?: "Unknown" | "InQueue" | "Starting" | "InProgress" | "Complete" | "Failed" | "Stopping" | "Stopped";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Statistics of the synchronization.
   */
  statistics?: V3SynchronizationStatistics;
  /**
   * The status of the synchronization.
   * Allowed values: InQueue, InProgress, PostProcessing, Completed, Failed, Unknown, Cancelled, Throttled
   */
  status?: "InQueue" | "InProgress" | "PostProcessing" | "Completed" | "Failed" | "Unknown" | "Cancelled" | "Throttled";
  /**
   * The trigger type of the synchronization.
   * Allowed values: Scheduled, Manual, Unknown
   */
  triggerType?: "Scheduled" | "Manual" | "Unknown";
}

export interface V3SourceRef {
  /**
   * Source Id.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface V3SourceScheduleSettings {
  /**
   * The date-time value of the first sync run. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStart: string;
  /**
   * The time between syncs, in hours, until a new sync is run.
   */
  period: number;
}

export interface V3SourceSiteDetails {
  /**
   * The site's id.
   */
  id?: string;
  /**
   * The site's display name.
   */
  name?: string;
}

export interface V3SourceTagFilter {
  /**
   * Tags that must all be present (AND).
   */
  allOf?: string[];
  /**
   * OR groups ANDed together; within each group at least one tag must match.
   */
  anyOfGroups?: string[][];
  /**
   * Tags that must not be present on matching chunks.
   */
  noneOf?: string[];
}

export interface V3SourceTagResponse {
  /**
   * Tag name.
   */
  name?: string;
}

export interface V3SourceTagsGroupedEntry {
  /**
   * Knowledge source reference for this entry.
   */
  source?: V3SourceRef;
  /**
   * Distinct tags for this source.
   */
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
  /**
   * The name of the source.
   */
  name: string;
  /**
   * Settings that determine when the source starts a sync.
   */
  scheduleSettings?: V3SourceScheduleSettings;
  /**
   * The trigger type of the source.
   * Allowed values: Scheduled, Manual
   */
  triggerType: "Scheduled" | "Manual";
}

export interface V3StartManualSyncRequest {
  /**
   * Optional field that specifies the synchronization type. For SharePoint only Full synchronization is supported, therefore that is the default. For FileUpload both Full and Incremental is supported, default is Incremental.
   * Allowed values: Incremental, Full
   */
  type?: "Incremental" | "Full";
}

export interface V3Synchronization {
  /**
   * The user who started the synchronization if the source is manually synchronized or the user who created the source for scheduled synchronization.
   */
  createdBy?: UserReference;
  /**
   * The end time of the synchronization. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateEnd?: string;
  /**
   * The end time of the interval to be synchronized from the source. Source item changes during that interval are included in this synchronization. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateSourceIntervalEnd?: string;
  /**
   * The start time of the interval to be synchronized from the source. Source item changes during that interval are included in this synchronization. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateSourceIntervalStart?: string;
  /**
   * The start time of the synchronization. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStart?: string;
  /**
   * The error that occurred during the synchronization.
   */
  error?: ErrorBody;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The status of the ingestion.
   * Allowed values: Unknown, InQueue, Starting, InProgress, Complete, Failed, Stopping, Stopped
   */
  ingestionStatus?: "Unknown" | "InQueue" | "Starting" | "InProgress" | "Complete" | "Failed" | "Stopping" | "Stopped";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The source of the synchronization.
   */
  source?: V3SourceRef;
  /**
   * Statistics of the synchronization.
   */
  statistics?: V3SynchronizationStatistics;
  /**
   * The status of the synchronization.
   * Allowed values: InQueue, InProgress, PostProcessing, Completed, Failed, Unknown, Cancelled, Throttled
   */
  status?: "InQueue" | "InProgress" | "PostProcessing" | "Completed" | "Failed" | "Unknown" | "Cancelled" | "Throttled";
  /**
   * The trigger type of the synchronization.
   * Allowed values: Scheduled, Manual, Unknown
   */
  triggerType?: "Scheduled" | "Manual" | "Unknown";
  /**
   * The type of the synchronization.
   * Allowed values: Incremental, Full
   */
  type?: "Incremental" | "Full";
}

export interface V3SynchronizationDeletion {
  /**
   * The unique identifier for the deletion object.
   */
  fileId?: string;
  /**
   * Name of the file marked for deletion.
   */
  fileName?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The synchronization of the file deletion.
   */
  synchronization?: V3SynchronizationRef;
}

export interface V3SynchronizationDeletionListing {
  entities?: V3SynchronizationDeletion[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface V3SynchronizationFileDeletionRequest {
  /**
   * The identifier of the file to mark for deletion. Mutually exclusive with fileName.
   */
  fileId?: string;
  /**
   * Name of the file to mark for deletion. It must not start with a dot and not end with a forward slash. Whitespace and the following characters are not allowed: \{^}%`]">[~<#|. Mutually exclusive with fileId.
   */
  fileName?: string;
}

export interface V3SynchronizationListing {
  entities?: V3Synchronization[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface V3SynchronizationRef {
  /**
   * Synchronization Id.
   */
  id: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Source.
   */
  source: V3SourceRef;
}

export interface V3SynchronizationStatistics {
  /**
   * The number of source items that failed to synchronize.
   */
  failedItemCount?: number;
  /**
   * The total number of items added, updated or removed in the synchronization.
   */
  synchronizedItemCount?: number;
}

export interface V3SynchronizationUpdateRequest {
  /**
   * The status of the synchronization.
   * Allowed values: Completed, Cancelled
   */
  status?: "Completed" | "Cancelled";
}

export interface V3SynchronizationUpload {
  /**
   * The unique identifier for the upload object.
   */
  fileId?: string;
  /**
   * Name of the uploaded file.
   */
  fileName?: string;
  /**
   * The metadata of the uploaded file
   */
  metadata?: V3SynchronizationUploadMetadata;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The synchronization of the file upload.
   */
  synchronization?: V3SynchronizationRef;
}

export interface V3SynchronizationUploadListing {
  entities?: V3SynchronizationUpload[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface V3SynchronizationUploadMetadata {
  /**
   * The origin URI of the file to upload
   */
  originUri?: string;
  /**
   * List of tags that is used for filtering
   */
  tags?: FabricTag[];
}

export interface V3SynchronizationUploadUrlRequest {
  /**
   * The length of the file to upload in bytes
   */
  contentLength?: number;
  /**
   * Content MD5 of the file to upload encoded in base64, example: "f8VicOenD6gaWTW3Lqy+KQ==". Not the hexadecimal representation as "7fc56270e7a70fa81a5935b72eacbe29".
   */
  contentMd5?: string;
  /**
   * The content type of the file to upload
   */
  contentType?: string;
  /**
   * Path and name of the file to upload. It must not start with a dot and not end with a forward slash. Whitespace and the following characters are not allowed: \{^}%`]">[~<#|
   */
  fileName: string;
  /**
   * The metadata of the file to upload
   */
  metadata?: V3SynchronizationUploadMetadata;
}

export interface V3SynchronizationUploadUrlResponse {
  /**
   * The unique identifier for the upload object.
   */
  fileId?: string;
  /**
   * Name of the uploaded file.
   */
  fileName?: string;
  /**
   * Required headers when uploading a file through PUT request to the URL.
   */
  headers?: Record<string, string>;
  /**
   * The metadata of the uploaded file
   */
  metadata?: V3SynchronizationUploadMetadata;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The synchronization of the file upload.
   */
  synchronization?: V3SynchronizationRef;
  /**
   * Pre-signed URL to PUT the file to.
   */
  url?: string;
}

export interface WritableEntity {
  /**
   * The globally unique identifier for the object.
   */
  id?: string;
}

/** Options for {@link deleteKnowledgeConnection}. */
export interface deleteKnowledgeConnectionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteKnowledgeConnection calls the DELETE /api/v2/knowledge/connections/{connectionId} endpoint. Delete connection
 */
export declare function deleteKnowledgeConnection(
  client: GenesysPKCEClient,
  connectionId: string,
  options?: deleteKnowledgeConnectionOptions
): Promise<ConnectionResponse>;

/** Options for {@link deleteKnowledgeKnowledgebase}. */
export interface deleteKnowledgeKnowledgebaseOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteKnowledgeKnowledgebase calls the DELETE /api/v2/knowledge/knowledgebases/{knowledgeBaseId} endpoint. Delete knowledge base
 */
export declare function deleteKnowledgeKnowledgebase(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  options?: deleteKnowledgeKnowledgebaseOptions
): Promise<KnowledgeBase>;

/** Options for {@link deleteKnowledgeKnowledgebaseCategory}. */
export interface deleteKnowledgeKnowledgebaseCategoryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteKnowledgeKnowledgebaseCategory calls the DELETE /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/categories/{categoryId} endpoint. Delete category
 */
export declare function deleteKnowledgeKnowledgebaseCategory(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  categoryId: string,
  options?: deleteKnowledgeKnowledgebaseCategoryOptions
): Promise<CategoryResponse>;

/** Options for {@link deleteKnowledgeKnowledgebaseDocument}. */
export interface deleteKnowledgeKnowledgebaseDocumentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteKnowledgeKnowledgebaseDocument calls the DELETE /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId} endpoint. Delete document.
 */
export declare function deleteKnowledgeKnowledgebaseDocument(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  documentId: string,
  options?: deleteKnowledgeKnowledgebaseDocumentOptions
): Promise<void>;

/** Options for {@link deleteKnowledgeKnowledgebaseDocumentVariation}. */
export interface deleteKnowledgeKnowledgebaseDocumentVariationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteKnowledgeKnowledgebaseDocumentVariation calls the DELETE /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}/variations/{documentVariationId} endpoint. Delete a variation for a document.
 */
export declare function deleteKnowledgeKnowledgebaseDocumentVariation(
  client: GenesysPKCEClient,
  documentVariationId: string,
  documentId: string,
  knowledgeBaseId: string,
  options?: deleteKnowledgeKnowledgebaseDocumentVariationOptions
): Promise<void>;

/** Options for {@link deleteKnowledgeKnowledgebaseExportJob}. */
export interface deleteKnowledgeKnowledgebaseExportJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteKnowledgeKnowledgebaseExportJob calls the DELETE /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/export/jobs/{exportJobId} endpoint. Delete export job
 */
export declare function deleteKnowledgeKnowledgebaseExportJob(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  exportJobId: string,
  options?: deleteKnowledgeKnowledgebaseExportJobOptions
): Promise<void>;

/** Options for {@link deleteKnowledgeKnowledgebaseImportJob}. */
export interface deleteKnowledgeKnowledgebaseImportJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteKnowledgeKnowledgebaseImportJob calls the DELETE /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/import/jobs/{importJobId} endpoint. Delete import job
 */
export declare function deleteKnowledgeKnowledgebaseImportJob(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  importJobId: string,
  options?: deleteKnowledgeKnowledgebaseImportJobOptions
): Promise<void>;

/** Options for {@link deleteKnowledgeKnowledgebaseLabel}. */
export interface deleteKnowledgeKnowledgebaseLabelOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteKnowledgeKnowledgebaseLabel calls the DELETE /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/labels/{labelId} endpoint. Delete label
 */
export declare function deleteKnowledgeKnowledgebaseLabel(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  labelId: string,
  options?: deleteKnowledgeKnowledgebaseLabelOptions
): Promise<LabelResponse>;

/** Options for {@link deleteKnowledgeKnowledgebaseSourcesSalesforceSourceId}. */
export interface deleteKnowledgeKnowledgebaseSourcesSalesforceSourceIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteKnowledgeKnowledgebaseSourcesSalesforceSourceId calls the DELETE /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/sources/salesforce/{sourceId} endpoint. Delete Salesforce Knowledge integration source
 */
export declare function deleteKnowledgeKnowledgebaseSourcesSalesforceSourceId(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  sourceId: string,
  options?: deleteKnowledgeKnowledgebaseSourcesSalesforceSourceIdOptions
): Promise<void>;

/** Options for {@link deleteKnowledgeKnowledgebaseSourcesServicenowSourceId}. */
export interface deleteKnowledgeKnowledgebaseSourcesServicenowSourceIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteKnowledgeKnowledgebaseSourcesServicenowSourceId calls the DELETE /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/sources/servicenow/{sourceId} endpoint. Delete ServiceNow Knowledge integration source
 */
export declare function deleteKnowledgeKnowledgebaseSourcesServicenowSourceId(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  sourceId: string,
  options?: deleteKnowledgeKnowledgebaseSourcesServicenowSourceIdOptions
): Promise<void>;

/** Options for {@link deleteKnowledgeKnowledgebaseSynchronizeJob}. */
export interface deleteKnowledgeKnowledgebaseSynchronizeJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteKnowledgeKnowledgebaseSynchronizeJob calls the DELETE /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/synchronize/jobs/{syncJobId} endpoint. Delete synchronization job
 */
export declare function deleteKnowledgeKnowledgebaseSynchronizeJob(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  syncJobId: string,
  options?: deleteKnowledgeKnowledgebaseSynchronizeJobOptions
): Promise<void>;

/** Options for {@link deleteKnowledgeSetting}. */
export interface deleteKnowledgeSettingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteKnowledgeSetting calls the DELETE /api/v2/knowledge/settings/{knowledgeSettingId} endpoint. Delete Knowledge setting.
 */
export declare function deleteKnowledgeSetting(
  client: GenesysPKCEClient,
  knowledgeSettingId: string,
  options?: deleteKnowledgeSettingOptions
): Promise<void>;

/** Options for {@link deleteKnowledgeSource}. */
export interface deleteKnowledgeSourceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteKnowledgeSource calls the DELETE /api/v2/knowledge/sources/{sourceId} endpoint. Delete source
 */
export declare function deleteKnowledgeSource(
  client: GenesysPKCEClient,
  sourceId: string,
  options?: deleteKnowledgeSourceOptions
): Promise<void>;

/** Options for {@link deleteKnowledgeSourceSynchronizationDeletion}. */
export interface deleteKnowledgeSourceSynchronizationDeletionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteKnowledgeSourceSynchronizationDeletion calls the DELETE /api/v2/knowledge/sources/{sourceId}/synchronizations/{synchronizationId}/deletions/{fileId} endpoint. Remove a deletion entry associated with the synchronization
 */
export declare function deleteKnowledgeSourceSynchronizationDeletion(
  client: GenesysPKCEClient,
  sourceId: string,
  synchronizationId: string,
  fileId: string,
  options?: deleteKnowledgeSourceSynchronizationDeletionOptions
): Promise<void>;

/** Options for {@link deleteKnowledgeSourceSynchronizationUpload}. */
export interface deleteKnowledgeSourceSynchronizationUploadOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteKnowledgeSourceSynchronizationUpload calls the DELETE /api/v2/knowledge/sources/{sourceId}/synchronizations/{synchronizationId}/uploads/{fileId} endpoint. Remove a file upload entry associated with the synchronization
 */
export declare function deleteKnowledgeSourceSynchronizationUpload(
  client: GenesysPKCEClient,
  sourceId: string,
  synchronizationId: string,
  fileId: string,
  options?: deleteKnowledgeSourceSynchronizationUploadOptions
): Promise<void>;

/** Options for {@link getKnowledgeConnection}. */
export interface getKnowledgeConnectionOptions {
  /**
   * The specified entity attributes will be filled. Comma separated values expected.
   * Allowed values: authenticationProperties
   */
  expand?: ("authenticationProperties")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeConnection calls the GET /api/v2/knowledge/connections/{connectionId} endpoint. Get connection
 */
export declare function getKnowledgeConnection(
  client: GenesysPKCEClient,
  connectionId: string,
  options?: getKnowledgeConnectionOptions
): Promise<ConnectionResponse>;

/** Options for {@link getKnowledgeConnectionOptions}. */
export interface getKnowledgeConnectionOptionsOptions {
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Number of results per page. Minimum: 25, Maximum: 500.
   * Default: 200
   */
  pageSize?: string;
  /**
   * The id of the parent option whose children to be listed.
   */
  parentId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeConnectionOptions calls the GET /api/v2/knowledge/connections/{connectionId}/options endpoint. Get connection options
 */
export declare function getKnowledgeConnectionOptions(
  client: GenesysPKCEClient,
  connectionId: string,
  options?: getKnowledgeConnectionOptionsOptions
): Promise<ConnectionOptionListing>;

/** Options for {@link getKnowledgeConnections}. */
export interface getKnowledgeConnectionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeConnections calls the GET /api/v2/knowledge/connections endpoint. Get connections
 */
export declare function getKnowledgeConnections(
  client: GenesysPKCEClient,
  options?: getKnowledgeConnectionsOptions
): Promise<ConnectionListing>;

/** Options for {@link getKnowledgeGuestSessionCategories}. */
export interface getKnowledgeGuestSessionCategoriesOptions {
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
   * If specified, retrieves the children categories by parent category ID.
   */
  parentId?: string;
  /**
   * If specified, retrieves only the root categories.
   */
  isRoot?: boolean;
  /**
   * Filter to return the categories that starts with the given category name.
   */
  name?: string;
  /**
   * Name: sort by category names alphabetically; Hierarchy: sort by the full path of hierarchical category names alphabetically
   * Allowed values: Name, Hierarchy
   * Default: Name
   */
  sortBy?: "Name" | "Hierarchy";
  /**
   * The specified entity attribute will be filled. Supported value:"Ancestors": every ancestors will be filled via the parent attribute recursively,but only the id, name, parentId will be present for the ancestors.
   */
  expand?: string;
  /**
   * If specified, retrieves the number of documents related to category.
   */
  includeDocumentCount?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeGuestSessionCategories calls the GET /api/v2/knowledge/guest/sessions/{sessionId}/categories endpoint. Get categories
 */
export declare function getKnowledgeGuestSessionCategories(
  client: GenesysPKCEClient,
  sessionId: string,
  options?: getKnowledgeGuestSessionCategoriesOptions
): Promise<GuestCategoryResponseListing>;

/** Options for {@link getKnowledgeGuestSessionDocument}. */
export interface getKnowledgeGuestSessionDocumentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeGuestSessionDocument calls the GET /api/v2/knowledge/guest/sessions/{sessionId}/documents/{documentId} endpoint. Get a knowledge document by ID.
 */
export declare function getKnowledgeGuestSessionDocument(
  client: GenesysPKCEClient,
  sessionId: string,
  documentId: string,
  options?: getKnowledgeGuestSessionDocumentOptions
): Promise<KnowledgeGuestDocumentResponse>;

/** Options for {@link getKnowledgeGuestSessionDocuments}. */
export interface getKnowledgeGuestSessionDocumentsOptions {
  /**
   * If specified, retrieves documents associated with category ids, comma separated values expected.
   */
  categoryId?: string[];
  /**
   * Number of entities to return. Maximum of 200.
   */
  pageSize?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeGuestSessionDocuments calls the GET /api/v2/knowledge/guest/sessions/{sessionId}/documents endpoint. Get documents.
 */
export declare function getKnowledgeGuestSessionDocuments(
  client: GenesysPKCEClient,
  sessionId: string,
  options?: getKnowledgeGuestSessionDocumentsOptions
): Promise<KnowledgeGuestDocumentResponseListing>;

/** Options for {@link getKnowledgeIntegrationOptions}. */
export interface getKnowledgeIntegrationOptionsOptions {
  /**
   * Narrowing down filtering option results by knowledge base.
   */
  knowledgeBaseIds?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeIntegrationOptions calls the GET /api/v2/knowledge/integrations/{integrationId}/options endpoint. Get sync options available for a knowledge-connect integration
 */
export declare function getKnowledgeIntegrationOptions(
  client: GenesysPKCEClient,
  integrationId: string,
  options?: getKnowledgeIntegrationOptionsOptions
): Promise<KnowledgeIntegrationOptionsResponse>;

/** Options for {@link getKnowledgeKnowledgebase}. */
export interface getKnowledgeKnowledgebaseOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeKnowledgebase calls the GET /api/v2/knowledge/knowledgebases/{knowledgeBaseId} endpoint. Get knowledge base
 */
export declare function getKnowledgeKnowledgebase(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  options?: getKnowledgeKnowledgebaseOptions
): Promise<KnowledgeBase>;

/** Options for {@link getKnowledgeKnowledgebaseCategories}. */
export interface getKnowledgeKnowledgebaseCategoriesOptions {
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
   * If specified, retrieves the children categories by parent category ID.
   */
  parentId?: string;
  /**
   * If specified, retrieves only the root categories.
   */
  isRoot?: boolean;
  /**
   * Filter to return the categories that starts with the given category name.
   */
  name?: string;
  /**
   * Name: sort by category names alphabetically; Hierarchy: sort by the full path of hierarchical category names alphabetically
   * Allowed values: Name, Hierarchy
   * Default: Name
   */
  sortBy?: "Name" | "Hierarchy";
  /**
   * The specified entity attribute will be filled. Supported value:"Ancestors": every ancestors will be filled via the parent attribute recursively,but only the id, name, parentId will be present for the ancestors.
   */
  expand?: string;
  /**
   * If specified, retrieves the number of documents related to category.
   */
  includeDocumentCount?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeKnowledgebaseCategories calls the GET /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/categories endpoint. Get categories
 */
export declare function getKnowledgeKnowledgebaseCategories(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  options?: getKnowledgeKnowledgebaseCategoriesOptions
): Promise<CategoryResponseListing>;

/** Options for {@link getKnowledgeKnowledgebaseCategory}. */
export interface getKnowledgeKnowledgebaseCategoryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeKnowledgebaseCategory calls the GET /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/categories/{categoryId} endpoint. Get category
 */
export declare function getKnowledgeKnowledgebaseCategory(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  categoryId: string,
  options?: getKnowledgeKnowledgebaseCategoryOptions
): Promise<CategoryResponse>;

/** Options for {@link getKnowledgeKnowledgebaseDocument}. */
export interface getKnowledgeKnowledgebaseDocumentOptions {
  /**
   * The specified entity attributes will be filled. Comma separated values expected. Max No. of variations that can be returned on expand is 20.
   * Allowed values: category, labels, variations
   */
  expand?: ("category" | "labels" | "variations")[];
  /**
   * "when state is "Draft", draft version of the document is returned,otherwise by default published version is returned in the response.
   * Allowed values: Draft, Published
   */
  state?: "Draft" | "Published";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeKnowledgebaseDocument calls the GET /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId} endpoint. Get document.
 */
export declare function getKnowledgeKnowledgebaseDocument(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  documentId: string,
  options?: getKnowledgeKnowledgebaseDocumentOptions
): Promise<KnowledgeDocumentResponse>;

/** Options for {@link getKnowledgeKnowledgebaseDocumentFeedback}. */
export interface getKnowledgeKnowledgebaseDocumentFeedbackOptions {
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
   * If true, only feedback records that have comment are returned. If false, feedback records with and without comment are returned. Default: false.
   */
  onlyCommented?: boolean;
  /**
   * Document version ID to filter by. Supported only if onlyCommented=true is set.
   */
  documentVersionId?: string;
  /**
   * Document variation ID to filter by. Supported only if onlyCommented=true is set.
   */
  documentVariationId?: string;
  /**
   * Application type to filter by. Supported only if onlyCommented=true is set.
   * Allowed values: Assistant, BotFlow, MessengerKnowledgeApp, SmartAdvisor, SupportCenter
   */
  appType?: "Assistant" | "BotFlow" | "MessengerKnowledgeApp" | "SmartAdvisor" | "SupportCenter";
  /**
   * Query type to filter by. Supported only if onlyCommented=true is set.
   * Allowed values: Unknown, Article, AutoSearch, Category, ManualSearch, Recommendation, Suggestion, ExpandedArticle
   */
  queryType?: "Unknown" | "Article" | "AutoSearch" | "Category" | "ManualSearch" | "Recommendation" | "Suggestion" | "ExpandedArticle";
  /**
   * The ID of the user, who created the feedback, to filter by. Supported only if onlyCommented=true is set.
   */
  userId?: string;
  /**
   * Queue ID to filter by. Supported only if onlyCommented=true is set.
   */
  queueId?: string;
  /**
   * State to filter by. Supported only if onlyCommented=true is set. Default: Final
   * Allowed values: All, Draft, Final
   */
  state?: "All" | "Draft" | "Final";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeKnowledgebaseDocumentFeedback calls the GET /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}/feedback endpoint. Get a list of feedback records given on a document
 */
export declare function getKnowledgeKnowledgebaseDocumentFeedback(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  documentId: string,
  options?: getKnowledgeKnowledgebaseDocumentFeedbackOptions
): Promise<KnowledgeDocumentFeedbackResponseListing>;

/** Options for {@link getKnowledgeKnowledgebaseDocumentFeedbackFeedbackId}. */
export interface getKnowledgeKnowledgebaseDocumentFeedbackFeedbackIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeKnowledgebaseDocumentFeedbackFeedbackId calls the GET /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}/feedback/{feedbackId} endpoint. Get a single feedback record given on a document
 */
export declare function getKnowledgeKnowledgebaseDocumentFeedbackFeedbackId(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  documentId: string,
  feedbackId: string,
  options?: getKnowledgeKnowledgebaseDocumentFeedbackFeedbackIdOptions
): Promise<KnowledgeDocumentFeedbackResponse>;

/** Options for {@link getKnowledgeKnowledgebaseDocumentVariation}. */
export interface getKnowledgeKnowledgebaseDocumentVariationOptions {
  /**
   * The state of the document.
   * Allowed values: Draft, Published
   */
  documentState?: "Draft" | "Published";
  /**
   * The specified entity attributes will be filled. Comma separated values expected.
   * Allowed values: contentUrl
   */
  expand?: ("contentUrl")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeKnowledgebaseDocumentVariation calls the GET /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}/variations/{documentVariationId} endpoint. Get a variation for a document.
 */
export declare function getKnowledgeKnowledgebaseDocumentVariation(
  client: GenesysPKCEClient,
  documentVariationId: string,
  documentId: string,
  knowledgeBaseId: string,
  options?: getKnowledgeKnowledgebaseDocumentVariationOptions
): Promise<DocumentVariationResponse>;

/** Options for {@link getKnowledgeKnowledgebaseDocumentVariations}. */
export interface getKnowledgeKnowledgebaseDocumentVariationsOptions {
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
   * The state of the document.
   * Allowed values: Draft, Published
   */
  documentState?: "Draft" | "Published";
  /**
   * The specified entity attributes will be filled. Comma separated values expected.
   * Allowed values: contentUrl
   */
  expand?: ("contentUrl")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeKnowledgebaseDocumentVariations calls the GET /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}/variations endpoint. Get variations for a document.
 */
export declare function getKnowledgeKnowledgebaseDocumentVariations(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  documentId: string,
  options?: getKnowledgeKnowledgebaseDocumentVariationsOptions
): Promise<DocumentVariationResponseListing>;

/** Options for {@link getKnowledgeKnowledgebaseDocumentVersion}. */
export interface getKnowledgeKnowledgebaseDocumentVersionOptions {
  /**
   * The specified entity attributes will be filled. Comma separated values expected.
   * Allowed values: category, labels
   */
  expand?: ("category" | "labels")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeKnowledgebaseDocumentVersion calls the GET /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}/versions/{versionId} endpoint. Get document version.
 */
export declare function getKnowledgeKnowledgebaseDocumentVersion(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  documentId: string,
  versionId: string,
  options?: getKnowledgeKnowledgebaseDocumentVersionOptions
): Promise<KnowledgeDocumentVersion>;

/** Options for {@link getKnowledgeKnowledgebaseDocumentVersionVariation}. */
export interface getKnowledgeKnowledgebaseDocumentVersionVariationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeKnowledgebaseDocumentVersionVariation calls the GET /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}/versions/{versionId}/variations/{variationId} endpoint. Get variation for the given document version.
 */
export declare function getKnowledgeKnowledgebaseDocumentVersionVariation(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  documentId: string,
  versionId: string,
  variationId: string,
  options?: getKnowledgeKnowledgebaseDocumentVersionVariationOptions
): Promise<KnowledgeDocumentVersionVariation>;

/** Options for {@link getKnowledgeKnowledgebaseDocumentVersionVariations}. */
export interface getKnowledgeKnowledgebaseDocumentVersionVariationsOptions {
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
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeKnowledgebaseDocumentVersionVariations calls the GET /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}/versions/{versionId}/variations endpoint. Get variations for the given document version.
 */
export declare function getKnowledgeKnowledgebaseDocumentVersionVariations(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  documentId: string,
  versionId: string,
  options?: getKnowledgeKnowledgebaseDocumentVersionVariationsOptions
): Promise<KnowledgeDocumentVersionVariationListing>;

/** Options for {@link getKnowledgeKnowledgebaseDocumentVersions}. */
export interface getKnowledgeKnowledgebaseDocumentVersionsOptions {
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
   * The specified entity attributes will be filled. Comma separated values expected.
   * Allowed values: category, labels
   */
  expand?: ("category" | "labels")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeKnowledgebaseDocumentVersions calls the GET /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}/versions endpoint. Get document versions.
 */
export declare function getKnowledgeKnowledgebaseDocumentVersions(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  documentId: string,
  options?: getKnowledgeKnowledgebaseDocumentVersionsOptions
): Promise<KnowledgeDocumentVersionListing>;

/** Options for {@link getKnowledgeKnowledgebaseDocuments}. */
export interface getKnowledgeKnowledgebaseDocumentsOptions {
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
   * Retrieves the documents modified in specified date and time range. If the after and before cursor parameters are within this interval, it would return valid data, otherwise it throws an error.The dates in the interval are represented in ISO-8601 format: YYYY-MM-DDThh:mm:ssZ/YYYY-MM-DDThh:mm:ssZ
   */
  interval?: string;
  /**
   * Retrieves the specified documents, comma separated values expected.
   */
  documentId?: string[];
  /**
   * If specified, retrieves documents associated with category ids, comma separated values expected.
   */
  categoryId?: string[];
  /**
   * Works along with 'categoryId' query parameter. If specified, retrieves documents associated with category ids and its children categories.
   */
  includeSubcategories?: boolean;
  /**
   * If includeDrafts is true, Documents in the draft state are also returned in the response.
   */
  includeDrafts?: boolean;
  /**
   * If specified, retrieves documents associated with label ids, comma separated values expected.
   */
  labelIds?: string[];
  /**
   * The specified entity attributes will be filled. Comma separated values expected.
   * Allowed values: category, labels
   */
  expand?: ("category" | "labels")[];
  /**
   * If specified, retrieves documents associated with external ids, comma separated values expected.
   */
  externalIds?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeKnowledgebaseDocuments calls the GET /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents endpoint. Get documents.
 */
export declare function getKnowledgeKnowledgebaseDocuments(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  options?: getKnowledgeKnowledgebaseDocumentsOptions
): Promise<KnowledgeDocumentResponseListing>;

/** Options for {@link getKnowledgeKnowledgebaseDocumentsFeedback}. */
export interface getKnowledgeKnowledgebaseDocumentsFeedbackOptions {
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
   * If true, only feedback records that have comment are returned. If false, feedback records with and without comment are returned. Default: false.
   */
  onlyCommented?: boolean;
  /**
   * Document version ID to filter by. Supported only if onlyCommented=true is set.
   */
  documentVersionId?: string;
  /**
   * Document variation ID to filter by. Supported only if onlyCommented=true is set.
   */
  documentVariationId?: string;
  /**
   * Application type to filter by. Supported only if onlyCommented=true is set.
   * Allowed values: Assistant, BotFlow, MessengerKnowledgeApp, SmartAdvisor, SupportCenter
   */
  appType?: "Assistant" | "BotFlow" | "MessengerKnowledgeApp" | "SmartAdvisor" | "SupportCenter";
  /**
   * Query type to filter by. Supported only if onlyCommented=true is set.
   * Allowed values: Unknown, Article, AutoSearch, Category, ManualSearch, Recommendation, Suggestion, ExpandedArticle
   */
  queryType?: "Unknown" | "Article" | "AutoSearch" | "Category" | "ManualSearch" | "Recommendation" | "Suggestion" | "ExpandedArticle";
  /**
   * The ID of the user, who created the feedback, to filter by. Supported only if onlyCommented=true is set.
   */
  userId?: string;
  /**
   * Queue ID to filter by. Supported only if onlyCommented=true is set.
   */
  queueId?: string;
  /**
   * State to filter by. Supported only if onlyCommented=true is set. Default: Final
   * Allowed values: All, Draft, Final
   */
  state?: "All" | "Draft" | "Final";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeKnowledgebaseDocumentsFeedback calls the GET /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/feedback endpoint. Get a list of feedback records given on documents in a knowledge base
 */
export declare function getKnowledgeKnowledgebaseDocumentsFeedback(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  options?: getKnowledgeKnowledgebaseDocumentsFeedbackOptions
): Promise<KnowledgeDocumentFeedbackResponseListing>;

/** Options for {@link getKnowledgeKnowledgebaseExportJob}. */
export interface getKnowledgeKnowledgebaseExportJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeKnowledgebaseExportJob calls the GET /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/export/jobs/{exportJobId} endpoint. Get export job report
 */
export declare function getKnowledgeKnowledgebaseExportJob(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  exportJobId: string,
  options?: getKnowledgeKnowledgebaseExportJobOptions
): Promise<KnowledgeExportJobResponse>;

/** Options for {@link getKnowledgeKnowledgebaseImportJob}. */
export interface getKnowledgeKnowledgebaseImportJobOptions {
  /**
   * If expand contains 'urls' downloadURL and failedEntitiesURL will be filled.
   * Allowed values: urls
   */
  expand?: ("urls")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeKnowledgebaseImportJob calls the GET /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/import/jobs/{importJobId} endpoint. Get import job report
 */
export declare function getKnowledgeKnowledgebaseImportJob(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  importJobId: string,
  options?: getKnowledgeKnowledgebaseImportJobOptions
): Promise<KnowledgeImportJobResponse>;

/** Options for {@link getKnowledgeKnowledgebaseLabel}. */
export interface getKnowledgeKnowledgebaseLabelOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeKnowledgebaseLabel calls the GET /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/labels/{labelId} endpoint. Get label
 */
export declare function getKnowledgeKnowledgebaseLabel(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  labelId: string,
  options?: getKnowledgeKnowledgebaseLabelOptions
): Promise<LabelResponse>;

/** Options for {@link getKnowledgeKnowledgebaseLabels}. */
export interface getKnowledgeKnowledgebaseLabelsOptions {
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
   * Filter to return the labels that contains the given phrase in the name.
   */
  name?: string;
  /**
   * If specified, retrieves the number of documents related to label.
   */
  includeDocumentCount?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeKnowledgebaseLabels calls the GET /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/labels endpoint. Get labels
 */
export declare function getKnowledgeKnowledgebaseLabels(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  options?: getKnowledgeKnowledgebaseLabelsOptions
): Promise<LabelListing>;

/** Options for {@link getKnowledgeKnowledgebaseOperations}. */
export interface getKnowledgeKnowledgebaseOperationsOptions {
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
   * If specified, retrieves operations associated with user ids, comma separated values expected.
   */
  userId?: string[];
  /**
   * If specified, retrieves operations with specified operation type, comma separated values expected.
   * Allowed values: Export, Import, Parse, Sync
   */
  type?: ("Export" | "Import" | "Parse" | "Sync")[];
  /**
   * If specified, retrieves operations with specified operation status, comma separated values expected.
   */
  status?: string[];
  /**
   * Retrieves the operations modified in specified date and time range. If the after and before cursor parameters are within this interval, it would return valid data, otherwise it throws an error.The dates in the interval are represented in ISO-8601 format: YYYY-MM-DDThh:mm:ssZ/YYYY-MM-DDThh:mm:ssZ
   */
  interval?: string;
  /**
   * If specified, retrieves operations associated with source ids, comma separated values expected.
   */
  sourceId?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeKnowledgebaseOperations calls the GET /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/operations endpoint. Get operations
 */
export declare function getKnowledgeKnowledgebaseOperations(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  options?: getKnowledgeKnowledgebaseOperationsOptions
): Promise<OperationListing>;

/** Options for {@link getKnowledgeKnowledgebaseOperationsUsersQuery}. */
export interface getKnowledgeKnowledgebaseOperationsUsersQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeKnowledgebaseOperationsUsersQuery calls the GET /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/operations/users/query endpoint. Get ids of operation creator users and oauth clients
 */
export declare function getKnowledgeKnowledgebaseOperationsUsersQuery(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  options?: getKnowledgeKnowledgebaseOperationsUsersQueryOptions
): Promise<OperationCreatorUserResponse>;

/** Options for {@link getKnowledgeKnowledgebaseParseJob}. */
export interface getKnowledgeKnowledgebaseParseJobOptions {
  /**
   * If expand contains 'urls' downloadURL and failedEntitiesURL will be filled.
   * Allowed values: urls
   */
  expand?: ("urls")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeKnowledgebaseParseJob calls the GET /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/parse/jobs/{parseJobId} endpoint. Get parse job report
 */
export declare function getKnowledgeKnowledgebaseParseJob(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  parseJobId: string,
  options?: getKnowledgeKnowledgebaseParseJobOptions
): Promise<KnowledgeParseJobResponse>;

/** Options for {@link getKnowledgeKnowledgebaseSources}. */
export interface getKnowledgeKnowledgebaseSourcesOptions {
  /**
   * If specified, retrieves integration sources with specified integration type.
   * Allowed values: Salesforce, ServiceNow
   */
  type?: "Salesforce" | "ServiceNow";
  /**
   * The specified entity attributes will be filled. Comma separated values expected.
   * Allowed values: lastsync
   */
  expand?: ("lastsync")[];
  /**
   * If specified, retrieves integration sources with specified IDs.
   */
  ids?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeKnowledgebaseSources calls the GET /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/sources endpoint. Get Knowledge integration sources
 */
export declare function getKnowledgeKnowledgebaseSources(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  options?: getKnowledgeKnowledgebaseSourcesOptions
): Promise<SourceBaseResponse[]>;

/** Options for {@link getKnowledgeKnowledgebaseSourcesSalesforceSourceId}. */
export interface getKnowledgeKnowledgebaseSourcesSalesforceSourceIdOptions {
  /**
   * The specified entity attributes will be filled. Comma separated values expected.
   * Allowed values: lastsync
   */
  expand?: ("lastsync")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeKnowledgebaseSourcesSalesforceSourceId calls the GET /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/sources/salesforce/{sourceId} endpoint. Get Salesforce Knowledge integration source
 */
export declare function getKnowledgeKnowledgebaseSourcesSalesforceSourceId(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  sourceId: string,
  options?: getKnowledgeKnowledgebaseSourcesSalesforceSourceIdOptions
): Promise<SalesforceSourceResponse>;

/** Options for {@link getKnowledgeKnowledgebaseSourcesServicenowSourceId}. */
export interface getKnowledgeKnowledgebaseSourcesServicenowSourceIdOptions {
  /**
   * The specified entity attributes will be filled. Comma separated values expected.
   * Allowed values: lastsync
   */
  expand?: ("lastsync")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeKnowledgebaseSourcesServicenowSourceId calls the GET /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/sources/servicenow/{sourceId} endpoint. Get ServiceNow Knowledge integration source
 */
export declare function getKnowledgeKnowledgebaseSourcesServicenowSourceId(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  sourceId: string,
  options?: getKnowledgeKnowledgebaseSourcesServicenowSourceIdOptions
): Promise<ServiceNowSourceResponse>;

/** Options for {@link getKnowledgeKnowledgebaseSynchronizeJob}. */
export interface getKnowledgeKnowledgebaseSynchronizeJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeKnowledgebaseSynchronizeJob calls the GET /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/synchronize/jobs/{syncJobId} endpoint. Get synchronization job report
 */
export declare function getKnowledgeKnowledgebaseSynchronizeJob(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  syncJobId: string,
  options?: getKnowledgeKnowledgebaseSynchronizeJobOptions
): Promise<KnowledgeSyncJobResponse>;

/** Options for {@link getKnowledgeKnowledgebaseUnansweredGroup}. */
export interface getKnowledgeKnowledgebaseUnansweredGroupOptions {
  /**
   * The app value to be used for filtering phrases.
   * Allowed values: SupportCenter, MessengerKnowledgeApp, BotFlow, Assistant, SmartAdvisor
   */
  app?: "SupportCenter" | "MessengerKnowledgeApp" | "BotFlow" | "Assistant" | "SmartAdvisor";
  /**
   * The start date to be used for filtering phrases. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateStart?: string;
  /**
   * The end date to be used for filtering phrases. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateEnd?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeKnowledgebaseUnansweredGroup calls the GET /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/unanswered/groups/{groupId} endpoint. Get knowledge base unanswered group for a particular groupId
 */
export declare function getKnowledgeKnowledgebaseUnansweredGroup(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  groupId: string,
  options?: getKnowledgeKnowledgebaseUnansweredGroupOptions
): Promise<UnansweredGroup>;

/** Options for {@link getKnowledgeKnowledgebaseUnansweredGroupPhrasegroup}. */
export interface getKnowledgeKnowledgebaseUnansweredGroupPhrasegroupOptions {
  /**
   * The app value to be used for filtering phrases.
   * Allowed values: SupportCenter, MessengerKnowledgeApp, BotFlow, Assistant, SmartAdvisor
   */
  app?: "SupportCenter" | "MessengerKnowledgeApp" | "BotFlow" | "Assistant" | "SmartAdvisor";
  /**
   * The start date to be used for filtering phrases. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateStart?: string;
  /**
   * The end date to be used for filtering phrases. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateEnd?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeKnowledgebaseUnansweredGroupPhrasegroup calls the GET /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/unanswered/groups/{groupId}/phrasegroups/{phraseGroupId} endpoint. Get knowledge base unanswered phrase group for a particular phraseGroupId
 */
export declare function getKnowledgeKnowledgebaseUnansweredGroupPhrasegroup(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  groupId: string,
  phraseGroupId: string,
  options?: getKnowledgeKnowledgebaseUnansweredGroupPhrasegroupOptions
): Promise<UnansweredPhraseGroup>;

/** Options for {@link getKnowledgeKnowledgebaseUnansweredGroups}. */
export interface getKnowledgeKnowledgebaseUnansweredGroupsOptions {
  /**
   * The app value to be used for filtering phrases.
   * Allowed values: SupportCenter, MessengerKnowledgeApp, BotFlow, Assistant, SmartAdvisor
   */
  app?: "SupportCenter" | "MessengerKnowledgeApp" | "BotFlow" | "Assistant" | "SmartAdvisor";
  /**
   * The start date to be used for filtering phrases. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateStart?: string;
  /**
   * The end date to be used for filtering phrases. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
   */
  dateEnd?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeKnowledgebaseUnansweredGroups calls the GET /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/unanswered/groups endpoint. Get knowledge base unanswered groups
 */
export declare function getKnowledgeKnowledgebaseUnansweredGroups(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  options?: getKnowledgeKnowledgebaseUnansweredGroupsOptions
): Promise<UnansweredGroups>;

/** Options for {@link getKnowledgeKnowledgebaseUploadsUrlsJob}. */
export interface getKnowledgeKnowledgebaseUploadsUrlsJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeKnowledgebaseUploadsUrlsJob calls the GET /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/uploads/urls/jobs/{jobId} endpoint. Get content upload from URL job status
 */
export declare function getKnowledgeKnowledgebaseUploadsUrlsJob(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  jobId: string,
  options?: getKnowledgeKnowledgebaseUploadsUrlsJobOptions
): Promise<GetUploadSourceUrlJobStatusResponse>;

/** Options for {@link getKnowledgeKnowledgebases}. */
export interface getKnowledgeKnowledgebasesOptions {
  /**
   * The cursor that points to the start of the set of entities that has been returned.
   */
  before?: string;
  /**
   * The cursor that points to the end of the set of entities that has been returned.
   */
  after?: string;
  /**
   * Number of entities to return. Maximum of 100. Deprecated in favour of pageSize
   */
  limit?: string;
  /**
   * Number of entities to return. Maximum of 100.
   */
  pageSize?: string;
  /**
   * Filter by Name.
   */
  name?: string;
  /**
   * Filter by core language.
   * Allowed values: en-US, en-UK, en-AU, en-CA, en-HK, en-IN, en-IE, en-NZ, en-PH, en-SG, en-ZA, de-DE, de-AT, de-CH, es-AR, es-CO, es-MX, es-US, es-ES, fr-FR, fr-BE, fr-CA, fr-CH, pt-BR, pt-PT, nl-NL, nl-BE, it-IT, ca-ES, tr-TR, sv-SE, fi-FI, nb-NO, da-DK, ja-JP, ar-AE, zh-CN, zh-TW, zh-HK, ko-KR, pl-PL, hi-IN, th-TH, hu-HU, vi-VN, uk-UA, cs-CZ, fil-PH, ms-MY, he-IL, el-GR, ar-SA
   */
  coreLanguage?: string;
  /**
   * Filter by published status.
   */
  published?: boolean;
  /**
   * Sort by.
   * Allowed values: Name, Date
   */
  sortBy?: "Name" | "Date";
  /**
   * Sort Order.
   * Allowed values: ASC, ascending, DESC, descending
   */
  sortOrder?: "ASC" | "ascending" | "DESC" | "descending";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeKnowledgebases calls the GET /api/v2/knowledge/knowledgebases endpoint. Get knowledge bases
 */
export declare function getKnowledgeKnowledgebases(
  client: GenesysPKCEClient,
  options?: getKnowledgeKnowledgebasesOptions
): Promise<KnowledgeBaseListing>;

/** Options for {@link getKnowledgeSetting}. */
export interface getKnowledgeSettingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeSetting calls the GET /api/v2/knowledge/settings/{knowledgeSettingId} endpoint. Get Knowledge setting.
 */
export declare function getKnowledgeSetting(
  client: GenesysPKCEClient,
  knowledgeSettingId: string,
  options?: getKnowledgeSettingOptions
): Promise<KnowledgeSettingsResponse>;

/** Options for {@link getKnowledgeSettings}. */
export interface getKnowledgeSettingsOptions {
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
   * Knowledge setting name to search upon.
   */
  name?: string;
  /**
   * Source ID to filter knowledge settings by.
   */
  sourceId?: string;
  /**
   * Field to sort the knowledge settings on.
   * Allowed values: dateModified, name
   */
  sortBy?: "dateModified" | "name";
  /**
   * Sorting order for knowledge settings.
   * Allowed values: Asc, Desc
   */
  sortOrder?: "Asc" | "Desc";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeSettings calls the GET /api/v2/knowledge/settings endpoint. Get Knowledge settings.
 */
export declare function getKnowledgeSettings(
  client: GenesysPKCEClient,
  options?: getKnowledgeSettingsOptions
): Promise<KnowledgeSettingListing>;

/** Options for {@link getKnowledgeSource}. */
export interface getKnowledgeSourceOptions {
  /**
   * Optional fields to expand for the Source.
   * Allowed values: lastSync, filterDetails, connection
   */
  expand?: ("lastSync" | "filterDetails" | "connection")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeSource calls the GET /api/v2/knowledge/sources/{sourceId} endpoint. Get source
 */
export declare function getKnowledgeSource(
  client: GenesysPKCEClient,
  sourceId: string,
  options?: getKnowledgeSourceOptions
): Promise<V3SourceExpandableResponse>;

/** Options for {@link getKnowledgeSourceSynchronization}. */
export interface getKnowledgeSourceSynchronizationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeSourceSynchronization calls the GET /api/v2/knowledge/sources/{sourceId}/synchronizations/{synchronizationId} endpoint. Get a specific synchronization of a source.
 */
export declare function getKnowledgeSourceSynchronization(
  client: GenesysPKCEClient,
  sourceId: string,
  synchronizationId: string,
  options?: getKnowledgeSourceSynchronizationOptions
): Promise<V3Synchronization>;

/** Options for {@link getKnowledgeSourceSynchronizationDeletion}. */
export interface getKnowledgeSourceSynchronizationDeletionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeSourceSynchronizationDeletion calls the GET /api/v2/knowledge/sources/{sourceId}/synchronizations/{synchronizationId}/deletions/{fileId} endpoint. Get a deletion entry associated with the synchronization
 */
export declare function getKnowledgeSourceSynchronizationDeletion(
  client: GenesysPKCEClient,
  sourceId: string,
  synchronizationId: string,
  fileId: string,
  options?: getKnowledgeSourceSynchronizationDeletionOptions
): Promise<V3SynchronizationDeletion>;

/** Options for {@link getKnowledgeSourceSynchronizationDeletions}. */
export interface getKnowledgeSourceSynchronizationDeletionsOptions {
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
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeSourceSynchronizationDeletions calls the GET /api/v2/knowledge/sources/{sourceId}/synchronizations/{synchronizationId}/deletions endpoint. Get deletion entries associated with the synchronization.
 */
export declare function getKnowledgeSourceSynchronizationDeletions(
  client: GenesysPKCEClient,
  sourceId: string,
  synchronizationId: string,
  options?: getKnowledgeSourceSynchronizationDeletionsOptions
): Promise<V3SynchronizationDeletionListing>;

/** Options for {@link getKnowledgeSourceSynchronizationUpload}. */
export interface getKnowledgeSourceSynchronizationUploadOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeSourceSynchronizationUpload calls the GET /api/v2/knowledge/sources/{sourceId}/synchronizations/{synchronizationId}/uploads/{fileId} endpoint. Get a file upload entry associated with the synchronization
 */
export declare function getKnowledgeSourceSynchronizationUpload(
  client: GenesysPKCEClient,
  sourceId: string,
  synchronizationId: string,
  fileId: string,
  options?: getKnowledgeSourceSynchronizationUploadOptions
): Promise<V3SynchronizationUpload>;

/** Options for {@link getKnowledgeSourceSynchronizationUploads}. */
export interface getKnowledgeSourceSynchronizationUploadsOptions {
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
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeSourceSynchronizationUploads calls the GET /api/v2/knowledge/sources/{sourceId}/synchronizations/{synchronizationId}/uploads endpoint. Get file upload entries associated with the synchronization
 */
export declare function getKnowledgeSourceSynchronizationUploads(
  client: GenesysPKCEClient,
  sourceId: string,
  synchronizationId: string,
  options?: getKnowledgeSourceSynchronizationUploadsOptions
): Promise<V3SynchronizationUploadListing>;

/** Options for {@link getKnowledgeSourceSynchronizations}. */
export interface getKnowledgeSourceSynchronizationsOptions {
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
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeSourceSynchronizations calls the GET /api/v2/knowledge/sources/{sourceId}/synchronizations endpoint. Get synchronizations of a source.
 */
export declare function getKnowledgeSourceSynchronizations(
  client: GenesysPKCEClient,
  sourceId: string,
  options?: getKnowledgeSourceSynchronizationsOptions
): Promise<V3SynchronizationListing>;

/** Options for {@link getKnowledgeSources}. */
export interface getKnowledgeSourcesOptions {
  /**
   * Optional fields to expand for the Source.
   * Allowed values: lastSync, connection
   */
  expand?: ("lastSync" | "connection")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeSources calls the GET /api/v2/knowledge/sources endpoint. List sources
 */
export declare function getKnowledgeSources(
  client: GenesysPKCEClient,
  options?: getKnowledgeSourcesOptions
): Promise<V3SourceExpandableListing>;

/** Options for {@link getKnowledgeSourcesSynchronizations}. */
export interface getKnowledgeSourcesSynchronizationsOptions {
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
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeSourcesSynchronizations calls the GET /api/v2/knowledge/sources/synchronizations endpoint. Get synchronizations of all sources of the organization.
 */
export declare function getKnowledgeSourcesSynchronizations(
  client: GenesysPKCEClient,
  options?: getKnowledgeSourcesSynchronizationsOptions
): Promise<V3SynchronizationListing>;

/** Options for {@link getKnowledgeSourcesTags}. */
export interface getKnowledgeSourcesTagsOptions {
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Number of items per page. Maximum is 200.
   * Default: 100
   */
  pageSize?: number;
  /**
   * Optional substring filter for tag names.
   */
  tagName?: string;
  /**
   * Optional comma-separated source IDs to scope tags.
   */
  sourceIds?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeSourcesTags calls the GET /api/v2/knowledge/sources/tags endpoint. Get tags across sources for the organization
 */
export declare function getKnowledgeSourcesTags(
  client: GenesysPKCEClient,
  options?: getKnowledgeSourcesTagsOptions
): Promise<OrgV3SourcesTagsResponse>;

/**
 * getKnowledgeSourcesTagsAllPages calls the GET /api/v2/knowledge/sources/tags endpoint for every page and returns all entities. Get tags across sources for the organization
 */
export declare function getKnowledgeSourcesTagsAllPages(
  client: GenesysPKCEClient,
  options?: getKnowledgeSourcesTagsOptions
): Promise<V3SourceTagResponse[]>;

/** Options for {@link getKnowledgeSourcesTagsGrouped}. */
export interface getKnowledgeSourcesTagsGroupedOptions {
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * Number of items per page. Maximum is 200.
   * Default: 100
   */
  pageSize?: number;
  /**
   * Optional substring filter for tag names.
   */
  tagName?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getKnowledgeSourcesTagsGrouped calls the GET /api/v2/knowledge/sources/tags/grouped endpoint. Get tags grouped by source for the organization
 */
export declare function getKnowledgeSourcesTagsGrouped(
  client: GenesysPKCEClient,
  options?: getKnowledgeSourcesTagsGroupedOptions
): Promise<V3SourceTagsGroupedResponse>;

/**
 * getKnowledgeSourcesTagsGroupedAllPages calls the GET /api/v2/knowledge/sources/tags/grouped endpoint for every page and returns all entities. Get tags grouped by source for the organization
 */
export declare function getKnowledgeSourcesTagsGroupedAllPages(
  client: GenesysPKCEClient,
  options?: getKnowledgeSourcesTagsGroupedOptions
): Promise<V3SourceTagsGroupedEntry[]>;

/** Options for {@link patchKnowledgeConnection}. */
export interface patchKnowledgeConnectionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchKnowledgeConnection calls the PATCH /api/v2/knowledge/connections/{connectionId} endpoint. Update connection
 */
export declare function patchKnowledgeConnection(
  client: GenesysPKCEClient,
  connectionId: string,
  body: ConnectionUpdateRequest,
  options?: patchKnowledgeConnectionOptions
): Promise<ConnectionResponse>;

/** Options for {@link patchKnowledgeGuestSessionDocumentsSearchSearchId}. */
export interface patchKnowledgeGuestSessionDocumentsSearchSearchIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchKnowledgeGuestSessionDocumentsSearchSearchId calls the PATCH /api/v2/knowledge/guest/sessions/{sessionId}/documents/search/{searchId} endpoint. Update search result.
 */
export declare function patchKnowledgeGuestSessionDocumentsSearchSearchId(
  client: GenesysPKCEClient,
  sessionId: string,
  searchId: string,
  body: SearchUpdateRequest,
  options?: patchKnowledgeGuestSessionDocumentsSearchSearchIdOptions
): Promise<void>;

/** Options for {@link patchKnowledgeKnowledgebase}. */
export interface patchKnowledgeKnowledgebaseOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchKnowledgeKnowledgebase calls the PATCH /api/v2/knowledge/knowledgebases/{knowledgeBaseId} endpoint. Update knowledge base
 */
export declare function patchKnowledgeKnowledgebase(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: KnowledgeBaseUpdateRequest,
  options?: patchKnowledgeKnowledgebaseOptions
): Promise<KnowledgeBase>;

/** Options for {@link patchKnowledgeKnowledgebaseCategory}. */
export interface patchKnowledgeKnowledgebaseCategoryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchKnowledgeKnowledgebaseCategory calls the PATCH /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/categories/{categoryId} endpoint. Update category
 */
export declare function patchKnowledgeKnowledgebaseCategory(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  categoryId: string,
  body: CategoryUpdateRequest,
  options?: patchKnowledgeKnowledgebaseCategoryOptions
): Promise<CategoryResponse>;

/** Options for {@link patchKnowledgeKnowledgebaseChunksSearchSearchId}. */
export interface patchKnowledgeKnowledgebaseChunksSearchSearchIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchKnowledgeKnowledgebaseChunksSearchSearchId calls the PATCH /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/chunks/search/{searchId} endpoint. Register chunk search result.
 */
export declare function patchKnowledgeKnowledgebaseChunksSearchSearchId(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  searchId: string,
  body: ChunkSearchRegisterRequest,
  options?: patchKnowledgeKnowledgebaseChunksSearchSearchIdOptions
): Promise<void>;

/** Options for {@link patchKnowledgeKnowledgebaseDocument}. */
export interface patchKnowledgeKnowledgebaseDocumentOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchKnowledgeKnowledgebaseDocument calls the PATCH /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId} endpoint. Update document.
 */
export declare function patchKnowledgeKnowledgebaseDocument(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  documentId: string,
  body: KnowledgeDocumentReq,
  options?: patchKnowledgeKnowledgebaseDocumentOptions
): Promise<KnowledgeDocumentResponse>;

/** Options for {@link patchKnowledgeKnowledgebaseDocumentFeedbackFeedbackId}. */
export interface patchKnowledgeKnowledgebaseDocumentFeedbackFeedbackIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchKnowledgeKnowledgebaseDocumentFeedbackFeedbackId calls the PATCH /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}/feedback/{feedbackId} endpoint. Update feedback on a document
 */
export declare function patchKnowledgeKnowledgebaseDocumentFeedbackFeedbackId(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  documentId: string,
  feedbackId: string,
  body: KnowledgeDocumentFeedbackUpdateRequest,
  options?: patchKnowledgeKnowledgebaseDocumentFeedbackFeedbackIdOptions
): Promise<KnowledgeDocumentFeedbackResponse>;

/** Options for {@link patchKnowledgeKnowledgebaseDocumentVariation}. */
export interface patchKnowledgeKnowledgebaseDocumentVariationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchKnowledgeKnowledgebaseDocumentVariation calls the PATCH /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}/variations/{documentVariationId} endpoint. Update a variation for a document.
 */
export declare function patchKnowledgeKnowledgebaseDocumentVariation(
  client: GenesysPKCEClient,
  documentVariationId: string,
  documentId: string,
  knowledgeBaseId: string,
  body: DocumentVariationRequest,
  options?: patchKnowledgeKnowledgebaseDocumentVariationOptions
): Promise<DocumentVariationResponse>;

/** Options for {@link patchKnowledgeKnowledgebaseDocumentsSearchSearchId}. */
export interface patchKnowledgeKnowledgebaseDocumentsSearchSearchIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchKnowledgeKnowledgebaseDocumentsSearchSearchId calls the PATCH /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/search/{searchId} endpoint. Update search result.
 */
export declare function patchKnowledgeKnowledgebaseDocumentsSearchSearchId(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  searchId: string,
  body: SearchUpdateRequest,
  options?: patchKnowledgeKnowledgebaseDocumentsSearchSearchIdOptions
): Promise<void>;

/** Options for {@link patchKnowledgeKnowledgebaseImportJob}. */
export interface patchKnowledgeKnowledgebaseImportJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchKnowledgeKnowledgebaseImportJob calls the PATCH /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/import/jobs/{importJobId} endpoint. Start import job
 */
export declare function patchKnowledgeKnowledgebaseImportJob(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  importJobId: string,
  body: ImportStatusRequest,
  options?: patchKnowledgeKnowledgebaseImportJobOptions
): Promise<KnowledgeImportJobResponse>;

/** Options for {@link patchKnowledgeKnowledgebaseLabel}. */
export interface patchKnowledgeKnowledgebaseLabelOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchKnowledgeKnowledgebaseLabel calls the PATCH /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/labels/{labelId} endpoint. Update label
 */
export declare function patchKnowledgeKnowledgebaseLabel(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  labelId: string,
  body: LabelUpdateRequest,
  options?: patchKnowledgeKnowledgebaseLabelOptions
): Promise<LabelResponse>;

/** Options for {@link patchKnowledgeKnowledgebaseParseJob}. */
export interface patchKnowledgeKnowledgebaseParseJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchKnowledgeKnowledgebaseParseJob calls the PATCH /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/parse/jobs/{parseJobId} endpoint. Send update to the parse operation
 */
export declare function patchKnowledgeKnowledgebaseParseJob(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  parseJobId: string,
  body: KnowledgeParseJobRequestPatch,
  options?: patchKnowledgeKnowledgebaseParseJobOptions
): Promise<void>;

/** Options for {@link patchKnowledgeKnowledgebaseSynchronizeJob}. */
export interface patchKnowledgeKnowledgebaseSynchronizeJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchKnowledgeKnowledgebaseSynchronizeJob calls the PATCH /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/synchronize/jobs/{syncJobId} endpoint. Update synchronization job
 */
export declare function patchKnowledgeKnowledgebaseSynchronizeJob(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  syncJobId: string,
  body: SyncStatusRequest,
  options?: patchKnowledgeKnowledgebaseSynchronizeJobOptions
): Promise<KnowledgeSyncJobResponse>;

/** Options for {@link patchKnowledgeKnowledgebaseUnansweredGroupPhrasegroup}. */
export interface patchKnowledgeKnowledgebaseUnansweredGroupPhrasegroupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchKnowledgeKnowledgebaseUnansweredGroupPhrasegroup calls the PATCH /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/unanswered/groups/{groupId}/phrasegroups/{phraseGroupId} endpoint. Update a Knowledge base unanswered phrase group
 */
export declare function patchKnowledgeKnowledgebaseUnansweredGroupPhrasegroup(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  groupId: string,
  phraseGroupId: string,
  body: UnansweredPhraseGroupPatchRequestBody,
  options?: patchKnowledgeKnowledgebaseUnansweredGroupPhrasegroupOptions
): Promise<UnansweredPhraseGroupUpdateResponse>;

/** Options for {@link patchKnowledgeSetting}. */
export interface patchKnowledgeSettingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchKnowledgeSetting calls the PATCH /api/v2/knowledge/settings/{knowledgeSettingId} endpoint. Update Knowledge setting.
 */
export declare function patchKnowledgeSetting(
  client: GenesysPKCEClient,
  knowledgeSettingId: string,
  body: KnowledgeSettingsRequest,
  options?: patchKnowledgeSettingOptions
): Promise<KnowledgeSettingsResponse>;

/** Options for {@link patchKnowledgeSourceSynchronization}. */
export interface patchKnowledgeSourceSynchronizationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchKnowledgeSourceSynchronization calls the PATCH /api/v2/knowledge/sources/{sourceId}/synchronizations/{synchronizationId} endpoint. Update synchronization.
 */
export declare function patchKnowledgeSourceSynchronization(
  client: GenesysPKCEClient,
  sourceId: string,
  synchronizationId: string,
  body: V3SynchronizationUpdateRequest,
  options?: patchKnowledgeSourceSynchronizationOptions
): Promise<V3Synchronization>;

/** Options for {@link postKnowledgeConnections}. */
export interface postKnowledgeConnectionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeConnections calls the POST /api/v2/knowledge/connections endpoint. Create new connection
 */
export declare function postKnowledgeConnections(
  client: GenesysPKCEClient,
  body: ConnectionCreateRequest,
  options?: postKnowledgeConnectionsOptions
): Promise<ConnectionCreateResponse>;

/** Options for {@link postKnowledgeDocumentuploads}. */
export interface postKnowledgeDocumentuploadsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeDocumentuploads calls the POST /api/v2/knowledge/documentuploads endpoint. Creates a presigned URL for uploading a knowledge import file with a set of documents
 */
export declare function postKnowledgeDocumentuploads(
  client: GenesysPKCEClient,
  body: UploadUrlRequest,
  options?: postKnowledgeDocumentuploadsOptions
): Promise<UploadUrlResponse>;

/** Options for {@link postKnowledgeGuestSessionDocumentCopies}. */
export interface postKnowledgeGuestSessionDocumentCopiesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeGuestSessionDocumentCopies calls the POST /api/v2/knowledge/guest/sessions/{sessionId}/documents/{documentId}/copies endpoint. Indicate that the document was copied by the user.
 */
export declare function postKnowledgeGuestSessionDocumentCopies(
  client: GenesysPKCEClient,
  sessionId: string,
  documentId: string,
  body: KnowledgeGuestDocumentCopy,
  options?: postKnowledgeGuestSessionDocumentCopiesOptions
): Promise<void>;

/** Options for {@link postKnowledgeGuestSessionDocumentFeedback}. */
export interface postKnowledgeGuestSessionDocumentFeedbackOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeGuestSessionDocumentFeedback calls the POST /api/v2/knowledge/guest/sessions/{sessionId}/documents/{documentId}/feedback endpoint. Give feedback on a document
 */
export declare function postKnowledgeGuestSessionDocumentFeedback(
  client: GenesysPKCEClient,
  sessionId: string,
  documentId: string,
  body: KnowledgeGuestDocumentFeedback,
  options?: postKnowledgeGuestSessionDocumentFeedbackOptions
): Promise<KnowledgeGuestDocumentFeedback>;

/** Options for {@link postKnowledgeGuestSessionDocumentViews}. */
export interface postKnowledgeGuestSessionDocumentViewsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeGuestSessionDocumentViews calls the POST /api/v2/knowledge/guest/sessions/{sessionId}/documents/{documentId}/views endpoint. Create view event for a document.
 */
export declare function postKnowledgeGuestSessionDocumentViews(
  client: GenesysPKCEClient,
  sessionId: string,
  documentId: string,
  body: KnowledgeGuestDocumentView,
  options?: postKnowledgeGuestSessionDocumentViewsOptions
): Promise<void>;

/** Options for {@link postKnowledgeGuestSessionDocumentsAnswers}. */
export interface postKnowledgeGuestSessionDocumentsAnswersOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeGuestSessionDocumentsAnswers calls the POST /api/v2/knowledge/guest/sessions/{sessionId}/documents/answers endpoint. Answer documents.
 */
export declare function postKnowledgeGuestSessionDocumentsAnswers(
  client: GenesysPKCEClient,
  sessionId: string,
  body: KnowledgeDocumentsAnswerFilter,
  options?: postKnowledgeGuestSessionDocumentsAnswersOptions
): Promise<KnowledgeGuestAnswerDocumentsResponse>;

/** Options for {@link postKnowledgeGuestSessionDocumentsPresentations}. */
export interface postKnowledgeGuestSessionDocumentsPresentationsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeGuestSessionDocumentsPresentations calls the POST /api/v2/knowledge/guest/sessions/{sessionId}/documents/presentations endpoint. Indicate that documents were presented to the user.
 */
export declare function postKnowledgeGuestSessionDocumentsPresentations(
  client: GenesysPKCEClient,
  sessionId: string,
  body: KnowledgeGuestDocumentPresentation,
  options?: postKnowledgeGuestSessionDocumentsPresentationsOptions
): Promise<void>;

/** Options for {@link postKnowledgeGuestSessionDocumentsSearch}. */
export interface postKnowledgeGuestSessionDocumentsSearchOptions {
  /**
   * Fields, if any, to expand for each document in the search result matching the query.
   * Allowed values: documentVariations, documentAlternatives, knowledgeBaseLanguageCode
   */
  expand?: ("documentVariations" | "documentAlternatives" | "knowledgeBaseLanguageCode")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeGuestSessionDocumentsSearch calls the POST /api/v2/knowledge/guest/sessions/{sessionId}/documents/search endpoint. Search the documents in a guest session.
 */
export declare function postKnowledgeGuestSessionDocumentsSearch(
  client: GenesysPKCEClient,
  sessionId: string,
  body: KnowledgeDocumentGuestSearchRequest,
  options?: postKnowledgeGuestSessionDocumentsSearchOptions
): Promise<KnowledgeDocumentGuestSearch>;

/** Options for {@link postKnowledgeGuestSessionDocumentsSearchSuggestions}. */
export interface postKnowledgeGuestSessionDocumentsSearchSuggestionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeGuestSessionDocumentsSearchSuggestions calls the POST /api/v2/knowledge/guest/sessions/{sessionId}/documents/search/suggestions endpoint. Query the knowledge documents to provide suggestions for auto completion.
 */
export declare function postKnowledgeGuestSessionDocumentsSearchSuggestions(
  client: GenesysPKCEClient,
  sessionId: string,
  body: KnowledgeGuestDocumentSuggestionRequest,
  options?: postKnowledgeGuestSessionDocumentsSearchSuggestionsOptions
): Promise<KnowledgeGuestDocumentSuggestion>;

/** Options for {@link postKnowledgeGuestSessions}. */
export interface postKnowledgeGuestSessionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeGuestSessions calls the POST /api/v2/knowledge/guest/sessions endpoint. Create guest session
 */
export declare function postKnowledgeGuestSessions(
  client: GenesysPKCEClient,
  body: KnowledgeGuestSession,
  options?: postKnowledgeGuestSessionsOptions
): Promise<KnowledgeGuestSession>;

/** Options for {@link postKnowledgeKnowledgebaseCategories}. */
export interface postKnowledgeKnowledgebaseCategoriesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeKnowledgebaseCategories calls the POST /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/categories endpoint. Create new category
 */
export declare function postKnowledgeKnowledgebaseCategories(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: CategoryCreateRequest,
  options?: postKnowledgeKnowledgebaseCategoriesOptions
): Promise<CategoryResponse>;

/** Options for {@link postKnowledgeKnowledgebaseChunksSearch}. */
export interface postKnowledgeKnowledgebaseChunksSearchOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeKnowledgebaseChunksSearch calls the POST /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/chunks/search endpoint. Search for chunks in a knowledge base
 */
export declare function postKnowledgeKnowledgebaseChunksSearch(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: KnowledgeDocumentChunkRequest,
  options?: postKnowledgeKnowledgebaseChunksSearchOptions
): Promise<KnowledgeDocumentChunkResponse>;

/** Options for {@link postKnowledgeKnowledgebaseDocumentCopies}. */
export interface postKnowledgeKnowledgebaseDocumentCopiesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeKnowledgebaseDocumentCopies calls the POST /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}/copies endpoint. Indicate that the document was copied by the user.
 */
export declare function postKnowledgeKnowledgebaseDocumentCopies(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  documentId: string,
  body: KnowledgeDocumentCopy,
  options?: postKnowledgeKnowledgebaseDocumentCopiesOptions
): Promise<void>;

/** Options for {@link postKnowledgeKnowledgebaseDocumentFeedback}. */
export interface postKnowledgeKnowledgebaseDocumentFeedbackOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeKnowledgebaseDocumentFeedback calls the POST /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}/feedback endpoint. Give feedback on a document
 */
export declare function postKnowledgeKnowledgebaseDocumentFeedback(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  documentId: string,
  body: KnowledgeDocumentFeedback,
  options?: postKnowledgeKnowledgebaseDocumentFeedbackOptions
): Promise<KnowledgeDocumentFeedbackResponse>;

/** Options for {@link postKnowledgeKnowledgebaseDocumentVariations}. */
export interface postKnowledgeKnowledgebaseDocumentVariationsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeKnowledgebaseDocumentVariations calls the POST /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}/variations endpoint. Create a variation for a document.
 */
export declare function postKnowledgeKnowledgebaseDocumentVariations(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  documentId: string,
  body: DocumentVariationRequest,
  options?: postKnowledgeKnowledgebaseDocumentVariationsOptions
): Promise<DocumentVariationResponse>;

/** Options for {@link postKnowledgeKnowledgebaseDocumentVersions}. */
export interface postKnowledgeKnowledgebaseDocumentVersionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeKnowledgebaseDocumentVersions calls the POST /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}/versions endpoint. Creates or restores a document version.
 */
export declare function postKnowledgeKnowledgebaseDocumentVersions(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  documentId: string,
  body: KnowledgeDocumentVersion,
  options?: postKnowledgeKnowledgebaseDocumentVersionsOptions
): Promise<KnowledgeDocumentVersion>;

/** Options for {@link postKnowledgeKnowledgebaseDocumentViews}. */
export interface postKnowledgeKnowledgebaseDocumentViewsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeKnowledgebaseDocumentViews calls the POST /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/{documentId}/views endpoint. Create view for a document.
 */
export declare function postKnowledgeKnowledgebaseDocumentViews(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  documentId: string,
  body: KnowledgeDocumentView,
  options?: postKnowledgeKnowledgebaseDocumentViewsOptions
): Promise<void>;

/** Options for {@link postKnowledgeKnowledgebaseDocuments}. */
export interface postKnowledgeKnowledgebaseDocumentsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeKnowledgebaseDocuments calls the POST /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents endpoint. Create document.
 */
export declare function postKnowledgeKnowledgebaseDocuments(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: KnowledgeDocumentReq,
  options?: postKnowledgeKnowledgebaseDocumentsOptions
): Promise<KnowledgeDocumentResponse>;

/** Options for {@link postKnowledgeKnowledgebaseDocumentsAnswers}. */
export interface postKnowledgeKnowledgebaseDocumentsAnswersOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeKnowledgebaseDocumentsAnswers calls the POST /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/answers endpoint. Answer documents.
 */
export declare function postKnowledgeKnowledgebaseDocumentsAnswers(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: KnowledgeDocumentsAnswerFilter,
  options?: postKnowledgeKnowledgebaseDocumentsAnswersOptions
): Promise<KnowledgeAnswerDocumentsResponse>;

/** Options for {@link postKnowledgeKnowledgebaseDocumentsBulkRemove}. */
export interface postKnowledgeKnowledgebaseDocumentsBulkRemoveOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeKnowledgebaseDocumentsBulkRemove calls the POST /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/bulk/remove endpoint. Bulk remove documents.
 */
export declare function postKnowledgeKnowledgebaseDocumentsBulkRemove(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: KnowledgeDocumentBulkRemoveRequest,
  options?: postKnowledgeKnowledgebaseDocumentsBulkRemoveOptions
): Promise<BulkResponse>;

/** Options for {@link postKnowledgeKnowledgebaseDocumentsBulkUpdate}. */
export interface postKnowledgeKnowledgebaseDocumentsBulkUpdateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeKnowledgebaseDocumentsBulkUpdate calls the POST /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/bulk/update endpoint. Bulk update documents.
 */
export declare function postKnowledgeKnowledgebaseDocumentsBulkUpdate(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: KnowledgeDocumentBulkUpdateRequest,
  options?: postKnowledgeKnowledgebaseDocumentsBulkUpdateOptions
): Promise<BulkResponse>;

/** Options for {@link postKnowledgeKnowledgebaseDocumentsPresentations}. */
export interface postKnowledgeKnowledgebaseDocumentsPresentationsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeKnowledgebaseDocumentsPresentations calls the POST /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/presentations endpoint. Indicate that documents were presented to the user.
 */
export declare function postKnowledgeKnowledgebaseDocumentsPresentations(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: KnowledgeDocumentPresentation,
  options?: postKnowledgeKnowledgebaseDocumentsPresentationsOptions
): Promise<void>;

/** Options for {@link postKnowledgeKnowledgebaseDocumentsQuery}. */
export interface postKnowledgeKnowledgebaseDocumentsQueryOptions {
  /**
   * Fields, if any, to expand for each document in the search result matching the query.
   * Allowed values: documentVariations, documentAlternatives, knowledgeBaseLanguageCode, variationChunks
   */
  expand?: ("documentVariations" | "documentAlternatives" | "knowledgeBaseLanguageCode" | "variationChunks")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeKnowledgebaseDocumentsQuery calls the POST /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/query endpoint. Query for knowledge documents.
 */
export declare function postKnowledgeKnowledgebaseDocumentsQuery(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: KnowledgeDocumentQuery,
  options?: postKnowledgeKnowledgebaseDocumentsQueryOptions
): Promise<KnowledgeDocumentQueryResponse>;

/** Options for {@link postKnowledgeKnowledgebaseDocumentsSearch}. */
export interface postKnowledgeKnowledgebaseDocumentsSearchOptions {
  /**
   * Fields, if any, to expand for each document in the search result matching the query.
   * Allowed values: documentVariations, documentAlternatives, knowledgeBaseLanguageCode, variationChunks
   */
  expand?: ("documentVariations" | "documentAlternatives" | "knowledgeBaseLanguageCode" | "variationChunks")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeKnowledgebaseDocumentsSearch calls the POST /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/search endpoint. Search the documents in a knowledge base.
 */
export declare function postKnowledgeKnowledgebaseDocumentsSearch(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: KnowledgeDocumentSearchRequest,
  options?: postKnowledgeKnowledgebaseDocumentsSearchOptions
): Promise<KnowledgeDocumentSearch>;

/** Options for {@link postKnowledgeKnowledgebaseDocumentsSearchSuggestions}. */
export interface postKnowledgeKnowledgebaseDocumentsSearchSuggestionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeKnowledgebaseDocumentsSearchSuggestions calls the POST /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/search/suggestions endpoint. Query the knowledge documents to provide suggestions for auto completion.
 */
export declare function postKnowledgeKnowledgebaseDocumentsSearchSuggestions(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: KnowledgeDocumentSuggestionRequest,
  options?: postKnowledgeKnowledgebaseDocumentsSearchSuggestionsOptions
): Promise<KnowledgeDocumentSuggestion>;

/** Options for {@link postKnowledgeKnowledgebaseDocumentsVersionsBulkAdd}. */
export interface postKnowledgeKnowledgebaseDocumentsVersionsBulkAddOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeKnowledgebaseDocumentsVersionsBulkAdd calls the POST /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/documents/versions/bulk/add endpoint. Bulk add document versions.
 */
export declare function postKnowledgeKnowledgebaseDocumentsVersionsBulkAdd(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: KnowledgeDocumentBulkVersionAddRequest,
  options?: postKnowledgeKnowledgebaseDocumentsVersionsBulkAddOptions
): Promise<BulkResponse>;

/** Options for {@link postKnowledgeKnowledgebaseExportJobs}. */
export interface postKnowledgeKnowledgebaseExportJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeKnowledgebaseExportJobs calls the POST /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/export/jobs endpoint. Create export job
 */
export declare function postKnowledgeKnowledgebaseExportJobs(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: KnowledgeExportJobRequest,
  options?: postKnowledgeKnowledgebaseExportJobsOptions
): Promise<KnowledgeExportJobResponse>;

/** Options for {@link postKnowledgeKnowledgebaseImportJobs}. */
export interface postKnowledgeKnowledgebaseImportJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeKnowledgebaseImportJobs calls the POST /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/import/jobs endpoint. Create import job
 */
export declare function postKnowledgeKnowledgebaseImportJobs(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: KnowledgeImportJobRequest,
  options?: postKnowledgeKnowledgebaseImportJobsOptions
): Promise<KnowledgeImportJobResponse>;

/** Options for {@link postKnowledgeKnowledgebaseLabels}. */
export interface postKnowledgeKnowledgebaseLabelsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeKnowledgebaseLabels calls the POST /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/labels endpoint. Create new label
 */
export declare function postKnowledgeKnowledgebaseLabels(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: LabelCreateRequest,
  options?: postKnowledgeKnowledgebaseLabelsOptions
): Promise<LabelResponse>;

/** Options for {@link postKnowledgeKnowledgebaseParseJobImport}. */
export interface postKnowledgeKnowledgebaseParseJobImportOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeKnowledgebaseParseJobImport calls the POST /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/parse/jobs/{parseJobId}/import endpoint. Import the parsed articles
 */
export declare function postKnowledgeKnowledgebaseParseJobImport(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  parseJobId: string,
  body: KnowledgeParseJobRequestImport,
  options?: postKnowledgeKnowledgebaseParseJobImportOptions
): Promise<void>;

/** Options for {@link postKnowledgeKnowledgebaseParseJobs}. */
export interface postKnowledgeKnowledgebaseParseJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeKnowledgebaseParseJobs calls the POST /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/parse/jobs endpoint. Create parse job
 */
export declare function postKnowledgeKnowledgebaseParseJobs(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: KnowledgeParseJobRequest,
  options?: postKnowledgeKnowledgebaseParseJobsOptions
): Promise<KnowledgeParseJobResponse>;

/** Options for {@link postKnowledgeKnowledgebaseSourcesSalesforce}. */
export interface postKnowledgeKnowledgebaseSourcesSalesforceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeKnowledgebaseSourcesSalesforce calls the POST /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/sources/salesforce endpoint. Create Salesforce Knowledge integration source
 */
export declare function postKnowledgeKnowledgebaseSourcesSalesforce(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: SalesforceSourceRequest,
  options?: postKnowledgeKnowledgebaseSourcesSalesforceOptions
): Promise<KnowledgeSyncJobResponse>;

/** Options for {@link postKnowledgeKnowledgebaseSourcesSalesforceSourceIdSync}. */
export interface postKnowledgeKnowledgebaseSourcesSalesforceSourceIdSyncOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeKnowledgebaseSourcesSalesforceSourceIdSync calls the POST /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/sources/salesforce/{sourceId}/sync endpoint. Start sync on Salesforce Knowledge integration source
 */
export declare function postKnowledgeKnowledgebaseSourcesSalesforceSourceIdSync(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  sourceId: string,
  body: KnowledgeSyncRequest,
  options?: postKnowledgeKnowledgebaseSourcesSalesforceSourceIdSyncOptions
): Promise<SourceSyncResponse>;

/** Options for {@link postKnowledgeKnowledgebaseSourcesServicenow}. */
export interface postKnowledgeKnowledgebaseSourcesServicenowOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeKnowledgebaseSourcesServicenow calls the POST /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/sources/servicenow endpoint. Create ServiceNow Knowledge integration source
 */
export declare function postKnowledgeKnowledgebaseSourcesServicenow(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: ServiceNowSourceRequest,
  options?: postKnowledgeKnowledgebaseSourcesServicenowOptions
): Promise<KnowledgeSyncJobResponse>;

/** Options for {@link postKnowledgeKnowledgebaseSourcesServicenowSourceIdSync}. */
export interface postKnowledgeKnowledgebaseSourcesServicenowSourceIdSyncOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeKnowledgebaseSourcesServicenowSourceIdSync calls the POST /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/sources/servicenow/{sourceId}/sync endpoint. Start synchronization on ServiceNow Knowledge integration source
 */
export declare function postKnowledgeKnowledgebaseSourcesServicenowSourceIdSync(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  sourceId: string,
  body: KnowledgeSyncRequest,
  options?: postKnowledgeKnowledgebaseSourcesServicenowSourceIdSyncOptions
): Promise<SourceSyncResponse>;

/** Options for {@link postKnowledgeKnowledgebaseSynchronizeJobs}. */
export interface postKnowledgeKnowledgebaseSynchronizeJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeKnowledgebaseSynchronizeJobs calls the POST /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/synchronize/jobs endpoint. Create synchronization job
 */
export declare function postKnowledgeKnowledgebaseSynchronizeJobs(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: KnowledgeSyncJobRequest,
  options?: postKnowledgeKnowledgebaseSynchronizeJobsOptions
): Promise<KnowledgeSyncJobResponse>;

/** Options for {@link postKnowledgeKnowledgebaseUploadsUrlsJobs}. */
export interface postKnowledgeKnowledgebaseUploadsUrlsJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeKnowledgebaseUploadsUrlsJobs calls the POST /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/uploads/urls/jobs endpoint. Create content upload from URL job
 */
export declare function postKnowledgeKnowledgebaseUploadsUrlsJobs(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  body: CreateUploadSourceUrlJobRequest,
  options?: postKnowledgeKnowledgebaseUploadsUrlsJobsOptions
): Promise<CreateUploadSourceUrlJobResponse>;

/** Options for {@link postKnowledgeKnowledgebases}. */
export interface postKnowledgeKnowledgebasesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeKnowledgebases calls the POST /api/v2/knowledge/knowledgebases endpoint. Create new knowledge base
 */
export declare function postKnowledgeKnowledgebases(
  client: GenesysPKCEClient,
  body: KnowledgeBaseCreateRequest,
  options?: postKnowledgeKnowledgebasesOptions
): Promise<KnowledgeBase>;

/** Options for {@link postKnowledgeSearch}. */
export interface postKnowledgeSearchOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeSearch calls the POST /api/v2/knowledge/search endpoint. Get Knowledge Search
 */
export declare function postKnowledgeSearch(
  client: GenesysPKCEClient,
  body: KnowledgeSourcesSearchRequest,
  options?: postKnowledgeSearchOptions
): Promise<KnowledgeSourcesSearchResponse>;

/** Options for {@link postKnowledgeSearchPreview}. */
export interface postKnowledgeSearchPreviewOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeSearchPreview calls the POST /api/v2/knowledge/search/preview endpoint. Get Knowledge Search Preview
 */
export declare function postKnowledgeSearchPreview(
  client: GenesysPKCEClient,
  body: KnowledgeSearchPreviewRequest,
  options?: postKnowledgeSearchPreviewOptions
): Promise<KnowledgeSearchPreviewResponse>;

/** Options for {@link postKnowledgeSettings}. */
export interface postKnowledgeSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeSettings calls the POST /api/v2/knowledge/settings endpoint. Create Knowledge setting.
 */
export declare function postKnowledgeSettings(
  client: GenesysPKCEClient,
  body: KnowledgeSettingsRequest,
  options?: postKnowledgeSettingsOptions
): Promise<KnowledgeSettingsResponse>;

/** Options for {@link postKnowledgeSourceSynchronizationDeletions}. */
export interface postKnowledgeSourceSynchronizationDeletionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeSourceSynchronizationDeletions calls the POST /api/v2/knowledge/sources/{sourceId}/synchronizations/{synchronizationId}/deletions endpoint. Mark a previously synced file for deletion in the synchronization.
 */
export declare function postKnowledgeSourceSynchronizationDeletions(
  client: GenesysPKCEClient,
  sourceId: string,
  synchronizationId: string,
  body: V3SynchronizationFileDeletionRequest,
  options?: postKnowledgeSourceSynchronizationDeletionsOptions
): Promise<V3SynchronizationDeletion>;

/** Options for {@link postKnowledgeSourceSynchronizationUploads}. */
export interface postKnowledgeSourceSynchronizationUploadsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeSourceSynchronizationUploads calls the POST /api/v2/knowledge/sources/{sourceId}/synchronizations/{synchronizationId}/uploads endpoint. Create presigned URL for uploading a file in the synchronization.
 */
export declare function postKnowledgeSourceSynchronizationUploads(
  client: GenesysPKCEClient,
  sourceId: string,
  synchronizationId: string,
  body: V3SynchronizationUploadUrlRequest,
  options?: postKnowledgeSourceSynchronizationUploadsOptions
): Promise<V3SynchronizationUploadUrlResponse>;

/** Options for {@link postKnowledgeSourceSynchronizations}. */
export interface postKnowledgeSourceSynchronizationsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeSourceSynchronizations calls the POST /api/v2/knowledge/sources/{sourceId}/synchronizations endpoint. Start a manual synchronization from a source.
 */
export declare function postKnowledgeSourceSynchronizations(
  client: GenesysPKCEClient,
  sourceId: string,
  body: V3StartManualSyncRequest,
  options?: postKnowledgeSourceSynchronizationsOptions
): Promise<V3Synchronization>;

/** Options for {@link postKnowledgeSources}. */
export interface postKnowledgeSourcesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeSources calls the POST /api/v2/knowledge/sources endpoint. Create a new source
 */
export declare function postKnowledgeSources(
  client: GenesysPKCEClient,
  body: V3SourceCreateRequest,
  options?: postKnowledgeSourcesOptions
): Promise<V3SourceDetailedResponse>;

/** Options for {@link postKnowledgeSourcesFilesCounts}. */
export interface postKnowledgeSourcesFilesCountsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postKnowledgeSourcesFilesCounts calls the POST /api/v2/knowledge/sources/files/counts endpoint. Get per-source file counts for the selected tag filter
 */
export declare function postKnowledgeSourcesFilesCounts(
  client: GenesysPKCEClient,
  body: V3SourceFileCountsRequest,
  options?: postKnowledgeSourcesFilesCountsOptions
): Promise<V3SourceFileCountsResponse>;

/** Options for {@link putKnowledgeKnowledgebaseSourcesSalesforceSourceId}. */
export interface putKnowledgeKnowledgebaseSourcesSalesforceSourceIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putKnowledgeKnowledgebaseSourcesSalesforceSourceId calls the PUT /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/sources/salesforce/{sourceId} endpoint. Update Salesforce Knowledge integration source
 */
export declare function putKnowledgeKnowledgebaseSourcesSalesforceSourceId(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  sourceId: string,
  body: SalesforceSourceRequest,
  options?: putKnowledgeKnowledgebaseSourcesSalesforceSourceIdOptions
): Promise<SalesforceSourceResponse>;

/** Options for {@link putKnowledgeKnowledgebaseSourcesServicenowSourceId}. */
export interface putKnowledgeKnowledgebaseSourcesServicenowSourceIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putKnowledgeKnowledgebaseSourcesServicenowSourceId calls the PUT /api/v2/knowledge/knowledgebases/{knowledgeBaseId}/sources/servicenow/{sourceId} endpoint. Update ServiceNow Knowledge integration source
 */
export declare function putKnowledgeKnowledgebaseSourcesServicenowSourceId(
  client: GenesysPKCEClient,
  knowledgeBaseId: string,
  sourceId: string,
  body: ServiceNowSourceRequest,
  options?: putKnowledgeKnowledgebaseSourcesServicenowSourceIdOptions
): Promise<ServiceNowSourceResponse>;

/** Options for {@link putKnowledgeSource}. */
export interface putKnowledgeSourceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putKnowledgeSource calls the PUT /api/v2/knowledge/sources/{sourceId} endpoint. Update the source
 */
export declare function putKnowledgeSource(
  client: GenesysPKCEClient,
  sourceId: string,
  body: V3SourceUpdateRequest,
  options?: putKnowledgeSourceOptions
): Promise<V3SourceDetailedResponse>;

