import type { GenesysPKCEClient } from './client.min.js';

export interface Empty {
}

export interface JsonNode {
}

/**
 * Defines a SCIM manager.
 */
export interface Manager {
  /**
   * The reference URI of the manager's user record.
   * @readonly
   */
  $ref?: string;
  /**
   * The ID of the manager.
   */
  value?: string;
}

/**
 * Defines a SCIM resource.
 */
export interface ScimConfigResourceType {
  /**
   * The description of the resource type.
   * @readonly
   */
  description?: string;
  /**
   * The HTTP-addressable endpoint of the resource type. Appears after the base URL.
   * @readonly
   */
  endpoint?: string;
  /**
   * The ID of the SCIM resource. Set by the service provider. "caseExact" is set to "true". "mutability" is set to "readOnly". "returned" is set to "always".
   * @readonly
   */
  id?: string;
  /**
   * The metadata of the SCIM resource. Only "location" and "resourceType" are set for "ResourceType" resources.
   * @readonly
   */
  meta?: ScimMetadata;
  /**
   * The name of the resource type.
   * @readonly
   */
  name?: string;
  /**
   * The URI of the primary or base schema for the resource type.
   * @readonly
   */
  schema?: string;
  /**
   * The list of schema extensions for the resource type.
   * @readonly
   */
  schemaExtensions?: ScimConfigResourceTypeSchemaExtension[];
  /**
   * The list of supported schemas.
   * @readonly
   */
  schemas?: string[];
}

/**
 * Defines a SCIM resource type's schema extension.
 */
export interface ScimConfigResourceTypeSchemaExtension {
  /**
   * Indicates whether a schema extension is required.
   * @readonly
   */
  required?: boolean;
  /**
   * The URI of an extended schema, for example, "urn:edu:2.0:Staff". Must be equal to the "id" attribute of a schema.
   * @readonly
   */
  schema?: string;
}

/**
 * Defines a response for a list of SCIM resource types.
 */
export interface ScimConfigResourceTypesListResponse {
  /**
   * The list of requested resources.
   * @readonly
   */
  Resources?: ScimConfigResourceType[];
  /**
   * The number of resources returned per page.
   * @readonly
   */
  itemsPerPage?: number;
  /**
   * The list of supported schemas.
   */
  schemas?: string[];
  /**
   * The 1-based index of the first result returned by this request. Add this to "itemsPerPage" when requesting the next page of results.
   * @readonly
   */
  startIndex?: number;
  /**
   * The total number of results.
   * @readonly
   */
  totalResults?: number;
}

/**
 * Defines a SCIM email address.
 */
export interface ScimEmail {
  /**
   * Indicates whether the email address is the primary email address.
   */
  primary?: boolean;
  /**
   * The type of email address. "value" is immutable if "type" is set to "other".
   * Allowed values: work, other
   */
  type?: "work" | "other";
  /**
   * The email address. Is immutable if "type" is set to "other".
   */
  value?: string;
}

/**
 * External Identifiers of user. The external identifier must be unique within the organization and the 'authority'
 */
export interface ScimGenesysUserExternalId {
  /**
   * Authority, or scope, of "externalId". Allows multiple external identifiers to be defined. Represents the source of the external identifier.
   */
  authority: string;
  /**
   * Identifier of the user in an external system.
   */
  value: string;
}

/**
 * Defines a response for a list of SCIM groups.
 */
export interface ScimGroupListResponse {
  /**
   * The list of requested resources. If "count" is 0, then the list will be empty.
   * @readonly
   */
  Resources?: ScimV2Group[];
  /**
   * The number of resources returned per page.
   * @readonly
   */
  itemsPerPage?: number;
  /**
   * The list of supported schemas.
   */
  schemas?: string[];
  /**
   * The 1-based index of the first result returned by this request. Add this to "itemsPerPage" when requesting the next page of results.
   * @readonly
   */
  startIndex?: number;
  /**
   * The total number of results.
   * @readonly
   */
  totalResults?: number;
}

/**
 * Defines the SCIM metadata.
 */
export interface ScimMetadata {
  /**
   * The last time that the resource was modified. Date time is represented as an "ISO-8601 string", for example, yyyy-MM-ddTHH:mm:ss.SSSZ. Not included with "Schema" and "ResourceType" resources.
   * @readonly
   */
  lastModified?: string;
  /**
   * The URI of the resource.
   * @readonly
   */
  location?: string;
  /**
   * The type of SCIM resource.
   * Allowed values: User, Group, ServiceProviderConfig, ResourceType, Schema
   * @readonly
   */
  resourceType?: "User" | "Group" | "ServiceProviderConfig" | "ResourceType" | "Schema";
  /**
   * The version of the resource. Matches the ETag HTTP response header. Not included with "Schema" and "ResourceType" resources.
   * @readonly
   */
  version?: string;
}

/**
 * Defines a SCIM phone number.
 */
export interface ScimPhoneNumber {
  /**
   * Indicates whether the phone number is the primary phone number.
   */
  primary?: boolean;
  /**
   * The type of phone number.
   * Allowed values: work, work2, work3, work4, home, mobile, other, microsoftteams, zoomphone, eightbyeight, ringcentral
   */
  type?: "work" | "work2" | "work3" | "work4" | "home" | "mobile" | "other" | "microsoftteams" | "zoomphone" | "eightbyeight" | "ringcentral";
  /**
   * The phone number in E.164 or tel URI format, for example, tel:+nnnnnnnn; ext=xxxxx.
   */
  value?: string;
}

/**
 * Defines a SCIM service provider's configuration.
 */
export interface ScimServiceProviderConfig {
  /**
   * The list of supported authentication schemes.
   * @readonly
   */
  authenticationSchemes?: ScimServiceProviderConfigAuthenticationScheme[];
  /**
   * The "bulk" configuration options.
   * @readonly
   */
  bulk?: ScimServiceProviderConfigBulkFeature;
  /**
   * The "changePassword" configuration options.
   * @readonly
   */
  changePassword?: ScimServiceProviderConfigSimpleFeature;
  /**
   * The HTTP-addressable URL that points to the service provider's documentation.
   * @readonly
   */
  documentationUri?: string;
  /**
   * The "etag" configuration options.
   * @readonly
   */
  etag?: ScimServiceProviderConfigSimpleFeature;
  /**
   * The "filter" configuration options.
   * @readonly
   */
  filter?: ScimServiceProviderConfigFilterFeature;
  /**
   * The metadata of the SCIM resource. Metadata is defined as immutable per SCIM RFC.
   * @readonly
   */
  meta?: ScimMetadata;
  /**
   * The "patch" configuration options.
   * @readonly
   */
  patch?: ScimServiceProviderConfigSimpleFeature;
  /**
   * The list of supported schemas.
   * @readonly
   */
  schemas?: string[];
  /**
   * The "sort" configuration options.
   * @readonly
   */
  sort?: ScimServiceProviderConfigSimpleFeature;
}

/**
 * Defines an authentication scheme in the SCIM service provider's configuration.
 */
export interface ScimServiceProviderConfigAuthenticationScheme {
  /**
   * The description of the authentication scheme.
   * @readonly
   */
  description: string;
  /**
   * The HTTP-addressable URL that points to the authentication scheme's usage documentation.
   * @readonly
   */
  documentationUri?: string;
  /**
   * The name of the authentication scheme, for example, HTTP Basic.
   * @readonly
   */
  name: string;
  /**
   * Indicates whether this authentication scheme is the primary method of authentication.
   * @readonly
   */
  primary?: boolean;
  /**
   * The HTTP-addressable URL that points to the authentication scheme's specification.
   * @readonly
   */
  specUri?: string;
  /**
   * The type of authentication scheme.
   * Allowed values: oauth, oauth2, oauthbearertoken, httpbasic, httpdigest
   * @readonly
   */
  type: "oauth" | "oauth2" | "oauthbearertoken" | "httpbasic" | "httpdigest";
}

/**
 * Defines a "bulk" request in the SCIM service provider's configuration.
 */
