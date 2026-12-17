import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AgentGreeting {
  /**
   * The ID of the associated user.
   * @readonly
   */
  id?: string;
  /**
   * The agent greeting prompt to use when inbound calls are connected
   */
  inboundPrompt?: Prompt;
  /**
   * The default language to use for the agent greeting inbound prompt
   */
  inboundPromptDefaultLanguage?: string;
  /**
   * The agent greeting prompt to use when outbound calls are connected
   */
  outboundPrompt?: Prompt;
  /**
   * The default language to use for the agent greeting outbound prompt
   */
  outboundPromptDefaultLanguage?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface AudioFormat {
  /**
   * Bits per audio sample
   * @readonly
   */
  bitsPerSample?: number;
  /**
   * Number of audio channels
   * @readonly
   */
  channels?: number;
  /**
   * Audio encoding
   * Allowed values: ULAW, ALAW, PCM
   * @readonly
   */
  encoding?: "ULAW" | "ALAW" | "PCM";
  /**
   * Sample rate in hertz (Hz), for example 8000 or 16000
   * @readonly
   */
  sampleRate?: number;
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

export interface BulkEntityErrorPrefix {
  /**
   * An error code for the specific error condition.
   */
  code?: string;
  /**
   * Additional error details for specific fields.
   */
  details?: BulkErrorDetail[];
  /**
   * The entity body specified in the Bulk request operation that caused this error.
   */
  entity?: Prefix;
  /**
   * A short error message.
   */
  message?: string;
  /**
   * Whether this particular error should be retried.
   */
  retryable?: boolean;
  /**
   * The HTTP Status Code for the error.
   */
  status?: number;
}

export interface BulkErrorDetail {
  /**
   * The name of the field which experienced an error.
   */
  fieldName?: string;
  /**
   * A field-specific error message describing why this operation was rejected.
   */
  message?: string;
  /**
   * The field value from the request which caused the error.
   */
  value?: string;
}

export interface BulkPrefixesRequest {
  /**
   * List of prefixes to save - add or remove
   */
  entities: Prefix[];
}

export interface BulkPrefixesResponse {
  /**
   * The number of failed operations in the results.
   */
  errorCount?: number;
  /**
   * The indexes of all failed operations in the results field.
   */
  errorIndexes?: number[];
  /**
   * A list of results for all of the Bulk operations specified in the request. Includes both successes and failures. Ordering is NOT guaranteed - may be in a different order from the request.
   */
  results?: BulkResponseResultPrefixPrefixBulkEntityErrorPrefix[];
}

export interface BulkResponseResultPrefixPrefixBulkEntityErrorPrefix {
  /**
   * The entity which was affected by this Bulk operation. Only returned on success.
   */
  entity?: Prefix;
  /**
   * An error describing why this Bulk operation failed. Only returned on failure.
   */
  error?: BulkEntityErrorPrefix;
  /**
   * The id associated with this operation. For Bulk Enrich, this id is specified in the request; for all other Bulk endpoints, this id is the id of the affected entity.
   */
  id?: string;
  /**
   * Status Code for the requested operation.
   */
  status?: number;
  /**
   * Whether the requested operation completed successfully.
   */
  success?: boolean;
}

export interface CallSimulationResult {
  /**
   * Whether the call is allowed
   */
  allowed: boolean;
  /**
   * The simulation level
   * Allowed values: NGN, BlockPrefixSupport, AllowPrefix, BlockPrefix, HighCost
   */
  level?: "NGN" | "BlockPrefixSupport" | "AllowPrefix" | "BlockPrefix" | "HighCost";
  /**
   * The matched prefix
   */
  matchedPrefix?: string;
}

/**
 * The caller ID to show to the remote party. The customNumber field must be non-null and non-empty.
 */
export interface CallerId {
  /**
   * The custom number to be shown to the remote party
   */
  customNumber: string;
}

export interface CallerIdGroup {
  /**
   * The Caller IDs (100 max) associated with this group
   */
  callerIds?: CallerId[];
  /**
   * The ID of the user that created the resource.
   * @readonly
   */
  createdBy?: string;
  /**
   * The application that created the resource.
   * @readonly
   */
  createdByApp?: string;
  /**
   * The date the resource was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The date of the last modification to the resource. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * The resource's description.
   */
  description?: string;
  /**
   * The Directory groups (100 max) that can use this caller id group
   */
  directoryGroups?: DomainEntityRef[];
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
   * The ID of the user that last modified the resource.
   * @readonly
   */
  modifiedBy?: string;
  /**
   * The application that last modified the resource.
   * @readonly
   */
  modifiedByApp?: string;
  /**
   * The name of the entity.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The users (100 max) who can use this caller id group
   */
  users?: DomainEntityRef[];
  /**
   * The current version of the resource.
   */
  version?: number;
}

export interface CallerIdGroupEntityListing {
  entities?: CallerIdGroup[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
  /**
   * The total organization-wide number of entities.
   */
  totalNumberOfEntities?: number;
}

export interface CallerIdGroupSearchCriteria {
  /**
   * Set date format for criteria values when using date range search type.  Supports Java date format syntax, example yyyy-MM-dd'T'HH:mm:ss.SSSX.
   */
  dateFormat?: string;
  /**
   * The end value of the range. This field is used for range search types.
   */
  endValue?: string;
  /**
   * Field names to search against
   */
  fields?: string[];
  /**
   * Groups multiple conditions
   */
  group?: CallerIdGroupSearchCriteria[];
  /**
   * How to apply this search criteria against other criteria
   * Allowed values: AND, OR, NOT
   */
  operator?: "AND" | "OR" | "NOT";
  /**
   * The start value of the range. This field is used for range search types.
   */
  startValue?: string;
  /**
   * Search Type
   * Allowed values: EXACT, STARTS_WITH, CONTAINS
   */
  type: "EXACT" | "STARTS_WITH" | "CONTAINS";
  /**
   * A value for the search to match against
   */
  value?: string;
  /**
   * A list of values for the search to match against
   */
  values?: string[];
}

export interface CallerIdGroupSearchRequest {
  /**
   * The page of resources you want to retrieve
   */
  pageNumber?: number;
  /**
   * The number of results per page
   */
  pageSize?: number;
  /**
   * Caller ID Group Search Criteria
   */
  query: CallerIdGroupSearchCriteria[];
  /**
   * Multi-value sort order, list of multiple sort values
   */
  sort?: SearchSort[];
  /**
   * The field in the resource that you want to sort the results by
   */
  sortBy?: string;
  /**
   * The sort order for results
   * Allowed values: ASC, DESC, SCORE
   */
  sortOrder?: "ASC" | "DESC" | "SCORE";
}

export interface CallerIdGroupsSearchResponse {
  /**
   * Q64 value for the current page of results
   */
  currentPage?: string;
  /**
   * Q64 value for the next page of results
   */
  nextPage?: string;
  /**
   * The total number of pages
   */
  pageCount: number;
  /**
   * The current page number
   */
  pageNumber: number;
  /**
   * The current page size
   */
  pageSize: number;
  /**
   * Q64 value for the previous page of results
   */
  previousPage?: string;
  /**
   * Search results
   */
  results: CallerIdGroup[];
  /**
   * The total number of results found
   */
  total: number;
  /**
   * Resource types the search was performed against
   */
  types: string[];
}

export interface CallerIdOwnerDomainEntityRef {
  id?: string;
  name?: string;
  selfUri?: string;
  /**
   * The entity type of the Caller ID's owner
   * Allowed values: User, Group, CallerIdGroup
   */
  type: "User" | "Group" | "CallerIdGroup";
}

export interface Callheader {
  /**
   * parsed SIP headers
   */
  headers?: Record<string, string[]>;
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

export interface Callmessage {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * raw SIP message
   */
  message?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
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

export interface CreateOrganizationLink {
  /**
   * Id for the linking organization.
   */
  targetOrganizationId: string;
  /**
   * Region where target organization is hosted.
   */
  targetRegion: string;
}

export interface Detail {
  entityId?: string;
  entityName?: string;
  errorCode?: string;
  fieldName?: string;
}

/**
 * Disaster Recovery all numbers routing request body
 */
export interface DisasterRecoveryAllRoutingRequest {
  /**
   * Value for login Organization Id
   */
  sourceOrganizationId: string;
  /**
   * Organization Id that will receive the routing
   */
  switchOrganizationId: string;
  /**
   * Region for rerouting
   */
  targetRegion: string;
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

export interface HomerRecord {
  /**
   * metadata associated to the SIP calls
   */
  auth?: string;
  /**
   * metadata associated to the SIP calls
   */
  authUser?: string;
  /**
   * metadata associated to the SIP calls
   */
  callid?: string;
  /**
   * metadata associated to the SIP calls
   */
  callidAleg?: string;
  /**
   * metadata associated to the SIP calls
   */
  contactIp?: string;
  /**
   * metadata associated to the SIP calls
   */
  contactPort?: string;
  /**
   * metadata associated to the SIP calls
   */
  contactUser?: string;
  /**
   * metadata associated to the SIP calls
   */
  contentType?: string;
  /**
   * metadata associated to the SIP calls
   */
  conversationId?: string;
  /**
   * metadata associated to the SIP calls
   */
  correlationId?: string;
  /**
   * metadata associated to the SIP calls
   */
  cseq?: string;
  /**
   * metadata associated to the SIP calls. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  date?: string;
  /**
   * metadata associated to the SIP calls
   */
  dbnode?: string;
  /**
   * metadata associated to the SIP calls
   */
  destinationAlias?: string;
  /**
   * metadata associated to the SIP calls
   */
  destinationIp?: string;
  /**
   * metadata associated to the SIP calls
   */
  destinationPort?: string;
  /**
   * metadata associated to the SIP calls
   */
  diversion?: string;
  /**
   * metadata associated to the SIP calls
   */
  family?: string;
  /**
   * metadata associated to the SIP calls
   */
  fromDomain?: string;
  /**
   * metadata associated to the SIP calls
   */
  fromTag?: string;
  /**
   * metadata associated to the SIP calls
   */
  fromUser?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * metadata associated to the SIP calls
   */
  method?: string;
  /**
   * metadata associated to the SIP calls
   */
  microTs?: string;
  /**
   * metadata associated to the SIP calls
   */
  milliTs?: string;
  /**
   * metadata associated to the SIP calls
   */
  msg?: string;
  name?: string;
  /**
   * metadata associated to the SIP calls
   */
  node?: string;
  /**
   * metadata associated to the SIP calls
   */
  originatorIp?: string;
  /**
   * metadata associated to the SIP calls
   */
  originatorPort?: string;
  /**
   * metadata associated to the SIP calls
   */
  participantId?: string;
  /**
   * metadata associated to the SIP calls
   */
  pidUser?: string;
  /**
   * metadata associated to the SIP calls
   */
  proto?: string;
  /**
   * metadata associated to the SIP calls
   */
  reason?: string;
  /**
   * metadata associated to the SIP calls
   */
  replyReason?: string;
  /**
   * metadata associated to the SIP calls
   */
  rtpStat?: string;
  /**
   * metadata associated to the SIP calls
   */
  ruri?: string;
  /**
   * metadata associated to the SIP calls
   */
  ruriDomain?: string;
  /**
   * metadata associated to the SIP calls
   */
  ruriUser?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * metadata associated to the SIP calls
   */
  sourceAlias?: string;
  /**
   * metadata associated to the SIP calls
   */
  sourceIp?: string;
  /**
   * metadata associated to the SIP calls
   */
  sourcePort?: string;
  /**
   * metadata associated to the SIP calls
   */
  toDomain?: string;
  /**
   * metadata associated to the SIP calls
   */
  toTag?: string;
  /**
   * metadata associated to the SIP calls
   */
  toUser?: string;
  /**
   * metadata associated to the SIP calls
   */
  trans?: string;
  /**
   * metadata associated to the SIP calls
   */
  type?: string;
  /**
   * metadata associated to the SIP calls
   */
  userAgent?: string;
  /**
   * metadata associated to the SIP calls
   */
  via1?: string;
  /**
   * metadata associated to the SIP calls
   */
  via1Branch?: string;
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

export interface MediaRegions {
  /**
   * The list of AWS regions to which Genesys Cloud is deployed with full functionality including media streaming.
   * @readonly
   */
  awsCoreRegions?: string[];
  /**
   * The AWS region your organization is in.
   * @readonly
   */
  awsHomeRegion?: string;
  /**
   * The list of AWS regions that Genesys Cloud uses only for media streaming.
   * @readonly
   */
  awsSatelliteRegions?: string[];
}

export interface MediaSummary {
  contactCenter?: MediaSummaryDetail;
  enterprise?: MediaSummaryDetail;
}

export interface MediaSummaryDetail {
  active?: number;
  acw?: number;
}

export interface NumberRouting {
  /**
   * The orgId where the number is currently routing to
   */
  activeOrganizationId?: string;
  /**
   * Code that indicates which carrier manages the number ie. VERIZON
   */
  carrierCode?: string;
  /**
   * List of linked organizations ids
   */
  linkedOrganizationIds?: string[];
  /**
   * Phone number Id that has a disaster recovery linking
   */
  numberId?: string;
  /**
   * Owner organization of numberId
   */
  ownerOrganizationId?: string;
  /**
   * OrganizationId where the number will be routed to during a change routing event
   */
  pendingOrganizationId?: string;
  /**
   * The current region where the number is located
   */
  region?: string;
  /**
   * The current status of the number routing
   * Allowed values: Normal, Redirected, Pending
   */
  status?: "Normal" | "Redirected" | "Pending";
}

export interface NumberRoutingListing {
  entities?: NumberRouting[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface NumberRoutingRequest {
  /**
   * Number Id to be routed.
   */
  numberId?: string;
  /**
   * Target organization Id where number will be routed to
   */
  organizationId?: string;
  /**
   * Region where target organization is hosted.
   */
  targetRegion?: string;
}

/**
 * Number Routing reset routing request body
 */
export interface NumberRoutingResetOrganizationRequest {
  /**
   * Organization Id where all rerouted numbers will be reset to
   */
  resetOrganizationId: string;
}

export interface OAuthLastTokenIssued {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateIssued?: string;
}

export interface Operation {
  /**
   * Action name
   * Allowed values: CREATE, CHECKIN, CHECKOUT, DEBUG, DELETE, HISTORY, PUBLISH, REVERT, SAVE, STATE_CHANGE, UPDATE, VALIDATE
   */
  actionName?: "CREATE" | "CHECKIN" | "CHECKOUT" | "DEBUG" | "DELETE" | "HISTORY" | "PUBLISH" | "REVERT" | "SAVE" | "STATE_CHANGE" | "UPDATE" | "VALIDATE";
  /**
   * Action status
   * Allowed values: LOCKED, UNLOCKED, STARTED, PENDING_GENERATION, PENDING_BACKEND_NOTIFICATION, SUCCESS, FAILURE
   */
  actionStatus?: "LOCKED" | "UNLOCKED" | "STARTED" | "PENDING_GENERATION" | "PENDING_BACKEND_NOTIFICATION" | "SUCCESS" | "FAILURE";
  client?: DomainEntityRef;
  complete?: boolean;
  errorCode?: string;
  errorDetails?: Detail[];
  errorMessage?: string;
  errorMessageParams?: Record<string, string>;
  id?: string;
  user?: User;
}

export interface OrganizationCallMetrics {
  /**
   * The autoscaling status of the organization's call capacity.
   * Allowed values: Up, Down, None, Unknown
   */
  autoScaleInProgress: "Up" | "Down" | "None" | "Unknown";
  /**
   * The autoscaling trigger percentage of the organization's call capacity.
   */
  autoScalingTriggerPercentage: number;
  /**
   * The current number of concurrent calls in the organization.
   */
  concurrentCallCount: number;
  /**
   * The current number of concurrent call sessions in the organization.
   */
  concurrentCallSessionCount: number;
  /**
   * The current compute intensity of the organization's call capacity.
   * Allowed values: Low, Medium, High, Unknown
   */
  cpuIntensity: "Low" | "Medium" | "High" | "Unknown";
  /**
   * The maximum number of concurrent calls allowed in the organization.
   */
  maxCallCapacity: number;
  /**
   * The maximum number of concurrent call sessions allowed in the organization.
   */
  maxCallSessionCapacity: number;
  /**
   * The current memory intensity of the organization's call capacity.
   * Allowed values: Low, Medium, High, Unknown
   */
  memoryIntensity: "Low" | "Medium" | "High" | "Unknown";
  /**
   * The current usage percentage of the organization's call capacity.
   */
  usage: number;
}

export interface OrganizationLink {
  /**
   * Organization Id for the login organization.
   */
  sourceOrganizationId: string;
  /**
   * Region where context organization is hosted, ie. us-east-1
   */
  sourceRegion: string;
  /**
   * Status of the linking.
   * Allowed values: Approved, Pending, ApprovalPending, Rejected
   */
  status?: "Approved" | "Pending" | "ApprovalPending" | "Rejected";
  /**
   * Organization Id for the linking organization.
   */
  targetOrganizationId: string;
  /**
   * Region where linking organization is hosted, ie. us-east-2
   */
  targetRegion: string;
}

export interface OrganizationLinkApprovalRequest {
  /**
   * Value for approving or rejecting an organization link, true is approved, false is rejected
   */
  approval: boolean;
}

export interface OrganizationLinkResponse {
  /**
   * Organization Id for the login organization.
   */
  sourceOrganizationId?: string;
  /**
   * Region where context organization is hosted, ie. us-east-1
   */
  sourceRegion?: string;
  /**
   * Status of the linking.
   * Allowed values: Approved, Pending, ApprovalPending, Rejected
   */
  status?: "Approved" | "Pending" | "ApprovalPending" | "Rejected";
  /**
   * Name for the linking organization.
   */
  targetName?: string;
  /**
   * Organization Id for the linking organization.
   */
  targetOrganizationId?: string;
  /**
   * Region where linking organization is hosted, ie. us-east-2
   */
  targetRegion?: string;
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

/**
 * The caller ID to show to the remote party. Includes a reference to the owner and its type.
 */
export interface OwnedCallerId {
  /**
   * The custom number to be shown to the remote party
   */
  customNumber: string;
  /**
   * A reference to the owner of this Caller ID
   */
  owner: CallerIdOwnerDomainEntityRef;
}

export interface OwnedCallerIdPagedEntityListing {
  entities?: OwnedCallerId[];
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  total?: number;
}

export interface Prefix {
  /**
   * The action to perform: ADD or DELETE
   * Allowed values: Add, Delete
   */
  action?: "Add" | "Delete";
  /**
   * The ITU-T E.164 country code (numeric, max 4 digits, required)
   */
  countryCode: string;
  /**
   * The DID (Direct Inward Dialing) number (numeric, max 20 digits)
   */
  number?: string;
  /**
   * Prefix type: allow or block
   * Allowed values: Allow, Block
   */
  type?: "Allow" | "Block";
}

export interface PrefixListing {
  entities?: PrefixListingItem[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface PrefixListingItem {
  /**
   * The ITU-T E.164 country code (numeric, max 4 digits)
   */
  countryCode?: string;
  /**
   * The DID (Direct Inward Dialing) number (numeric, max 20 digits)
   */
  number?: string;
  /**
   * Prefix type: allow or block
   * Allowed values: Allow, Block
   */
  type?: "Allow" | "Block";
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

export interface Prompt {
  /**
   * Current prompt operation status
   * @readonly
   */
  currentOperation?: Operation;
  description?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: WritableStarrableDivision;
  /**
   * The prompt identifier
   */
  id?: string;
  /**
   * The prompt name.
   */
  name: string;
  /**
   * List of resources associated with this prompt
   * @readonly
   */
  resources?: PromptAsset[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface PromptAsset {
  /**
   * Audio format info
   * @readonly
   */
  audioFormat?: AudioFormat;
  durationSeconds?: number;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Prompt resource language
   * @readonly
   */
  language?: string;
  /**
   * Whether or not this resource locale is the default for the language
   * @readonly
   */
  languageDefault?: boolean;
  /**
   * URI of the resource audio
   * @readonly
   */
  mediaUri?: string;
  name?: string;
  /**
   * Associated prompt ID
   * @readonly
   */
  promptId?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  tags?: Record<string, string[]>;
  /**
   * Text of the resource
   */
  text?: string;
  /**
   * Text to speech of the resource
   */
  ttsString?: string;
  /**
   * Audio upload status
   * Allowed values: created, uploaded, transcoded, transcodeFailed
   * @readonly
   */
  uploadStatus?: "created" | "uploaded" | "transcoded" | "transcodeFailed";
  /**
   * Deprecated. This was use for uploading the resource audio.
   * @readonly
   */
  uploadUri?: string;
}

export interface RegionResponse {
  /**
   * Name of the valid linking region, ie. us-east-1
   */
  regionName?: string;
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

export interface SIPSearchPublicRequest {
  /**
   * unique identification of the placed call
   */
  callId?: string;
  /**
   * Unique identification of the conversation
   */
  conversationId?: string;
  /**
   * End date of the search. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateEnd: string;
  /**
   * Start date of the search. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateStart: string;
  /**
   * SIP user who placed the call
   */
  fromUser?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * Unique identification of the participant
   */
  participantId?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * SIP user to who the call was placed
   */
  toUser?: string;
}

export interface SearchSort {
  /**
   * The field in the resource that you want to sort the results by
   */
  sortBy?: string;
  /**
   * The sort order for results
   * Allowed values: ASC, DESC, SCORE
   */
  sortOrder?: "ASC" | "DESC" | "SCORE";
}

export interface SelfAgentGreeting {
  /**
   * The ID of the associated user.
   * @readonly
   */
  id?: string;
  /**
   * The agent greeting prompt to use when inbound calls are connected
   */
  inboundPrompt?: Prompt;
  /**
   * The default language to use for the agent greeting inbound prompt
   */
  inboundPromptDefaultLanguage?: string;
  /**
   * The agent greeting prompt to use when outbound calls are connected
   */
  outboundPrompt?: Prompt;
  /**
   * The default language to use for the agent greeting outbound prompt
   */
  outboundPromptDefaultLanguage?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface SignedUrlResponse {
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
   * Url of the downloaded pcap file
   */
  url?: string;
}

export interface SipDownloadResponse {
  /**
   * Document id of pcap file
   */
  documentId?: string;
  /**
   * unique id of the downloaded file
   */
  downloadId?: string;
}

export interface SipSearchResult {
  /**
   * Auth token used for this search request
   */
  auth?: string;
  /**
   * Number of records returned
   */
  count?: number;
  /**
   * Homer search data that is returned
   */
  data?: HomerRecord[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Any messages returned from homer as part of the response
   */
  message?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Session id associated to the search request
   */
  sid?: string;
  /**
   * Status of the search request
   */
  status?: number;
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

export interface TelephonySettings {
  /**
   * Configurable code that should be exempt from caller ID manipulation (e.g. *67 for anonymized calling)
   */
  blockCallerIdAccessCode?: string;
  /**
   * Determines if a persistent connection will be established before routing calls to agents
   */
  persistentConnectionRequired?: boolean;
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

export interface WritableStarrableDivision {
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

/** Options for {@link deleteTelephonyCalleridgroup}. */
export interface deleteTelephonyCalleridgroupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteTelephonyCalleridgroup calls the DELETE /api/v2/telephony/calleridgroups/{callerIdGroupId} endpoint. Deletes a caller id group.
 */
export declare function deleteTelephonyCalleridgroup(
  client: GenesysPKCEClient,
  callerIdGroupId: string,
  options?: deleteTelephonyCalleridgroupOptions
): Promise<void>;

/** Options for {@link deleteTelephonyOrganizationLinkTargetOrganizationId}. */
export interface deleteTelephonyOrganizationLinkTargetOrganizationIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteTelephonyOrganizationLinkTargetOrganizationId calls the DELETE /api/v2/telephony/organization/link/{targetOrganizationId} endpoint. Delete a link
 */
export declare function deleteTelephonyOrganizationLinkTargetOrganizationId(
  client: GenesysPKCEClient,
  targetOrganizationId: string,
  options?: deleteTelephonyOrganizationLinkTargetOrganizationIdOptions
): Promise<void>;

/** Options for {@link getTelephonyAgentGreetings}. */
export interface getTelephonyAgentGreetingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyAgentGreetings calls the GET /api/v2/telephony/agents/{agentId}/greetings endpoint. Get an agent's greetings.
 */
export declare function getTelephonyAgentGreetings(
  client: GenesysPKCEClient,
  agentId: string,
  options?: getTelephonyAgentGreetingsOptions
): Promise<AgentGreeting>;

/** Options for {@link getTelephonyAgentsGreetingsMe}. */
export interface getTelephonyAgentsGreetingsMeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyAgentsGreetingsMe calls the GET /api/v2/telephony/agents/greetings/me endpoint. Get the agent's own greetings.
 */
export declare function getTelephonyAgentsGreetingsMe(
  client: GenesysPKCEClient,
  options?: getTelephonyAgentsGreetingsMeOptions
): Promise<SelfAgentGreeting>;

/** Options for {@link getTelephonyCalleridgroup}. */
export interface getTelephonyCalleridgroupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyCalleridgroup calls the GET /api/v2/telephony/calleridgroups/{callerIdGroupId} endpoint. Gets a caller id group.
 */
export declare function getTelephonyCalleridgroup(
  client: GenesysPKCEClient,
  callerIdGroupId: string,
  options?: getTelephonyCalleridgroupOptions
): Promise<CallerIdGroup>;

/** Options for {@link getTelephonyCalleridgroups}. */
export interface getTelephonyCalleridgroupsOptions {
  /**
   * Page size
   * Default: 100
   */
  pageSize?: number;
  /**
   * Page number
   * Default: 1
   */
  pageNumber?: number;
  /**
   * List of divisionIds on which to filter.
   */
  divisionId?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyCalleridgroups calls the GET /api/v2/telephony/calleridgroups endpoint. Lists caller id groups.
 */
export declare function getTelephonyCalleridgroups(
  client: GenesysPKCEClient,
  options?: getTelephonyCalleridgroupsOptions
): Promise<CallerIdGroupEntityListing>;

/**
 * getTelephonyCalleridgroupsAllPages calls the GET /api/v2/telephony/calleridgroups endpoint for every page and returns all entities. Lists caller id groups.
 */
export declare function getTelephonyCalleridgroupsAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyCalleridgroupsOptions
): Promise<CallerIdGroup[]>;

/** Options for {@link getTelephonyCalleridgroupsEffectiveMe}. */
export interface getTelephonyCalleridgroupsEffectiveMeOptions {
  /**
   * Page size
   * Default: 100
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
 * getTelephonyCalleridgroupsEffectiveMe calls the GET /api/v2/telephony/calleridgroups/effective/me endpoint. Gets current user's effective list of caller ids.
 * 
 * Caller IDs are aggregated from all assigned caller ID groups, DIDs, and extensions, as well as all directory groups the user is a member of that have the 'includeGroupNumberInUserCallerIdLists' property set to true
 */
export declare function getTelephonyCalleridgroupsEffectiveMe(
  client: GenesysPKCEClient,
  options?: getTelephonyCalleridgroupsEffectiveMeOptions
): Promise<OwnedCallerIdPagedEntityListing>;

/**
 * getTelephonyCalleridgroupsEffectiveMeAllPages calls the GET /api/v2/telephony/calleridgroups/effective/me endpoint for every page and returns all entities. Gets current user's effective list of caller ids.
 * 
 * Caller IDs are aggregated from all assigned caller ID groups, DIDs, and extensions, as well as all directory groups the user is a member of that have the 'includeGroupNumberInUserCallerIdLists' property set to true
 */
export declare function getTelephonyCalleridgroupsEffectiveMeAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyCalleridgroupsEffectiveMeOptions
): Promise<OwnedCallerId[]>;

/** Options for {@link getTelephonyCallsMetrics}. */
export interface getTelephonyCallsMetricsOptions {
  /**
   * Flag to indicate metric type to fetch.
   * Allowed values: cloud, premises
   * Default: cloud
   */
  metricType?: "cloud" | "premises";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyCallsMetrics calls the GET /api/v2/telephony/calls/metrics endpoint. Get the concurrent call metrics for a given organization.
 */
export declare function getTelephonyCallsMetrics(
  client: GenesysPKCEClient,
  options?: getTelephonyCallsMetricsOptions
): Promise<OrganizationCallMetrics>;

/** Options for {@link getTelephonyMediaregions}. */
export interface getTelephonyMediaregionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyMediaregions calls the GET /api/v2/telephony/mediaregions endpoint. Retrieve the list of AWS regions media can stream through.
 */
export declare function getTelephonyMediaregions(
  client: GenesysPKCEClient,
  options?: getTelephonyMediaregionsOptions
): Promise<MediaRegions>;

/** Options for {@link getTelephonyNumbersRouting}. */
export interface getTelephonyNumbersRoutingOptions {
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
   * numberId
   */
  numberId?: string;
  /**
   * activeRoutingOrganizationId
   */
  activeRoutingOrganizationId?: string;
  /**
   * ownerOrganizationId
   */
  ownerOrganizationId?: string;
  /**
   * status
   * Allowed values: Normal, Redirected, Pending
   */
  status?: "Normal" | "Redirected" | "Pending";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyNumbersRouting calls the GET /api/v2/telephony/numbers/routing endpoint. Get Number Routings by organizationId
 */
export declare function getTelephonyNumbersRouting(
  client: GenesysPKCEClient,
  options?: getTelephonyNumbersRoutingOptions
): Promise<NumberRoutingListing>;

/** Options for {@link getTelephonyOrganizationLink}. */
export interface getTelephonyOrganizationLinkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyOrganizationLink calls the GET /api/v2/telephony/organization/link endpoint. Get organization links
 */
export declare function getTelephonyOrganizationLink(
  client: GenesysPKCEClient,
  options?: getTelephonyOrganizationLinkOptions
): Promise<OrganizationLinkResponse[]>;

/** Options for {@link getTelephonyOrganizationLinkRegions}. */
export interface getTelephonyOrganizationLinkRegionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyOrganizationLinkRegions calls the GET /api/v2/telephony/organization/link/regions endpoint. Get all the replica regions by primary region
 */
export declare function getTelephonyOrganizationLinkRegions(
  client: GenesysPKCEClient,
  options?: getTelephonyOrganizationLinkRegionsOptions
): Promise<RegionResponse[]>;

/** Options for {@link getTelephonyPrefixes}. */
export interface getTelephonyPrefixesOptions {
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
   * Filter by phone number prefix
   */
  prefix?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyPrefixes calls the GET /api/v2/telephony/prefixes endpoint. Get prefixes
 */
export declare function getTelephonyPrefixes(
  client: GenesysPKCEClient,
  type: "Allow" | "Block",
  options?: getTelephonyPrefixesOptions
): Promise<PrefixListing>;

/** Options for {@link getTelephonyPrefixesSimulateCall}. */
export interface getTelephonyPrefixesSimulateCallOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyPrefixesSimulateCall calls the GET /api/v2/telephony/prefixes/simulate/call endpoint. Simulate call to test fraud prefix functionality
 */
export declare function getTelephonyPrefixesSimulateCall(
  client: GenesysPKCEClient,
  number: string,
  options?: getTelephonyPrefixesSimulateCallOptions
): Promise<CallSimulationResult>;

/** Options for {@link getTelephonySettings}. */
export interface getTelephonySettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonySettings calls the GET /api/v2/telephony/settings endpoint. Get the global telephony configuration.
 */
export declare function getTelephonySettings(
  client: GenesysPKCEClient,
  options?: getTelephonySettingsOptions
): Promise<TelephonySettings>;

/** Options for {@link getTelephonySipmessagesConversation}. */
export interface getTelephonySipmessagesConversationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonySipmessagesConversation calls the GET /api/v2/telephony/sipmessages/conversations/{conversationId} endpoint. Get a SIP message.
 * 
 * Get the raw form of the SIP message
 */
export declare function getTelephonySipmessagesConversation(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getTelephonySipmessagesConversationOptions
): Promise<Callmessage>;

/** Options for {@link getTelephonySipmessagesConversationHeaders}. */
export interface getTelephonySipmessagesConversationHeadersOptions {
  /**
   * comma-separated list of header identifiers to query. e.g. ruri,to,from
   */
  keys?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonySipmessagesConversationHeaders calls the GET /api/v2/telephony/sipmessages/conversations/{conversationId}/headers endpoint. Get SIP headers.
 * 
 * Get parsed SIP headers. Returns specific headers if key query parameters are added.
 */
export declare function getTelephonySipmessagesConversationHeaders(
  client: GenesysPKCEClient,
  conversationId: string,
  options?: getTelephonySipmessagesConversationHeadersOptions
): Promise<Callheader>;

/** Options for {@link getTelephonySiptraces}. */
export interface getTelephonySiptracesOptions {
  /**
   * unique identification of the placed call
   */
  callId?: string;
  /**
   * User to who the call was placed
   */
  toUser?: string;
  /**
   * user who placed the call
   */
  fromUser?: string;
  /**
   * Unique identification of the conversation
   */
  conversationId?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonySiptraces calls the GET /api/v2/telephony/siptraces endpoint. Fetch SIP metadata that matches a given parameter. If exactMatch is passed as a parameter only sip records that have exactly that value will be returned. For example, some records contain conversationId but not all relevant records for that call may contain the conversationId so only a partial view of the call will be reflected
 */
export declare function getTelephonySiptraces(
  client: GenesysPKCEClient,
  dateStart: string,
  dateEnd: string,
  options?: getTelephonySiptracesOptions
): Promise<SipSearchResult>;

/** Options for {@link getTelephonySiptracesDownloadDownloadId}. */
export interface getTelephonySiptracesDownloadDownloadIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonySiptracesDownloadDownloadId calls the GET /api/v2/telephony/siptraces/download/{downloadId} endpoint. Get signed S3 URL for a pcap download
 */
export declare function getTelephonySiptracesDownloadDownloadId(
  client: GenesysPKCEClient,
  downloadId: string,
  options?: getTelephonySiptracesDownloadDownloadIdOptions
): Promise<SignedUrlResponse>;

/** Options for {@link patchTelephonyOrganizationLinkApproveRequestingOrganizationId}. */
export interface patchTelephonyOrganizationLinkApproveRequestingOrganizationIdOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchTelephonyOrganizationLinkApproveRequestingOrganizationId calls the PATCH /api/v2/telephony/organization/link/approve/{requestingOrganizationId} endpoint. Approving a requested link
 */
export declare function patchTelephonyOrganizationLinkApproveRequestingOrganizationId(
  client: GenesysPKCEClient,
  requestingOrganizationId: string,
  body: OrganizationLinkApprovalRequest,
  options?: patchTelephonyOrganizationLinkApproveRequestingOrganizationIdOptions
): Promise<void>;

/** Options for {@link postTelephonyCalleridgroups}. */
export interface postTelephonyCalleridgroupsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyCalleridgroups calls the POST /api/v2/telephony/calleridgroups endpoint. Creates a caller id group.
 */
export declare function postTelephonyCalleridgroups(
  client: GenesysPKCEClient,
  body: CallerIdGroup,
  options?: postTelephonyCalleridgroupsOptions
): Promise<CallerIdGroup>;

/** Options for {@link postTelephonyCalleridgroupsSearch}. */
export interface postTelephonyCalleridgroupsSearchOptions {
  /**
   * List of divisionIds on which to filter.
   */
  divisionId?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyCalleridgroupsSearch calls the POST /api/v2/telephony/calleridgroups/search endpoint. Searches caller id groups.
 */
export declare function postTelephonyCalleridgroupsSearch(
  client: GenesysPKCEClient,
  body: CallerIdGroupSearchRequest,
  options?: postTelephonyCalleridgroupsSearchOptions
): Promise<CallerIdGroupsSearchResponse>;

/** Options for {@link postTelephonyNumbersRouting}. */
export interface postTelephonyNumbersRoutingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyNumbersRouting calls the POST /api/v2/telephony/numbers/routing endpoint. Update the routing of numbers for one or multiple organizations
 */
export declare function postTelephonyNumbersRouting(
  client: GenesysPKCEClient,
  body: NumberRoutingRequest[],
  options?: postTelephonyNumbersRoutingOptions
): Promise<void>;

/** Options for {@link postTelephonyNumbersRoutingAll}. */
export interface postTelephonyNumbersRoutingAllOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyNumbersRoutingAll calls the POST /api/v2/telephony/numbers/routing/all endpoint. Re-route all numbers on an organization
 */
export declare function postTelephonyNumbersRoutingAll(
  client: GenesysPKCEClient,
  body: DisasterRecoveryAllRoutingRequest,
  options?: postTelephonyNumbersRoutingAllOptions
): Promise<void>;

/** Options for {@link postTelephonyNumbersRoutingReset}. */
export interface postTelephonyNumbersRoutingResetOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyNumbersRoutingReset calls the POST /api/v2/telephony/numbers/routing/reset endpoint. Reset routing for organization
 */
export declare function postTelephonyNumbersRoutingReset(
  client: GenesysPKCEClient,
  body: NumberRoutingResetOrganizationRequest,
  options?: postTelephonyNumbersRoutingResetOptions
): Promise<void>;

/** Options for {@link postTelephonyOrganizationLink}. */
export interface postTelephonyOrganizationLinkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyOrganizationLink calls the POST /api/v2/telephony/organization/link endpoint. Create a link with an organization
 */
export declare function postTelephonyOrganizationLink(
  client: GenesysPKCEClient,
  body: CreateOrganizationLink,
  options?: postTelephonyOrganizationLinkOptions
): Promise<OrganizationLink>;

/** Options for {@link postTelephonyPrefixesBulk}. */
export interface postTelephonyPrefixesBulkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyPrefixesBulk calls the POST /api/v2/telephony/prefixes/bulk endpoint. Bulk save prefixes
 */
export declare function postTelephonyPrefixesBulk(
  client: GenesysPKCEClient,
  body: BulkPrefixesRequest,
  options?: postTelephonyPrefixesBulkOptions
): Promise<BulkPrefixesResponse>;

/** Options for {@link postTelephonySiptracesDownload}. */
export interface postTelephonySiptracesDownloadOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonySiptracesDownload calls the POST /api/v2/telephony/siptraces/download endpoint. Request a download of a pcap file to S3
 */
export declare function postTelephonySiptracesDownload(
  client: GenesysPKCEClient,
  body: SIPSearchPublicRequest,
  options?: postTelephonySiptracesDownloadOptions
): Promise<SipDownloadResponse>;

/** Options for {@link putTelephonyAgentGreetings}. */
export interface putTelephonyAgentGreetingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putTelephonyAgentGreetings calls the PUT /api/v2/telephony/agents/{agentId}/greetings endpoint. Updates an agent's greetings.
 */
export declare function putTelephonyAgentGreetings(
  client: GenesysPKCEClient,
  agentId: string,
  body: AgentGreeting,
  options?: putTelephonyAgentGreetingsOptions
): Promise<AgentGreeting>;

/** Options for {@link putTelephonyAgentsGreetingsMe}. */
export interface putTelephonyAgentsGreetingsMeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putTelephonyAgentsGreetingsMe calls the PUT /api/v2/telephony/agents/greetings/me endpoint. Updates the agent's own greetings.
 */
export declare function putTelephonyAgentsGreetingsMe(
  client: GenesysPKCEClient,
  body: SelfAgentGreeting,
  options?: putTelephonyAgentsGreetingsMeOptions
): Promise<SelfAgentGreeting>;

/** Options for {@link putTelephonyCalleridgroup}. */
export interface putTelephonyCalleridgroupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putTelephonyCalleridgroup calls the PUT /api/v2/telephony/calleridgroups/{callerIdGroupId} endpoint. Updates a caller id group.
 */
export declare function putTelephonyCalleridgroup(
  client: GenesysPKCEClient,
  callerIdGroupId: string,
  body: CallerIdGroup,
  options?: putTelephonyCalleridgroupOptions
): Promise<CallerIdGroup>;

/** Options for {@link putTelephonySettings}. */
export interface putTelephonySettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putTelephonySettings calls the PUT /api/v2/telephony/settings endpoint. Update the global telephony configuration.
 */
export declare function putTelephonySettings(
  client: GenesysPKCEClient,
  body: TelephonySettings,
  options?: putTelephonySettingsOptions
): Promise<TelephonySettings>;

