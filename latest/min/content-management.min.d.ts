import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface Attribute {
  createdBy?: DomainEntityRef;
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
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  modifiedBy?: DomainEntityRef;
  /**
   * The attribute name.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  version?: number;
}

export interface AttributeFilterItem {
  id?: string;
  /**
   * Allowed values: IN, RANGE, EQUALS, NOTEQUALS, LESSTHAN, LESSTHANEQUALS, GREATERTHAN, GREATERTHANEQUALS, CONTAINS
   */
  operator?: "IN" | "RANGE" | "EQUALS" | "NOTEQUALS" | "LESSTHAN" | "LESSTHANEQUALS" | "GREATERTHAN" | "GREATERTHANEQUALS" | "CONTAINS";
  values?: string[];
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

export interface Chat {
  jabberId?: string;
}

export interface CommandStatus {
  /**
   * Allowed values: UPLOAD, COPYDOCUMENT, MOVEDOCUMENT, DELETEWORKSPACE, DELETEDOCUMENT, DELETETAG, UPDATETAG, REINDEX, CLEANUP, REPLACEDOCUMENT
   */
  commandType?: "UPLOAD" | "COPYDOCUMENT" | "MOVEDOCUMENT" | "DELETEWORKSPACE" | "DELETEDOCUMENT" | "DELETETAG" | "UPDATETAG" | "REINDEX" | "CLEANUP" | "REPLACEDOCUMENT";
  document?: Document;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  expiration?: string;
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
  /**
   * Allowed values: INPROGRESS, COMPLETE, ERROR, CANCELING, CANCELED
   */
  statusCode?: "INPROGRESS" | "COMPLETE" | "ERROR" | "CANCELING" | "CANCELED";
  userId?: string;
}

export interface CommandStatusEntityListing {
  entities?: CommandStatus[];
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

export interface ContentFilterItem {
  name?: string;
  /**
   * Allowed values: IN, RANGE, EQUALS, NOTEQUALS, LESSTHAN, LESSTHANEQUALS, GREATERTHAN, GREATERTHANEQUALS, CONTAINS
   */
  operator?: "IN" | "RANGE" | "EQUALS" | "NOTEQUALS" | "LESSTHAN" | "LESSTHANEQUALS" | "GREATERTHAN" | "GREATERTHANEQUALS" | "CONTAINS";
  /**
   * Allowed values: NUMBER, STRING, DATE, BOOLEAN, LIST
   */
  type?: "NUMBER" | "STRING" | "DATE" | "BOOLEAN" | "LIST";
  values?: string[];
}

export interface CreateShareRequest {
  /**
   * The member that will have access to this share. Only required if a list of members is not provided.
   */
  member?: SharedEntity;
  /**
   * Allowed values: USER, GROUP, PUBLIC
   */
  memberType?: "USER" | "GROUP" | "PUBLIC";
  members?: CreateShareRequestMember[];
  /**
   * The entity that will be shared
   */
  sharedEntity: SharedEntity;
  /**
   * The share entity type
   * Allowed values: DOCUMENT
   */
  sharedEntityType: "DOCUMENT";
}

export interface CreateShareRequestMember {
  member?: MemberEntity;
  /**
   * Allowed values: USER, GROUP, PUBLIC
   */
  memberType?: "USER" | "GROUP" | "PUBLIC";
}

export interface CreateShareResponse {
  failed?: Share[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  member?: DomainEntityRef;
  /**
   * Allowed values: USER, GROUP, PUBLIC
   */
  memberType?: "USER" | "GROUP" | "PUBLIC";
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  sharedBy?: DomainEntityRef;
  sharedEntity?: DomainEntityRef;
  /**
   * Allowed values: DOCUMENT
   */
  sharedEntityType?: "DOCUMENT";
  succeeded?: Share[];
  workspace?: DomainEntityRef;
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

export interface Document {
  /**
   * A list of permitted action rights for the user making the request
   */
  acl?: string[];
  attributes?: DocumentAttribute[];
  callerAddress?: string;
  changeNumber?: number;
  contentLength?: number;
  contentType?: string;
  contentUri?: string;
  createdBy?: DomainEntityRef;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateUploaded?: string;
  downloadSharingUri?: string;
  filename?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  lockInfo?: LockInfo;
  name?: string;
  pageCount?: number;
  read?: boolean;
  receiverAddress?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Allowed values: NONE, LIMITED, PUBLIC
   */
  sharingStatus?: "NONE" | "LIMITED" | "PUBLIC";
  sharingUri?: string;
  /**
   * Allowed values: DOCUMENT, FAX, RECORDING
   */
  systemType?: "DOCUMENT" | "FAX" | "RECORDING";
  tagValues?: TagValue[];
  tags?: string[];
  thumbnails?: DocumentThumbnail[];
  uploadDestinationUri?: string;
  /**
   * Allowed values: SINGLE_PUT, MULTIPART_POST
   */
  uploadMethod?: "SINGLE_PUT" | "MULTIPART_POST";
  uploadStatus?: DomainEntityRef;
  uploadedBy?: DomainEntityRef;
  workspace?: DomainEntityRef;
}

export interface DocumentAttribute {
  attribute?: Attribute;
  values?: string[];
}

export interface DocumentEntityListing {
  entities?: Document[];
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

export interface DocumentThumbnail {
  height?: number;
  imageUri?: string;
  resolution?: string;
  width?: number;
}

export interface DocumentUpdate {
  addTagIds?: string[];
  addTags?: string[];
  changeNumber?: number;
  /**
   * The name of the document
   */
  name: string;
  read?: boolean;
  removeAttributes?: string[];
  removeTagIds?: string[];
  removeTags?: string[];
  updateAttributes?: DocumentAttribute[];
}

export interface DocumentUpload {
  /**
   * The name of the document
   */
  name: string;
  tagIds?: string[];
  tags?: string[];
  /**
   * The workspace the document will be uploaded to
   */
  workspace: DomainEntityRef;
}

export interface DomainEntity {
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

export interface DomainEntityListingQueryResult {
  entities?: QueryResult[];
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

export interface DownloadResponse {
  contentLocationUri?: string;
  id?: string;
  imageUri?: string;
  resultUri?: string;
  selfUri?: string;
  /**
   * Allowed values: Running, Completed
   */
  state?: "Running" | "Completed";
  thumbnails?: DocumentThumbnail[];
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

export interface FacetEntry {
  attribute?: TermAttribute;
  missing?: number;
  other?: number;
  statistics?: FacetStatistics;
  termCount?: number;
  /**
   * Allowed values: TERM, NUMBERRANGE, NUMBERHISTOGRAM, DATERANGE, DATEHISTOGRAM, ID
   */
  termType?: "TERM" | "NUMBERRANGE" | "NUMBERHISTOGRAM" | "DATERANGE" | "DATEHISTOGRAM" | "ID";
  terms?: FacetTerm[];
  total?: number;
}

export interface FacetKeyAttribute {
  count?: number;
  id?: string;
  name?: string;
}

export interface FacetStatistics {
  count?: number;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateMax?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateMin?: string;
  max?: number;
  mean?: number;
  min?: number;
  stdDeviation?: number;
}

export interface FacetTerm {
  count?: number;
  id?: string;
  key?: number;
  name?: string;
  term?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  time?: string;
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

export interface LockInfo {
  /**
   * Allowed values: UPDATE, DELETE, COPY, MOVE, REPLACE, THUMBNAIL, TEXT_EXTRACTION
   */
  action?: "UPDATE" | "DELETE" | "COPY" | "MOVE" | "REPLACE" | "THUMBNAIL" | "TEXT_EXTRACTION";
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateExpires?: string;
  lockedBy?: DomainEntityRef;
}

export interface MediaSummary {
  contactCenter?: MediaSummaryDetail;
  enterprise?: MediaSummaryDetail;
}

export interface MediaSummaryDetail {
  active?: number;
  acw?: number;
}

export interface MemberEntity {
  id?: string;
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

export interface QueryFacetInfo {
  attributes?: FacetKeyAttribute[];
  facets?: FacetEntry[];
}

export interface QueryRequest {
  attributeFilters?: AttributeFilterItem[];
  facetNameRequests?: string[];
  filters?: ContentFilterItem[];
  includeShares?: boolean;
  pageNumber?: number;
  pageSize?: number;
  queryPhrase?: string;
  sort?: SortItem[];
}

export interface QueryResult {
  body?: DomainEntity;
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

export interface QueryResults {
  facetInfo?: QueryFacetInfo;
  results?: DomainEntityListingQueryResult;
}

export interface ReplaceRequest {
  authToken?: string;
  changeNumber?: number;
  name?: string;
}

export interface ReplaceResponse {
  changeNumber?: number;
  id?: string;
  name?: string;
  uploadDestinationUri?: string;
  /**
   * Allowed values: SINGLE_PUT, MULTIPART_POST
   */
  uploadMethod?: "SINGLE_PUT" | "MULTIPART_POST";
  uploadStatus?: DomainEntityRef;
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

export interface SecurityProfile {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  permissions?: string[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface SecurityProfileEntityListing {
  entities?: SecurityProfile[];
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

export interface Share {
  group?: Group;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  member?: DomainEntityRef;
  /**
   * Allowed values: USER, GROUP, PUBLIC
   */
  memberType?: "USER" | "GROUP" | "PUBLIC";
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  sharedBy?: DomainEntityRef;
  sharedEntity?: DomainEntityRef;
  /**
   * Allowed values: DOCUMENT
   */
  sharedEntityType?: "DOCUMENT";
  user?: User;
  workspace?: DomainEntityRef;
}

export interface ShareEntityListing {
  entities?: Share[];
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

export interface SharedEntity {
  id?: string;
}

export interface SharedResponse {
  document?: Document;
  downloadUri?: string;
  id?: string;
  share?: Share;
  viewUri?: string;
}

export interface SortItem {
  ascending?: boolean;
  name?: string;
}

export interface TagQueryRequest {
  pageNumber?: number;
  pageSize?: number;
  query?: string;
}

export interface TagValue {
  acl?: string[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  inUse?: boolean;
  /**
   * The workspace tag name.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface TagValueEntityListing {
  entities?: TagValue[];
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

export interface TermAttribute {
  id?: string;
  name?: string;
  /**
   * Allowed values: NUMBER, STRING, DATE, BOOLEAN, LIST
   */
  type?: "NUMBER" | "STRING" | "DATE" | "BOOLEAN" | "LIST";
}

export interface Usage {
  types?: UsageItem[];
}

export interface UsageItem {
  totalDocumentByteCount?: number;
  totalDocumentCount?: number;
  /**
   * Allowed values: RECORDING, FAX, DOCUMENT, ALL
   */
  type?: "RECORDING" | "FAX" | "DOCUMENT" | "ALL";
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

export interface Workspace {
  acl?: string[];
  bucket?: string;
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
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  isCurrentUserWorkspace?: boolean;
  /**
   * The current name of the workspace.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  summary?: WorkspaceSummary;
  /**
   * Allowed values: USER, GROUP
   */
  type?: "USER" | "GROUP";
  user?: DomainEntityRef;
}

export interface WorkspaceCreate {
  bucket?: string;
  description?: string;
  /**
   * The workspace name
   */
  name: string;
}

export interface WorkspaceEntityListing {
  entities?: Workspace[];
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

export interface WorkspaceMember {
  group?: Group;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  member?: DomainEntityRef;
  /**
   * The workspace member type.
   * Allowed values: USER, GROUP
   */
  memberType: "USER" | "GROUP";
  name?: string;
  securityProfile?: SecurityProfile;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  user?: User;
  workspace?: DomainEntityRef;
}

export interface WorkspaceMemberEntityListing {
  entities?: WorkspaceMember[];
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

export interface WorkspaceSummary {
  totalDocumentByteCount?: number;
  totalDocumentCount?: number;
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

/** Options for {@link deleteContentmanagementDocument}. */
export interface deleteContentmanagementDocumentOptions {
  /**
   * Override any lock on the document
   */
  override?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteContentmanagementDocument calls the DELETE /api/v2/contentmanagement/documents/{documentId} endpoint. Delete a document.
 */
export declare function deleteContentmanagementDocument(
  client: GenesysPKCEClient,
  documentId: string,
  options?: deleteContentmanagementDocumentOptions
): Promise<void>;

/** Options for {@link deleteContentmanagementShare}. */
export interface deleteContentmanagementShareOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteContentmanagementShare calls the DELETE /api/v2/contentmanagement/shares/{shareId} endpoint. Deletes an existing share.
 * 
 * This revokes sharing rights specified in the share record
 */
export declare function deleteContentmanagementShare(
  client: GenesysPKCEClient,
  shareId: string,
  options?: deleteContentmanagementShareOptions
): Promise<void>;

/** Options for {@link deleteContentmanagementStatusStatusId}. */
export interface deleteContentmanagementStatusStatusIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteContentmanagementStatusStatusId calls the DELETE /api/v2/contentmanagement/status/{statusId} endpoint. Cancel the command for this status
 */
export declare function deleteContentmanagementStatusStatusId(
  client: GenesysPKCEClient,
  statusId: string,
  options?: deleteContentmanagementStatusStatusIdOptions
): Promise<void>;

/** Options for {@link deleteContentmanagementWorkspace}. */
export interface deleteContentmanagementWorkspaceOptions {
  /**
   * New location for objects in deleted workspace.
   */
  moveChildrenToWorkspaceId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteContentmanagementWorkspace calls the DELETE /api/v2/contentmanagement/workspaces/{workspaceId} endpoint. Delete a workspace
 */
export declare function deleteContentmanagementWorkspace(
  client: GenesysPKCEClient,
  workspaceId: string,
  options?: deleteContentmanagementWorkspaceOptions
): Promise<void>;

/** Options for {@link deleteContentmanagementWorkspaceMember}. */
export interface deleteContentmanagementWorkspaceMemberOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteContentmanagementWorkspaceMember calls the DELETE /api/v2/contentmanagement/workspaces/{workspaceId}/members/{memberId} endpoint. Delete a member from a workspace
 */
export declare function deleteContentmanagementWorkspaceMember(
  client: GenesysPKCEClient,
  workspaceId: string,
  memberId: string,
  options?: deleteContentmanagementWorkspaceMemberOptions
): Promise<void>;

/** Options for {@link deleteContentmanagementWorkspaceTagvalue}. */
export interface deleteContentmanagementWorkspaceTagvalueOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteContentmanagementWorkspaceTagvalue calls the DELETE /api/v2/contentmanagement/workspaces/{workspaceId}/tagvalues/{tagId} endpoint. Delete workspace tag
 * 
 * Delete a tag from a workspace. Will remove this tag from all documents.
 */
export declare function deleteContentmanagementWorkspaceTagvalue(
  client: GenesysPKCEClient,
  workspaceId: string,
  tagId: string,
  options?: deleteContentmanagementWorkspaceTagvalueOptions
): Promise<void>;

/** Options for {@link getContentmanagementDocument}. */
export interface getContentmanagementDocumentOptions {
  /**
   * Which fields, if any, to expand.
   * Allowed values: lockInfo, acl, workspace
   */
  expand?: ("lockInfo" | "acl" | "workspace")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getContentmanagementDocument calls the GET /api/v2/contentmanagement/documents/{documentId} endpoint. Get a document.
 */
export declare function getContentmanagementDocument(
  client: GenesysPKCEClient,
  documentId: string,
  options?: getContentmanagementDocumentOptions
): Promise<Document>;

/** Options for {@link getContentmanagementDocumentContent}. */
export interface getContentmanagementDocumentContentOptions {
  /**
   * Request how the content will be downloaded: a file attachment or inline. Default is attachment.
   * Allowed values: attachment, inline
   */
  disposition?: "attachment" | "inline";
  /**
   * The requested format for the specified document. If supported, the document will be returned in that format. Example contentType=audio/wav
   */
  contentType?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getContentmanagementDocumentContent calls the GET /api/v2/contentmanagement/documents/{documentId}/content endpoint. Download a document.
 */
export declare function getContentmanagementDocumentContent(
  client: GenesysPKCEClient,
  documentId: string,
  options?: getContentmanagementDocumentContentOptions
): Promise<DownloadResponse>;

/** Options for {@link getContentmanagementDocuments}. */
export interface getContentmanagementDocumentsOptions {
  /**
   * Name
   */
  name?: string;
  /**
   * Which fields, if any, to expand.
   * Allowed values: acl, workspace
   */
  expand?: ("acl" | "workspace")[];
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
  /**
   * name or dateCreated
   */
  sortBy?: string;
  /**
   * ascending or descending
   * Default: ascending
   */
  sortOrder?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getContentmanagementDocuments calls the GET /api/v2/contentmanagement/documents endpoint. Get a list of documents.
 * @deprecated
 */
export declare function getContentmanagementDocuments(
  client: GenesysPKCEClient,
  workspaceId: string,
  options?: getContentmanagementDocumentsOptions
): Promise<DocumentEntityListing>;

/**
 * getContentmanagementDocumentsAllPages calls the GET /api/v2/contentmanagement/documents endpoint for every page and returns all entities. Get a list of documents.
 * @deprecated
 */
export declare function getContentmanagementDocumentsAllPages(
  client: GenesysPKCEClient,
  workspaceId: string,
  options?: getContentmanagementDocumentsOptions
): Promise<Document[]>;

/** Options for {@link getContentmanagementQuery}. */
export interface getContentmanagementQueryOptions {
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
  /**
   * name or dateCreated
   * Default: name
   */
  sortBy?: string;
  /**
   * ascending or descending
   * Default: ascending
   */
  sortOrder?: string;
  /**
   * Which fields, if any, to expand.
   * Allowed values: acl, workspace
   */
  expand?: ("acl" | "workspace")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getContentmanagementQuery calls the GET /api/v2/contentmanagement/query endpoint. Query content
 */
export declare function getContentmanagementQuery(
  client: GenesysPKCEClient,
  queryPhrase: string,
  options?: getContentmanagementQueryOptions
): Promise<QueryResults>;

/** Options for {@link getContentmanagementSecurityprofile}. */
export interface getContentmanagementSecurityprofileOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getContentmanagementSecurityprofile calls the GET /api/v2/contentmanagement/securityprofiles/{securityProfileId} endpoint. Get a Security Profile
 */
export declare function getContentmanagementSecurityprofile(
  client: GenesysPKCEClient,
  securityProfileId: string,
  options?: getContentmanagementSecurityprofileOptions
): Promise<SecurityProfile>;

/** Options for {@link getContentmanagementSecurityprofiles}. */
export interface getContentmanagementSecurityprofilesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getContentmanagementSecurityprofiles calls the GET /api/v2/contentmanagement/securityprofiles endpoint. Get a List of Security Profiles
 */
export declare function getContentmanagementSecurityprofiles(
  client: GenesysPKCEClient,
  options?: getContentmanagementSecurityprofilesOptions
): Promise<SecurityProfileEntityListing>;

/** Options for {@link getContentmanagementShare}. */
export interface getContentmanagementShareOptions {
  /**
   * Which fields, if any, to expand.
   * Allowed values: member
   */
  expand?: ("member")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getContentmanagementShare calls the GET /api/v2/contentmanagement/shares/{shareId} endpoint. Retrieve details about an existing share.
 */
export declare function getContentmanagementShare(
  client: GenesysPKCEClient,
  shareId: string,
  options?: getContentmanagementShareOptions
): Promise<Share>;

/** Options for {@link getContentmanagementSharedSharedId}. */
export interface getContentmanagementSharedSharedIdOptions {
  /**
   * Request how the share content will be downloaded: attached as a file or inline. Default is attachment.
   * Allowed values: attachment, inline, none
   * Default: attachment
   */
  disposition?: "attachment" | "inline" | "none";
  /**
   * The requested format for the specified document. If supported, the document will be returned in that format. Example contentType=audio/wav
   */
  contentType?: string;
  /**
   * Expand some document fields
   * Allowed values: document.acl
   */
  expand?: "document.acl";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getContentmanagementSharedSharedId calls the GET /api/v2/contentmanagement/shared/{sharedId} endpoint. Get shared documents. Securely download a shared document.
 * 
 * This method requires the download sharing URI obtained in the get document response (downloadSharingUri). Documents may be shared between users in the same workspace. Documents may also be shared between any user by creating a content management share.
 */
export declare function getContentmanagementSharedSharedId(
  client: GenesysPKCEClient,
  sharedId: string,
  options?: getContentmanagementSharedSharedIdOptions
): Promise<SharedResponse>;

/** Options for {@link getContentmanagementShares}. */
export interface getContentmanagementSharesOptions {
  /**
   * Filters the shares returned to only the entity specified by the value of this parameter.
   */
  entityId?: string;
  /**
   * Which fields, if any, to expand.
   * Allowed values: member
   */
  expand?: ("member")[];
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
 * getContentmanagementShares calls the GET /api/v2/contentmanagement/shares endpoint. Gets a list of shares.  You must specify at least one filter (e.g. entityId).
 * 
 * Failing to specify a filter will return 400.
 */
export declare function getContentmanagementShares(
  client: GenesysPKCEClient,
  options?: getContentmanagementSharesOptions
): Promise<ShareEntityListing>;

/**
 * getContentmanagementSharesAllPages calls the GET /api/v2/contentmanagement/shares endpoint for every page and returns all entities. Gets a list of shares.  You must specify at least one filter (e.g. entityId).
 * 
 * Failing to specify a filter will return 400.
 */
export declare function getContentmanagementSharesAllPages(
  client: GenesysPKCEClient,
  options?: getContentmanagementSharesOptions
): Promise<Share[]>;

/** Options for {@link getContentmanagementStatus}. */
export interface getContentmanagementStatusOptions {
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
 * getContentmanagementStatus calls the GET /api/v2/contentmanagement/status endpoint. Get a list of statuses for pending operations
 */
export declare function getContentmanagementStatus(
  client: GenesysPKCEClient,
  options?: getContentmanagementStatusOptions
): Promise<CommandStatusEntityListing>;

/**
 * getContentmanagementStatusAllPages calls the GET /api/v2/contentmanagement/status endpoint for every page and returns all entities. Get a list of statuses for pending operations
 */
export declare function getContentmanagementStatusAllPages(
  client: GenesysPKCEClient,
  options?: getContentmanagementStatusOptions
): Promise<CommandStatus[]>;

/** Options for {@link getContentmanagementStatusStatusId}. */
export interface getContentmanagementStatusStatusIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getContentmanagementStatusStatusId calls the GET /api/v2/contentmanagement/status/{statusId} endpoint. Get a status.
 */
export declare function getContentmanagementStatusStatusId(
  client: GenesysPKCEClient,
  statusId: string,
  options?: getContentmanagementStatusStatusIdOptions
): Promise<CommandStatus>;

/** Options for {@link getContentmanagementUsage}. */
export interface getContentmanagementUsageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getContentmanagementUsage calls the GET /api/v2/contentmanagement/usage endpoint. Get usage details.
 */
export declare function getContentmanagementUsage(
  client: GenesysPKCEClient,
  options?: getContentmanagementUsageOptions
): Promise<Usage>;

/** Options for {@link getContentmanagementWorkspace}. */
export interface getContentmanagementWorkspaceOptions {
  /**
   * Which fields, if any, to expand.
   * Allowed values: summary, acl
   */
  expand?: ("summary" | "acl")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getContentmanagementWorkspace calls the GET /api/v2/contentmanagement/workspaces/{workspaceId} endpoint. Get a workspace.
 */
export declare function getContentmanagementWorkspace(
  client: GenesysPKCEClient,
  workspaceId: string,
  options?: getContentmanagementWorkspaceOptions
): Promise<Workspace>;

/** Options for {@link getContentmanagementWorkspaceDocuments}. */
export interface getContentmanagementWorkspaceDocumentsOptions {
  /**
   * Which fields, if any, to expand.
   * Allowed values: acl, workspace
   */
  expand?: ("acl" | "workspace")[];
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
  /**
   * name or dateCreated
   */
  sortBy?: string;
  /**
   * ascending or descending
   * Default: ascending
   */
  sortOrder?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getContentmanagementWorkspaceDocuments calls the GET /api/v2/contentmanagement/workspaces/{workspaceId}/documents endpoint. Get a list of documents.
 */
export declare function getContentmanagementWorkspaceDocuments(
  client: GenesysPKCEClient,
  workspaceId: string,
  options?: getContentmanagementWorkspaceDocumentsOptions
): Promise<DocumentEntityListing>;

/**
 * getContentmanagementWorkspaceDocumentsAllPages calls the GET /api/v2/contentmanagement/workspaces/{workspaceId}/documents endpoint for every page and returns all entities. Get a list of documents.
 */
export declare function getContentmanagementWorkspaceDocumentsAllPages(
  client: GenesysPKCEClient,
  workspaceId: string,
  options?: getContentmanagementWorkspaceDocumentsOptions
): Promise<Document[]>;

/** Options for {@link getContentmanagementWorkspaceMember}. */
export interface getContentmanagementWorkspaceMemberOptions {
  /**
   * Which fields, if any, to expand.
   * Allowed values: member
   */
  expand?: ("member")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getContentmanagementWorkspaceMember calls the GET /api/v2/contentmanagement/workspaces/{workspaceId}/members/{memberId} endpoint. Get a workspace member
 */
export declare function getContentmanagementWorkspaceMember(
  client: GenesysPKCEClient,
  workspaceId: string,
  memberId: string,
  options?: getContentmanagementWorkspaceMemberOptions
): Promise<WorkspaceMember>;

/** Options for {@link getContentmanagementWorkspaceMembers}. */
export interface getContentmanagementWorkspaceMembersOptions {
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
  /**
   * Which fields, if any, to expand.
   * Allowed values: member
   */
  expand?: ("member")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getContentmanagementWorkspaceMembers calls the GET /api/v2/contentmanagement/workspaces/{workspaceId}/members endpoint. Get a list workspace members
 */
export declare function getContentmanagementWorkspaceMembers(
  client: GenesysPKCEClient,
  workspaceId: string,
  options?: getContentmanagementWorkspaceMembersOptions
): Promise<WorkspaceMemberEntityListing>;

/**
 * getContentmanagementWorkspaceMembersAllPages calls the GET /api/v2/contentmanagement/workspaces/{workspaceId}/members endpoint for every page and returns all entities. Get a list workspace members
 */
export declare function getContentmanagementWorkspaceMembersAllPages(
  client: GenesysPKCEClient,
  workspaceId: string,
  options?: getContentmanagementWorkspaceMembersOptions
): Promise<WorkspaceMember[]>;

/** Options for {@link getContentmanagementWorkspaceTagvalue}. */
export interface getContentmanagementWorkspaceTagvalueOptions {
  /**
   * Which fields, if any, to expand.
   * Allowed values: acl
   */
  expand?: ("acl")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getContentmanagementWorkspaceTagvalue calls the GET /api/v2/contentmanagement/workspaces/{workspaceId}/tagvalues/{tagId} endpoint. Get a workspace tag
 */
export declare function getContentmanagementWorkspaceTagvalue(
  client: GenesysPKCEClient,
  workspaceId: string,
  tagId: string,
  options?: getContentmanagementWorkspaceTagvalueOptions
): Promise<TagValue>;

/** Options for {@link getContentmanagementWorkspaceTagvalues}. */
export interface getContentmanagementWorkspaceTagvaluesOptions {
  /**
   * filter the list of tags returned
   */
  value?: string;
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
  /**
   * Which fields, if any, to expand.
   * Allowed values: acl
   */
  expand?: ("acl")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getContentmanagementWorkspaceTagvalues calls the GET /api/v2/contentmanagement/workspaces/{workspaceId}/tagvalues endpoint. Get a list of workspace tags
 */
export declare function getContentmanagementWorkspaceTagvalues(
  client: GenesysPKCEClient,
  workspaceId: string,
  options?: getContentmanagementWorkspaceTagvaluesOptions
): Promise<TagValueEntityListing>;

/**
 * getContentmanagementWorkspaceTagvaluesAllPages calls the GET /api/v2/contentmanagement/workspaces/{workspaceId}/tagvalues endpoint for every page and returns all entities. Get a list of workspace tags
 */
export declare function getContentmanagementWorkspaceTagvaluesAllPages(
  client: GenesysPKCEClient,
  workspaceId: string,
  options?: getContentmanagementWorkspaceTagvaluesOptions
): Promise<TagValue[]>;

/** Options for {@link getContentmanagementWorkspaces}. */
export interface getContentmanagementWorkspacesOptions {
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
  /**
   * Requested access level.
   * Allowed values: content, admin, document:create, document:viewContent, document:viewMetadata, document:download, document:delete, document:update, document:share, document:shareView, document:email, document:print, document:auditView, document:replace, document:tag, tag:create, tag:view, tag:update, tag:apply, tag:remove, tag:delete
   */
  access?: string[];
  /**
   * Which fields, if any, to expand.
   * Allowed values: summary, acl
   */
  expand?: ("summary" | "acl")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getContentmanagementWorkspaces calls the GET /api/v2/contentmanagement/workspaces endpoint. Get a list of workspaces.
 * 
 * Specifying 'content' access will return all workspaces the user has document access to, while 'admin' access will return all group workspaces the user has administrative rights to.
 */
export declare function getContentmanagementWorkspaces(
  client: GenesysPKCEClient,
  options?: getContentmanagementWorkspacesOptions
): Promise<WorkspaceEntityListing>;

/**
 * getContentmanagementWorkspacesAllPages calls the GET /api/v2/contentmanagement/workspaces endpoint for every page and returns all entities. Get a list of workspaces.
 * 
 * Specifying 'content' access will return all workspaces the user has document access to, while 'admin' access will return all group workspaces the user has administrative rights to.
 */
export declare function getContentmanagementWorkspacesAllPages(
  client: GenesysPKCEClient,
  options?: getContentmanagementWorkspacesOptions
): Promise<Workspace[]>;

/** Options for {@link postContentmanagementDocument}. */
export interface postContentmanagementDocumentOptions {
  /**
   * Expand some document fields
   * Allowed values: acl
   */
  expand?: "acl";
  /**
   * Override any lock on the document
   */
  override?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postContentmanagementDocument calls the POST /api/v2/contentmanagement/documents/{documentId} endpoint. Update a document.
 */
export declare function postContentmanagementDocument(
  client: GenesysPKCEClient,
  documentId: string,
  body: DocumentUpdate,
  options?: postContentmanagementDocumentOptions
): Promise<Document>;

/** Options for {@link postContentmanagementDocumentContent}. */
export interface postContentmanagementDocumentContentOptions {
  /**
   * Override any lock on the document
   */
  override?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postContentmanagementDocumentContent calls the POST /api/v2/contentmanagement/documents/{documentId}/content endpoint. Replace the contents of a document.
 */
export declare function postContentmanagementDocumentContent(
  client: GenesysPKCEClient,
  documentId: string,
  body: ReplaceRequest,
  options?: postContentmanagementDocumentContentOptions
): Promise<ReplaceResponse>;

/** Options for {@link postContentmanagementDocuments}. */
export interface postContentmanagementDocumentsOptions {
  /**
   * Copy a document within a workspace or to a new workspace. Provide a document ID as the copy source.
   */
  copySource?: string;
  /**
   * Move a document to a new workspace. Provide a document ID as the move source.
   */
  moveSource?: string;
  /**
   * Override any lock on the source document
   */
  override?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postContentmanagementDocuments calls the POST /api/v2/contentmanagement/documents endpoint. Add a document.
 */
export declare function postContentmanagementDocuments(
  client: GenesysPKCEClient,
  body: DocumentUpload,
  options?: postContentmanagementDocumentsOptions
): Promise<Document>;

/** Options for {@link postContentmanagementQuery}. */
export interface postContentmanagementQueryOptions {
  /**
   * Expand some document fields
   * Allowed values: acl, workspace
   */
  expand?: "acl" | "workspace";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postContentmanagementQuery calls the POST /api/v2/contentmanagement/query endpoint. Query content
 */
export declare function postContentmanagementQuery(
  client: GenesysPKCEClient,
  body: QueryRequest,
  options?: postContentmanagementQueryOptions
): Promise<QueryResults>;

/** Options for {@link postContentmanagementShares}. */
export interface postContentmanagementSharesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postContentmanagementShares calls the POST /api/v2/contentmanagement/shares endpoint. Creates a new share or updates an existing share if the entity has already been shared
 */
export declare function postContentmanagementShares(
  client: GenesysPKCEClient,
  body: CreateShareRequest,
  options?: postContentmanagementSharesOptions
): Promise<CreateShareResponse>;

/** Options for {@link postContentmanagementWorkspaceTagvalues}. */
export interface postContentmanagementWorkspaceTagvaluesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postContentmanagementWorkspaceTagvalues calls the POST /api/v2/contentmanagement/workspaces/{workspaceId}/tagvalues endpoint. Create a workspace tag
 */
export declare function postContentmanagementWorkspaceTagvalues(
  client: GenesysPKCEClient,
  workspaceId: string,
  body: TagValue,
  options?: postContentmanagementWorkspaceTagvaluesOptions
): Promise<TagValue>;

/** Options for {@link postContentmanagementWorkspaceTagvaluesQuery}. */
export interface postContentmanagementWorkspaceTagvaluesQueryOptions {
  /**
   * Which fields, if any, to expand.
   * Allowed values: acl
   */
  expand?: ("acl")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postContentmanagementWorkspaceTagvaluesQuery calls the POST /api/v2/contentmanagement/workspaces/{workspaceId}/tagvalues/query endpoint. Perform a prefix query on tags in the workspace
 */
export declare function postContentmanagementWorkspaceTagvaluesQuery(
  client: GenesysPKCEClient,
  workspaceId: string,
  body: TagQueryRequest,
  options?: postContentmanagementWorkspaceTagvaluesQueryOptions
): Promise<TagValueEntityListing>;

/** Options for {@link postContentmanagementWorkspaces}. */
export interface postContentmanagementWorkspacesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postContentmanagementWorkspaces calls the POST /api/v2/contentmanagement/workspaces endpoint. Create a group workspace
 */
export declare function postContentmanagementWorkspaces(
  client: GenesysPKCEClient,
  body: WorkspaceCreate,
  options?: postContentmanagementWorkspacesOptions
): Promise<Workspace>;

/** Options for {@link putContentmanagementWorkspace}. */
export interface putContentmanagementWorkspaceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putContentmanagementWorkspace calls the PUT /api/v2/contentmanagement/workspaces/{workspaceId} endpoint. Update a workspace
 */
export declare function putContentmanagementWorkspace(
  client: GenesysPKCEClient,
  workspaceId: string,
  body: Workspace,
  options?: putContentmanagementWorkspaceOptions
): Promise<Workspace>;

/** Options for {@link putContentmanagementWorkspaceMember}. */
export interface putContentmanagementWorkspaceMemberOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putContentmanagementWorkspaceMember calls the PUT /api/v2/contentmanagement/workspaces/{workspaceId}/members/{memberId} endpoint. Add a member to a workspace
 */
export declare function putContentmanagementWorkspaceMember(
  client: GenesysPKCEClient,
  workspaceId: string,
  memberId: string,
  body: WorkspaceMember,
  options?: putContentmanagementWorkspaceMemberOptions
): Promise<WorkspaceMember>;

/** Options for {@link putContentmanagementWorkspaceTagvalue}. */
export interface putContentmanagementWorkspaceTagvalueOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putContentmanagementWorkspaceTagvalue calls the PUT /api/v2/contentmanagement/workspaces/{workspaceId}/tagvalues/{tagId} endpoint. Update a workspace tag. Will update all documents with the new tag value.
 */
export declare function putContentmanagementWorkspaceTagvalue(
  client: GenesysPKCEClient,
  workspaceId: string,
  tagId: string,
  body: TagValue,
  options?: putContentmanagementWorkspaceTagvalueOptions
): Promise<TagValue>;

