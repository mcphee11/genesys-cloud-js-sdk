import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AppleInvitation {
  businessName: string;
  locale: string;
  templateType: "WithImage";
  transcriptMessage: string;
}

export interface Biography {
  biography?: string;
  education?: Education[];
  hobbies?: string[];
  interests?: string[];
  spouse?: string;
}

export interface Button {
  content?: string;
  contentText?: string;
  payload?: string;
  type?: "QuickReply" | "PhoneNumber" | "Url";
}

export interface CardBodyText {
  content: string;
  contentType: "text/plain";
}

export interface Carousel {
  cards: CarouselCard[];
}

export interface CarouselCard {
  buttons: Button[];
  cardBodyText?: CardBodyText;
  header: MessageHeader;
}

export interface Chat {
  jabberId?: string;
}

export interface Contact {
  address?: string;
  countryCode?: string;
  display?: string;
  extension?: string;
  integration?: string;
  mediaType?: "PHONE" | "EMAIL" | "SMS";
  type?: "PRIMARY" | "WORK" | "WORK2" | "WORK3" | "WORK4" | "HOME" | "MOBILE" | "MAIN" | "OTHER";
}

export interface CreateResponseAssetRequest {
  contentMd5?: string;
  divisionId?: string;
  name: string;
}

export interface CreateResponseAssetResponse {
  headers?: Record<string, string>;
  id?: string;
  url?: string;
}

export interface Division {
  id?: string;
  name?: string;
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
  id?: string;
  name?: string;
}

export interface Education {
  dateEnd?: string;
  dateStart?: string;
  fieldOfStudy?: string;
  notes?: string;
  school?: string;
}

export interface EmployerInfo {
  dateHire?: string;
  employeeId?: string;
  employeeType?: string;
  officialName?: string;
}

export interface FooterTemplate {
  applicableResources?: string[];
  type?: "Signature";
}

export interface Form {
  formDescription: string;
  formPages: FormPage[];
  introduction?: FormIntroduction;
  receivedMessage: FormMessage;
  replyMessage: FormMessage;
  showSummary: boolean;
}

export interface FormDatePicker {
  dateDisplayFormat: string;
  id?: string;
  subtitle?: string;
  title?: string;
}

export interface FormIntroduction {
  buttonText: string;
  imageUrl?: string;
  subtitle: string;
  title: string;
}

export interface FormListPicker {
  id?: string;
  sections: FormListPickerSection[];
}

export interface FormListPickerItem {
  id?: string;
  imageUrl?: string;
  title: string;
}

export interface FormListPickerSection {
  items: FormListPickerItem[];
  multipleSelection: boolean;
  title?: string;
}

export interface FormMessage {
  imageUrl?: string;
  subtitle?: string;
  title: string;
}

export interface FormPage {
  pageComponents: FormPageComponent[];
  subtitle: string;
  title: string;
}

export interface FormPageComponent {
  datePicker?: FormDatePicker;
  formComponentType: "ListPicker" | "DatePicker" | "Input" | "WheelPicker";
  input?: Input;
  listPicker?: FormListPicker;
  wheelPicker?: WheelPicker;
}

export interface Geolocation {
  city?: string;
  country?: string;
  id?: string;
  latitude?: number;
  locations?: LocationDefinition[];
  longitude?: number;
  name?: string;
  primary?: boolean;
  region?: string;
  selfUri?: string;
  type?: string;
}

export interface Group {
  addresses?: GroupContact[];
  callsEnabled?: boolean;
  dateModified?: string;
  description?: string;
  email?: string;
  id?: string;
  images?: Image[];
  includeOwners?: boolean;
  memberCount?: number;
  name: string;
  owners?: User[];
  rolesEnabled?: boolean;
  rulesVisible: boolean;
  selfUri?: string;
  state?: "active" | "inactive" | "deleted";
  type: "official" | "social";
  version?: number;
  visibility: "public" | "owners" | "members";
}

