import type { GenesysPKCEClient } from './client.min.js';

export interface Empty {
}

export interface JsonNode {
}

export interface Manager {
  $ref?: string;
  value?: string;
}

export interface ScimConfigResourceType {
  description?: string;
  endpoint?: string;
  id?: string;
  meta?: ScimMetadata;
  name?: string;
  schema?: string;
  schemaExtensions?: ScimConfigResourceTypeSchemaExtension[];
  schemas?: string[];
}

export interface ScimConfigResourceTypeSchemaExtension {
  required?: boolean;
  schema?: string;
}

export interface ScimConfigResourceTypesListResponse {
  Resources?: ScimConfigResourceType[];
  itemsPerPage?: number;
  schemas?: string[];
  startIndex?: number;
  totalResults?: number;
}

export interface ScimEmail {
  primary?: boolean;
  type?: "work" | "other";
  value?: string;
}

export interface ScimGenesysUserExternalId {
  authority: string;
  value: string;
}

export interface ScimGroupListResponse {
  Resources?: ScimV2Group[];
  itemsPerPage?: number;
  schemas?: string[];
  startIndex?: number;
  totalResults?: number;
}

export interface ScimMetadata {
  lastModified?: string;
  location?: string;
  resourceType?: "User" | "Group" | "ServiceProviderConfig" | "ResourceType" | "Schema";
  version?: string;
}

export interface ScimPhoneNumber {
  primary?: boolean;
  type?: "work" | "work2" | "work3" | "work4" | "home" | "mobile" | "other" | "microsoftteams" | "zoomphone" | "eightbyeight" | "ringcentral";
  value?: string;
}

export interface ScimServiceProviderConfig {
  authenticationSchemes?: ScimServiceProviderConfigAuthenticationScheme[];
  bulk?: ScimServiceProviderConfigBulkFeature;
  changePassword?: ScimServiceProviderConfigSimpleFeature;
  documentationUri?: string;
  etag?: ScimServiceProviderConfigSimpleFeature;
  filter?: ScimServiceProviderConfigFilterFeature;
  meta?: ScimMetadata;
  patch?: ScimServiceProviderConfigSimpleFeature;
  schemas?: string[];
  sort?: ScimServiceProviderConfigSimpleFeature;
}

export interface ScimServiceProviderConfigAuthenticationScheme {
  description: string;
  documentationUri?: string;
  name: string;
  primary?: boolean;
  specUri?: string;
  type: "oauth" | "oauth2" | "oauthbearertoken" | "httpbasic" | "httpdigest";
}

export interface ScimServiceProviderConfigBulkFeature {
  maxOperations?: number;
  maxPayloadSize?: number;
  supported?: boolean;
}

export interface ScimServiceProviderConfigFilterFeature {
  maxResults?: number;
  supported?: boolean;
}

export interface ScimServiceProviderConfigSimpleFeature {
  supported?: boolean;
}

export interface ScimUserExtensions {
  externalIds?: ScimGenesysUserExternalId[];
  routingLanguages?: ScimUserRoutingLanguage[];
  routingSkills?: ScimUserRoutingSkill[];
}

export interface ScimUserListResponse {
  Resources?: ScimV2User[];
  itemsPerPage?: number;
  schemas?: string[];
  startIndex?: number;
  totalResults?: number;
}

export interface ScimUserRole {
  value?: string;
}

export interface ScimUserRoutingLanguage {
  name: string;
  proficiency?: number;
}

export interface ScimUserRoutingSkill {
  name: string;
  proficiency?: number;
}

export interface ScimV2CreateUser {
  "urn:ietf:params:scim:schemas:extension:enterprise:2.0:User"?: ScimV2EnterpriseUser;
  "urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User"?: ScimUserExtensions;
  active?: boolean;
  displayName: string;
  emails?: ScimEmail[];
  externalId?: string;
  groups?: ScimV2GroupReference[];
  password?: string;
  phoneNumbers?: ScimPhoneNumber[];
  roles?: ScimUserRole[];
  schemas?: string[];
  title?: string;
  userName: string;
}

