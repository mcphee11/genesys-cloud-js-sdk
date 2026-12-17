import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

/**
 * Apple Messages for Business invitation template configuration
 */
export interface AppleInvitation {
  /**
   * The business name displayed in the invitation
   */
  businessName: string;
  /**
   * The locale for the invitation
   */
  locale: string;
  /**
   * The template type for the invitation. Only 'WithImage' is supported.
   * Allowed values: WithImage
   */
  templateType: "WithImage";
  /**
   * The transcript message displayed in the invitation
   */
  transcriptMessage: string;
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

export interface Button {
  /**
   * Content of the button. Use for 'Url' or 'PhoneNumber' button type
   */
  content?: string;
  /**
   * The text label that will be displayed on the button
   */
  contentText?: string;
  /**
   * A payload to uniquely identify a quickReply button in carousel
   */
  payload?: string;
  /**
   * Type of button to include in whatsApp template
   * Allowed values: QuickReply, PhoneNumber, Url
   */
  type?: "QuickReply" | "PhoneNumber" | "Url";
}

export interface CardBodyText {
  /**
   * Body content for carousel card.
   */
  content: string;
  /**
   * Body content type for carousel card. Allowed value: text/plain
   * Allowed values: text/plain
   */
  contentType: "text/plain";
}

/**
 * A WhatsApp Carousel messaging template definition
 */
export interface Carousel {
  /**
   * List of cards in a carousels template.
   */
  cards: CarouselCard[];
}

export interface CarouselCard {
  /**
   * List of buttons to be included in the whatsApp carousel messages template
   */
  buttons: Button[];
  /**
   * Optional card body text to be included in the whatsApp carousel messages template
   */
  cardBodyText?: CardBodyText;
  /**
   * Header for whatsApp carousel card
   */
  header: MessageHeader;
}

export interface Chat {
  jabberId?: string;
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

export interface CreateResponseAssetRequest {
  /**
   * Content MD-5 of the file to upload
   */
  contentMd5?: string;
  /**
   * Division to associate to this asset. Can only be used with this division.
   */
  divisionId?: string;
  /**
   * Name of the file to upload. It must not start with a dot and not end with a forward slash. Whitespace and the following characters are not allowed: \{^}%`]">[~<#|
   */
  name: string;
}

export interface CreateResponseAssetResponse {
  /**
   * Required headers when uploading a file through PUT request to the URL
   * @readonly
   */
  headers?: Record<string, string>;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Pre-signed URL to PUT the file to
   * @readonly
   */
  url?: string;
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

export interface DomainEntityListingResponseDivisionView {
  entities?: ResponseDivisionView[];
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

/**
 * The Footer template identifies the Footer type and its footerUsage
 */
export interface FooterTemplate {
  /**
   * Specifies the canned response template where the footer can be used.
   */
  applicableResources?: string[];
  /**
   * Specifies the type represented by Footer.
   * Allowed values: Signature
   */
  type?: "Signature";
}

/**
 * Form configuration for response management
 */
export interface Form {
  /**
   * Description of the form
   */
  formDescription: string;
  /**
   * Pages of the form
   */
  formPages: FormPage[];
  /**
   * Introduction section of the form
   */
  introduction?: FormIntroduction;
  /**
   * Message displayed when response is received
   */
  receivedMessage: FormMessage;
  /**
   * Message displayed as reply
   */
  replyMessage: FormMessage;
  /**
   * Whether to show a summary after form completion
   */
  showSummary: boolean;
}

/**
 * Date picker component for form input
 */
export interface FormDatePicker {
  /**
   * Date display format
   */
  dateDisplayFormat: string;
  /**
   * Unique identifier for the date picker
   */
  id?: string;
  /**
   * Subtitle of the date picker
   */
  subtitle?: string;
  /**
   * Title of the date picker
   */
  title?: string;
}

/**
 * Form introduction section with title, subtitle, image, and button text
 */
export interface FormIntroduction {
  /**
   * Text for the start button
   */
  buttonText: string;
  /**
   * URL of the image to display
   */
  imageUrl?: string;
  /**
   * Subtitle of the introduction
   */
  subtitle: string;
  /**
   * Title of the introduction
   */
  title: string;
}

/**
 * List picker component configuration
 */
export interface FormListPicker {
  /**
   * Unique identifier for the list picker
   */
  id?: string;
  /**
   * Sections in the list picker
   */
  sections: FormListPickerSection[];
}

/**
 * An item in a list picker section
 */
export interface FormListPickerItem {
  /**
   * Unique identifier for the item
   */
  id?: string;
  /**
   * URL of the image to display
   */
  imageUrl?: string;
  /**
   * Title of the item
   */
  title: string;
}

/**
 * Section within a list picker
 */
export interface FormListPickerSection {
  /**
   * Items in this section
   */
  items: FormListPickerItem[];
  /**
   * Whether multiple items can be selected
   */
  multipleSelection: boolean;
  /**
   * Title of the section
   */
  title?: string;
}

/**
 * Form message with title, subtitle, and optional image
 */
export interface FormMessage {
  /**
   * URL of the image to display
   */
  imageUrl?: string;
  /**
   * Subtitle of the message
   */
  subtitle?: string;
  /**
   * Title of the message
   */
  title: string;
}

/**
 * A page in a form with title, subtitle, and components
 */
export interface FormPage {
  /**
   * Components on this page
   */
  pageComponents: FormPageComponent[];
  /**
   * Subtitle of the page
   */
  subtitle: string;
  /**
   * Title of the page
   */
  title: string;
}

/**
 * A component within a form page
 */
export interface FormPageComponent {
  /**
   * Date picker configuration
   */
  datePicker?: FormDatePicker;
  /**
   * Type of the component
   * Allowed values: ListPicker, DatePicker, Input, WheelPicker
   */
  formComponentType: "ListPicker" | "DatePicker" | "Input" | "WheelPicker";
  /**
   * Input field configuration
   */
  input?: Input;
  /**
   * List picker configuration
   */
  listPicker?: FormListPicker;
  /**
   * Wheel picker configuration
   */
  wheelPicker?: WheelPicker;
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

export interface Image {
  imageUri?: string;
  /**
   * Height and/or width of image. ex: 640x480 or x128
   */
  resolution?: string;
}

/**
 * Input component configuration
 */
export interface Input {
  /**
   * A string value representing the keyboard and system information about the expected semantic meaning for the content that users enter
   * Allowed values: Prefix, Name, GivenName, MiddleName, FamilyName, Suffix, Nickname, Title, Organization, Location, StreetAddress, Addressline1, Addressline2, City, State, Country, PostalCode, Username, OneTimeCode, Email, Phone, PaymentCardNumber, PaymentCardExpiration, PaymentCardExpirationMonth, PaymentCardExpirationYear, PaymentCardSecurityCode, PaymentCardType, PaymentCardName, PaymentCardGivenName, PaymentCardMiddleName, PaymentCardFamilyName, Birthdate, BirthdateDay, BirthdateMonth, BirthdateYear, DateTime, FlightNumber, Url
   */
  autoCompleteType?: string;
  /**
   * Unique identifier for the input field
   */
  id?: string;
  /**
   * Whether the input supports multiple lines
   */
  isMultipleLine: boolean;
  /**
   * Whether the input is required
   */
  isRequired: boolean;
  /**
   * Type of keyboard to be shown
   * Allowed values: Default, NumberPunctuation, Number, Phone, Email, Decimal, Websearch, URL
   */
  keyboardType?: "Default" | "NumberPunctuation" | "Number" | "Phone" | "Email" | "Decimal" | "Websearch" | "URL";
  /**
   * Placeholder text for the input
   */
  placeholderText?: string;
  /**
   * Subtitle of the input field
   */
  subtitle?: string;
  /**
   * Title of the input field
   */
  title?: string;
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

export interface Library {
  /**
   * User that created the library.
   * @readonly
   */
  createdBy?: User;
  /**
   * The date and time the response was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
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
   * The library name.
   */
  name: string;
  /**
   * This value is deprecated. Responses representing message templates may be added to any library.
   * Allowed values: MessagingTemplate, CampaignSmsTemplate, CampaignEmailTemplate, Footer, Form, AppleInvitation
   */
  responseType?: "MessagingTemplate" | "CampaignSmsTemplate" | "CampaignEmailTemplate" | "Footer" | "Form" | "AppleInvitation";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Current version for this resource.
   */
  version?: number;
}

export interface LibraryBatchRequest {
  /**
   * List of Library IDs
   */
  libraryIds: string[];
}

/**
 * Division view of a response management library.
 */
export interface LibraryDivisionView {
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

export interface LibraryDivisionViewEntityListing {
  entities?: LibraryDivisionView[];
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

export interface LibraryEntityListing {
  entities?: Library[];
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

export interface MediaSummary {
  contactCenter?: MediaSummaryDetail;
  enterprise?: MediaSummaryDetail;
}

export interface MediaSummaryDetail {
  active?: number;
  acw?: number;
}

export interface MessageFooter {
  /**
   * Content associated with the footer in the message
   */
  content?: string;
  /**
   * Defines the content type of the footer in message
   * Allowed values: Text
   */
  type?: "Text";
}

export interface MessageHeader {
  /**
   * Content associated with the header in the message
   */
  content?: string;
  /**
   * Defines the content type of the Header in message
   * Allowed values: Text, Image, Video, Document
   */
  type?: "Text" | "Image" | "Video" | "Document";
}

/**
 * The messaging template identifies a structured message templates supported by a messaging channel.
 */
export interface MessagingTemplate {
  /**
   * Defines a messaging template for a WhatsApp messaging channel
   */
  whatsApp?: WhatsAppDefinition;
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

/**
 * A group of logical items for library queries
 */
export interface QueryCriteriaGroup {
  /**
   * Items that will be AND'd together
   */
  and?: QueryCriteriaItem[];
  /**
   * A single item
   */
  criteria?: QueryCriteriaItem;
  /**
   * Items that must all be false
   */
  not?: QueryCriteriaItem[];
  /**
   * Items that will be OR'd together
   */
  or?: QueryCriteriaItem[];
}

/**
 * A singular item used to query libraries
 */
export interface QueryCriteriaItem {
  /**
   * The key to filter on
   * Allowed values: Name, DivisionId, Id, CreatedBy
   */
  key: "Name" | "DivisionId" | "Id" | "CreatedBy";
  /**
   * The operator for comparison. For DivisionId, only EQUALS and NOTEQUALS operators are supported.
   * Allowed values: IN, EQUALS, NOTEQUALS, BEGINS_WITH, ENDS_WITH, CONTAINS
   */
  operator: "IN" | "EQUALS" | "NOTEQUALS" | "BEGINS_WITH" | "ENDS_WITH" | "CONTAINS";
  /**
   * The target value to match
   */
  value?: string;
}

/**
 * Query object for searching libraries based on criteria
 */
export interface QueryCriteriaQuery {
  /**
   * List of criteria groups that will be AND'd together
   */
  query: QueryCriteriaGroup[];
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

/**
 * Contains information about a response.
 */
export interface Response {
  /**
   * Apple Messages for Business invitation template definition for responseType.AppleInvitation.
   */
  appleInvitation?: AppleInvitation;
  /**
   * Assets used in the response
   */
  assets?: RmsAssetAddressableRef[];
  /**
   * User that created the response
   * @readonly
   */
  createdBy?: User;
  /**
   * The date and time the response was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Footer template definition for responseType.Footer.
   */
  footer?: FooterTemplate;
  /**
   * Form template definition for responseType.Form.
   */
  form?: Form;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The interaction type for this response.
   * Allowed values: chat, email, twitter
   */
  interactionType?: "chat" | "email" | "twitter";
  /**
   * One or more libraries response is associated with.
   */
  libraries: DomainEntityRef[];
  /**
   * An optional messaging template definition for responseType.MessagingTemplate.
   */
  messagingTemplate?: MessagingTemplate;
  name?: string;
  /**
   * The response type represented by the response.
   * Allowed values: MessagingTemplate, CampaignSmsTemplate, CampaignEmailTemplate, Footer, Form, AppleInvitation
   */
  responseType?: "MessagingTemplate" | "CampaignSmsTemplate" | "CampaignEmailTemplate" | "Footer" | "Form" | "AppleInvitation";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Details about any text substitutions used in the texts for this response.
   */
  substitutions?: ResponseSubstitution[];
  /**
   * Metadata about the text substitutions in json schema format.
   */
  substitutionsSchema?: JsonSchemaDocument;
  /**
   * One or more texts associated with the response. Required for responseTypes: Standard, Footer, MessagingTemplate and CampaignEmailTemplate
   */
  texts?: ResponseText[];
  /**
   * Version number required for updates.
   */
  version?: number;
}

export interface ResponseAsset {
  /**
   * response asset size in bytes
   */
  contentLength?: number;
  /**
   * response asset location.
   */
  contentLocation?: string;
  /**
   * MIME type of response asset
   */
  contentType?: string;
  /**
   * User who created the response asset
   */
  createdBy?: DomainEntityRef;
  /**
   * Created date of the response asset. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Last modified date of the response asset. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: Division;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * User who last modified the response asset
   */
  modifiedBy?: DomainEntityRef;
  name?: string;
  /**
   * Canned responses actively using this asset
   */
  responses?: DomainEntityRef[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface ResponseAssetBulkRequest {
  /**
   * List of Response Asset IDs (max 50)
   */
  assetIds: string[];
  /**
   * The field in the resource that you want to sort the results by. Allowed values: name, dateCreated, dateModified, contentLength
   */
  sortBy?: string;
  /**
   * The sort order for results
   * Allowed values: asc, desc
   */
  sortOrder?: "asc" | "desc";
}

export interface ResponseAssetEntityListing {
  /**
   * List of response assets
   */
  entities?: ResponseAsset[];
  /**
   * Asset IDs not found
   */
  notFound?: string[];
}

export interface ResponseAssetFilter {
  /**
   * The end value of the range. This field is used for range search types. Accepts numbers and date in ISO8601 format
   */
  endValue?: string;
  /**
   * Field name to search against. Allowed Values: divisionId, name, contentLength, contentType, dateCreated
   */
  fields?: string[];
  /**
   * The start value of the range. This field is used for range search types. Accepts numbers and date in ISO8601 format
   */
  startValue?: string;
  /**
   * How to apply this search criteria against other criteria. Filter type supported for each field:- name:[STARTS_WITH, TERM], divisionId:[TERM, TERMS], contentLength:[RANGE, GREATER_THAN_EQUAL_TO, LESS_THAN_EQUAL_TO], contentType:[STARTS_WITH, TERM] dateCreated:[DATE_RANGE]
   * Allowed values: TERM, TERMS, STARTS_WITH, RANGE, GREATER_THAN_EQUAL_TO, LESS_THAN_EQUAL_TO, DATE_RANGE
   */
  type?: "TERM" | "TERMS" | "STARTS_WITH" | "RANGE" | "GREATER_THAN_EQUAL_TO" | "LESS_THAN_EQUAL_TO" | "DATE_RANGE";
  /**
   * A value for the search to match against
   */
  value?: string;
  /**
   * A list of values for the search to match against
   */
  values?: string[];
}

export interface ResponseAssetRequest {
  /**
   * Division to associate to this asset. Can only be used with this division.
   */
  divisionId?: string;
  /**
   * Name of the file to upload. It must not start with a dot and not end with a forward slash. Whitespace and the following characters are not allowed: \{^}%`]">[~<#|
   */
  name: string;
}

export interface ResponseAssetSearchRequest {
  /**
   * The page of resources you want to retrieve
   */
  pageNumber?: number;
  /**
   * The number of results per page. Default: 25, Maximum: 100.
   */
  pageSize?: number;
  /**
   * Filter the query results.
   */
  query: ResponseAssetFilter[];
  /**
   * The field in the resource that you want to sort the results by
   */
  sortBy?: string;
  /**
   * The sort order for results
   * Allowed values: ASC, DESC
   */
  sortOrder?: "ASC" | "DESC";
}

export interface ResponseAssetSearchResults {
  /**
   * The total number of pages
   */
  pageCount?: number;
  /**
   * The current page number
   */
  pageNumber?: number;
  /**
   * The current page size
   */
  pageSize?: number;
  /**
   * Search results
   */
  results?: ResponseAsset[];
  /**
   * The total number of results found
   */
  total?: number;
}

export interface ResponseAssetStatus {
  /**
   * Error code. Used for localization
   * @readonly
   */
  errorCode?: string;
  /**
   * Error message that explains upload failure status
   * @readonly
   */
  errorMessage?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Upload status of the asset
   * Allowed values: InProgress, Uploaded, Failed
   * @readonly
   */
  status?: "InProgress" | "Uploaded" | "Failed";
}

/**
 * Division view of a response management response.
 */
export interface ResponseDivisionView {
  /**
   * Form template definition for responseType.Form.
   */
  form?: Form;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * One or more libraries response is associated with.
   */
  libraries?: LibraryDivisionView[];
  /**
   * An optional messaging template definition for responseType.MessagingTemplate.
   */
  messagingTemplate?: MessagingTemplate;
  name?: string;
  /**
   * The response type represented by the response.
   * Allowed values: MessagingTemplate, CampaignSmsTemplate, CampaignEmailTemplate, Footer, Form, AppleInvitation
   */
  responseType?: "MessagingTemplate" | "CampaignSmsTemplate" | "CampaignEmailTemplate" | "Footer" | "Form" | "AppleInvitation";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Details about any text substitutions used in the texts for this response.
   */
  substitutions?: ResponseSubstitution[];
  /**
   * Metadata about the text substitutions in json schema format.
   */
  substitutionsSchema?: JsonSchemaDocument;
}

/**
 * Used to return response division view query results.
 */
export interface ResponseDivisionViewQueryResults {
  /**
   * Contains the query results
   */
  results: DomainEntityListingResponseDivisionView;
}

/**
 * Query result list
 */
export interface ResponseEntityList {
  entities?: Response[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  /**
   * Total number of pages
   */
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
}

export interface ResponseEntityListing {
  entities?: Response[];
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
 * Used to filter response queries
 */
export interface ResponseFilter {
  /**
   * Field to filter on. Allowed values are 'name', 'libraryId', 'text.contentType', 'messagingTemplate' and 'responseType'
   */
  name: string;
  /**
   * Filter operation: IN, EQUALS, NOTEQUALS.
   * Allowed values: IN, EQUALS, NOTEQUALS, BEGINS_WITH, ENDS_WITH, CONTAINS
   */
  operator: "IN" | "EQUALS" | "NOTEQUALS" | "BEGINS_WITH" | "ENDS_WITH" | "CONTAINS";
  /**
   * Values to filter on. If name is 'responseType' then allowed values are 'CampaignSmsTemplate', 'CampaignEmailTemplate', 'Footer' and 'Signature'
   */
  values: string[];
}

/**
 * Used to query for responses
 */
export interface ResponseQueryRequest {
  /**
   * Filter the query results.
   */
  filters?: ResponseFilter[];
  /**
   * Page Number
   */
  pageNumber?: number;
  /**
   * The maximum number of hits to return. Default: 25, Maximum: 500.
   */
  pageSize?: number;
  /**
   * Query phrase to search response text and name. If not set will match all.
   */
  queryPhrase?: string;
}

/**
 * Used to return response query results
 */
export interface ResponseQueryResults {
  /**
   * Contains the query results
   */
  results: ResponseEntityList;
}

/**
 * Contains information about the substitutions associated with a response.
 */
export interface ResponseSubstitution {
  /**
   * Response substitution default value.
   */
  defaultValue?: string;
  /**
   * Response substitution description.
   */
  description?: string;
  /**
   * Response substitution identifier.
   */
  id: string;
}

/**
 * Contains information about the text associated with a response.
 */
export interface ResponseText {
  /**
   * Response text content.
   */
  content: string;
  /**
   * Response text content type.
   * Allowed values: text/plain, text/html
   */
  contentType?: "text/plain" | "text/html";
  /**
   * Response text type.
   * Allowed values: body, subject
   */
  type?: "body" | "subject";
}

export interface RmsAssetAddressableRef {
  /**
   * Usage of the asset. Null for inline images, 'FileAttachments' for file attachments
   * Allowed values: FileAttachments
   */
  assetUsage?: "FileAttachments";
  /**
   * Content location URL for the asset
   */
  contentLocation?: string;
  id?: string;
  selfUri?: string;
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

export interface StatusInfo {
  /**
   * Status code
   * @readonly
   */
  code?: string;
  /**
   * Status Message
   * @readonly
   */
  message?: string;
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
 * A WhatsApp messaging template definition as defined in the WhatsApp Business Manager
 */
export interface WhatsAppDefinition {
  /**
   * List of buttons to be included in the standard WhatsApp messages channel
   */
  buttons?: Button[];
  /**
   * Definition for whatsApp carousels template.
   */
  carousel?: Carousel;
  /**
   * Category of whatsApp carousels template.
   * Allowed values: marketing
   */
  category?: "marketing";
  /**
   * Header for the message in the standard WhatsApp messages channel
   */
  header?: MessageHeader;
  /**
   * WhatsApp integration ID for whatsApp carousels
   */
  integrationId?: string;
  /**
   * The messaging template language configured for this template. This is a WhatsApp specific value. For example, 'en_US'
   */
  language: string;
  /**
   * Footer for the message in the standard WhatsApp messages channel
   */
  messageFooter?: MessageFooter;
  /**
   * The messaging template name.
   */
  name: string;
  /**
   * The messaging template namespace. This field is deprecated.
   */
  namespace?: string;
  /**
   * Status information about the template
   * @readonly
   */
  statusInfo?: StatusInfo;
  /**
   * Template status of whatsApp carousels template.
   * @readonly
   */
  templateStatus?: string;
}

/**
 * Wheel picker component with selectable items
 */
export interface WheelPicker {
  /**
   * Unique identifier for the wheel picker (generated by backend)
   */
  id?: string;
  /**
   * Items in the wheel picker
   */
  items: WheelPickerItem[];
}

/**
 * An item in a wheel picker
 */
export interface WheelPickerItem {
  /**
   * Unique identifier for the item (generated by backend)
   */
  id?: string;
  /**
   * Title of the item
   */
  title: string;
  /**
   * Value of the item
   */
  value?: string;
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

/** Options for {@link deleteResponsemanagementLibrary}. */
export interface deleteResponsemanagementLibraryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteResponsemanagementLibrary calls the DELETE /api/v2/responsemanagement/libraries/{libraryId} endpoint. Delete an existing response library.
 * 
 * This will remove any responses associated with the library.
 */
export declare function deleteResponsemanagementLibrary(
  client: GenesysPKCEClient,
  libraryId: string,
  options?: deleteResponsemanagementLibraryOptions
): Promise<void>;

/** Options for {@link deleteResponsemanagementResponse}. */
export interface deleteResponsemanagementResponseOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteResponsemanagementResponse calls the DELETE /api/v2/responsemanagement/responses/{responseId} endpoint. Delete an existing response.
 * 
 * This will remove the response from any libraries associated with it.
 */
export declare function deleteResponsemanagementResponse(
  client: GenesysPKCEClient,
  responseId: string,
  options?: deleteResponsemanagementResponseOptions
): Promise<void>;

/** Options for {@link deleteResponsemanagementResponseasset}. */
export interface deleteResponsemanagementResponseassetOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteResponsemanagementResponseasset calls the DELETE /api/v2/responsemanagement/responseassets/{responseAssetId} endpoint. Delete response asset
 */
export declare function deleteResponsemanagementResponseasset(
  client: GenesysPKCEClient,
  responseAssetId: string,
  options?: deleteResponsemanagementResponseassetOptions
): Promise<void>;

/** Options for {@link getResponsemanagementLibraries}. */
export interface getResponsemanagementLibrariesOptions {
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
   * Returns a list of libraries that contain responses with at least one messaging template defined for a specific message channel
   * Allowed values: whatsapp
   */
  messagingTemplateFilter?: "whatsapp";
  /**
   * Returns a list of libraries that contain the prefix provided
   */
  libraryPrefix?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getResponsemanagementLibraries calls the GET /api/v2/responsemanagement/libraries endpoint. Gets a list of existing response libraries.
 */
export declare function getResponsemanagementLibraries(
  client: GenesysPKCEClient,
  options?: getResponsemanagementLibrariesOptions
): Promise<LibraryEntityListing>;

/**
 * getResponsemanagementLibrariesAllPages calls the GET /api/v2/responsemanagement/libraries endpoint for every page and returns all entities. Gets a list of existing response libraries.
 */
export declare function getResponsemanagementLibrariesAllPages(
  client: GenesysPKCEClient,
  options?: getResponsemanagementLibrariesOptions
): Promise<Library[]>;

/** Options for {@link getResponsemanagementLibrariesDivisionview}. */
export interface getResponsemanagementLibrariesDivisionviewOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getResponsemanagementLibrariesDivisionview calls the GET /api/v2/responsemanagement/libraries/divisionviews/{libraryId} endpoint. Get details about an existing response library.
 */
export declare function getResponsemanagementLibrariesDivisionview(
  client: GenesysPKCEClient,
  libraryId: string,
  options?: getResponsemanagementLibrariesDivisionviewOptions
): Promise<LibraryDivisionView>;

/** Options for {@link getResponsemanagementLibrariesDivisionviews}. */
export interface getResponsemanagementLibrariesDivisionviewsOptions {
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
   * Returns a list of libraries that contain responses with at least one messaging template defined for a specific message channel
   * Allowed values: whatsapp
   */
  messagingTemplateFilter?: "whatsapp";
  /**
   * Returns a list of libraries that contain the prefix provided
   */
  libraryPrefix?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getResponsemanagementLibrariesDivisionviews calls the GET /api/v2/responsemanagement/libraries/divisionviews endpoint. Gets a list of existing response libraries.
 */
export declare function getResponsemanagementLibrariesDivisionviews(
  client: GenesysPKCEClient,
  options?: getResponsemanagementLibrariesDivisionviewsOptions
): Promise<LibraryDivisionViewEntityListing>;

/**
 * getResponsemanagementLibrariesDivisionviewsAllPages calls the GET /api/v2/responsemanagement/libraries/divisionviews endpoint for every page and returns all entities. Gets a list of existing response libraries.
 */
export declare function getResponsemanagementLibrariesDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getResponsemanagementLibrariesDivisionviewsOptions
): Promise<LibraryDivisionView[]>;

/** Options for {@link getResponsemanagementLibrary}. */
export interface getResponsemanagementLibraryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getResponsemanagementLibrary calls the GET /api/v2/responsemanagement/libraries/{libraryId} endpoint. Get details about an existing response library.
 */
export declare function getResponsemanagementLibrary(
  client: GenesysPKCEClient,
  libraryId: string,
  options?: getResponsemanagementLibraryOptions
): Promise<Library>;

/** Options for {@link getResponsemanagementResponse}. */
export interface getResponsemanagementResponseOptions {
  /**
   * Expand instructions for the return value.
   * Allowed values: substitutionsSchema
   */
  expand?: "substitutionsSchema";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getResponsemanagementResponse calls the GET /api/v2/responsemanagement/responses/{responseId} endpoint. Get details about an existing response.
 */
export declare function getResponsemanagementResponse(
  client: GenesysPKCEClient,
  responseId: string,
  options?: getResponsemanagementResponseOptions
): Promise<Response>;

/** Options for {@link getResponsemanagementResponseasset}. */
export interface getResponsemanagementResponseassetOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getResponsemanagementResponseasset calls the GET /api/v2/responsemanagement/responseassets/{responseAssetId} endpoint. Get response asset information
 */
export declare function getResponsemanagementResponseasset(
  client: GenesysPKCEClient,
  responseAssetId: string,
  options?: getResponsemanagementResponseassetOptions
): Promise<ResponseAsset>;

/** Options for {@link getResponsemanagementResponseassetsStatusStatusId}. */
export interface getResponsemanagementResponseassetsStatusStatusIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getResponsemanagementResponseassetsStatusStatusId calls the GET /api/v2/responsemanagement/responseassets/status/{statusId} endpoint. Get response asset upload status
 */
export declare function getResponsemanagementResponseassetsStatusStatusId(
  client: GenesysPKCEClient,
  statusId: string,
  options?: getResponsemanagementResponseassetsStatusStatusIdOptions
): Promise<ResponseAssetStatus>;

/** Options for {@link getResponsemanagementResponses}. */
export interface getResponsemanagementResponsesOptions {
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
   * Expand instructions for the return value.
   * Allowed values: substitutionsSchema
   */
  expand?: "substitutionsSchema";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getResponsemanagementResponses calls the GET /api/v2/responsemanagement/responses endpoint. Gets a list of existing responses.
 */
export declare function getResponsemanagementResponses(
  client: GenesysPKCEClient,
  libraryId: string,
  options?: getResponsemanagementResponsesOptions
): Promise<ResponseEntityListing>;

/**
 * getResponsemanagementResponsesAllPages calls the GET /api/v2/responsemanagement/responses endpoint for every page and returns all entities. Gets a list of existing responses.
 */
export declare function getResponsemanagementResponsesAllPages(
  client: GenesysPKCEClient,
  libraryId: string,
  options?: getResponsemanagementResponsesOptions
): Promise<Response[]>;

/** Options for {@link getResponsemanagementResponsesDivisionview}. */
export interface getResponsemanagementResponsesDivisionviewOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getResponsemanagementResponsesDivisionview calls the GET /api/v2/responsemanagement/responses/divisionviews/{responseId} endpoint. Get details about an existing response.
 */
export declare function getResponsemanagementResponsesDivisionview(
  client: GenesysPKCEClient,
  responseId: string,
  options?: getResponsemanagementResponsesDivisionviewOptions
): Promise<ResponseDivisionView>;

/** Options for {@link postResponsemanagementLibraries}. */
export interface postResponsemanagementLibrariesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postResponsemanagementLibraries calls the POST /api/v2/responsemanagement/libraries endpoint. Create a response library.
 */
export declare function postResponsemanagementLibraries(
  client: GenesysPKCEClient,
  body: Library,
  options?: postResponsemanagementLibrariesOptions
): Promise<Library>;

/** Options for {@link postResponsemanagementLibrariesBulk}. */
export interface postResponsemanagementLibrariesBulkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postResponsemanagementLibrariesBulk calls the POST /api/v2/responsemanagement/libraries/bulk endpoint. Get response libraries.
 */
export declare function postResponsemanagementLibrariesBulk(
  client: GenesysPKCEClient,
  body: LibraryBatchRequest,
  options?: postResponsemanagementLibrariesBulkOptions
): Promise<LibraryEntityListing>;

/** Options for {@link postResponsemanagementLibrariesDivisionviewsQuery}. */
export interface postResponsemanagementLibrariesDivisionviewsQueryOptions {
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
 * postResponsemanagementLibrariesDivisionviewsQuery calls the POST /api/v2/responsemanagement/libraries/divisionviews/query endpoint. Query libraries using criteria.
 */
export declare function postResponsemanagementLibrariesDivisionviewsQuery(
  client: GenesysPKCEClient,
  body: QueryCriteriaQuery,
  options?: postResponsemanagementLibrariesDivisionviewsQueryOptions
): Promise<LibraryDivisionViewEntityListing>;

/** Options for {@link postResponsemanagementLibrariesQuery}. */
export interface postResponsemanagementLibrariesQueryOptions {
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
 * postResponsemanagementLibrariesQuery calls the POST /api/v2/responsemanagement/libraries/query endpoint. Query libraries using criteria. Users can set DivisionId parameter as '*' to fetch libraries that aren't associated with any divisions.
 */
export declare function postResponsemanagementLibrariesQuery(
  client: GenesysPKCEClient,
  body: QueryCriteriaQuery,
  options?: postResponsemanagementLibrariesQueryOptions
): Promise<LibraryEntityListing>;

/** Options for {@link postResponsemanagementResponseassetsBulk}. */
export interface postResponsemanagementResponseassetsBulkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postResponsemanagementResponseassetsBulk calls the POST /api/v2/responsemanagement/responseassets/bulk endpoint. Get response assets.
 */
export declare function postResponsemanagementResponseassetsBulk(
  client: GenesysPKCEClient,
  body: ResponseAssetBulkRequest,
  options?: postResponsemanagementResponseassetsBulkOptions
): Promise<ResponseAssetEntityListing>;

/** Options for {@link postResponsemanagementResponseassetsSearch}. */
export interface postResponsemanagementResponseassetsSearchOptions {
  /**
   * Which fields, if any, to expand
   * Allowed values: user, division
   */
  expand?: ("user" | "division")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postResponsemanagementResponseassetsSearch calls the POST /api/v2/responsemanagement/responseassets/search endpoint. Search response assets
 */
export declare function postResponsemanagementResponseassetsSearch(
  client: GenesysPKCEClient,
  body: ResponseAssetSearchRequest,
  options?: postResponsemanagementResponseassetsSearchOptions
): Promise<ResponseAssetSearchResults>;

/** Options for {@link postResponsemanagementResponseassetsUploads}. */
export interface postResponsemanagementResponseassetsUploadsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postResponsemanagementResponseassetsUploads calls the POST /api/v2/responsemanagement/responseassets/uploads endpoint. Creates pre-signed url for uploading response asset
 */
export declare function postResponsemanagementResponseassetsUploads(
  client: GenesysPKCEClient,
  body: CreateResponseAssetRequest,
  options?: postResponsemanagementResponseassetsUploadsOptions
): Promise<CreateResponseAssetResponse>;

/** Options for {@link postResponsemanagementResponses}. */
export interface postResponsemanagementResponsesOptions {
  /**
   * Expand instructions for the return value.
   * Allowed values: substitutionsSchema
   */
  expand?: "substitutionsSchema";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postResponsemanagementResponses calls the POST /api/v2/responsemanagement/responses endpoint. Create a response.
 */
export declare function postResponsemanagementResponses(
  client: GenesysPKCEClient,
  body: Response,
  options?: postResponsemanagementResponsesOptions
): Promise<Response>;

/** Options for {@link postResponsemanagementResponsesDivisionviewsQuery}. */
export interface postResponsemanagementResponsesDivisionviewsQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postResponsemanagementResponsesDivisionviewsQuery calls the POST /api/v2/responsemanagement/responses/divisionviews/query endpoint. Query responses
 */
export declare function postResponsemanagementResponsesDivisionviewsQuery(
  client: GenesysPKCEClient,
  body: ResponseQueryRequest,
  options?: postResponsemanagementResponsesDivisionviewsQueryOptions
): Promise<ResponseDivisionViewQueryResults>;

/** Options for {@link postResponsemanagementResponsesQuery}. */
export interface postResponsemanagementResponsesQueryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postResponsemanagementResponsesQuery calls the POST /api/v2/responsemanagement/responses/query endpoint. Query responses
 */
export declare function postResponsemanagementResponsesQuery(
  client: GenesysPKCEClient,
  body: ResponseQueryRequest,
  options?: postResponsemanagementResponsesQueryOptions
): Promise<ResponseQueryResults>;

/** Options for {@link putResponsemanagementLibrary}. */
export interface putResponsemanagementLibraryOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putResponsemanagementLibrary calls the PUT /api/v2/responsemanagement/libraries/{libraryId} endpoint. Update an existing response library.
 * 
 * Fields that can be updated: name. The most recent version is required for updates.
 */
export declare function putResponsemanagementLibrary(
  client: GenesysPKCEClient,
  libraryId: string,
  body: Library,
  options?: putResponsemanagementLibraryOptions
): Promise<Library>;

/** Options for {@link putResponsemanagementResponse}. */
export interface putResponsemanagementResponseOptions {
  /**
   * Expand instructions for the return value.
   * Allowed values: substitutionsSchema
   */
  expand?: "substitutionsSchema";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putResponsemanagementResponse calls the PUT /api/v2/responsemanagement/responses/{responseId} endpoint. Update an existing response.
 * 
 * Fields that can be updated: name, libraries, and texts. The most recent version is required for updates.
 */
export declare function putResponsemanagementResponse(
  client: GenesysPKCEClient,
  responseId: string,
  body: Response,
  options?: putResponsemanagementResponseOptions
): Promise<Response>;

/** Options for {@link putResponsemanagementResponseasset}. */
export interface putResponsemanagementResponseassetOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putResponsemanagementResponseasset calls the PUT /api/v2/responsemanagement/responseassets/{responseAssetId} endpoint. Update response asset
 */
export declare function putResponsemanagementResponseasset(
  client: GenesysPKCEClient,
  responseAssetId: string,
  body: ResponseAssetRequest,
  options?: putResponsemanagementResponseassetOptions
): Promise<ResponseAsset>;