export interface GroupContact {
  address: string;
  display?: string;
  extension?: string;
  mediaType: "PHONE";
  type: "GROUPRING" | "GROUPPHONE";
}

export interface Image {
  imageUri?: string;
  resolution?: string;
}

export interface Input {
  autoCompleteType?: string;
  id?: string;
  isMultipleLine: boolean;
  isRequired: boolean;
  keyboardType?: "Default" | "NumberPunctuation" | "Number" | "Phone" | "Email" | "Decimal" | "Websearch" | "URL";
  placeholderText?: string;
  subtitle?: string;
  title?: string;
}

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
  createdBy?: User;
  dateCreated?: string;
  division?: WritableDivision;
  id?: string;
  name: string;
  responseType?: "MessagingTemplate" | "CampaignSmsTemplate" | "CampaignEmailTemplate" | "Footer" | "Form" | "AppleInvitation";
  selfUri?: string;
  version?: number;
}

export interface LibraryBatchRequest {
  libraryIds: string[];
}

export interface LibraryDivisionView {
  id?: string;
  name?: string;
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
  coordinates?: Record<string, number>;
  floorplanId?: string;
  id?: string;
  locationDefinition?: LocationDefinition;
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
  dateFinished?: string;
  dateStarted?: string;
  service?: string;
  status?: "Pending" | "InProgress" | "Retry" | "Complete" | "Failed";
}

export interface LocationDefinition {
  address?: LocationAddress;
  addressStored?: boolean;
  addressVerificationDetails?: LocationAddressVerificationDetails;
  addressVerified?: boolean;
  contactUser?: AddressableEntityRef;
  emergencyNumber?: LocationEmergencyNumber;
  floorplanImage?: LocationImage[];
  id?: string;
  images?: string;
  name?: string;
  notes?: string;
  path?: string[];
  profileImage?: LocationImage[];
  selfUri?: string;
  state?: "active" | "deleted";
  version?: number;
}

export interface LocationEmergencyNumber {
  e164?: string;
  number?: string;
  type?: "default" | "elin";
}

export interface LocationImage {
  imageUri?: string;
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
  content?: string;
  type?: "Text";
}

export interface MessageHeader {
  content?: string;
  type?: "Text" | "Image" | "Video" | "Document";
}

export interface MessagingTemplate {
  whatsApp?: WhatsAppDefinition;
}

export interface OAuthLastTokenIssued {
  dateIssued?: string;
}

export interface OutOfOffice {
  active?: boolean;
  endDate?: string;
  id?: string;
  indefinite?: boolean;
  name?: string;
  selfUri?: string;
  startDate?: string;
  user?: User;
}

export interface PresenceDefinition {
  id?: string;
  selfUri?: string;
  systemPresence?: string;
}

export interface QueryCriteriaGroup {
  and?: QueryCriteriaItem[];
  criteria?: QueryCriteriaItem;
  not?: QueryCriteriaItem[];
  or?: QueryCriteriaItem[];
}

export interface QueryCriteriaItem {
  key: "Name" | "DivisionId" | "Id" | "CreatedBy";
  operator: "IN" | "EQUALS" | "NOTEQUALS" | "BEGINS_WITH" | "ENDS_WITH" | "CONTAINS";
  value?: string;
}

export interface QueryCriteriaQuery {
  query: QueryCriteriaGroup[];
}

export interface ResourceConditionNode {
  conjunction?: "AND" | "OR";
  operands?: ResourceConditionValue[];
  operator?: "EQ" | "IN" | "GE" | "GT" | "LE" | "LT";
  terms?: ResourceConditionNode[];
  variableName?: string;
}