export interface ScimV2EnterpriseUser {
  dateHire?: string;
  department?: string;
  division?: string;
  employeeNumber?: string;
  manager?: Manager;
}

export interface ScimV2Group {
  displayName: string;
  externalId?: string;
  id?: string;
  members?: ScimV2MemberReference[];
  meta?: ScimMetadata;
  schemas?: string[];
}

export interface ScimV2GroupReference {
  $ref?: string;
  type?: "User" | "Group" | "ServiceProviderConfig" | "ResourceType" | "Schema";
  value?: string;
}

export interface ScimV2MemberReference {
  $ref?: string;
  type?: "User" | "Group" | "ServiceProviderConfig" | "ResourceType" | "Schema";
  value?: string;
}

export interface ScimV2PatchOperation {
  op: "add" | "replace" | "remove";
  path?: string;
  value?: JsonNode;
}

export interface ScimV2PatchRequest {
  Operations?: ScimV2PatchOperation[];
  schemas: string[];
}

export interface ScimV2SchemaAttribute {
  canonicalValues?: string[];
  caseExact?: boolean;
  description?: string;
  multiValued?: boolean;
  mutability?: "readWrite" | "readOnly" | "immutable" | "writeOnly";
  name?: string;
  referenceTypes?: string[];
  required?: boolean;
  returned?: "always" | "never" | "default" | "request";
  subAttributes?: ScimV2SchemaAttribute[];
  type?: "string" | "boolean" | "decimal" | "integer" | "dateTime" | "reference" | "complex";
  uniqueness?: "none" | "server" | "global";
}

export interface ScimV2SchemaDefinition {
  attributes?: ScimV2SchemaAttribute[];
  description?: string;
  id?: string;
  meta?: ScimMetadata;
  name?: string;
}

export interface ScimV2SchemaListResponse {
  Resources?: ScimV2SchemaDefinition[];
  itemsPerPage?: number;
  schemas?: string[];
  startIndex?: number;
  totalResults?: number;
}

export interface ScimV2User {
  "urn:ietf:params:scim:schemas:extension:enterprise:2.0:User"?: ScimV2EnterpriseUser;
  "urn:ietf:params:scim:schemas:extension:genesys:purecloud:2.0:User"?: ScimUserExtensions;
  active?: boolean;
  displayName?: string;
  emails?: ScimEmail[];
  externalId?: string;
  groups?: ScimV2GroupReference[];
  id?: string;
  meta?: ScimMetadata;
  password?: string;
  phoneNumbers?: ScimPhoneNumber[];
  roles?: ScimUserRole[];
  schemas?: string[];
  title?: string;
  userName?: string;
}

export interface deleteScimUserOptions {
  ifMatch?: string;
  signal?: AbortSignal;
}
export declare function deleteScimUser(
  client: GenesysPKCEClient,
  userId: string,
  options?: deleteScimUserOptions
): Promise<Empty>;

export interface deleteScimV2UserOptions {
  ifMatch?: string;
  signal?: AbortSignal;
}
export declare function deleteScimV2User(
  client: GenesysPKCEClient,
  userId: string,
  options?: deleteScimV2UserOptions
): Promise<Empty>;

export interface getScimGroupOptions {
  attributes?: string[];
  excludedAttributes?: string[];
  ifNoneMatch?: string;
  signal?: AbortSignal;
}
export declare function getScimGroup(
  client: GenesysPKCEClient,
  groupId: string,
  options?: getScimGroupOptions
): Promise<ScimV2Group>;

export interface getScimGroupsOptions {
  startIndex?: number;
  count?: number;
  attributes?: string[];
  excludedAttributes?: string[];
  filter?: string;
  signal?: AbortSignal;
}
export declare function getScimGroups(
  client: GenesysPKCEClient,
  options?: getScimGroupsOptions
): Promise<ScimGroupListResponse>;

