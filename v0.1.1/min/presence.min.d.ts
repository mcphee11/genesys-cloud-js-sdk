import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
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

export interface MutableUserPresence {
  /**
   * The definition of the user's desired future presence
   * @readonly
   */
  futurePresenceDefinition?: PresenceDefinition;
  /**
   * The user's id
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

export interface OAuthLastTokenIssued {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateIssued?: string;
}

export interface OrganizationPresence {
  createdBy?: User;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  createdDate?: string;
  deactivated?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The label used for the system presence in each specified language
   */
  languageLabels: Record<string, string>;
  modifiedBy?: User;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  modifiedDate?: string;
  name?: string;
  primary?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  systemPresence?: string;
}

export interface OrganizationPresenceDefinition {
  deactivated?: boolean;
  divisionId?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The label used for the definition in each specified language
   */
  languageLabels: Record<string, string>;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Allowed values: Available, Away, Busy, Offline, Idle, OnQueue, Meal, Training, Meeting, Break
   */
  systemPresence?: "Available" | "Away" | "Busy" | "Offline" | "Idle" | "OnQueue" | "Meal" | "Training" | "Meeting" | "Break";
  /**
   * The type of definition
   * Allowed values: System, User
   */
  type?: "System" | "User";
}

export interface OrganizationPresenceDefinitionEntityListing {
  entities?: OrganizationPresenceDefinition[];
  selfUri?: string;
  total?: number;
}