export interface ScimServiceProviderConfigBulkFeature {
  /**
   * The maximum number of operations for each bulk request.
   * @readonly
   */
  maxOperations?: number;
  /**
   * The maximum payload size.
   * @readonly
   */
  maxPayloadSize?: number;
  /**
   * Indicates whether configuration options are supported.
   * @readonly
   */
  supported?: boolean;
}

/**
 * Defines a "filter" request in the SCIM service provider's configuration.
 */
export interface ScimServiceProviderConfigFilterFeature {
  /**
   * The maximum number of results returned from a filtered query.
   * @readonly
   */
  maxResults?: number;
  /**
   * Indicates whether configuration options are supported.
   * @readonly
   */
  supported?: boolean;
}

/**
 * Defines a request in the SCIM service provider's configuration.
 */
export interface ScimServiceProviderConfigSimpleFeature {
  /**
   * Indicates whether configuration options are supported.
   * @readonly
   */
  supported?: boolean;
}

/**
 * Genesys Cloud user extensions to SCIM RFC.
 */
export interface ScimUserExtensions {
  /**
   * The list of external identifiers assigned to user. Always includes an immutable SCIM authority prefixed with "x-pc:scimv2:v1". ExternalIds are searchable with complex filter query parameter using 'authority' and 'value', e.g., filter=urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User:externalIds[authority eq "matchAuthName" and value eq "matchingExternalKeyValue"].
   */
  externalIds?: ScimGenesysUserExternalId[];
  /**
   * The list of routing languages assigned to a user. Maximum 50 languages.
   */
  routingLanguages?: ScimUserRoutingLanguage[];
  /**
   * The list of routing skills assigned to a user. Maximum 50 skills.
   */
  routingSkills?: ScimUserRoutingSkill[];
}

/**
 * Defines a response for a list of SCIM users.
 */
export interface ScimUserListResponse {
  /**
   * The list of requested resources. If "count" is 0, then the list will be empty.
   * @readonly
   */
  Resources?: ScimV2User[];
  /**
   * The number of resources returned per page.
   * @readonly
   */
  itemsPerPage?: number;
  /**
   * The list of supported schemas.
   */
  schemas?: string[];
  /**
   * The 1-based index of the first result returned by this request. Add this to "itemsPerPage" when requesting the next page of results.
   * @readonly
   */
  startIndex?: number;
  /**
   * The total number of results.
   * @readonly
   */
  totalResults?: number;
}

/**
 * Defines a user role.
 */
export interface ScimUserRole {
  /**
   * The role of the Genesys Cloud user.
   */
  value?: string;
}

/**
 * The routing language assigned to a user.
 */
export interface ScimUserRoutingLanguage {
  /**
   * The case-sensitive name of a routing language configured in Genesys Cloud.
   */
  name: string;
  /**
   * A rating from 0.0 to 5.0 that indicates how fluent an agent is in a particular language. ACD interactions are routed to agents with higher proficiency ratings.
   */
  proficiency?: number;
}

/**
 * The routing skill assigned to a user.
 */
export interface ScimUserRoutingSkill {
  /**
   * The case-sensitive name of a routing skill configured in Genesys Cloud.
   */
  name: string;
  /**
   * A rating from 0.0 to 5.0 that indicates how adept an agent is at a particular skill. When "Best available skills" is enabled for a queue in Genesys Cloud, ACD interactions in that queue are routed to agents with higher proficiency ratings.
   */
  proficiency?: number;
}

/**
 * Defines the creation of a SCIM user.
 */
export interface ScimV2CreateUser {
  /**
   * The URI of the schema for the enterprise user.
   */
  "urn:ietf:params:scim:schemas:extension:enterprise:2.0:User"?: ScimV2EnterpriseUser;
  /**
   * The URI of the schema for the Genesys Cloud user.
   */
  "urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User"?: ScimUserExtensions;
  /**
   * Indicates whether the user's administrative status is active.
   */
  active?: boolean;
  /**
   * The display name of the user.
   */
  displayName: string;
  /**
   * The list of the user's email addresses.
   */
  emails?: ScimEmail[];
  /**
   * The external ID of the user. Set by the provisioning client. "caseExact" is set to "true". "mutability" is set to "readWrite".
   */
  externalId?: string;
  /**
   * The list of groups that the user is a member of. This list is immutable per SCIM RFC and may only be updated using the GROUPS resource endpoint.
   * @readonly
   */
  groups?: ScimV2GroupReference[];
  /**
   * The new password for the Genesys Cloud user. Does not return an existing password. When creating a user, if a password is not supplied, then a password will be randomly generated that is 40 characters in length and contains five characters from each of the password policy groups.
   */
  password?: string;
  /**
   * The list of the user's phone numbers.
   */
  phoneNumbers?: ScimPhoneNumber[];
  /**
   * The list of roles assigned to the user.
   */
  roles?: ScimUserRole[];
  /**
   * The list of supported schemas.
   * @readonly
   */
  schemas?: string[];
  /**
   * The user's title.
   */
  title?: string;
  /**
   * The user's Genesys Cloud email address. Must be unique.
   */
  userName: string;
}

/**
 * Defines a SCIM enterprise user.
 */
export interface ScimV2EnterpriseUser {
  /**
   * The user's hire date. Format in JSON will be YYYY-MM-DD.
   */
  dateHire?: string;
  /**
   * The department that the user belongs to.
   */
  department?: string;
  /**
   * The division that the user belongs to.
   */
  division?: string;
  /**
   * The user's employee number.
   */
  employeeNumber?: string;
  /**
   * The user's manager.
   */
  manager?: Manager;
}

/**
 * Defines a SCIM group.
 */
export interface ScimV2Group {
  /**
   * The display name of the group.
   * @readonly
   */
  displayName: string;
  /**
   * The external ID of the group. Set by the provisioning client. "caseExact" is set to "true". "mutability" is set to "readWrite".
   */
  externalId?: string;
  /**
   * The ID of the SCIM resource. Set by the service provider. "caseExact" is set to "true". "mutability" is set to "readOnly". "returned" is set to "always".
   * @readonly
   */
  id?: string;
  /**
   * The list of members in the group.
   */
  members?: ScimV2MemberReference[];
  /**
   * The metadata of the SCIM resource. Metadata is defined as immutable per SCIM RFC.
   * @readonly
   */
  meta?: ScimMetadata;
  /**
   * The list of supported schemas.
   * @readonly
   */
  schemas?: string[];
}

/**
 * Defines a reference to SCIM groups.
 */
export interface ScimV2GroupReference {
  /**
   * The reference URI of the SCIM resource.
   * @readonly
   */
  $ref?: string;
  /**
   * The type of SCIM resource.
   * Allowed values: User, Group, ServiceProviderConfig, ResourceType, Schema
   * @readonly
   */
  type?: "User" | "Group" | "ServiceProviderConfig" | "ResourceType" | "Schema";
  /**
   * The ID of the group member. Can be "userId" or "groupId".
   */
  value?: string;
}

/**
 * Defines a reference to SCIM group members.
 */
export interface ScimV2MemberReference {
  /**
   * The reference URI of the SCIM resource.
   * @readonly
   */
  $ref?: string;
  /**
   * The type of SCIM resource.
   * Allowed values: User, Group, ServiceProviderConfig, ResourceType, Schema
   * @readonly
   */
  type?: "User" | "Group" | "ServiceProviderConfig" | "ResourceType" | "Schema";
  /**
   * The ID of the group member. Can be "userId" or "groupId".
   */
  value?: string;
}

/**
 * Defines a SCIM PATCH operation. The path and value follow very specific rules based on operation types. See section 3.5.2 "Modifying with PATCH" in RFC 7644 for details.
 */
export interface ScimV2PatchOperation {
  /**
   * The PATCH operation to perform.
   * Allowed values: add, replace, remove
   */
  op: "add" | "replace" | "remove";
  /**
   * The attribute path that describes the target of the operation. Required for a "remove" operation.
   */
  path?: string;
  /**
   * The value to set in the path.
   */
  value?: JsonNode;
}

/**
 * Defines a SCIM PATCH request. See section 3.5.2 "Modifying with PATCH" in RFC 7644 for details.
 */