export interface getScimResourcetypeOptions {
  signal?: AbortSignal;
}
export declare function getScimResourcetype(
  client: GenesysPKCEClient,
  resourceType: string,
  options?: getScimResourcetypeOptions
): Promise<ScimConfigResourceType>;

export interface getScimResourcetypesOptions {
  signal?: AbortSignal;
}
export declare function getScimResourcetypes(
  client: GenesysPKCEClient,
  options?: getScimResourcetypesOptions
): Promise<ScimConfigResourceTypesListResponse>;

export interface getScimSchemaOptions {
  signal?: AbortSignal;
}
export declare function getScimSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: getScimSchemaOptions
): Promise<ScimV2SchemaDefinition>;

export interface getScimSchemasOptions {
  filter?: string;
  signal?: AbortSignal;
}
export declare function getScimSchemas(
  client: GenesysPKCEClient,
  options?: getScimSchemasOptions
): Promise<ScimV2SchemaListResponse>;

export interface getScimServiceproviderconfigOptions {
  ifNoneMatch?: string;
  signal?: AbortSignal;
}
export declare function getScimServiceproviderconfig(
  client: GenesysPKCEClient,
  options?: getScimServiceproviderconfigOptions
): Promise<ScimServiceProviderConfig>;

export interface getScimUserOptions {
  attributes?: string[];
  excludedAttributes?: string[];
  ifNoneMatch?: string;
  signal?: AbortSignal;
}
export declare function getScimUser(
  client: GenesysPKCEClient,
  userId: string,
  options?: getScimUserOptions
): Promise<ScimV2User>;

export interface getScimUsersOptions {
  startIndex?: number;
  count?: number;
  attributes?: string[];
  excludedAttributes?: string[];
  filter?: string;
  signal?: AbortSignal;
}
export declare function getScimUsers(
  client: GenesysPKCEClient,
  options?: getScimUsersOptions
): Promise<ScimUserListResponse>;

export interface getScimV2GroupOptions {
  attributes?: string[];
  excludedAttributes?: string[];
  ifNoneMatch?: string;
  signal?: AbortSignal;
}
export declare function getScimV2Group(
  client: GenesysPKCEClient,
  groupId: string,
  options?: getScimV2GroupOptions
): Promise<ScimV2Group>;

export interface getScimV2GroupsOptions {
  startIndex?: number;
  count?: number;
  attributes?: string[];
  excludedAttributes?: string[];
  signal?: AbortSignal;
}
export declare function getScimV2Groups(
  client: GenesysPKCEClient,
  filter: string,
  options?: getScimV2GroupsOptions
): Promise<ScimGroupListResponse>;

export interface getScimV2ResourcetypeOptions {
  signal?: AbortSignal;
}
export declare function getScimV2Resourcetype(
  client: GenesysPKCEClient,
  resourceType: string,
  options?: getScimV2ResourcetypeOptions
): Promise<ScimConfigResourceType>;

export interface getScimV2ResourcetypesOptions {
  signal?: AbortSignal;
}
export declare function getScimV2Resourcetypes(
  client: GenesysPKCEClient,
  options?: getScimV2ResourcetypesOptions
): Promise<ScimConfigResourceTypesListResponse>;

export interface getScimV2SchemaOptions {
  signal?: AbortSignal;
}
export declare function getScimV2Schema(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: getScimV2SchemaOptions
): Promise<ScimV2SchemaDefinition>;

export interface getScimV2SchemasOptions {
  filter?: string;
  signal?: AbortSignal;
}
export declare function getScimV2Schemas(
  client: GenesysPKCEClient,
  options?: getScimV2SchemasOptions
): Promise<ScimV2SchemaListResponse>;