export interface OrganizationPresenceEntityListing {
  entities?: OrganizationPresence[];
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

export interface PresenceSettings {
  /**
   * The default primary presence registered source ID for the organization
   */
  defaultPrimaryPresenceRegisteredSourceId?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * Whether requesting off queue is enabled for the organization
   */
  requestingOffQueueEnabled?: boolean;
  /**
   * The settings for the restore presence feature
   */
  restorePresenceSettings?: RestorePresenceSettings;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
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

export interface RestorePresenceSettings {
  /**
   * Whether the restore presence feature is enabled
   */
  enabled: boolean;
  /**
   * Whether the ON_QUEUE presence will be restored
   */
  restoreOnQueueEnabled: boolean;
  /**
   * How many milliseconds the presence will be restored within
   */
  restoreTimeMilliseconds: number;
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

export interface Source {
  deactivated?: boolean;
  /**
   * The description of the source
   */
  description?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The name of the source
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The type of source
   * Allowed values: System, User
   */
  type?: "System" | "User";
}

export interface SourceEntityListing {
  entities?: Source[];
  selfUri?: string;
  total?: number;
}

export interface SystemPresence {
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

/**
 * Presence from a given source for a user
 */
export interface UcUserPresence {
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
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Deprecated - The sourceID field should be used as a replacement.
   */
  source?: string;
  /**
   * The registered source ID from where the presence was set
   */
  sourceId?: string;
  /**
   * User ID of the associated Genesys Cloud user.
   */
  userId?: string;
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

export interface UserPrimarySource {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * Whether or not the source is registered
   */
  registered?: boolean;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The id of the source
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

/** Options for {@link deletePresenceDefinition}. */
export interface deletePresenceDefinitionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deletePresenceDefinition calls the DELETE /api/v2/presence/definitions/{definitionId} endpoint. Delete a Presence Definition
 */
export declare function deletePresenceDefinition(
  client: GenesysPKCEClient,
  definitionId: string,
  options?: deletePresenceDefinitionOptions
): Promise<void>;

/** Options for {@link deletePresenceSource}. */
export interface deletePresenceSourceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deletePresenceSource calls the DELETE /api/v2/presence/sources/{sourceId} endpoint. Delete a Presence Source
 */
export declare function deletePresenceSource(
  client: GenesysPKCEClient,
  sourceId: string,
  options?: deletePresenceSourceOptions
): Promise<void>;

/** Options for {@link deletePresencedefinition}. */
export interface deletePresencedefinitionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deletePresencedefinition calls the DELETE /api/v2/presencedefinitions/{presenceId} endpoint. Delete a Presence Definition. Apps should migrate to use DELETE /api/v2/presence/definitions/{definitionId} instead
 * @deprecated
 */
export declare function deletePresencedefinition(
  client: GenesysPKCEClient,
  presenceId: string,
  options?: deletePresencedefinitionOptions
): Promise<void>;

/** Options for {@link getPresenceDefinition}. */
export interface getPresenceDefinitionOptions {
  /**
   * The locale code to fetch for the presence definition. Use ALL to fetch everything.
   * Allowed values: ALL, he, fr, en_US, da, de, it, cs, es, fi, ar, ja, ko, nl, no, pl, pt_BR, pt_PT, ru, sv, th, tr, uk, zh_CN, zh_TW
   */
  localeCode?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getPresenceDefinition calls the GET /api/v2/presence/definitions/{definitionId} endpoint. Get a Presence Definition
 */
export declare function getPresenceDefinition(
  client: GenesysPKCEClient,
  definitionId: string,
  options?: getPresenceDefinitionOptions
): Promise<OrganizationPresenceDefinition>;

/** Options for {@link getPresenceDefinitions}. */
export interface getPresenceDefinitionsOptions {
  /**
   * Deactivated query can be TRUE or FALSE
   * Default: false
   */
  deactivated?: string;
  /**
   * One or more division IDs. If nothing is provided, the definitions associated withthe list of divisions that the user has access to will be returned.
   */
  divisionId?: string[];
  /**
   * The locale code to fetch for the presence definition. Use ALL to fetch everything.
   * Allowed values: ALL, he, fr, en_US, da, de, it, cs, es, fi, ar, ja, ko, nl, no, pl, pt_BR, pt_PT, ru, sv, th, tr, uk, zh_CN, zh_TW
   */
  localeCode?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getPresenceDefinitions calls the GET /api/v2/presence/definitions endpoint. Get a list of Presence Definitions. View permission enforcement only applies to presence definitions assigned to a division
 */
export declare function getPresenceDefinitions(
  client: GenesysPKCEClient,
  options?: getPresenceDefinitionsOptions
): Promise<OrganizationPresenceDefinitionEntityListing>;

/** Options for {@link getPresenceSettings}. */
export interface getPresenceSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getPresenceSettings calls the GET /api/v2/presence/settings endpoint. Get the presence settings
 */
export declare function getPresenceSettings(
  client: GenesysPKCEClient,
  options?: getPresenceSettingsOptions
): Promise<PresenceSettings>;

/** Options for {@link getPresenceSource}. */
export interface getPresenceSourceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getPresenceSource calls the GET /api/v2/presence/sources/{sourceId} endpoint. Get a Presence Source
 */
export declare function getPresenceSource(
  client: GenesysPKCEClient,
  sourceId: string,
  options?: getPresenceSourceOptions
): Promise<Source>;

/** Options for {@link getPresenceSources}. */
export interface getPresenceSourcesOptions {
  /**
   * Deactivated query can be TRUE or FALSE
   * Default: false
   */
  deactivated?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getPresenceSources calls the GET /api/v2/presence/sources endpoint. Get a list of Presence Sources
 */
export declare function getPresenceSources(
  client: GenesysPKCEClient,
  options?: getPresenceSourcesOptions
): Promise<SourceEntityListing>;

/** Options for {@link getPresenceUserPrimarysource}. */
export interface getPresenceUserPrimarysourceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getPresenceUserPrimarysource calls the GET /api/v2/presence/users/{userId}/primarysource endpoint. Get a user's Primary Presence Source
 */
export declare function getPresenceUserPrimarysource(
  client: GenesysPKCEClient,
  userId: string,
  options?: getPresenceUserPrimarysourceOptions
): Promise<UserPrimarySource>;

/** Options for {@link getPresencedefinition}. */
export interface getPresencedefinitionOptions {
  /**
   * The locale code to fetch for the presence definition. Use ALL to fetch everything.
   */
  localeCode?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getPresencedefinition calls the GET /api/v2/presencedefinitions/{presenceId} endpoint. Get a Presence Definition. Apps should migrate to use GET /api/v2/presence/definitions/{definitionId} instead
 * @deprecated
 */
export declare function getPresencedefinition(
  client: GenesysPKCEClient,
  presenceId: string,
  options?: getPresencedefinitionOptions
): Promise<OrganizationPresence>;

/** Options for {@link getPresencedefinitions}. */
export interface getPresencedefinitionsOptions {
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
   * Deleted query can be TRUE, FALSE or ALL
   * Default: false
   */
  deleted?: string;
  /**
   * The locale code to fetch for each presence definition. Use ALL to fetch everything.
   */
  localeCode?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getPresencedefinitions calls the GET /api/v2/presencedefinitions endpoint. Get an Organization's list of Presence Definitions. Apps should migrate to use GET /api/v2/presence/definitions instead
 * @deprecated
 */
export declare function getPresencedefinitions(
  client: GenesysPKCEClient,
  options?: getPresencedefinitionsOptions
): Promise<OrganizationPresenceEntityListing>;

/**
 * getPresencedefinitionsAllPages calls the GET /api/v2/presencedefinitions endpoint for every page and returns all entities. Get an Organization's list of Presence Definitions. Apps should migrate to use GET /api/v2/presence/definitions instead
 * @deprecated
 */
export declare function getPresencedefinitionsAllPages(
  client: GenesysPKCEClient,
  options?: getPresencedefinitionsOptions
): Promise<OrganizationPresence[]>;

/** Options for {@link getSystempresences}. */
export interface getSystempresencesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getSystempresences calls the GET /api/v2/systempresences endpoint. Get the list of SystemPresences
 */
export declare function getSystempresences(
  client: GenesysPKCEClient,
  options?: getSystempresencesOptions
): Promise<SystemPresence[]>;

/** Options for {@link getUserPresence}. */
export interface getUserPresenceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUserPresence calls the GET /api/v2/users/{userId}/presences/{sourceId} endpoint. Get a user's Presence
 * 
 * Get a user's presence for the specified source that is not specifically listed.  Used to support custom presence sources. This endpoint does not support registered presence sources.
 */
export declare function getUserPresence(
  client: GenesysPKCEClient,
  userId: string,
  sourceId: string,
  options?: getUserPresenceOptions
): Promise<UserPresence>;

/** Options for {@link getUserPresencesPurecloud}. */
export interface getUserPresencesPurecloudOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUserPresencesPurecloud calls the GET /api/v2/users/{userId}/presences/purecloud endpoint. Get a user's Genesys Cloud presence.
 * 
 * Get the default Genesys Cloud user presence source PURECLOUD
 */
export declare function getUserPresencesPurecloud(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserPresencesPurecloudOptions
): Promise<UserPresence>;

/** Options for {@link getUsersPresenceBulk}. */
export interface getUsersPresenceBulkOptions {
  /**
   * A comma separated list of user IDs to fetch their presence status in bulk. Limit 50.
   */
  id?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUsersPresenceBulk calls the GET /api/v2/users/presences/{sourceId}/bulk endpoint. Get bulk user presences for a single presence source
 */
export declare function getUsersPresenceBulk(
  client: GenesysPKCEClient,
  sourceId: string,
  options?: getUsersPresenceBulkOptions
): Promise<UcUserPresence[]>;

/** Options for {@link getUsersPresencesPurecloudBulk}. */
export interface getUsersPresencesPurecloudBulkOptions {
  /**
   * A comma separated list of user IDs to fetch their presence status in bulk. Limit 50.
   */
  id?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getUsersPresencesPurecloudBulk calls the GET /api/v2/users/presences/purecloud/bulk endpoint. Get bulk user presences for a Genesys Cloud (PURECLOUD) presence source
 */
export declare function getUsersPresencesPurecloudBulk(
  client: GenesysPKCEClient,
  options?: getUsersPresencesPurecloudBulkOptions
): Promise<UcUserPresence[]>;

/** Options for {@link patchUserPresence}. */
export interface patchUserPresenceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchUserPresence calls the PATCH /api/v2/users/{userId}/presences/{sourceId} endpoint. Patch a user's Presence
 * 
 * Patch a user's presence for the specified source that is not specifically listed. This endpoint does not support registered presence sources. The presence object can be patched one of three ways. Option 1: Set the 'primary' property to true. This will set the 'source' defined in the path as the user's primary presence source. Option 2: Provide the presenceDefinition value. The 'id' is the only value required within the presenceDefinition. Option 3: Provide the message value. Option 1 can be combined with Option 2 and/or Option 3.
 */
export declare function patchUserPresence(
  client: GenesysPKCEClient,
  userId: string,
  sourceId: string,
  body: UserPresence,
  options?: patchUserPresenceOptions
): Promise<UserPresence>;

/** Options for {@link patchUserPresencesPurecloud}. */
export interface patchUserPresencesPurecloudOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchUserPresencesPurecloud calls the PATCH /api/v2/users/{userId}/presences/purecloud endpoint. Patch a Genesys Cloud user's presence
 * 
 * The presence object can be patched one of three ways. Option 1: Set the 'primary' property to true. This will set the PURECLOUD source as the user's primary presence source. Option 2: Provide the presenceDefinition value. The 'id' is the only value required within the presenceDefinition. Option 3: Provide the message value. Option 1 can be combined with Option 2 and/or Option 3.
 */
export declare function patchUserPresencesPurecloud(
  client: GenesysPKCEClient,
  userId: string,
  body: UserPresence,
  options?: patchUserPresencesPurecloudOptions
): Promise<UserPresence>;

/** Options for {@link postPresenceDefinitions}. */
export interface postPresenceDefinitionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postPresenceDefinitions calls the POST /api/v2/presence/definitions endpoint. Create a Presence Definition
 */
export declare function postPresenceDefinitions(
  client: GenesysPKCEClient,
  body: OrganizationPresenceDefinition,
  options?: postPresenceDefinitionsOptions
): Promise<OrganizationPresenceDefinition>;

/** Options for {@link postPresenceSources}. */
export interface postPresenceSourcesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postPresenceSources calls the POST /api/v2/presence/sources endpoint. Create a Presence Source
 */
export declare function postPresenceSources(
  client: GenesysPKCEClient,
  body: Source,
  options?: postPresenceSourcesOptions
): Promise<Source>;

/** Options for {@link postPresencedefinitions}. */
export interface postPresencedefinitionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postPresencedefinitions calls the POST /api/v2/presencedefinitions endpoint. Create a Presence Definition. Apps should migrate to use POST /api/v2/presence/definitions instead
 * @deprecated
 */
export declare function postPresencedefinitions(
  client: GenesysPKCEClient,
  body: OrganizationPresence,
  options?: postPresencedefinitionsOptions
): Promise<OrganizationPresence>;

/** Options for {@link putPresenceDefinition}. */
export interface putPresenceDefinitionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putPresenceDefinition calls the PUT /api/v2/presence/definitions/{definitionId} endpoint. Update a Presence Definition
 */
export declare function putPresenceDefinition(
  client: GenesysPKCEClient,
  definitionId: string,
  body: OrganizationPresenceDefinition,
  options?: putPresenceDefinitionOptions
): Promise<OrganizationPresenceDefinition>;

/** Options for {@link putPresenceSettings}. */
export interface putPresenceSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putPresenceSettings calls the PUT /api/v2/presence/settings endpoint. Update the presence settings
 */
export declare function putPresenceSettings(
  client: GenesysPKCEClient,
  body: PresenceSettings,
  options?: putPresenceSettingsOptions
): Promise<PresenceSettings>;

/** Options for {@link putPresenceSource}. */
export interface putPresenceSourceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putPresenceSource calls the PUT /api/v2/presence/sources/{sourceId} endpoint. Update a Presence Source
 */
export declare function putPresenceSource(
  client: GenesysPKCEClient,
  sourceId: string,
  body: Source,
  options?: putPresenceSourceOptions
): Promise<Source>;

/** Options for {@link putPresenceUserPrimarysource}. */
export interface putPresenceUserPrimarysourceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putPresenceUserPrimarysource calls the PUT /api/v2/presence/users/{userId}/primarysource endpoint. Update a user's Primary Presence Source
 */
export declare function putPresenceUserPrimarysource(
  client: GenesysPKCEClient,
  userId: string,
  body: UserPrimarySource,
  options?: putPresenceUserPrimarysourceOptions
): Promise<UserPrimarySource>;

/** Options for {@link putPresencedefinition}. */
export interface putPresencedefinitionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putPresencedefinition calls the PUT /api/v2/presencedefinitions/{presenceId} endpoint. Update a Presence Definition. Apps should migrate to use PUT /api/v2/presence/definitions/{definitionId} instead)
 * @deprecated
 */
export declare function putPresencedefinition(
  client: GenesysPKCEClient,
  presenceId: string,
  body: OrganizationPresence,
  options?: putPresencedefinitionOptions
): Promise<OrganizationPresence>;

/** Options for {@link putUsersPresencesBulk}. */
export interface putUsersPresencesBulkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putUsersPresencesBulk calls the PUT /api/v2/users/presences/bulk endpoint. Update bulk user Presences
 */
export declare function putUsersPresencesBulk(
  client: GenesysPKCEClient,
  body: MutableUserPresence[],
  options?: putUsersPresencesBulkOptions
): Promise<UserPresence[]>;