export interface ScimV2PatchRequest {
  /**
   * The list of operations to perform for the PATCH request.
   */
  Operations?: ScimV2PatchOperation[];
  /**
   * The list of schemas used in the PATCH request.
   */
  schemas: string[];
}

/**
 * A complex type that defines service provider attributes or subattributes and their qualities.
 */
export interface ScimV2SchemaAttribute {
  /**
   * The list of standard values that service providers may use. Service providers may ignore unsupported values.
   * @readonly
   */
  canonicalValues?: string[];
  /**
   * Indicates whether a string attribute is case-sensitive. If set to "true", the server preserves case sensitivity. If set to "false", the server may change the case. The server also uses case sensitivity when evaluating filters. See section 3.4.2.2 "Filtering" in RFC 7644 for details.
   * @readonly
   */
  caseExact?: boolean;
  /**
   * The description of the attribute.
   * @readonly
   */
  description?: string;
  /**
   * Indicates whether an attribute contains multiple values.
   * @readonly
   */
  multiValued?: boolean;
  /**
   * The circumstances under which an attribute can be defined or redefined. The default is "readWrite".
   * Allowed values: readWrite, readOnly, immutable, writeOnly
   * @readonly
   */
  mutability?: "readWrite" | "readOnly" | "immutable" | "writeOnly";
  /**
   * The name of the attribute.
   * @readonly
   */
  name?: string;
  /**
   * The list of SCIM resource types that may be referenced. Only applies when "type" is set to "reference".
   * @readonly
   */
  referenceTypes?: string[];
  /**
   * Indicates whether an attribute is required.
   * @readonly
   */
  required?: boolean;
  /**
   * The circumstances under which an attribute and its values are returned in response to a GET, PUT, POST, or PATCH request.
   * Allowed values: always, never, default, request
   * @readonly
   */
  returned?: "always" | "never" | "default" | "request";
  /**
   * The list of subattributes for an attribute of the type "complex". Uses the same schema as "attributes".
   * @readonly
   */
  subAttributes?: ScimV2SchemaAttribute[];
  /**
   * The data type of the attribute.
   * Allowed values: string, boolean, decimal, integer, dateTime, reference, complex
   * @readonly
   */
  type?: "string" | "boolean" | "decimal" | "integer" | "dateTime" | "reference" | "complex";
  /**
   * The method by which the service provider enforces the uniqueness of an attribute value. A server can reject a value by returning the HTTP response code 400 (Bad Request). A client can enforce uniqueness to a greater degree than the server provider enforces. For example, a client could make a value unique even though the server has "uniqueness" set to "none".
   * Allowed values: none, server, global
   * @readonly
   */
  uniqueness?: "none" | "server" | "global";
}

/**
 * Defines a SCIM schema.
 */
export interface ScimV2SchemaDefinition {
  /**
   * The list of service provider attributes.
   * @readonly
   */
  attributes?: ScimV2SchemaAttribute[];
  /**
   * The description of the schema.
   * @readonly
   */
  description?: string;
  /**
   * The ID of the SCIM resource. Set by the service provider. "caseExact" is set to "true". "mutability" is set to "readOnly". "returned" is set to "always".
   * @readonly
   */
  id?: string;
  /**
   * The metadata of the SCIM resource. Only "location" and "resourceType" are set for "Schema" resources.
   * @readonly
   */
  meta?: ScimMetadata;
  /**
   * The name of the schema.
   * @readonly
   */
  name?: string;
}

/**
 * Defines the list response for SCIM resource types.
 */
export interface ScimV2SchemaListResponse {
  /**
   * The list of requested resources.
   * @readonly
   */
  Resources?: ScimV2SchemaDefinition[];
  /**
   * The number of resources returned per page.
   * @readonly
   */
  itemsPerPage?: number;
  /**
   * The list of supported schemas.
   */
  schemas?: string[];
  /**
   * The 1-based index of the first result returned by this request. Add this to "itemsPerPage" when requesting the next page of results.
   * @readonly
   */
  startIndex?: number;
  /**
   * The total number of results.
   * @readonly
   */
  totalResults?: number;
}

/**
 * Defines a SCIM user.
 */
export interface ScimV2User {
  /**
   * The URI of the schema for the enterprise user.
   */
  "urn:ietf:params:scim:schemas:extension:enterprise:2.0:User"?: ScimV2EnterpriseUser;
  /**
   * The URI of the schema for the Genesys Cloud user.
   */
  "urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User"?: ScimUserExtensions;
  /**
   * Indicates whether the user's administrative status is active.
   */
  active?: boolean;
  /**
   * The display name of the user.
   */
  displayName?: string;
  /**
   * The list of the user's email addresses.
   */
  emails?: ScimEmail[];
  /**
   * The external ID of the user. Set by the provisioning client. "caseExact" is set to "true". "mutability" is set to "readWrite".
   */
  externalId?: string;
  /**
   * The list of groups that the user is a member of. This list is immutable per SCIM RFC and may only be updated using the GROUPS resource endpoint.
   * @readonly
   */
  groups?: ScimV2GroupReference[];
  /**
   * The ID of the SCIM resource. Set by the service provider. "caseExact" is set to "true". "mutability" is set to "readOnly". "returned" is set to "always".
   * @readonly
   */
  id?: string;
  /**
   * The metadata of the SCIM resource. Metadata is defined as immutable per SCIM RFC.
   * @readonly
   */
  meta?: ScimMetadata;
  /**
   * The new password for the Genesys Cloud user. Does not return an existing password. When creating a user, if a password is not supplied, then a password will be randomly generated that is 40 characters in length and contains five characters from each of the password policy groups.
   */
  password?: string;
  /**
   * The list of the user's phone numbers.
   */
  phoneNumbers?: ScimPhoneNumber[];
  /**
   * The list of roles assigned to the user.
   */
  roles?: ScimUserRole[];
  /**
   * The list of supported schemas.
   * @readonly
   */
  schemas?: string[];
  /**
   * The user's title.
   */
  title?: string;
  /**
   * The user's Genesys Cloud email address. Must be unique.
   */
  userName?: string;
}

