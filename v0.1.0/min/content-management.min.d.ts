import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface Attribute {
  createdBy?: DomainEntityRef;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  id?: string;
  modifiedBy?: DomainEntityRef;
  name: string;
  selfUri?: string;
  version?: number;
}

export interface AttributeFilterItem {
  id?: string;
  operator?: "IN" | "RANGE" | "EQUALS" | "NOTEQUALS" | "LESSTHAN" | "LESSTHANEQUALS" | "GREATERTHAN" | "GREATERTHANEQUALS" | "CONTAINS";
  values?: string[];
}

export interface Biography {
  biography?: string;
  education?: Education[];
  hobbies?: string[];
  interests?: string[];
  spouse?: string;
}

export interface Chat {
  jabberId?: string;
}

export interface CommandStatus {
  commandType?: "UPLOAD" | "COPYDOCUMENT" | "MOVEDOCUMENT" | "DELETEWORKSPACE" | "DELETEDOCUMENT" | "DELETETAG" | "UPDATETAG" | "REINDEX" | "CLEANUP" | "REPLACEDOCUMENT";
  document?: Document;
  expiration?: string;
  id?: string;
  name?: string;
  selfUri?: string;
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
  address?: string;
  countryCode?: string;
  display?: string;
  extension?: string;
  integration?: string;
  mediaType?: "PHONE" | "EMAIL" | "SMS";
  type?: "PRIMARY" | "WORK" | "WORK2" | "WORK3" | "WORK4" | "HOME" | "MOBILE" | "MAIN" | "OTHER";
}

export interface ContentFilterItem {
  name?: string;
  operator?: "IN" | "RANGE" | "EQUALS" | "NOTEQUALS" | "LESSTHAN" | "LESSTHANEQUALS" | "GREATERTHAN" | "GREATERTHANEQUALS" | "CONTAINS";
  type?: "NUMBER" | "STRING" | "DATE" | "BOOLEAN" | "LIST";
  values?: string[];
}

export interface CreateShareRequest {
  member?: SharedEntity;
  memberType?: "USER" | "GROUP" | "PUBLIC";
  members?: CreateShareRequestMember[];
  sharedEntity: SharedEntity;
  sharedEntityType: "DOCUMENT";
}

export interface CreateShareRequestMember {
  member?: MemberEntity;
  memberType?: "USER" | "GROUP" | "PUBLIC";
}

export interface CreateShareResponse {
  failed?: Share[];
  id?: string;
  member?: DomainEntityRef;
  memberType?: "USER" | "GROUP" | "PUBLIC";
  name?: string;
  selfUri?: string;
  sharedBy?: DomainEntityRef;
  sharedEntity?: DomainEntityRef;
  sharedEntityType?: "DOCUMENT";
  succeeded?: Share[];
  workspace?: DomainEntityRef;
}

