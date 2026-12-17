import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AuditQueryResponse {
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

/**
 * Represents a cloned user in a trustor organization.
 */
export interface ClonedUser {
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
   * The ID of the trustor organization this clone exists in.
   * @readonly
   */
  trustor?: DomainEntityRef;
}

export interface ClonedUserEntityListing {
  entities?: ClonedUser[];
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

export interface Facet {
  /**
   * The name of the field on which to facet.
   */
  name: string;
  /**
   * The type of the facet, DATE or STRING.
   */
  type: string;
}

export interface Filter {
  /**
   * The name of the field by which to filter.
   */
  name: string;
  /**
   * The operation that the filter performs.
   */
  operator: string;
  /**
   * The type of the filter, DATE or STRING.
   */
  type: string;
  /**
   * The values to make the filter comparison against.
   */
  values: string[];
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

export interface MediaSummary {
  contactCenter?: MediaSummaryDetail;
  enterprise?: MediaSummaryDetail;
}

export interface MediaSummaryDetail {
  active?: number;
  acw?: number;
}

export interface OAuthLastTokenIssued {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateIssued?: string;
}

export interface OrgUser {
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
  organization?: Organization;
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

export interface Organization {
  /**
   * The default country code for this organization. Example: 'US'
   */
  defaultCountryCode?: string;
  /**
   * The default language for this organization. Example: 'en'
   */
  defaultLanguage?: string;
  defaultSiteId?: string;
  domain?: string;
  /**
   * The state of features available for the organization.
   * @readonly
   */
  features?: Record<string, boolean>;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * Organizations Originating Platform.
   * Allowed values: GenesysCloud, PureCloud, PureEngage, PureEngageCloud, PureConnect, PureConnectCloud, Unknown
   * @readonly
   */
  productPlatform?: "GenesysCloud" | "PureCloud" | "PureEngage" | "PureEngageCloud" | "PureConnect" | "PureConnectCloud" | "Unknown";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The current state. Examples are active, inactive, deleted.
   * Allowed values: active, inactive, deleted
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * Email address where support tickets are sent to.
   */
  supportURI?: string;
  /**
   * The short name for the organization. This field is globally unique and cannot be changed.
   * @readonly
   */
  thirdPartyOrgName?: string;
  thirdPartyURI?: string;
  /**
   * The current version of the organization.
   */
  version: number;
  voicemailEnabled?: boolean;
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

export interface RoleDivisionGrants {
  /**
   * A list containing pairs of role and division IDs
   */
  grants: RoleDivisionPair[];
}

export interface RoleDivisionPair {
  /**
   * The ID of the division
   */
  divisionId: string;
  /**
   * The ID of the role
   */
  roleId: string;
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

export interface TrustCreate {
  /**
   * The expiration date of the trust. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateExpired?: string;
  /**
   * If disabled no trustee user will have access, even if they were previously added.
   */
  enabled: boolean;
  /**
   * The list of groups and their roles to which access will be granted. The groups are from the trustee and the roles are from the trustor. If no groups are specified, at least one user is required.
   */
  groups?: TrustMemberCreate[];
  /**
   * The pairing Id created by the trustee. This is required to prove that the trustee agrees to the relationship.  Not required when creating a default pairing with Customer Care.
   */
  pairingId?: string;
  /**
   * The list of users and their roles to which access will be granted. The users are from the trustee and the roles are from the trustor. If no users are specified, at least one group is required.
   */
  users?: TrustMemberCreate[];
}

export interface TrustEntityListing {
  entities?: Trustee[];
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

export interface TrustGroup {
  addresses?: GroupContact[];
  /**
   * Allow calls to be placed to this group.
   */
  callsEnabled?: boolean;
  /**
   * The user that added trusted group.
   * @readonly
   */
  createdBy?: OrgUser;
  /**
   * The date on which the trusted group was added. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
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

export interface TrustGroupEntityListing {
  entities?: TrustGroup[];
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

export interface TrustMemberCreate {
  /**
   * Trustee User or Group Id
   */
  id: string;
  /**
   * The list of trustor organization roles granting this user or group access paired with the divisions for those roles.
   */
  roleDivisions?: RoleDivisionGrants;
  /**
   * The list of roles to be granted to this user or group. Roles will be granted in all divisions.
   */
  roleIds?: string[];
}

export interface TrustRequest {
  /**
   * User who created this request.
   * @readonly
   */
  createdBy?: OrgUser;
  /**
   * Date request was created. There is a 48 hour expiration on all requests. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The list of trustee groups that are requesting access.
   * @readonly
   */
  groups?: TrustGroup[];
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
   * Trustee organization who generated this request.
   * @readonly
   */
  trustee: Organization;
  /**
   * The list of trustee users that are requesting access.
   * @readonly
   */
  users?: OrgUser[];
}

export interface TrustRequestCreate {
  /**
   * The list of trustee groups that are requesting access. If no groups are specified, at least one user is required.
   */
  groupIds?: string[];
  /**
   * The list of trustee users that are requesting access. If no users are specified, at least one group is required.
   */
  userIds?: string[];
}

export interface TrustUpdate {
  /**
   * The expiration date of the trust. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateExpired?: string;
  /**
   * If disabled no trustee user will have access, even if they were previously added.
   */
  enabled: boolean;
}

export interface TrustUser {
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
  trustUserDetails?: TrustUserDetails;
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

export interface TrustUserDetails {
  /**
   * User that added trusted user.
   * @readonly
   */
  createdBy?: OrgUser;
  /**
   * Date Trust User was added. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
}

export interface TrustUserEntityListing {
  entities?: TrustUser[];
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

export interface Trustee {
  /**
   * User that created trust.
   * @readonly
   */
  createdBy?: OrgUser;
  /**
   * Date Trust was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * The expiration date of the trust. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateExpired?: string;
  /**
   * If disabled no trustee user will have access, even if they were previously added.
   */
  enabled: boolean;
  /**
   * Denotes if trustee uses full access role by default.
   */
  hasFullAccess?: boolean;
  /**
   * Organization Id for this trust.
   * @readonly
   */
  id?: string;
  /**
   * Denotes if trustee is given Trusted User access by default.
   */
  isTrustedUser?: boolean;
  /**
   * Organization associated with this trust.
   * @readonly
   */
  organization?: Organization;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Denotes if trustee uses admin role by default.
   */
  usesDefaultRole?: boolean;
}

export interface TrusteeAuditQueryRequest {
  /**
   * Ending date/time for the audit search. ISO-8601 formatted date-time, UTC.
   */
  endDate?: string;
  /**
   * Facet information to be returned with the query results.
   */
  facets?: Facet[];
  /**
   * Additional custom filters to be applied to the query.
   */
  filters?: Filter[];
  /**
   * Word or phrase to look for in audit bodies.
   */
  queryPhrase?: string;
  /**
   * Starting date/time for the audit search. ISO-8601 formatted date-time, UTC.
   */
  startDate?: string;
  /**
   * Limit returned audits to these trustee organizationIds.
   */
  trusteeOrganizationIds: string[];
  /**
   * Limit returned audits to these trustee userIds.
   */
  trusteeUserIds: string[];
}

export interface TrusteeAuthorization {
  /**
   * Permissions that the trustee user has in the trustor organization
   * @readonly
   */
  permissions?: string[];
}

export interface TrusteeReferenceList {
  entities?: AddressableEntityRef[];
}

export interface Trustor {
  /**
   * Authorization for the trustee user has in this trustor organization
   * @readonly
   */
  authorization?: TrusteeAuthorization;
  /**
   * User that created trust.
   * @readonly
   */
  createdBy?: OrgUser;
  /**
   * Date Trust was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * If disabled no trustee user will have access, even if they were previously added.
   */
  enabled: boolean;
  /**
   * Organization Id for this trust.
   * @readonly
   */
  id?: string;
  /**
   * Organization associated with this trust.
   * @readonly
   */
  organization?: Organization;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface TrustorAuditQueryRequest {
  /**
   * Ending date/time for the audit search. ISO-8601 formatted date-time, UTC.
   */
  endDate?: string;
  /**
   * Facet information to be returned with the query results.
   */
  facets?: Facet[];
  /**
   * Additional custom filters to be applied to the query.
   */
  filters?: Filter[];
  /**
   * Word or phrase to look for in audit bodies.
   */
  queryPhrase?: string;
  /**
   * Starting date/time for the audit search. ISO-8601 formatted date-time, UTC.
   */
  startDate?: string;
  /**
   * Limit returned audits to these trustee userIds.
   */
  trusteeUserIds: string[];
  /**
   * Limit returned audits to this trustor organizationId.
   */
  trustorOrganizationId: string;
}

export interface TrustorEntityListing {
  entities?: Trustor[];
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

/** Options for {@link deleteOrgauthorizationTrustee}. */
export interface deleteOrgauthorizationTrusteeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOrgauthorizationTrustee calls the DELETE /api/v2/orgauthorization/trustees/{trusteeOrgId} endpoint. Delete Org Trust
 */
export declare function deleteOrgauthorizationTrustee(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  options?: deleteOrgauthorizationTrusteeOptions
): Promise<void>;

/** Options for {@link deleteOrgauthorizationTrusteeCloneduser}. */
export interface deleteOrgauthorizationTrusteeCloneduserOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOrgauthorizationTrusteeCloneduser calls the DELETE /api/v2/orgauthorization/trustees/{trusteeOrgId}/clonedusers/{trusteeUserId} endpoint. Deletes cloned user
 */
export declare function deleteOrgauthorizationTrusteeCloneduser(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  trusteeUserId: string,
  options?: deleteOrgauthorizationTrusteeCloneduserOptions
): Promise<void>;

/** Options for {@link deleteOrgauthorizationTrusteeGroup}. */
export interface deleteOrgauthorizationTrusteeGroupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOrgauthorizationTrusteeGroup calls the DELETE /api/v2/orgauthorization/trustees/{trusteeOrgId}/groups/{trusteeGroupId} endpoint. Delete Trustee Group
 */
export declare function deleteOrgauthorizationTrusteeGroup(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  trusteeGroupId: string,
  options?: deleteOrgauthorizationTrusteeGroupOptions
): Promise<void>;

/** Options for {@link deleteOrgauthorizationTrusteeGroupRoles}. */
export interface deleteOrgauthorizationTrusteeGroupRolesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOrgauthorizationTrusteeGroupRoles calls the DELETE /api/v2/orgauthorization/trustees/{trusteeOrgId}/groups/{trusteeGroupId}/roles endpoint. Delete Trustee Group Roles
 */
export declare function deleteOrgauthorizationTrusteeGroupRoles(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  trusteeGroupId: string,
  options?: deleteOrgauthorizationTrusteeGroupRolesOptions
): Promise<void>;

/** Options for {@link deleteOrgauthorizationTrusteeUser}. */
export interface deleteOrgauthorizationTrusteeUserOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOrgauthorizationTrusteeUser calls the DELETE /api/v2/orgauthorization/trustees/{trusteeOrgId}/users/{trusteeUserId} endpoint. Delete Trustee User
 */
export declare function deleteOrgauthorizationTrusteeUser(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  trusteeUserId: string,
  options?: deleteOrgauthorizationTrusteeUserOptions
): Promise<void>;

/** Options for {@link deleteOrgauthorizationTrusteeUserRoles}. */
export interface deleteOrgauthorizationTrusteeUserRolesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOrgauthorizationTrusteeUserRoles calls the DELETE /api/v2/orgauthorization/trustees/{trusteeOrgId}/users/{trusteeUserId}/roles endpoint. Delete Trustee User Roles
 */
export declare function deleteOrgauthorizationTrusteeUserRoles(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  trusteeUserId: string,
  options?: deleteOrgauthorizationTrusteeUserRolesOptions
): Promise<void>;

/** Options for {@link deleteOrgauthorizationTrustor}. */
export interface deleteOrgauthorizationTrustorOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOrgauthorizationTrustor calls the DELETE /api/v2/orgauthorization/trustors/{trustorOrgId} endpoint. Delete Org Trust
 */
export declare function deleteOrgauthorizationTrustor(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  options?: deleteOrgauthorizationTrustorOptions
): Promise<void>;

/** Options for {@link deleteOrgauthorizationTrustorCloneduser}. */
export interface deleteOrgauthorizationTrustorCloneduserOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOrgauthorizationTrustorCloneduser calls the DELETE /api/v2/orgauthorization/trustors/{trustorOrgId}/clonedusers/{trusteeUserId} endpoint. Delete Cloned User
 */
export declare function deleteOrgauthorizationTrustorCloneduser(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  trusteeUserId: string,
  options?: deleteOrgauthorizationTrustorCloneduserOptions
): Promise<void>;

/** Options for {@link deleteOrgauthorizationTrustorGroup}. */
export interface deleteOrgauthorizationTrustorGroupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOrgauthorizationTrustorGroup calls the DELETE /api/v2/orgauthorization/trustors/{trustorOrgId}/groups/{trustorGroupId} endpoint. Delete Trustee Group
 */
export declare function deleteOrgauthorizationTrustorGroup(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  trustorGroupId: string,
  options?: deleteOrgauthorizationTrustorGroupOptions
): Promise<void>;

/** Options for {@link deleteOrgauthorizationTrustorUser}. */
export interface deleteOrgauthorizationTrustorUserOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteOrgauthorizationTrustorUser calls the DELETE /api/v2/orgauthorization/trustors/{trustorOrgId}/users/{trusteeUserId} endpoint. Delete Trustee User
 */
export declare function deleteOrgauthorizationTrustorUser(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  trusteeUserId: string,
  options?: deleteOrgauthorizationTrustorUserOptions
): Promise<void>;

/** Options for {@link getOrgauthorizationPairing}. */
export interface getOrgauthorizationPairingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOrgauthorizationPairing calls the GET /api/v2/orgauthorization/pairings/{pairingId} endpoint. Get Pairing Info
 */
export declare function getOrgauthorizationPairing(
  client: GenesysPKCEClient,
  pairingId: string,
  options?: getOrgauthorizationPairingOptions
): Promise<TrustRequest>;

/** Options for {@link getOrgauthorizationTrustee}. */
export interface getOrgauthorizationTrusteeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOrgauthorizationTrustee calls the GET /api/v2/orgauthorization/trustees/{trusteeOrgId} endpoint. Get Org Trust
 */
export declare function getOrgauthorizationTrustee(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  options?: getOrgauthorizationTrusteeOptions
): Promise<Trustee>;

/** Options for {@link getOrgauthorizationTrusteeClonedusers}. */
export interface getOrgauthorizationTrusteeClonedusersOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOrgauthorizationTrusteeClonedusers calls the GET /api/v2/orgauthorization/trustees/{trusteeOrgId}/clonedusers endpoint. The list of cloned users from the trustee organization (i.e. users with a native user record).
 * 
 * There can be no more than 5 cloned users per organization, so results are represented as simple list and not paged
 */
export declare function getOrgauthorizationTrusteeClonedusers(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  options?: getOrgauthorizationTrusteeClonedusersOptions
): Promise<ClonedUserEntityListing>;

/** Options for {@link getOrgauthorizationTrusteeGroup}. */
export interface getOrgauthorizationTrusteeGroupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOrgauthorizationTrusteeGroup calls the GET /api/v2/orgauthorization/trustees/{trusteeOrgId}/groups/{trusteeGroupId} endpoint. Get Trustee Group
 */
export declare function getOrgauthorizationTrusteeGroup(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  trusteeGroupId: string,
  options?: getOrgauthorizationTrusteeGroupOptions
): Promise<TrustGroup>;

/** Options for {@link getOrgauthorizationTrusteeGroupRoles}. */
export interface getOrgauthorizationTrusteeGroupRolesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOrgauthorizationTrusteeGroupRoles calls the GET /api/v2/orgauthorization/trustees/{trusteeOrgId}/groups/{trusteeGroupId}/roles endpoint. Get Trustee Group Roles
 */
export declare function getOrgauthorizationTrusteeGroupRoles(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  trusteeGroupId: string,
  options?: getOrgauthorizationTrusteeGroupRolesOptions
): Promise<UserAuthorization>;

/** Options for {@link getOrgauthorizationTrusteeGroups}. */
export interface getOrgauthorizationTrusteeGroupsOptions {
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
 * getOrgauthorizationTrusteeGroups calls the GET /api/v2/orgauthorization/trustees/{trusteeOrgId}/groups endpoint. The list of trustee groups for this organization (i.e. groups granted access to this organization).
 */
export declare function getOrgauthorizationTrusteeGroups(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  options?: getOrgauthorizationTrusteeGroupsOptions
): Promise<TrustGroupEntityListing>;

/**
 * getOrgauthorizationTrusteeGroupsAllPages calls the GET /api/v2/orgauthorization/trustees/{trusteeOrgId}/groups endpoint for every page and returns all entities. The list of trustee groups for this organization (i.e. groups granted access to this organization).
 */
export declare function getOrgauthorizationTrusteeGroupsAllPages(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  options?: getOrgauthorizationTrusteeGroupsOptions
): Promise<TrustGroup[]>;

/** Options for {@link getOrgauthorizationTrusteeUser}. */
export interface getOrgauthorizationTrusteeUserOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOrgauthorizationTrusteeUser calls the GET /api/v2/orgauthorization/trustees/{trusteeOrgId}/users/{trusteeUserId} endpoint. Get Trustee User
 */
export declare function getOrgauthorizationTrusteeUser(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  trusteeUserId: string,
  options?: getOrgauthorizationTrusteeUserOptions
): Promise<TrustUser>;

/** Options for {@link getOrgauthorizationTrusteeUserRoles}. */
export interface getOrgauthorizationTrusteeUserRolesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOrgauthorizationTrusteeUserRoles calls the GET /api/v2/orgauthorization/trustees/{trusteeOrgId}/users/{trusteeUserId}/roles endpoint. Get Trustee User Roles
 */
export declare function getOrgauthorizationTrusteeUserRoles(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  trusteeUserId: string,
  options?: getOrgauthorizationTrusteeUserRolesOptions
): Promise<UserAuthorization>;

/** Options for {@link getOrgauthorizationTrusteeUsers}. */
export interface getOrgauthorizationTrusteeUsersOptions {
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
 * getOrgauthorizationTrusteeUsers calls the GET /api/v2/orgauthorization/trustees/{trusteeOrgId}/users endpoint. The list of trustee users for this organization (i.e. users granted access to this organization).
 */
export declare function getOrgauthorizationTrusteeUsers(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  options?: getOrgauthorizationTrusteeUsersOptions
): Promise<TrustUserEntityListing>;

/**
 * getOrgauthorizationTrusteeUsersAllPages calls the GET /api/v2/orgauthorization/trustees/{trusteeOrgId}/users endpoint for every page and returns all entities. The list of trustee users for this organization (i.e. users granted access to this organization).
 */
export declare function getOrgauthorizationTrusteeUsersAllPages(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  options?: getOrgauthorizationTrusteeUsersOptions
): Promise<TrustUser[]>;

/** Options for {@link getOrgauthorizationTrustees}. */
export interface getOrgauthorizationTrusteesOptions {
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
 * getOrgauthorizationTrustees calls the GET /api/v2/orgauthorization/trustees endpoint. The list of trustees for this organization (i.e. organizations granted access to this organization).
 */
export declare function getOrgauthorizationTrustees(
  client: GenesysPKCEClient,
  options?: getOrgauthorizationTrusteesOptions
): Promise<TrustEntityListing>;

/**
 * getOrgauthorizationTrusteesAllPages calls the GET /api/v2/orgauthorization/trustees endpoint for every page and returns all entities. The list of trustees for this organization (i.e. organizations granted access to this organization).
 */
export declare function getOrgauthorizationTrusteesAllPages(
  client: GenesysPKCEClient,
  options?: getOrgauthorizationTrusteesOptions
): Promise<Trustee[]>;

/** Options for {@link getOrgauthorizationTrusteesCare}. */
export interface getOrgauthorizationTrusteesCareOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOrgauthorizationTrusteesCare calls the GET /api/v2/orgauthorization/trustees/care endpoint. Get Customer Care organization ids.
 */
export declare function getOrgauthorizationTrusteesCare(
  client: GenesysPKCEClient,
  options?: getOrgauthorizationTrusteesCareOptions
): Promise<TrusteeReferenceList>;

/** Options for {@link getOrgauthorizationTrusteesDefault}. */
export interface getOrgauthorizationTrusteesDefaultOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOrgauthorizationTrusteesDefault calls the GET /api/v2/orgauthorization/trustees/default endpoint. Get organization authorization trust with Customer Care, if one exists.
 */
export declare function getOrgauthorizationTrusteesDefault(
  client: GenesysPKCEClient,
  options?: getOrgauthorizationTrusteesDefaultOptions
): Promise<Trustee>;

/** Options for {@link getOrgauthorizationTrustor}. */
export interface getOrgauthorizationTrustorOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOrgauthorizationTrustor calls the GET /api/v2/orgauthorization/trustors/{trustorOrgId} endpoint. Get Org Trust
 */
export declare function getOrgauthorizationTrustor(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  options?: getOrgauthorizationTrustorOptions
): Promise<Trustor>;

/** Options for {@link getOrgauthorizationTrustorCloneduser}. */
export interface getOrgauthorizationTrustorCloneduserOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOrgauthorizationTrustorCloneduser calls the GET /api/v2/orgauthorization/trustors/{trustorOrgId}/clonedusers/{trusteeUserId} endpoint. Get Cloned User
 */
export declare function getOrgauthorizationTrustorCloneduser(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  trusteeUserId: string,
  options?: getOrgauthorizationTrustorCloneduserOptions
): Promise<ClonedUser>;

/** Options for {@link getOrgauthorizationTrustorClonedusers}. */
export interface getOrgauthorizationTrustorClonedusersOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOrgauthorizationTrustorClonedusers calls the GET /api/v2/orgauthorization/trustors/{trustorOrgId}/clonedusers endpoint. The list of cloned users in the trustor organization (i.e. users with a native user record).
 */
export declare function getOrgauthorizationTrustorClonedusers(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  options?: getOrgauthorizationTrustorClonedusersOptions
): Promise<ClonedUserEntityListing>;

/** Options for {@link getOrgauthorizationTrustorGroup}. */
export interface getOrgauthorizationTrustorGroupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOrgauthorizationTrustorGroup calls the GET /api/v2/orgauthorization/trustors/{trustorOrgId}/groups/{trustorGroupId} endpoint. Get Trustee Group
 */
export declare function getOrgauthorizationTrustorGroup(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  trustorGroupId: string,
  options?: getOrgauthorizationTrustorGroupOptions
): Promise<TrustGroup>;

/** Options for {@link getOrgauthorizationTrustorGroups}. */
export interface getOrgauthorizationTrustorGroupsOptions {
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
 * getOrgauthorizationTrustorGroups calls the GET /api/v2/orgauthorization/trustors/{trustorOrgId}/groups endpoint. The list of groups in the trustor organization (i.e. groups granted access).
 */
export declare function getOrgauthorizationTrustorGroups(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  options?: getOrgauthorizationTrustorGroupsOptions
): Promise<TrustGroupEntityListing>;

/**
 * getOrgauthorizationTrustorGroupsAllPages calls the GET /api/v2/orgauthorization/trustors/{trustorOrgId}/groups endpoint for every page and returns all entities. The list of groups in the trustor organization (i.e. groups granted access).
 */
export declare function getOrgauthorizationTrustorGroupsAllPages(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  options?: getOrgauthorizationTrustorGroupsOptions
): Promise<TrustGroup[]>;

/** Options for {@link getOrgauthorizationTrustorUser}. */
export interface getOrgauthorizationTrustorUserOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOrgauthorizationTrustorUser calls the GET /api/v2/orgauthorization/trustors/{trustorOrgId}/users/{trusteeUserId} endpoint. Get Trustee User
 */
export declare function getOrgauthorizationTrustorUser(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  trusteeUserId: string,
  options?: getOrgauthorizationTrustorUserOptions
): Promise<TrustUser>;

/** Options for {@link getOrgauthorizationTrustorUsers}. */
export interface getOrgauthorizationTrustorUsersOptions {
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
 * getOrgauthorizationTrustorUsers calls the GET /api/v2/orgauthorization/trustors/{trustorOrgId}/users endpoint. The list of users in the trustor organization (i.e. users granted access).
 */
export declare function getOrgauthorizationTrustorUsers(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  options?: getOrgauthorizationTrustorUsersOptions
): Promise<TrustUserEntityListing>;

/**
 * getOrgauthorizationTrustorUsersAllPages calls the GET /api/v2/orgauthorization/trustors/{trustorOrgId}/users endpoint for every page and returns all entities. The list of users in the trustor organization (i.e. users granted access).
 */
export declare function getOrgauthorizationTrustorUsersAllPages(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  options?: getOrgauthorizationTrustorUsersOptions
): Promise<TrustUser[]>;

/** Options for {@link getOrgauthorizationTrustors}. */
export interface getOrgauthorizationTrustorsOptions {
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
 * getOrgauthorizationTrustors calls the GET /api/v2/orgauthorization/trustors endpoint. The list of organizations that have authorized/trusted your organization.
 */
export declare function getOrgauthorizationTrustors(
  client: GenesysPKCEClient,
  options?: getOrgauthorizationTrustorsOptions
): Promise<TrustorEntityListing>;

/**
 * getOrgauthorizationTrustorsAllPages calls the GET /api/v2/orgauthorization/trustors endpoint for every page and returns all entities. The list of organizations that have authorized/trusted your organization.
 */
export declare function getOrgauthorizationTrustorsAllPages(
  client: GenesysPKCEClient,
  options?: getOrgauthorizationTrustorsOptions
): Promise<Trustor[]>;

/** Options for {@link postOrgauthorizationPairings}. */
export interface postOrgauthorizationPairingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOrgauthorizationPairings calls the POST /api/v2/orgauthorization/pairings endpoint. A pairing id is created by the trustee and given to the trustor to create a trust.
 */
export declare function postOrgauthorizationPairings(
  client: GenesysPKCEClient,
  body: TrustRequestCreate,
  options?: postOrgauthorizationPairingsOptions
): Promise<TrustRequest>;

/** Options for {@link postOrgauthorizationTrusteeGroups}. */
export interface postOrgauthorizationTrusteeGroupsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOrgauthorizationTrusteeGroups calls the POST /api/v2/orgauthorization/trustees/{trusteeOrgId}/groups endpoint. Add a group to the trust.
 */
export declare function postOrgauthorizationTrusteeGroups(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  body: TrustMemberCreate,
  options?: postOrgauthorizationTrusteeGroupsOptions
): Promise<TrustGroup>;

/** Options for {@link postOrgauthorizationTrusteeUsers}. */
export interface postOrgauthorizationTrusteeUsersOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOrgauthorizationTrusteeUsers calls the POST /api/v2/orgauthorization/trustees/{trusteeOrgId}/users endpoint. Add a user to the trust.
 */
export declare function postOrgauthorizationTrusteeUsers(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  body: TrustMemberCreate,
  options?: postOrgauthorizationTrusteeUsersOptions
): Promise<TrustUser>;

/** Options for {@link postOrgauthorizationTrustees}. */
export interface postOrgauthorizationTrusteesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOrgauthorizationTrustees calls the POST /api/v2/orgauthorization/trustees endpoint. Create a new organization authorization trust. This is required to grant other organizations access to your organization.
 */
export declare function postOrgauthorizationTrustees(
  client: GenesysPKCEClient,
  body: TrustCreate,
  options?: postOrgauthorizationTrusteesOptions
): Promise<Trustee>;

/** Options for {@link postOrgauthorizationTrusteesAudits}. */
export interface postOrgauthorizationTrusteesAuditsOptions {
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
   * Sort by
   * Default: timestamp
   */
  sortBy?: string;
  /**
   * Sort order
   * Default: descending
   */
  sortOrder?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOrgauthorizationTrusteesAudits calls the POST /api/v2/orgauthorization/trustees/audits endpoint. Get Org Trustee Audits
 */
export declare function postOrgauthorizationTrusteesAudits(
  client: GenesysPKCEClient,
  body: TrusteeAuditQueryRequest,
  options?: postOrgauthorizationTrusteesAuditsOptions
): Promise<AuditQueryResponse>;

/** Options for {@link postOrgauthorizationTrusteesCare}. */
export interface postOrgauthorizationTrusteesCareOptions {
  /**
   * Assign Admin role to default pairing with Customer Care
   */
  assignDefaultRole?: boolean;
  /**
   * Automatically expire pairing after 30 days
   */
  autoExpire?: boolean;
  /**
   * Grant Customer Care full access to the organization
   */
  assignFullAccess?: boolean;
  /**
   * Make Customer Care a Trusted User
   */
  allowTrustedUserAccess?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOrgauthorizationTrusteesCare calls the POST /api/v2/orgauthorization/trustees/care endpoint. Create a new organization authorization trust with Customer Care. This is required to grant your regional Customer Care organization access to your organization.
 */
export declare function postOrgauthorizationTrusteesCare(
  client: GenesysPKCEClient,
  options?: postOrgauthorizationTrusteesCareOptions
): Promise<TrustEntityListing>;

/** Options for {@link postOrgauthorizationTrusteesDefault}. */
export interface postOrgauthorizationTrusteesDefaultOptions {
  /**
   * Assign Admin role to default pairing with Customer Care
   */
  assignDefaultRole?: boolean;
  /**
   * Automatically expire pairing after 30 days
   */
  autoExpire?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOrgauthorizationTrusteesDefault calls the POST /api/v2/orgauthorization/trustees/default endpoint. Create a new organization authorization trust with Customer Care. This is required to grant your regional Customer Care organization access to your organization.
 */
export declare function postOrgauthorizationTrusteesDefault(
  client: GenesysPKCEClient,
  options?: postOrgauthorizationTrusteesDefaultOptions
): Promise<Trustee>;

/** Options for {@link postOrgauthorizationTrustorAudits}. */
export interface postOrgauthorizationTrustorAuditsOptions {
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
   * Sort by
   * Default: timestamp
   */
  sortBy?: string;
  /**
   * Sort order
   * Default: descending
   */
  sortOrder?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postOrgauthorizationTrustorAudits calls the POST /api/v2/orgauthorization/trustor/audits endpoint. Get Org Trustor Audits
 */
export declare function postOrgauthorizationTrustorAudits(
  client: GenesysPKCEClient,
  body: TrustorAuditQueryRequest,
  options?: postOrgauthorizationTrustorAuditsOptions
): Promise<AuditQueryResponse>;

/** Options for {@link putOrgauthorizationTrustee}. */
export interface putOrgauthorizationTrusteeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOrgauthorizationTrustee calls the PUT /api/v2/orgauthorization/trustees/{trusteeOrgId} endpoint. Update Org Trust
 */
export declare function putOrgauthorizationTrustee(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  body: TrustUpdate,
  options?: putOrgauthorizationTrusteeOptions
): Promise<Trustee>;

/** Options for {@link putOrgauthorizationTrusteeGroupRoledivisions}. */
export interface putOrgauthorizationTrusteeGroupRoledivisionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOrgauthorizationTrusteeGroupRoledivisions calls the PUT /api/v2/orgauthorization/trustees/{trusteeOrgId}/groups/{trusteeGroupId}/roledivisions endpoint. Update Trustee Group Roles
 */
export declare function putOrgauthorizationTrusteeGroupRoledivisions(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  trusteeGroupId: string,
  body: RoleDivisionGrants,
  options?: putOrgauthorizationTrusteeGroupRoledivisionsOptions
): Promise<UserAuthorization>;

/** Options for {@link putOrgauthorizationTrusteeGroupRoles}. */
export interface putOrgauthorizationTrusteeGroupRolesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOrgauthorizationTrusteeGroupRoles calls the PUT /api/v2/orgauthorization/trustees/{trusteeOrgId}/groups/{trusteeGroupId}/roles endpoint. Update Trustee Group Roles
 */
export declare function putOrgauthorizationTrusteeGroupRoles(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  trusteeGroupId: string,
  body: string[],
  options?: putOrgauthorizationTrusteeGroupRolesOptions
): Promise<UserAuthorization>;

/** Options for {@link putOrgauthorizationTrusteeUserRoledivisions}. */
export interface putOrgauthorizationTrusteeUserRoledivisionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOrgauthorizationTrusteeUserRoledivisions calls the PUT /api/v2/orgauthorization/trustees/{trusteeOrgId}/users/{trusteeUserId}/roledivisions endpoint. Update Trustee User Roles
 */
export declare function putOrgauthorizationTrusteeUserRoledivisions(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  trusteeUserId: string,
  body: RoleDivisionGrants,
  options?: putOrgauthorizationTrusteeUserRoledivisionsOptions
): Promise<UserAuthorization>;

/** Options for {@link putOrgauthorizationTrusteeUserRoles}. */
export interface putOrgauthorizationTrusteeUserRolesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOrgauthorizationTrusteeUserRoles calls the PUT /api/v2/orgauthorization/trustees/{trusteeOrgId}/users/{trusteeUserId}/roles endpoint. Update Trustee User Roles
 */
export declare function putOrgauthorizationTrusteeUserRoles(
  client: GenesysPKCEClient,
  trusteeOrgId: string,
  trusteeUserId: string,
  body: string[],
  options?: putOrgauthorizationTrusteeUserRolesOptions
): Promise<UserAuthorization>;

/** Options for {@link putOrgauthorizationTrustorCloneduser}. */
export interface putOrgauthorizationTrustorCloneduserOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOrgauthorizationTrustorCloneduser calls the PUT /api/v2/orgauthorization/trustors/{trustorOrgId}/clonedusers/{trusteeUserId} endpoint. Creates a clone of the trustee user in the trustor org.
 */
export declare function putOrgauthorizationTrustorCloneduser(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  trusteeUserId: string,
  options?: putOrgauthorizationTrustorCloneduserOptions
): Promise<ClonedUser>;

/** Options for {@link putOrgauthorizationTrustorGroup}. */
export interface putOrgauthorizationTrustorGroupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOrgauthorizationTrustorGroup calls the PUT /api/v2/orgauthorization/trustors/{trustorOrgId}/groups/{trustorGroupId} endpoint. Add a Trustee Group to the trust.
 */
export declare function putOrgauthorizationTrustorGroup(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  trustorGroupId: string,
  options?: putOrgauthorizationTrustorGroupOptions
): Promise<TrustGroup>;

/** Options for {@link putOrgauthorizationTrustorUser}. */
export interface putOrgauthorizationTrustorUserOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOrgauthorizationTrustorUser calls the PUT /api/v2/orgauthorization/trustors/{trustorOrgId}/users/{trusteeUserId} endpoint. Add a Trustee user to the trust.
 */
export declare function putOrgauthorizationTrustorUser(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  trusteeUserId: string,
  options?: putOrgauthorizationTrustorUserOptions
): Promise<TrustUser>;