/** Options for {@link deleteScimUser}. */
export interface deleteScimUserOptions {
  /**
   * The ETag of a resource in double quotes. Returned as header and meta.version with initial call to GET /api/v2/scim/users/{userId}. Example: "42". If the ETag is different from the version on the server, returns 400 with a "scimType" of "invalidVers".
   */
  ifMatch?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteScimUser calls the DELETE /api/v2/scim/users/{userId} endpoint. Delete a user
 */
export declare function deleteScimUser(
  client: GenesysPKCEClient,
  userId: string,
  options?: deleteScimUserOptions
): Promise<Empty>;

/** Options for {@link deleteScimV2User}. */
export interface deleteScimV2UserOptions {
  /**
   * The ETag of a resource in double quotes. Returned as header and meta.version with initial call to GET /api/v2/scim/v2/users/{userId}. Example: "42". If the ETag is different from the version on the server, returns 400 with a "scimType" of "invalidVers".
   */
  ifMatch?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteScimV2User calls the DELETE /api/v2/scim/v2/users/{userId} endpoint. Delete a user
 */
export declare function deleteScimV2User(
  client: GenesysPKCEClient,
  userId: string,
  options?: deleteScimV2UserOptions
): Promise<Empty>;

/** Options for {@link getScimGroup}. */
export interface getScimGroupOptions {
  /**
   * Indicates which attributes to include. Returns these attributes and the "id", "active", and "meta" attributes. Use "attributes" to avoid expensive secondary calls for the default attributes.
   * Allowed values: id, displayName, members, externalId, meta, meta.version, meta.lastModified, urn:ietf:params:scim:schemas:core:2.0:Group:id, urn:ietf:params:scim:schemas:core:2.0:Group:meta, urn:ietf:params:scim:schemas:core:2.0:Group:meta.version, urn:ietf:params:scim:schemas:core:2.0:Group:meta.lastModified, urn:ietf:params:scim:schemas:core:2.0:Group:displayName, urn:ietf:params:scim:schemas:core:2.0:Group:members, urn:ietf:params:scim:schemas:core:2.0:Group:externalId
   */
  attributes?: string[];
  /**
   * Indicates which attributes to exclude. Returns the default attributes minus "excludedAttributes". Always returns "id", "active", and "meta" attributes. Use "excludedAttributes" to avoid expensive secondary calls for the default attributes.
   * Allowed values: id, displayName, members, externalId, meta, meta.version, meta.lastModified, urn:ietf:params:scim:schemas:core:2.0:Group:id, urn:ietf:params:scim:schemas:core:2.0:Group:meta, urn:ietf:params:scim:schemas:core:2.0:Group:meta.version, urn:ietf:params:scim:schemas:core:2.0:Group:meta.lastModified, urn:ietf:params:scim:schemas:core:2.0:Group:displayName, urn:ietf:params:scim:schemas:core:2.0:Group:members, urn:ietf:params:scim:schemas:core:2.0:Group:externalId
   */
  excludedAttributes?: string[];
  /**
   * The ETag of a resource in double quotes. Returned as header and meta.version with initial call to GET /api/v2/scim/groups/{groupId}. Example: "42". If the ETag is different from the version on the server, returns the current configuration of the resource. If the ETag is current, returns 304 Not Modified.
   */
  ifNoneMatch?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScimGroup calls the GET /api/v2/scim/groups/{groupId} endpoint. Get a group
 */
export declare function getScimGroup(
  client: GenesysPKCEClient,
  groupId: string,
  options?: getScimGroupOptions
): Promise<ScimV2Group>;

/** Options for {@link getScimGroups}. */
export interface getScimGroupsOptions {
  /**
   * The 1-based index of the first query result.
   * Default: 1
   */
  startIndex?: number;
  /**
   * The requested number of items per page. A value of 0 returns "totalResults". A page size over 25 may exceed internal resource limits and return a 429 error. For a page size over 25, use the "excludedAttributes" or "attributes" query parameters to exclude or only include secondary lookup values such as "externalId",  "roles", "urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User:routingLanguages", or "urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User:routingSkills".
   * Default: 25
   */
  count?: number;
  /**
   * Indicates which attributes to include. Returns these attributes and the "id", "active", and "meta" attributes. Use "attributes" to avoid expensive secondary calls for the default attributes.
   * Allowed values: id, displayName, members, externalId, meta, meta.version, meta.lastModified, urn:ietf:params:scim:schemas:core:2.0:Group:id, urn:ietf:params:scim:schemas:core:2.0:Group:meta, urn:ietf:params:scim:schemas:core:2.0:Group:meta.version, urn:ietf:params:scim:schemas:core:2.0:Group:meta.lastModified, urn:ietf:params:scim:schemas:core:2.0:Group:displayName, urn:ietf:params:scim:schemas:core:2.0:Group:members, urn:ietf:params:scim:schemas:core:2.0:Group:externalId
   */
  attributes?: string[];
  /**
   * Indicates which attributes to exclude. Returns the default attributes minus "excludedAttributes". Always returns "id", "active", and "meta" attributes. Use "excludedAttributes" to avoid expensive secondary calls for the default attributes.
   * Allowed values: id, displayName, members, externalId, meta, meta.version, meta.lastModified, urn:ietf:params:scim:schemas:core:2.0:Group:id, urn:ietf:params:scim:schemas:core:2.0:Group:meta, urn:ietf:params:scim:schemas:core:2.0:Group:meta.version, urn:ietf:params:scim:schemas:core:2.0:Group:meta.lastModified, urn:ietf:params:scim:schemas:core:2.0:Group:displayName, urn:ietf:params:scim:schemas:core:2.0:Group:members, urn:ietf:params:scim:schemas:core:2.0:Group:externalId
   */
  excludedAttributes?: string[];
  /**
   * Filters results. If nothing is specified, returns all groups. Examples of valid values: "id eq 5f4bc742-a019-4e38-8e2a-d39d5bc0b0f3", "displayname eq Sales".
   */
  filter?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScimGroups calls the GET /api/v2/scim/groups endpoint. Get a list of groups
 */
export declare function getScimGroups(
  client: GenesysPKCEClient,
  options?: getScimGroupsOptions
): Promise<ScimGroupListResponse>;

/** Options for {@link getScimResourcetype}. */
export interface getScimResourcetypeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScimResourcetype calls the GET /api/v2/scim/resourcetypes/{resourceType} endpoint. Get a resource type
 */
export declare function getScimResourcetype(
  client: GenesysPKCEClient,
  resourceType: "User" | "Group" | "ServiceProviderConfig" | "ResourceType" | "Schema",
  options?: getScimResourcetypeOptions
): Promise<ScimConfigResourceType>;

/** Options for {@link getScimResourcetypes}. */
export interface getScimResourcetypesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScimResourcetypes calls the GET /api/v2/scim/resourcetypes endpoint. Get a list of resource types
 */
export declare function getScimResourcetypes(
  client: GenesysPKCEClient,
  options?: getScimResourcetypesOptions
): Promise<ScimConfigResourceTypesListResponse>;

/** Options for {@link getScimSchema}. */
export interface getScimSchemaOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScimSchema calls the GET /api/v2/scim/schemas/{schemaId} endpoint. Get a SCIM schema
 */
export declare function getScimSchema(
  client: GenesysPKCEClient,
  schemaId: "urn:ietf:params:scim:schemas:core:2.0:User" | "urn:ietf:params:scim:schemas:core:2.0:Group" | "urn:ietf:params:scim:schemas:core:2.0:ServiceProviderConfig" | "urn:ietf:params:scim:schemas:core:2.0:ResourceType" | "urn:ietf:params:scim:schemas:core:2.0:Schema" | "urn:ietf:params:scim:schemas:extension:enterprise:2.0:User" | "urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User",
  options?: getScimSchemaOptions
): Promise<ScimV2SchemaDefinition>;

/** Options for {@link getScimSchemas}. */
export interface getScimSchemasOptions {
  /**
   * Filtered results are invalid and return 403 Unauthorized.
   */
  filter?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScimSchemas calls the GET /api/v2/scim/schemas endpoint. Get a list of SCIM schemas
 */
export declare function getScimSchemas(
  client: GenesysPKCEClient,
  options?: getScimSchemasOptions
): Promise<ScimV2SchemaListResponse>;

/** Options for {@link getScimServiceproviderconfig}. */
export interface getScimServiceproviderconfigOptions {
  /**
   * The ETag of a resource in double quotes. Returned as header and meta.version with initial call to GET /api/v2/scim/serviceproviderconfig. Example: "42". If the ETag is different from the version on the server, returns the current configuration of the resource. If the ETag is current, returns 304 Not Modified.
   */
  ifNoneMatch?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScimServiceproviderconfig calls the GET /api/v2/scim/serviceproviderconfig endpoint. Get a service provider's configuration
 */
export declare function getScimServiceproviderconfig(
  client: GenesysPKCEClient,
  options?: getScimServiceproviderconfigOptions
): Promise<ScimServiceProviderConfig>;

/** Options for {@link getScimUser}. */
export interface getScimUserOptions {
  /**
   * Indicates which attributes to include. Returns these attributes and the "id", "userName", "active", and "meta" attributes. Use "attributes" to avoid expensive secondary calls for the default attributes.
   * Allowed values: id, userName, displayName, title, active, externalId, phoneNumbers, emails, groups, roles, meta, meta.version, meta.lastModified, urn:ietf:params:scim:schemas:core:2.0:User:id, urn:ietf:params:scim:schemas:core:2.0:User:userName, urn:ietf:params:scim:schemas:core:2.0:User:displayName, urn:ietf:params:scim:schemas:core:2.0:User:title, urn:ietf:params:scim:schemas:core:2.0:User:active, urn:ietf:params:scim:schemas:core:2.0:User:externalId, urn:ietf:params:scim:schemas:core:2.0:User:phoneNumbers, urn:ietf:params:scim:schemas:core:2.0:User:emails, urn:ietf:params:scim:schemas:core:2.0:User:groups, urn:ietf:params:scim:schemas:core:2.0:User:roles, urn:ietf:params:scim:schemas:core:2.0:User:meta, urn:ietf:params:scim:schemas:core:2.0:User:meta.version, urn:ietf:params:scim:schemas:core:2.0:User:meta.lastModified, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:division, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:department, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:manager, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:manager.value, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:employeeNumber, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:dateHire, urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User, urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User:routingSkills, urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User:routingLanguages, urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User:externalIds
   */
  attributes?: string[];
  /**
   * Indicates which attributes to exclude. Returns the default attributes minus "excludedAttributes". Always returns the "id", "userName", "active", and "meta" attributes. Use "excludedAttributes" to avoid expensive secondary calls for the default attributes.
   * Allowed values: id, userName, displayName, title, active, externalId, phoneNumbers, emails, groups, roles, meta, meta.version, meta.lastModified, urn:ietf:params:scim:schemas:core:2.0:User:id, urn:ietf:params:scim:schemas:core:2.0:User:userName, urn:ietf:params:scim:schemas:core:2.0:User:displayName, urn:ietf:params:scim:schemas:core:2.0:User:title, urn:ietf:params:scim:schemas:core:2.0:User:active, urn:ietf:params:scim:schemas:core:2.0:User:externalId, urn:ietf:params:scim:schemas:core:2.0:User:phoneNumbers, urn:ietf:params:scim:schemas:core:2.0:User:emails, urn:ietf:params:scim:schemas:core:2.0:User:groups, urn:ietf:params:scim:schemas:core:2.0:User:roles, urn:ietf:params:scim:schemas:core:2.0:User:meta, urn:ietf:params:scim:schemas:core:2.0:User:meta.version, urn:ietf:params:scim:schemas:core:2.0:User:meta.lastModified, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:division, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:department, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:manager, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:manager.value, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:employeeNumber, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:dateHire, urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User, urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User:routingSkills, urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User:routingLanguages, urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User:externalIds
   */
  excludedAttributes?: string[];
  /**
   * The ETag of a resource in double quotes. Returned as header and meta.version with initial call to GET /api/v2/scim/users/{userId}. Example: "42". If the ETag is different from the version on the server, returns the current configuration of the resource. If the ETag is current, returns 304 Not Modified.
   */
  ifNoneMatch?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScimUser calls the GET /api/v2/scim/users/{userId} endpoint. Get a user
 */
export declare function getScimUser(
  client: GenesysPKCEClient,
  userId: string,
  options?: getScimUserOptions
): Promise<ScimV2User>;

/** Options for {@link getScimUsers}. */
export interface getScimUsersOptions {
  /**
   * The 1-based index of the first query result.
   * Default: 1
   */
  startIndex?: number;
  /**
   * The requested number of items per page. A value of 0 returns "totalResults". A page size over 25 may exceed internal resource limits and return a 429 error. For a page size over 25, use the "excludedAttributes" or "attributes" query parameters to exclude or only include secondary lookup values such as "externalId",  "roles", "urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User:routingLanguages", or "urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User:routingSkills".
   * Default: 25
   */
  count?: number;
  /**
   * Indicates which attributes to include. Returns these attributes and the "id", "userName", "active", and "meta" attributes. Use "attributes" to avoid expensive secondary calls for the default attributes.
   * Allowed values: id, userName, displayName, title, active, externalId, phoneNumbers, emails, groups, roles, meta, meta.version, meta.lastModified, urn:ietf:params:scim:schemas:core:2.0:User:id, urn:ietf:params:scim:schemas:core:2.0:User:userName, urn:ietf:params:scim:schemas:core:2.0:User:displayName, urn:ietf:params:scim:schemas:core:2.0:User:title, urn:ietf:params:scim:schemas:core:2.0:User:active, urn:ietf:params:scim:schemas:core:2.0:User:externalId, urn:ietf:params:scim:schemas:core:2.0:User:phoneNumbers, urn:ietf:params:scim:schemas:core:2.0:User:emails, urn:ietf:params:scim:schemas:core:2.0:User:groups, urn:ietf:params:scim:schemas:core:2.0:User:roles, urn:ietf:params:scim:schemas:core:2.0:User:meta, urn:ietf:params:scim:schemas:core:2.0:User:meta.version, urn:ietf:params:scim:schemas:core:2.0:User:meta.lastModified, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:division, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:department, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:manager, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:manager.value, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:employeeNumber, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:dateHire, urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User, urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User:routingSkills, urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User:routingLanguages, urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User:externalIds
   */
  attributes?: string[];
  /**
   * Indicates which attributes to exclude. Returns the default attributes minus "excludedAttributes". Always returns the "id", "userName", "active", and "meta" attributes. Use "excludedAttributes" to avoid expensive secondary calls for the default attributes.
   * Allowed values: id, userName, displayName, title, active, externalId, phoneNumbers, emails, groups, roles, meta, meta.version, meta.lastModified, urn:ietf:params:scim:schemas:core:2.0:User:id, urn:ietf:params:scim:schemas:core:2.0:User:userName, urn:ietf:params:scim:schemas:core:2.0:User:displayName, urn:ietf:params:scim:schemas:core:2.0:User:title, urn:ietf:params:scim:schemas:core:2.0:User:active, urn:ietf:params:scim:schemas:core:2.0:User:externalId, urn:ietf:params:scim:schemas:core:2.0:User:phoneNumbers, urn:ietf:params:scim:schemas:core:2.0:User:emails, urn:ietf:params:scim:schemas:core:2.0:User:groups, urn:ietf:params:scim:schemas:core:2.0:User:roles, urn:ietf:params:scim:schemas:core:2.0:User:meta, urn:ietf:params:scim:schemas:core:2.0:User:meta.version, urn:ietf:params:scim:schemas:core:2.0:User:meta.lastModified, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:division, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:department, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:manager, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:manager.value, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:employeeNumber, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:dateHire, urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User, urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User:routingSkills, urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User:routingLanguages, urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User:externalIds
   */
  excludedAttributes?: string[];
  /**
   * Filters results. If nothing is specified, returns all active users. Examples of valid values: "id eq 857449b0-d9e7-4cd0-acbf-a6adfb9ef1e9", "userName eq search@sample.org", "manager eq 16e10e2f-1136-43fe-bb84-eac073168a49", "email eq search@sample.org", "division eq divisionName", "externalId eq 167844", "active eq false", "employeeNumber eq 9876543210".
   */
  filter?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScimUsers calls the GET /api/v2/scim/users endpoint. Get a list of users
 * 
 * To return all active users, do not use the filter parameter. To return inactive users, set the filter parameter to "active eq false". By default, returns SCIM attributes "externalId", "enterprise-user:manager", and "roles". To exclude these attributes, set the attributes parameter to "id,active" or the excludeAttributes parameter to "externalId,roles,urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:division".
 */
export declare function getScimUsers(
  client: GenesysPKCEClient,
  options?: getScimUsersOptions
): Promise<ScimUserListResponse>;

/** Options for {@link getScimV2Group}. */
export interface getScimV2GroupOptions {
  /**
   * Indicates which attributes to include. Returns these attributes and the "id", "active", and "meta" attributes. Use "attributes" to avoid expensive secondary calls for the default attributes.
   * Allowed values: id, displayName, members, externalId, meta, meta.version, meta.lastModified, urn:ietf:params:scim:schemas:core:2.0:Group:id, urn:ietf:params:scim:schemas:core:2.0:Group:meta, urn:ietf:params:scim:schemas:core:2.0:Group:meta.version, urn:ietf:params:scim:schemas:core:2.0:Group:meta.lastModified, urn:ietf:params:scim:schemas:core:2.0:Group:displayName, urn:ietf:params:scim:schemas:core:2.0:Group:members, urn:ietf:params:scim:schemas:core:2.0:Group:externalId
   */
  attributes?: string[];
  /**
   * Indicates which attributes to exclude. Returns the default attributes minus "excludedAttributes". Always returns "id", "active", and "meta" attributes. Use "excludedAttributes" to avoid expensive secondary calls for the default attributes.
   * Allowed values: id, displayName, members, externalId, meta, meta.version, meta.lastModified, urn:ietf:params:scim:schemas:core:2.0:Group:id, urn:ietf:params:scim:schemas:core:2.0:Group:meta, urn:ietf:params:scim:schemas:core:2.0:Group:meta.version, urn:ietf:params:scim:schemas:core:2.0:Group:meta.lastModified, urn:ietf:params:scim:schemas:core:2.0:Group:displayName, urn:ietf:params:scim:schemas:core:2.0:Group:members, urn:ietf:params:scim:schemas:core:2.0:Group:externalId
   */
  excludedAttributes?: string[];
  /**
   * The ETag of a resource in double quotes. Returned as header and meta.version with initial call to GET /api/v2/scim/v2/groups/{groupId}. Example: "42". If the ETag is different from the version on the server, returns the current configuration of the resource. If the ETag is current, returns 304 Not Modified.
   */
  ifNoneMatch?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScimV2Group calls the GET /api/v2/scim/v2/groups/{groupId} endpoint. Get a group
 */
export declare function getScimV2Group(
  client: GenesysPKCEClient,
  groupId: string,
  options?: getScimV2GroupOptions
): Promise<ScimV2Group>;

/** Options for {@link getScimV2Groups}. */
export interface getScimV2GroupsOptions {
  /**
   * The 1-based index of the first query result.
   * Default: 1
   */
  startIndex?: number;
  /**
   * The requested number of items per page. A value of 0 returns "totalResults". A page size over 25 may exceed internal resource limits and return a 429 error. For a page size over 25, use the "excludedAttributes" or "attributes" query parameters to exclude or only include secondary lookup values such as "externalId",  "roles", "urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User:routingLanguages", or "urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User:routingSkills".
   * Default: 25
   */
  count?: number;
  /**
   * Indicates which attributes to include. Returns these attributes and the "id", "active", and "meta" attributes. Use "attributes" to avoid expensive secondary calls for the default attributes.
   * Allowed values: id, displayName, members, externalId, meta, meta.version, meta.lastModified, urn:ietf:params:scim:schemas:core:2.0:Group:id, urn:ietf:params:scim:schemas:core:2.0:Group:meta, urn:ietf:params:scim:schemas:core:2.0:Group:meta.version, urn:ietf:params:scim:schemas:core:2.0:Group:meta.lastModified, urn:ietf:params:scim:schemas:core:2.0:Group:displayName, urn:ietf:params:scim:schemas:core:2.0:Group:members, urn:ietf:params:scim:schemas:core:2.0:Group:externalId
   */
  attributes?: string[];
  /**
   * Indicates which attributes to exclude. Returns the default attributes minus "excludedAttributes". Always returns "id", "active", and "meta" attributes. Use "excludedAttributes" to avoid expensive secondary calls for the default attributes.
   * Allowed values: id, displayName, members, externalId, meta, meta.version, meta.lastModified, urn:ietf:params:scim:schemas:core:2.0:Group:id, urn:ietf:params:scim:schemas:core:2.0:Group:meta, urn:ietf:params:scim:schemas:core:2.0:Group:meta.version, urn:ietf:params:scim:schemas:core:2.0:Group:meta.lastModified, urn:ietf:params:scim:schemas:core:2.0:Group:displayName, urn:ietf:params:scim:schemas:core:2.0:Group:members, urn:ietf:params:scim:schemas:core:2.0:Group:externalId
   */
  excludedAttributes?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScimV2Groups calls the GET /api/v2/scim/v2/groups endpoint. Get a list of groups
 */
export declare function getScimV2Groups(
  client: GenesysPKCEClient,
  filter: string,
  options?: getScimV2GroupsOptions
): Promise<ScimGroupListResponse>;

/** Options for {@link getScimV2Resourcetype}. */
export interface getScimV2ResourcetypeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScimV2Resourcetype calls the GET /api/v2/scim/v2/resourcetypes/{resourceType} endpoint. Get a resource type
 */
export declare function getScimV2Resourcetype(
  client: GenesysPKCEClient,
  resourceType: "User" | "Group" | "ServiceProviderConfig" | "ResourceType" | "Schema",
  options?: getScimV2ResourcetypeOptions
): Promise<ScimConfigResourceType>;

/** Options for {@link getScimV2Resourcetypes}. */
export interface getScimV2ResourcetypesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScimV2Resourcetypes calls the GET /api/v2/scim/v2/resourcetypes endpoint. Get a list of resource types
 */
export declare function getScimV2Resourcetypes(
  client: GenesysPKCEClient,
  options?: getScimV2ResourcetypesOptions
): Promise<ScimConfigResourceTypesListResponse>;

/** Options for {@link getScimV2Schema}. */
export interface getScimV2SchemaOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScimV2Schema calls the GET /api/v2/scim/v2/schemas/{schemaId} endpoint. Get a SCIM schema
 */
export declare function getScimV2Schema(
  client: GenesysPKCEClient,
  schemaId: "urn:ietf:params:scim:schemas:core:2.0:User" | "urn:ietf:params:scim:schemas:core:2.0:Group" | "urn:ietf:params:scim:schemas:core:2.0:ServiceProviderConfig" | "urn:ietf:params:scim:schemas:core:2.0:ResourceType" | "urn:ietf:params:scim:schemas:core:2.0:Schema" | "urn:ietf:params:scim:schemas:extension:enterprise:2.0:User" | "urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User",
  options?: getScimV2SchemaOptions
): Promise<ScimV2SchemaDefinition>;

/** Options for {@link getScimV2Schemas}. */
export interface getScimV2SchemasOptions {
  /**
   * Filtered results are invalid and return 403 Unauthorized.
   */
  filter?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScimV2Schemas calls the GET /api/v2/scim/v2/schemas endpoint. Get a list of SCIM schemas
 */
export declare function getScimV2Schemas(
  client: GenesysPKCEClient,
  options?: getScimV2SchemasOptions
): Promise<ScimV2SchemaListResponse>;

/** Options for {@link getScimV2Serviceproviderconfig}. */
export interface getScimV2ServiceproviderconfigOptions {
  /**
   * The ETag of a resource in double quotes. Returned as header and meta.version with initial call to GET /api/v2/scim/v2/serviceproviderconfig. Example: "42". If the ETag is different from the version on the server, returns the current configuration of the resource. If the ETag is current, returns 304 Not Modified.
   */
  ifNoneMatch?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScimV2Serviceproviderconfig calls the GET /api/v2/scim/v2/serviceproviderconfig endpoint. Get a service provider's configuration
 */
export declare function getScimV2Serviceproviderconfig(
  client: GenesysPKCEClient,
  options?: getScimV2ServiceproviderconfigOptions
): Promise<ScimServiceProviderConfig>;

/** Options for {@link getScimV2User}. */
export interface getScimV2UserOptions {
  /**
   * Indicates which attributes to include. Returns these attributes and the "id", "userName", "active", and "meta" attributes. Use "attributes" to avoid expensive secondary calls for the default attributes.
   * Allowed values: id, userName, displayName, title, active, externalId, phoneNumbers, emails, groups, roles, meta, meta.version, meta.lastModified, urn:ietf:params:scim:schemas:core:2.0:User:id, urn:ietf:params:scim:schemas:core:2.0:User:userName, urn:ietf:params:scim:schemas:core:2.0:User:displayName, urn:ietf:params:scim:schemas:core:2.0:User:title, urn:ietf:params:scim:schemas:core:2.0:User:active, urn:ietf:params:scim:schemas:core:2.0:User:externalId, urn:ietf:params:scim:schemas:core:2.0:User:phoneNumbers, urn:ietf:params:scim:schemas:core:2.0:User:emails, urn:ietf:params:scim:schemas:core:2.0:User:groups, urn:ietf:params:scim:schemas:core:2.0:User:roles, urn:ietf:params:scim:schemas:core:2.0:User:meta, urn:ietf:params:scim:schemas:core:2.0:User:meta.version, urn:ietf:params:scim:schemas:core:2.0:User:meta.lastModified, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:division, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:department, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:manager, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:manager.value, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:employeeNumber, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:dateHire, urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User, urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User:routingSkills, urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User:routingLanguages, urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User:externalIds
   */
  attributes?: string[];
  /**
   * Indicates which attributes to exclude. Returns the default attributes minus "excludedAttributes". Always returns the "id", "userName", "active", and "meta" attributes. Use "excludedAttributes" to avoid expensive secondary calls for the default attributes.
   * Allowed values: id, userName, displayName, title, active, externalId, phoneNumbers, emails, groups, roles, meta, meta.version, meta.lastModified, urn:ietf:params:scim:schemas:core:2.0:User:id, urn:ietf:params:scim:schemas:core:2.0:User:userName, urn:ietf:params:scim:schemas:core:2.0:User:displayName, urn:ietf:params:scim:schemas:core:2.0:User:title, urn:ietf:params:scim:schemas:core:2.0:User:active, urn:ietf:params:scim:schemas:core:2.0:User:externalId, urn:ietf:params:scim:schemas:core:2.0:User:phoneNumbers, urn:ietf:params:scim:schemas:core:2.0:User:emails, urn:ietf:params:scim:schemas:core:2.0:User:groups, urn:ietf:params:scim:schemas:core:2.0:User:roles, urn:ietf:params:scim:schemas:core:2.0:User:meta, urn:ietf:params:scim:schemas:core:2.0:User:meta.version, urn:ietf:params:scim:schemas:core:2.0:User:meta.lastModified, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:division, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:department, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:manager, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:manager.value, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:employeeNumber, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:dateHire, urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User, urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User:routingSkills, urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User:routingLanguages, urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User:externalIds
   */
  excludedAttributes?: string[];
  /**
   * The ETag of a resource in double quotes. Returned as header and meta.version with initial call to GET /api/v2/scim/v2/users/{userId}. Example: "42". If the ETag is different from the version on the server, returns the current configuration of the resource. If the ETag is current, returns 304 Not Modified.
   */
  ifNoneMatch?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScimV2User calls the GET /api/v2/scim/v2/users/{userId} endpoint. Get a user
 */
export declare function getScimV2User(
  client: GenesysPKCEClient,
  userId: string,
  options?: getScimV2UserOptions
): Promise<ScimV2User>;

/** Options for {@link getScimV2Users}. */
export interface getScimV2UsersOptions {
  /**
   * The 1-based index of the first query result.
   * Default: 1
   */
  startIndex?: number;
  /**
   * The requested number of items per page. A value of 0 returns "totalResults". A page size over 25 may exceed internal resource limits and return a 429 error. For a page size over 25, use the "excludedAttributes" or "attributes" query parameters to exclude or only include secondary lookup values such as "externalId",  "roles", "urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User:routingLanguages", or "urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User:routingSkills".
   * Default: 25
   */
  count?: number;
  /**
   * Indicates which attributes to include. Returns these attributes and the "id", "userName", "active", and "meta" attributes. Use "attributes" to avoid expensive secondary calls for the default attributes.
   * Allowed values: id, userName, displayName, title, active, externalId, phoneNumbers, emails, groups, roles, meta, meta.version, meta.lastModified, urn:ietf:params:scim:schemas:core:2.0:User:id, urn:ietf:params:scim:schemas:core:2.0:User:userName, urn:ietf:params:scim:schemas:core:2.0:User:displayName, urn:ietf:params:scim:schemas:core:2.0:User:title, urn:ietf:params:scim:schemas:core:2.0:User:active, urn:ietf:params:scim:schemas:core:2.0:User:externalId, urn:ietf:params:scim:schemas:core:2.0:User:phoneNumbers, urn:ietf:params:scim:schemas:core:2.0:User:emails, urn:ietf:params:scim:schemas:core:2.0:User:groups, urn:ietf:params:scim:schemas:core:2.0:User:roles, urn:ietf:params:scim:schemas:core:2.0:User:meta, urn:ietf:params:scim:schemas:core:2.0:User:meta.version, urn:ietf:params:scim:schemas:core:2.0:User:meta.lastModified, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:division, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:department, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:manager, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:manager.value, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:employeeNumber, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:dateHire, urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User, urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User:routingSkills, urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User:routingLanguages, urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User:externalIds
   */
  attributes?: string[];
  /**
   * Indicates which attributes to exclude. Returns the default attributes minus "excludedAttributes". Always returns the "id", "userName", "active", and "meta" attributes. Use "excludedAttributes" to avoid expensive secondary calls for the default attributes.
   * Allowed values: id, userName, displayName, title, active, externalId, phoneNumbers, emails, groups, roles, meta, meta.version, meta.lastModified, urn:ietf:params:scim:schemas:core:2.0:User:id, urn:ietf:params:scim:schemas:core:2.0:User:userName, urn:ietf:params:scim:schemas:core:2.0:User:displayName, urn:ietf:params:scim:schemas:core:2.0:User:title, urn:ietf:params:scim:schemas:core:2.0:User:active, urn:ietf:params:scim:schemas:core:2.0:User:externalId, urn:ietf:params:scim:schemas:core:2.0:User:phoneNumbers, urn:ietf:params:scim:schemas:core:2.0:User:emails, urn:ietf:params:scim:schemas:core:2.0:User:groups, urn:ietf:params:scim:schemas:core:2.0:User:roles, urn:ietf:params:scim:schemas:core:2.0:User:meta, urn:ietf:params:scim:schemas:core:2.0:User:meta.version, urn:ietf:params:scim:schemas:core:2.0:User:meta.lastModified, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:division, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:department, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:manager, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:manager.value, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:employeeNumber, urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:dateHire, urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User, urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User:routingSkills, urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User:routingLanguages, urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User:externalIds
   */
  excludedAttributes?: string[];
  /**
   * Filters results. If nothing is specified, returns all active users. Examples of valid values: "id eq 857449b0-d9e7-4cd0-acbf-a6adfb9ef1e9", "userName eq search@sample.org", "manager eq 16e10e2f-1136-43fe-bb84-eac073168a49", "email eq search@sample.org", "division eq divisionName", "externalId eq 167844", "active eq false", "employeeNumber eq 9876543210".
   */
  filter?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getScimV2Users calls the GET /api/v2/scim/v2/users endpoint. Get a list of users
 * 
 * To return all active users, do not use the filter parameter. To return inactive users, set the filter parameter to "active eq false". By default, returns SCIM attributes "externalId", "enterprise-user:manager", and "roles". To exclude these attributes, set the attributes parameter to "id,active" or the excludeAttributes parameter to "externalId,roles,urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:division".
 */
export declare function getScimV2Users(
  client: GenesysPKCEClient,
  options?: getScimV2UsersOptions
): Promise<ScimUserListResponse>;

/** Options for {@link patchScimGroup}. */
export interface patchScimGroupOptions {
  /**
   * The ETag of a resource in double quotes. Returned as header and meta.version with initial call to GET /api/v2/scim/groups/{groupId}. Example: "42". If the ETag is different from the version on the server, returns 400 with a "scimType" of "invalidVers".
   */
  ifMatch?: string;
  /**
   * Indicates which attributes to include. Returns these attributes and the "id", "active", and "meta" attributes. Use "attributes" to avoid expensive secondary calls for the default attributes.
   * Allowed values: id, displayName, members, externalId, meta, meta.version, meta.lastModified, urn:ietf:params:scim:schemas:core:2.0:Group:id, urn:ietf:params:scim:schemas:core:2.0:Group:meta, urn:ietf:params:scim:schemas:core:2.0:Group:meta.version, urn:ietf:params:scim:schemas:core:2.0:Group:meta.lastModified, urn:ietf:params:scim:schemas:core:2.0:Group:displayName, urn:ietf:params:scim:schemas:core:2.0:Group:members, urn:ietf:params:scim:schemas:core:2.0:Group:externalId
   */
  attributes?: string[];
  /**
   * Indicates which attributes to exclude. Returns the default attributes minus "excludedAttributes". Always returns "id", "active", and "meta" attributes. Use "excludedAttributes" to avoid expensive secondary calls for the default attributes.
   * Allowed values: id, displayName, members, externalId, meta, meta.version, meta.lastModified, urn:ietf:params:scim:schemas:core:2.0:Group:id, urn:ietf:params:scim:schemas:core:2.0:Group:meta, urn:ietf:params:scim:schemas:core:2.0:Group:meta.version, urn:ietf:params:scim:schemas:core:2.0:Group:meta.lastModified, urn:ietf:params:scim:schemas:core:2.0:Group:displayName, urn:ietf:params:scim:schemas:core:2.0:Group:members, urn:ietf:params:scim:schemas:core:2.0:Group:externalId
   */
  excludedAttributes?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchScimGroup calls the PATCH /api/v2/scim/groups/{groupId} endpoint. Modify a group
 */
export declare function patchScimGroup(
  client: GenesysPKCEClient,
  groupId: string,
  body: ScimV2PatchRequest,
  options?: patchScimGroupOptions
): Promise<ScimV2Group>;

/** Options for {@link patchScimUser}. */
export interface patchScimUserOptions {
  /**
   * The ETag of a resource in double quotes. Returned as header and meta.version with initial call to GET /api/v2/scim/users/{userId}. Example: "42". If the ETag is different from the version on the server, returns 400 with a "scimType" of "invalidVers".
   */
  ifMatch?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchScimUser calls the PATCH /api/v2/scim/users/{userId} endpoint. Modify a user
 */
export declare function patchScimUser(
  client: GenesysPKCEClient,
  userId: string,
  body: ScimV2PatchRequest,
  options?: patchScimUserOptions
): Promise<ScimV2User>;

/** Options for {@link patchScimV2Group}. */
export interface patchScimV2GroupOptions {
  /**
   * The ETag of a resource in double quotes. Returned as header and meta.version with initial call to GET /api/v2/scim/v2/groups/{groupId}. Example: "42". If the ETag is different from the version on the server, returns 400 with a "scimType" of "invalidVers".
   */
  ifMatch?: string;
  /**
   * Indicates which attributes to include. Returns these attributes and the "id", "active", and "meta" attributes. Use "attributes" to avoid expensive secondary calls for the default attributes.
   * Allowed values: id, displayName, members, externalId, meta, meta.version, meta.lastModified, urn:ietf:params:scim:schemas:core:2.0:Group:id, urn:ietf:params:scim:schemas:core:2.0:Group:meta, urn:ietf:params:scim:schemas:core:2.0:Group:meta.version, urn:ietf:params:scim:schemas:core:2.0:Group:meta.lastModified, urn:ietf:params:scim:schemas:core:2.0:Group:displayName, urn:ietf:params:scim:schemas:core:2.0:Group:members, urn:ietf:params:scim:schemas:core:2.0:Group:externalId
   */
  attributes?: string[];
  /**
   * Indicates which attributes to exclude. Returns the default attributes minus "excludedAttributes". Always returns "id", "active", and "meta" attributes. Use "excludedAttributes" to avoid expensive secondary calls for the default attributes.
   * Allowed values: id, displayName, members, externalId, meta, meta.version, meta.lastModified, urn:ietf:params:scim:schemas:core:2.0:Group:id, urn:ietf:params:scim:schemas:core:2.0:Group:meta, urn:ietf:params:scim:schemas:core:2.0:Group:meta.version, urn:ietf:params:scim:schemas:core:2.0:Group:meta.lastModified, urn:ietf:params:scim:schemas:core:2.0:Group:displayName, urn:ietf:params:scim:schemas:core:2.0:Group:members, urn:ietf:params:scim:schemas:core:2.0:Group:externalId
   */
  excludedAttributes?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchScimV2Group calls the PATCH /api/v2/scim/v2/groups/{groupId} endpoint. Modify a group
 */
export declare function patchScimV2Group(
  client: GenesysPKCEClient,
  groupId: string,
  body: ScimV2PatchRequest,
  options?: patchScimV2GroupOptions
): Promise<ScimV2Group>;

/** Options for {@link patchScimV2User}. */
export interface patchScimV2UserOptions {
  /**
   * The ETag of a resource in double quotes. Returned as header and meta.version with initial call to GET /api/v2/scim/v2/users/{userId}. Example: "42". If the ETag is different from the version on the server, returns 400 with a "scimType" of "invalidVers".
   */
  ifMatch?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchScimV2User calls the PATCH /api/v2/scim/v2/users/{userId} endpoint. Modify a user
 */
export declare function patchScimV2User(
  client: GenesysPKCEClient,
  userId: string,
  body: ScimV2PatchRequest,
  options?: patchScimV2UserOptions
): Promise<ScimV2User>;

/** Options for {@link postScimUsers}. */
export interface postScimUsersOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postScimUsers calls the POST /api/v2/scim/users endpoint. Create a user
 */
export declare function postScimUsers(
  client: GenesysPKCEClient,
  body: ScimV2CreateUser,
  options?: postScimUsersOptions
): Promise<ScimV2User>;

/** Options for {@link postScimV2Users}. */
export interface postScimV2UsersOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postScimV2Users calls the POST /api/v2/scim/v2/users endpoint. Create a user
 */
export declare function postScimV2Users(
  client: GenesysPKCEClient,
  body: ScimV2CreateUser,
  options?: postScimV2UsersOptions
): Promise<ScimV2User>;

/** Options for {@link putScimGroup}. */
export interface putScimGroupOptions {
  /**
   * The ETag of a resource in double quotes. Returned as header and meta.version with initial call to GET /api/v2/scim/groups/{groupId}. Example: "42". If the ETag is different from the version on the server, returns 400 with a "scimType" of "invalidVers".
   */
  ifMatch?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putScimGroup calls the PUT /api/v2/scim/groups/{groupId} endpoint. Replace a group
 */
export declare function putScimGroup(
  client: GenesysPKCEClient,
  groupId: string,
  body: ScimV2Group,
  options?: putScimGroupOptions
): Promise<ScimV2Group>;

/** Options for {@link putScimUser}. */
export interface putScimUserOptions {
  /**
   * The ETag of a resource in double quotes. Returned as header and meta.version with initial call to GET /api/v2/scim/users/{userId}. Example: "42". If the ETag is different from the version on the server, returns 400 with a "scimType" of "invalidVers".
   */
  ifMatch?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putScimUser calls the PUT /api/v2/scim/users/{userId} endpoint. Replace a user
 */
export declare function putScimUser(
  client: GenesysPKCEClient,
  userId: string,
  body: ScimV2User,
  options?: putScimUserOptions
): Promise<ScimV2User>;

/** Options for {@link putScimV2Group}. */
export interface putScimV2GroupOptions {
  /**
   * The ETag of a resource in double quotes. Returned as header and meta.version with initial call to GET /api/v2/scim/v2/groups/{groupId}. Example: "42". If the ETag is different from the version on the server, returns 400 with a "scimType" of "invalidVers".
   */
  ifMatch?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putScimV2Group calls the PUT /api/v2/scim/v2/groups/{groupId} endpoint. Replace a group
 */
export declare function putScimV2Group(
  client: GenesysPKCEClient,
  groupId: string,
  body: ScimV2Group,
  options?: putScimV2GroupOptions
): Promise<ScimV2Group>;

/** Options for {@link putScimV2User}. */
export interface putScimV2UserOptions {
  /**
   * The ETag of a resource in double quotes. Returned as header and meta.version with initial call to GET /api/v2/scim/v2/users/{userId}. Example: "42". If the ETag is different from the version on the server, returns 400 with a "scimType" of "invalidVers".
   */
  ifMatch?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putScimV2User calls the PUT /api/v2/scim/v2/users/{userId} endpoint. Replace a user
 */
export declare function putScimV2User(
  client: GenesysPKCEClient,
  userId: string,
  body: ScimV2User,
  options?: putScimV2UserOptions
): Promise<ScimV2User>;