export interface Division {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface Document {
  acl?: string[];
  attributes?: DocumentAttribute[];
  callerAddress?: string;
  changeNumber?: number;
  contentLength?: number;
  contentType?: string;
  contentUri?: string;
  createdBy?: DomainEntityRef;
  dateCreated?: string;
  dateModified?: string;
  dateUploaded?: string;
  downloadSharingUri?: string;
  filename?: string;
  id?: string;
  lockInfo?: LockInfo;
  name?: string;
  pageCount?: number;
  read?: boolean;
  receiverAddress?: string;
  selfUri?: string;
  sharingStatus?: "NONE" | "LIMITED" | "PUBLIC";
  sharingUri?: string;
  systemType?: "DOCUMENT" | "FAX" | "RECORDING";
  tagValues?: TagValue[];
  tags?: string[];
  thumbnails?: DocumentThumbnail[];
  uploadDestinationUri?: string;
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
  name: string;
  read?: boolean;
  removeAttributes?: string[];
  removeTagIds?: string[];
  removeTags?: string[];
  updateAttributes?: DocumentAttribute[];
}

export interface DocumentUpload {
  name: string;
  tagIds?: string[];
  tags?: string[];
  workspace: DomainEntityRef;
}

export interface DomainEntity {
  id?: string;
  name?: string;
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
  id?: string;
  name?: string;
}

export interface DownloadResponse {
  contentLocationUri?: string;
  id?: string;
  imageUri?: string;
  resultUri?: string;
  selfUri?: string;
  state?: "Running" | "Completed";
  thumbnails?: DocumentThumbnail[];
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

export interface FacetEntry {
  attribute?: TermAttribute;
  missing?: number;
  other?: number;
  statistics?: FacetStatistics;
  termCount?: number;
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
  dateMax?: string;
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
  time?: string;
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

export interface LockInfo {
  action?: "UPDATE" | "DELETE" | "COPY" | "MOVE" | "REPLACE" | "THUMBNAIL" | "TEXT_EXTRACTION";
  dateCreated?: string;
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
  id?: string;
  name?: string;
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
  uploadMethod?: "SINGLE_PUT" | "MULTIPART_POST";
  uploadStatus?: DomainEntityRef;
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

export interface RoutingStatus {
  startTime?: string;
  status?: "OFF_QUEUE" | "IDLE" | "INTERACTING" | "NOT_RESPONDING" | "COMMUNICATING";
  userId?: string;
}

export interface SecurityProfile {
  id?: string;
  name?: string;
  permissions?: string[];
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
  id?: string;
  member?: DomainEntityRef;
  memberType?: "USER" | "GROUP" | "PUBLIC";
  name?: string;
  selfUri?: string;
  sharedBy?: DomainEntityRef;
  sharedEntity?: DomainEntityRef;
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
  id?: string;
  inUse?: boolean;
  name: string;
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
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: WritableDivision;
  id?: string;
  memberCount?: number;
  name: string;
  selfUri?: string;
}

export interface TermAttribute {
  id?: string;
  name?: string;
  type?: "NUMBER" | "STRING" | "DATE" | "BOOLEAN" | "LIST";
}

export interface Usage {
  types?: UsageItem[];
}

export interface UsageItem {
  totalDocumentByteCount?: number;
  totalDocumentCount?: number;
  type?: "RECORDING" | "FAX" | "DOCUMENT" | "ALL";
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

export interface WorkPlanBidRanks {
  biddingTieBreaker?: string;
  id?: string;
  selfUri?: string;
  workPlanBiddingPerformance?: number;
}

export interface Workspace {
  acl?: string[];
  bucket?: string;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  id?: string;
  isCurrentUserWorkspace?: boolean;
  name: string;
  selfUri?: string;
  summary?: WorkspaceSummary;
  type?: "USER" | "GROUP";
  user?: DomainEntityRef;
}

export interface WorkspaceCreate {
  bucket?: string;
  description?: string;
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
  id?: string;
  member?: DomainEntityRef;
  memberType: "USER" | "GROUP";
  name?: string;
  securityProfile?: SecurityProfile;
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
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface deleteContentmanagementDocumentOptions {
  override?: boolean;
  signal?: AbortSignal;
}
export declare function deleteContentmanagementDocument(
  client: GenesysPKCEClient,
  documentId: string,
  options?: deleteContentmanagementDocumentOptions
): Promise<void>;

export interface deleteContentmanagementShareOptions {
  signal?: AbortSignal;
}
export declare function deleteContentmanagementShare(
  client: GenesysPKCEClient,
  shareId: string,
  options?: deleteContentmanagementShareOptions
): Promise<void>;

export interface deleteContentmanagementStatusStatusIdOptions {
  signal?: AbortSignal;
}
export declare function deleteContentmanagementStatusStatusId(
  client: GenesysPKCEClient,
  statusId: string,
  options?: deleteContentmanagementStatusStatusIdOptions
): Promise<void>;

export interface deleteContentmanagementWorkspaceOptions {
  moveChildrenToWorkspaceId?: string;
  signal?: AbortSignal;
}
export declare function deleteContentmanagementWorkspace(
  client: GenesysPKCEClient,
  workspaceId: string,
  options?: deleteContentmanagementWorkspaceOptions
): Promise<void>;

export interface deleteContentmanagementWorkspaceMemberOptions {
  signal?: AbortSignal;
}
export declare function deleteContentmanagementWorkspaceMember(
  client: GenesysPKCEClient,
  workspaceId: string,
  memberId: string,
  options?: deleteContentmanagementWorkspaceMemberOptions
): Promise<void>;

export interface deleteContentmanagementWorkspaceTagvalueOptions {
  signal?: AbortSignal;
}
export declare function deleteContentmanagementWorkspaceTagvalue(
  client: GenesysPKCEClient,
  workspaceId: string,
  tagId: string,
  options?: deleteContentmanagementWorkspaceTagvalueOptions
): Promise<void>;

export interface getContentmanagementDocumentOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getContentmanagementDocument(
  client: GenesysPKCEClient,
  documentId: string,
  options?: getContentmanagementDocumentOptions
): Promise<Document>;

export interface getContentmanagementDocumentContentOptions {
  disposition?: string;
  contentType?: string;
  signal?: AbortSignal;
}
export declare function getContentmanagementDocumentContent(
  client: GenesysPKCEClient,
  documentId: string,
  options?: getContentmanagementDocumentContentOptions
): Promise<DownloadResponse>;

export interface getContentmanagementDocumentsOptions {
  name?: string;
  expand?: string[];
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  sortOrder?: string;
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getContentmanagementDocuments(
  client: GenesysPKCEClient,
  workspaceId: string,
  options?: getContentmanagementDocumentsOptions
): Promise<DocumentEntityListing>;

/** @deprecated */
export declare function getContentmanagementDocumentsAllPages(
  client: GenesysPKCEClient,
  workspaceId: string,
  options?: getContentmanagementDocumentsOptions
): Promise<Document[]>;

export interface getContentmanagementQueryOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  sortOrder?: string;
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getContentmanagementQuery(
  client: GenesysPKCEClient,
  queryPhrase: string,
  options?: getContentmanagementQueryOptions
): Promise<QueryResults>;

export interface getContentmanagementSecurityprofileOptions {
  signal?: AbortSignal;
}
export declare function getContentmanagementSecurityprofile(
  client: GenesysPKCEClient,
  securityProfileId: string,
  options?: getContentmanagementSecurityprofileOptions
): Promise<SecurityProfile>;

export interface getContentmanagementSecurityprofilesOptions {
  signal?: AbortSignal;
}
export declare function getContentmanagementSecurityprofiles(
  client: GenesysPKCEClient,
  options?: getContentmanagementSecurityprofilesOptions
): Promise<SecurityProfileEntityListing>;

export interface getContentmanagementShareOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getContentmanagementShare(
  client: GenesysPKCEClient,
  shareId: string,
  options?: getContentmanagementShareOptions
): Promise<Share>;

export interface getContentmanagementSharedSharedIdOptions {
  disposition?: string;
  contentType?: string;
  expand?: string;
  signal?: AbortSignal;
}
export declare function getContentmanagementSharedSharedId(
  client: GenesysPKCEClient,
  sharedId: string,
  options?: getContentmanagementSharedSharedIdOptions
): Promise<SharedResponse>;

export interface getContentmanagementSharesOptions {
  entityId?: string;
  expand?: string[];
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getContentmanagementShares(
  client: GenesysPKCEClient,
  options?: getContentmanagementSharesOptions
): Promise<ShareEntityListing>;

export declare function getContentmanagementSharesAllPages(
  client: GenesysPKCEClient,
  options?: getContentmanagementSharesOptions
): Promise<Share[]>;

export interface getContentmanagementStatusOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getContentmanagementStatus(
  client: GenesysPKCEClient,
  options?: getContentmanagementStatusOptions
): Promise<CommandStatusEntityListing>;

export declare function getContentmanagementStatusAllPages(
  client: GenesysPKCEClient,
  options?: getContentmanagementStatusOptions
): Promise<CommandStatus[]>;

export interface getContentmanagementStatusStatusIdOptions {
  signal?: AbortSignal;
}
export declare function getContentmanagementStatusStatusId(
  client: GenesysPKCEClient,
  statusId: string,
  options?: getContentmanagementStatusStatusIdOptions
): Promise<CommandStatus>;

export interface getContentmanagementUsageOptions {
  signal?: AbortSignal;
}
export declare function getContentmanagementUsage(
  client: GenesysPKCEClient,
  options?: getContentmanagementUsageOptions
): Promise<Usage>;

export interface getContentmanagementWorkspaceOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getContentmanagementWorkspace(
  client: GenesysPKCEClient,
  workspaceId: string,
  options?: getContentmanagementWorkspaceOptions
): Promise<Workspace>;

export interface getContentmanagementWorkspaceDocumentsOptions {
  expand?: string[];
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getContentmanagementWorkspaceDocuments(
  client: GenesysPKCEClient,
  workspaceId: string,
  options?: getContentmanagementWorkspaceDocumentsOptions
): Promise<DocumentEntityListing>;

export declare function getContentmanagementWorkspaceDocumentsAllPages(
  client: GenesysPKCEClient,
  workspaceId: string,
  options?: getContentmanagementWorkspaceDocumentsOptions
): Promise<Document[]>;

export interface getContentmanagementWorkspaceMemberOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getContentmanagementWorkspaceMember(
  client: GenesysPKCEClient,
  workspaceId: string,
  memberId: string,
  options?: getContentmanagementWorkspaceMemberOptions
): Promise<WorkspaceMember>;

export interface getContentmanagementWorkspaceMembersOptions {
  pageSize?: number;
  pageNumber?: number;
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getContentmanagementWorkspaceMembers(
  client: GenesysPKCEClient,
  workspaceId: string,
  options?: getContentmanagementWorkspaceMembersOptions
): Promise<WorkspaceMemberEntityListing>;

export declare function getContentmanagementWorkspaceMembersAllPages(
  client: GenesysPKCEClient,
  workspaceId: string,
  options?: getContentmanagementWorkspaceMembersOptions
): Promise<WorkspaceMember[]>;

export interface getContentmanagementWorkspaceTagvalueOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getContentmanagementWorkspaceTagvalue(
  client: GenesysPKCEClient,
  workspaceId: string,
  tagId: string,
  options?: getContentmanagementWorkspaceTagvalueOptions
): Promise<TagValue>;

export interface getContentmanagementWorkspaceTagvaluesOptions {
  value?: string;
  pageSize?: number;
  pageNumber?: number;
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getContentmanagementWorkspaceTagvalues(
  client: GenesysPKCEClient,
  workspaceId: string,
  options?: getContentmanagementWorkspaceTagvaluesOptions
): Promise<TagValueEntityListing>;

export declare function getContentmanagementWorkspaceTagvaluesAllPages(
  client: GenesysPKCEClient,
  workspaceId: string,
  options?: getContentmanagementWorkspaceTagvaluesOptions
): Promise<TagValue[]>;

export interface getContentmanagementWorkspacesOptions {
  pageSize?: number;
  pageNumber?: number;
  access?: string[];
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getContentmanagementWorkspaces(
  client: GenesysPKCEClient,
  options?: getContentmanagementWorkspacesOptions
): Promise<WorkspaceEntityListing>;

export declare function getContentmanagementWorkspacesAllPages(
  client: GenesysPKCEClient,
  options?: getContentmanagementWorkspacesOptions
): Promise<Workspace[]>;

export interface postContentmanagementDocumentOptions {
  expand?: string;
  override?: boolean;
  signal?: AbortSignal;
}
export declare function postContentmanagementDocument(
  client: GenesysPKCEClient,
  documentId: string,
  body: DocumentUpdate,
  options?: postContentmanagementDocumentOptions
): Promise<Document>;

export interface postContentmanagementDocumentContentOptions {
  override?: boolean;
  signal?: AbortSignal;
}
export declare function postContentmanagementDocumentContent(
  client: GenesysPKCEClient,
  documentId: string,
  body: ReplaceRequest,
  options?: postContentmanagementDocumentContentOptions
): Promise<ReplaceResponse>;

export interface postContentmanagementDocumentsOptions {
  copySource?: string;
  moveSource?: string;
  override?: boolean;
  signal?: AbortSignal;
}
export declare function postContentmanagementDocuments(
  client: GenesysPKCEClient,
  body: DocumentUpload,
  options?: postContentmanagementDocumentsOptions
): Promise<Document>;

export interface postContentmanagementQueryOptions {
  expand?: string;
  signal?: AbortSignal;
}
export declare function postContentmanagementQuery(
  client: GenesysPKCEClient,
  body: QueryRequest,
  options?: postContentmanagementQueryOptions
): Promise<QueryResults>;

export interface postContentmanagementSharesOptions {
  signal?: AbortSignal;
}
export declare function postContentmanagementShares(
  client: GenesysPKCEClient,
  body: CreateShareRequest,
  options?: postContentmanagementSharesOptions
): Promise<CreateShareResponse>;

export interface postContentmanagementWorkspaceTagvaluesOptions {
  signal?: AbortSignal;
}
export declare function postContentmanagementWorkspaceTagvalues(
  client: GenesysPKCEClient,
  workspaceId: string,
  body: TagValue,
  options?: postContentmanagementWorkspaceTagvaluesOptions
): Promise<TagValue>;

export interface postContentmanagementWorkspaceTagvaluesQueryOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function postContentmanagementWorkspaceTagvaluesQuery(
  client: GenesysPKCEClient,
  workspaceId: string,
  body: TagQueryRequest,
  options?: postContentmanagementWorkspaceTagvaluesQueryOptions
): Promise<TagValueEntityListing>;

export interface postContentmanagementWorkspacesOptions {
  signal?: AbortSignal;
}
export declare function postContentmanagementWorkspaces(
  client: GenesysPKCEClient,
  body: WorkspaceCreate,
  options?: postContentmanagementWorkspacesOptions
): Promise<Workspace>;

export interface putContentmanagementWorkspaceOptions {
  signal?: AbortSignal;
}
export declare function putContentmanagementWorkspace(
  client: GenesysPKCEClient,
  workspaceId: string,
  body: Workspace,
  options?: putContentmanagementWorkspaceOptions
): Promise<Workspace>;

export interface putContentmanagementWorkspaceMemberOptions {
  signal?: AbortSignal;
}
export declare function putContentmanagementWorkspaceMember(
  client: GenesysPKCEClient,
  workspaceId: string,
  memberId: string,
  body: WorkspaceMember,
  options?: putContentmanagementWorkspaceMemberOptions
): Promise<WorkspaceMember>;

export interface putContentmanagementWorkspaceTagvalueOptions {
  signal?: AbortSignal;
}
export declare function putContentmanagementWorkspaceTagvalue(
  client: GenesysPKCEClient,
  workspaceId: string,
  tagId: string,
  body: TagValue,
  options?: putContentmanagementWorkspaceTagvalueOptions
): Promise<TagValue>;