export interface getScimV2ServiceproviderconfigOptions {
  ifNoneMatch?: string;
  signal?: AbortSignal;
}
export declare function getScimV2Serviceproviderconfig(
  client: GenesysPKCEClient,
  options?: getScimV2ServiceproviderconfigOptions
): Promise<ScimServiceProviderConfig>;

export interface getScimV2UserOptions {
  attributes?: string[];
  excludedAttributes?: string[];
  ifNoneMatch?: string;
  signal?: AbortSignal;
}
export declare function getScimV2User(
  client: GenesysPKCEClient,
  userId: string,
  options?: getScimV2UserOptions
): Promise<ScimV2User>;

export interface getScimV2UsersOptions {
  startIndex?: number;
  count?: number;
  attributes?: string[];
  excludedAttributes?: string[];
  filter?: string;
  signal?: AbortSignal;
}
export declare function getScimV2Users(
  client: GenesysPKCEClient,
  options?: getScimV2UsersOptions
): Promise<ScimUserListResponse>;

export interface patchScimGroupOptions {
  ifMatch?: string;
  attributes?: string[];
  excludedAttributes?: string[];
  signal?: AbortSignal;
}
export declare function patchScimGroup(
  client: GenesysPKCEClient,
  groupId: string,
  body: ScimV2PatchRequest,
  options?: patchScimGroupOptions
): Promise<ScimV2Group>;

export interface patchScimUserOptions {
  ifMatch?: string;
  signal?: AbortSignal;
}
export declare function patchScimUser(
  client: GenesysPKCEClient,
  userId: string,
  body: ScimV2PatchRequest,
  options?: patchScimUserOptions
): Promise<ScimV2User>;

export interface patchScimV2GroupOptions {
  ifMatch?: string;
  attributes?: string[];
  excludedAttributes?: string[];
  signal?: AbortSignal;
}
export declare function patchScimV2Group(
  client: GenesysPKCEClient,
  groupId: string,
  body: ScimV2PatchRequest,
  options?: patchScimV2GroupOptions
): Promise<ScimV2Group>;

export interface patchScimV2UserOptions {
  ifMatch?: string;
  signal?: AbortSignal;
}
export declare function patchScimV2User(
  client: GenesysPKCEClient,
  userId: string,
  body: ScimV2PatchRequest,
  options?: patchScimV2UserOptions
): Promise<ScimV2User>;

export interface postScimUsersOptions {
  signal?: AbortSignal;
}
export declare function postScimUsers(
  client: GenesysPKCEClient,
  body: ScimV2CreateUser,
  options?: postScimUsersOptions
): Promise<ScimV2User>;

export interface postScimV2UsersOptions {
  signal?: AbortSignal;
}
export declare function postScimV2Users(
  client: GenesysPKCEClient,
  body: ScimV2CreateUser,
  options?: postScimV2UsersOptions
): Promise<ScimV2User>;

export interface putScimGroupOptions {
  ifMatch?: string;
  signal?: AbortSignal;
}
export declare function putScimGroup(
  client: GenesysPKCEClient,
  groupId: string,
  body: ScimV2Group,
  options?: putScimGroupOptions
): Promise<ScimV2Group>;

export interface putScimUserOptions {
  ifMatch?: string;
  signal?: AbortSignal;
}
export declare function putScimUser(
  client: GenesysPKCEClient,
  userId: string,
  body: ScimV2User,
  options?: putScimUserOptions
): Promise<ScimV2User>;

export interface putScimV2GroupOptions {
  ifMatch?: string;
  signal?: AbortSignal;
}
export declare function putScimV2Group(
  client: GenesysPKCEClient,
  groupId: string,
  body: ScimV2Group,
  options?: putScimV2GroupOptions
): Promise<ScimV2Group>;

export interface putScimV2UserOptions {
  ifMatch?: string;
  signal?: AbortSignal;
}
export declare function putScimV2User(
  client: GenesysPKCEClient,
  userId: string,
  body: ScimV2User,
  options?: putScimV2UserOptions
): Promise<ScimV2User>;