export interface ResourceConditionValue {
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

export interface Response {
  appleInvitation?: AppleInvitation;
  assets?: RmsAssetAddressableRef[];
  createdBy?: User;
  dateCreated?: string;
  footer?: FooterTemplate;
  form?: Form;
  id?: string;
  interactionType?: "chat" | "email" | "twitter";
  libraries: DomainEntityRef[];
  messagingTemplate?: MessagingTemplate;
  name?: string;
  responseType?: "MessagingTemplate" | "CampaignSmsTemplate" | "CampaignEmailTemplate" | "Footer" | "Form" | "AppleInvitation";
  selfUri?: string;
  substitutions?: ResponseSubstitution[];
  substitutionsSchema?: JsonSchemaDocument;
  texts?: ResponseText[];
  version?: number;
}

export interface ResponseAsset {
  contentLength?: number;
  contentLocation?: string;
  contentType?: string;
  createdBy?: DomainEntityRef;
  dateCreated?: string;
  dateModified?: string;
  division?: Division;
  id?: string;
  modifiedBy?: DomainEntityRef;
  name?: string;
  responses?: DomainEntityRef[];
  selfUri?: string;
}

export interface ResponseAssetBulkRequest {
  assetIds: string[];
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export interface ResponseAssetEntityListing {
  entities?: ResponseAsset[];
  notFound?: string[];
}

export interface ResponseAssetFilter {
  endValue?: string;
  fields?: string[];
  startValue?: string;
  type?: "TERM" | "TERMS" | "STARTS_WITH" | "RANGE" | "GREATER_THAN_EQUAL_TO" | "LESS_THAN_EQUAL_TO" | "DATE_RANGE";
  value?: string;
  values?: string[];
}

export interface ResponseAssetRequest {
  divisionId?: string;
  name: string;
}

export interface ResponseAssetSearchRequest {
  pageNumber?: number;
  pageSize?: number;
  query: ResponseAssetFilter[];
  sortBy?: string;
  sortOrder?: "ASC" | "DESC";
}

export interface ResponseAssetSearchResults {
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  results?: ResponseAsset[];
  total?: number;
}

export interface ResponseAssetStatus {
  errorCode?: string;
  errorMessage?: string;
  id?: string;
  status?: "InProgress" | "Uploaded" | "Failed";
}

export interface ResponseDivisionView {
  form?: Form;
  id?: string;
  libraries?: LibraryDivisionView[];
  messagingTemplate?: MessagingTemplate;
  name?: string;
  responseType?: "MessagingTemplate" | "CampaignSmsTemplate" | "CampaignEmailTemplate" | "Footer" | "Form" | "AppleInvitation";
  selfUri?: string;
  substitutions?: ResponseSubstitution[];
  substitutionsSchema?: JsonSchemaDocument;
}

export interface ResponseDivisionViewQueryResults {
  results: DomainEntityListingResponseDivisionView;
}

export interface ResponseEntityList {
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

export interface ResponseFilter {
  name: string;
  operator: "IN" | "EQUALS" | "NOTEQUALS" | "BEGINS_WITH" | "ENDS_WITH" | "CONTAINS";
  values: string[];
}

export interface ResponseQueryRequest {
  filters?: ResponseFilter[];
  pageNumber?: number;
  pageSize?: number;
  queryPhrase?: string;
}

export interface ResponseQueryResults {
  results: ResponseEntityList;
}

export interface ResponseSubstitution {
  defaultValue?: string;
  description?: string;
  id: string;
}

export interface ResponseText {
  content: string;
  contentType?: "text/plain" | "text/html";
  type?: "body" | "subject";
}

export interface RmsAssetAddressableRef {
  assetUsage?: "FileAttachments";
  contentLocation?: string;
  id?: string;
  selfUri?: string;
}

export interface RoutingStatus {
  startTime?: string;
  status?: "OFF_QUEUE" | "IDLE" | "INTERACTING" | "NOT_RESPONDING" | "COMMUNICATING";
  userId?: string;
}

export interface StatusInfo {
  code?: string;
  message?: string;
}

export interface Team {
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: WritableDivision;
  id?: string;
  memberCount?: number;
  name: string;
  selfUri?: string;
}

export interface User {
  acdAutoAnswer?: boolean;
  addresses?: Contact[];
  authorization?: UserAuthorization;
  biography?: Biography;
  certifications?: string[];
  chat?: Chat;
  conversationSummary?: UserConversationSummary;
  dateLastLogin?: string;
  dateWelcomeSent?: string;
  department?: string;
  division?: Division;
  email?: string;
  employerInfo?: EmployerInfo;
  geolocation?: Geolocation;
  groups?: Group[];
  id?: string;
  images?: Image[];
  integrationPresence?: UserPresence;
  languagePreference?: string;
  languages?: UserRoutingLanguage[];
  lastTokenIssued?: OAuthLastTokenIssued;
  locations?: Location[];
  manager?: User;
  name?: string;
  outOfOffice?: OutOfOffice;
  preferredName?: string;
  presence?: UserPresence;
  primaryContactInfo?: Contact[];
  profileSkills?: string[];
  routingStatus?: RoutingStatus;
  selfUri?: string;
  skills?: UserRoutingSkill[];
  state?: "active" | "inactive" | "deleted";
  station?: UserStations;
  team?: Team;
  title?: string;
  username?: string;
  version: number;
  workPlanBidRanks?: WorkPlanBidRanks;
}

export interface UserAuthorization {
  permissionPolicies?: ResourcePermissionPolicy[];
  permissions?: string[];
  roles?: DomainRole[];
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
  futurePresenceDefinition?: PresenceDefinition;
  id?: string;
  message?: string;
  modifiedDate?: string;
  name?: string;
  presenceDefinition?: PresenceDefinition;
  primary?: boolean;
  selfUri?: string;
  source?: string;
  sourceId?: string;
}

export interface UserRoutingLanguage {
  id?: string;
  languageUri?: string;
  name?: string;
  proficiency?: number;
  selfUri?: string;
  state?: "active" | "inactive" | "deleted";
}

export interface UserRoutingSkill {
  id?: string;
  name?: string;
  proficiency?: number;
  selfUri?: string;
  skillUri?: string;
  state?: "active" | "inactive" | "deleted";
}

export interface UserStation {
  associatedDate?: string;
  associatedUser?: User;
  defaultUser?: User;
  id?: string;
  name?: string;
  providerInfo?: Record<string, string>;
  type?: string;
  webRtcCallAppearances?: number;
}

export interface UserStations {
  associatedStation?: UserStation;
  defaultStation?: UserStation;
  effectiveStation?: UserStation;
  lastAssociatedStation?: UserStation;
}

export interface WhatsAppDefinition {
  buttons?: Button[];
  carousel?: Carousel;
  category?: "marketing";
  header?: MessageHeader;
  integrationId?: string;
  language: string;
  messageFooter?: MessageFooter;
  name: string;
  namespace?: string;
  statusInfo?: StatusInfo;
  templateStatus?: string;
}

export interface WheelPicker {
  id?: string;
  items: WheelPickerItem[];
}

export interface WheelPickerItem {
  id?: string;
  title: string;
  value?: string;
}

export interface WorkPlanBidRanks {
  biddingTieBreaker?: string;
  id?: string;
  selfUri?: string;
  workPlanBiddingPerformance?: number;
}

export interface WritableDivision {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface deleteResponsemanagementLibraryOptions {
  signal?: AbortSignal;
}
export declare function deleteResponsemanagementLibrary(
  client: GenesysPKCEClient,
  libraryId: string,
  options?: deleteResponsemanagementLibraryOptions
): Promise<void>;

export interface deleteResponsemanagementResponseOptions {
  signal?: AbortSignal;
}
export declare function deleteResponsemanagementResponse(
  client: GenesysPKCEClient,
  responseId: string,
  options?: deleteResponsemanagementResponseOptions
): Promise<void>;

export interface deleteResponsemanagementResponseassetOptions {
  signal?: AbortSignal;
}
export declare function deleteResponsemanagementResponseasset(
  client: GenesysPKCEClient,
  responseAssetId: string,
  options?: deleteResponsemanagementResponseassetOptions
): Promise<void>;

export interface getResponsemanagementLibrariesOptions {
  pageNumber?: number;
  pageSize?: number;
  messagingTemplateFilter?: string;
  libraryPrefix?: string;
  signal?: AbortSignal;
}
export declare function getResponsemanagementLibraries(
  client: GenesysPKCEClient,
  options?: getResponsemanagementLibrariesOptions
): Promise<LibraryEntityListing>;

export declare function getResponsemanagementLibrariesAllPages(
  client: GenesysPKCEClient,
  options?: getResponsemanagementLibrariesOptions
): Promise<Library[]>;

export interface getResponsemanagementLibrariesDivisionviewOptions {
  signal?: AbortSignal;
}
export declare function getResponsemanagementLibrariesDivisionview(
  client: GenesysPKCEClient,
  libraryId: string,
  options?: getResponsemanagementLibrariesDivisionviewOptions
): Promise<LibraryDivisionView>;

export interface getResponsemanagementLibrariesDivisionviewsOptions {
  pageNumber?: number;
  pageSize?: number;
  messagingTemplateFilter?: string;
  libraryPrefix?: string;
  signal?: AbortSignal;
}
export declare function getResponsemanagementLibrariesDivisionviews(
  client: GenesysPKCEClient,
  options?: getResponsemanagementLibrariesDivisionviewsOptions
): Promise<LibraryDivisionViewEntityListing>;

export declare function getResponsemanagementLibrariesDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getResponsemanagementLibrariesDivisionviewsOptions
): Promise<LibraryDivisionView[]>;

export interface getResponsemanagementLibraryOptions {
  signal?: AbortSignal;
}
export declare function getResponsemanagementLibrary(
  client: GenesysPKCEClient,
  libraryId: string,
  options?: getResponsemanagementLibraryOptions
): Promise<Library>;

export interface getResponsemanagementResponseOptions {
  expand?: string;
  signal?: AbortSignal;
}
export declare function getResponsemanagementResponse(
  client: GenesysPKCEClient,
  responseId: string,
  options?: getResponsemanagementResponseOptions
): Promise<Response>;

export interface getResponsemanagementResponseassetOptions {
  signal?: AbortSignal;
}
export declare function getResponsemanagementResponseasset(
  client: GenesysPKCEClient,
  responseAssetId: string,
  options?: getResponsemanagementResponseassetOptions
): Promise<ResponseAsset>;

export interface getResponsemanagementResponseassetsStatusStatusIdOptions {
  signal?: AbortSignal;
}
export declare function getResponsemanagementResponseassetsStatusStatusId(
  client: GenesysPKCEClient,
  statusId: string,
  options?: getResponsemanagementResponseassetsStatusStatusIdOptions
): Promise<ResponseAssetStatus>;

export interface getResponsemanagementResponsesOptions {
  pageNumber?: number;
  pageSize?: number;
  expand?: string;
  signal?: AbortSignal;
}
export declare function getResponsemanagementResponses(
  client: GenesysPKCEClient,
  libraryId: string,
  options?: getResponsemanagementResponsesOptions
): Promise<ResponseEntityListing>;

export declare function getResponsemanagementResponsesAllPages(
  client: GenesysPKCEClient,
  libraryId: string,
  options?: getResponsemanagementResponsesOptions
): Promise<Response[]>;

export interface getResponsemanagementResponsesDivisionviewOptions {
  signal?: AbortSignal;
}
export declare function getResponsemanagementResponsesDivisionview(
  client: GenesysPKCEClient,
  responseId: string,
  options?: getResponsemanagementResponsesDivisionviewOptions
): Promise<ResponseDivisionView>;

export interface postResponsemanagementLibrariesOptions {
  signal?: AbortSignal;
}
export declare function postResponsemanagementLibraries(
  client: GenesysPKCEClient,
  body: Library,
  options?: postResponsemanagementLibrariesOptions
): Promise<Library>;

export interface postResponsemanagementLibrariesBulkOptions {
  signal?: AbortSignal;
}
export declare function postResponsemanagementLibrariesBulk(
  client: GenesysPKCEClient,
  body: LibraryBatchRequest,
  options?: postResponsemanagementLibrariesBulkOptions
): Promise<LibraryEntityListing>;

export interface postResponsemanagementLibrariesDivisionviewsQueryOptions {
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function postResponsemanagementLibrariesDivisionviewsQuery(
  client: GenesysPKCEClient,
  body: QueryCriteriaQuery,
  options?: postResponsemanagementLibrariesDivisionviewsQueryOptions
): Promise<LibraryDivisionViewEntityListing>;

export interface postResponsemanagementLibrariesQueryOptions {
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function postResponsemanagementLibrariesQuery(
  client: GenesysPKCEClient,
  body: QueryCriteriaQuery,
  options?: postResponsemanagementLibrariesQueryOptions
): Promise<LibraryEntityListing>;

export interface postResponsemanagementResponseassetsBulkOptions {
  signal?: AbortSignal;
}
export declare function postResponsemanagementResponseassetsBulk(
  client: GenesysPKCEClient,
  body: ResponseAssetBulkRequest,
  options?: postResponsemanagementResponseassetsBulkOptions
): Promise<ResponseAssetEntityListing>;

export interface postResponsemanagementResponseassetsSearchOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function postResponsemanagementResponseassetsSearch(
  client: GenesysPKCEClient,
  body: ResponseAssetSearchRequest,
  options?: postResponsemanagementResponseassetsSearchOptions
): Promise<ResponseAssetSearchResults>;

export interface postResponsemanagementResponseassetsUploadsOptions {
  signal?: AbortSignal;
}
export declare function postResponsemanagementResponseassetsUploads(
  client: GenesysPKCEClient,
  body: CreateResponseAssetRequest,
  options?: postResponsemanagementResponseassetsUploadsOptions
): Promise<CreateResponseAssetResponse>;

export interface postResponsemanagementResponsesOptions {
  expand?: string;
  signal?: AbortSignal;
}
export declare function postResponsemanagementResponses(
  client: GenesysPKCEClient,
  body: Response,
  options?: postResponsemanagementResponsesOptions
): Promise<Response>;

export interface postResponsemanagementResponsesDivisionviewsQueryOptions {
  signal?: AbortSignal;
}
export declare function postResponsemanagementResponsesDivisionviewsQuery(
  client: GenesysPKCEClient,
  body: ResponseQueryRequest,
  options?: postResponsemanagementResponsesDivisionviewsQueryOptions
): Promise<ResponseDivisionViewQueryResults>;

export interface postResponsemanagementResponsesQueryOptions {
  signal?: AbortSignal;
}
export declare function postResponsemanagementResponsesQuery(
  client: GenesysPKCEClient,
  body: ResponseQueryRequest,
  options?: postResponsemanagementResponsesQueryOptions
): Promise<ResponseQueryResults>;

export interface putResponsemanagementLibraryOptions {
  signal?: AbortSignal;
}
export declare function putResponsemanagementLibrary(
  client: GenesysPKCEClient,
  libraryId: string,
  body: Library,
  options?: putResponsemanagementLibraryOptions
): Promise<Library>;

export interface putResponsemanagementResponseOptions {
  expand?: string;
  signal?: AbortSignal;
}
export declare function putResponsemanagementResponse(
  client: GenesysPKCEClient,
  responseId: string,
  body: Response,
  options?: putResponsemanagementResponseOptions
): Promise<Response>;

export interface putResponsemanagementResponseassetOptions {
  signal?: AbortSignal;
}
export declare function putResponsemanagementResponseasset(
  client: GenesysPKCEClient,
  responseAssetId: string,
  body: ResponseAssetRequest,
  options?: putResponsemanagementResponseassetOptions
): Promise<ResponseAsset>;

