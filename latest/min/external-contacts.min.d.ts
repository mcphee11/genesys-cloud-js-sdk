import type { GenesysPKCEClient } from './client.min.js';

export interface AchievedOutcome {
  id: string;
  selfUri?: string;
}

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AppleOpaqueId {
  value?: string;
}

export interface AssignedSegment {
  id: string;
  selfUri?: string;
}

export interface Biography {
  biography?: string;
  education?: Education[];
  hobbies?: string[];
  interests?: string[];
  spouse?: string;
}

export interface Browser {
  family: string;
  featuresFlash: boolean;
  featuresJava: boolean;
  featuresPdf: boolean;
  featuresWebrtc: boolean;
  fingerprint?: string;
  isMobile?: boolean;
  lang?: string;
  version: string;
  viewHeight?: number;
  viewWidth?: number;
}

export interface BulkContactsEnrichRequest {
  entities?: ContactEnrichRequest[];
}

export interface BulkContactsEnrichResponse {
  errorCount?: number;
  errorIndexes?: number[];
  results?: BulkResponseResultExternalContactContactEnrichRequestBulkEntityErrorContactEnrichRequest[];
}

export interface BulkContactsRequest {
  entities?: ExternalContact[];
}

export interface BulkContactsResponse {
  errorCount?: number;
  errorIndexes?: number[];
  results?: BulkResponseResultExternalContactExternalContactBulkEntityErrorExternalContact[];
}

export interface BulkDeleteResponse {
  errorCount?: number;
  errorIndexes?: number[];
  results?: BulkResponseResultVoidEntityBulkEntityErrorEntity[];
}

export interface BulkEntityErrorContactEnrichRequest {
  code?: string;
  details?: BulkErrorDetail[];
  entity?: ContactEnrichRequest;
  message?: string;
  retryable?: boolean;
  status?: number;
}

export interface BulkEntityErrorEntity {
  code?: string;
  details?: BulkErrorDetail[];
  entity?: Entity;
  message?: string;
  retryable?: boolean;
  status?: number;
}

export interface BulkEntityErrorExternalContact {
  code?: string;
  details?: BulkErrorDetail[];
  entity?: ExternalContact;
  message?: string;
  retryable?: boolean;
  status?: number;
}

export interface BulkEntityErrorExternalOrganization {
  code?: string;
  details?: BulkErrorDetail[];
  entity?: ExternalOrganization;
  message?: string;
  retryable?: boolean;
  status?: number;
}

export interface BulkEntityErrorExternalOrganizationEnrichRequest {
  code?: string;
  details?: BulkErrorDetail[];
  entity?: ExternalOrganizationEnrichRequest;
  message?: string;
  retryable?: boolean;
  status?: number;
}

export interface BulkEntityErrorNote {
  code?: string;
  details?: BulkErrorDetail[];
  entity?: Note;
  message?: string;
  retryable?: boolean;
  status?: number;
}

export interface BulkEntityErrorRelationship {
  code?: string;
  details?: BulkErrorDetail[];
  entity?: Relationship;
  message?: string;
  retryable?: boolean;
  status?: number;
}

export interface BulkErrorDetail {
  fieldName?: string;
  message?: string;
  value?: string;
}

export interface BulkFetchContactsResponse {
  errorCount?: number;
  errorIndexes?: number[];
  results?: BulkResponseResultExternalContactEntityBulkEntityErrorEntity[];
}

export interface BulkFetchNotesResponse {
  errorCount?: number;
  errorIndexes?: number[];
  results?: BulkResponseResultNoteEntityBulkEntityErrorEntity[];
}

export interface BulkFetchOrganizationsResponse {
  errorCount?: number;
  errorIndexes?: number[];
  results?: BulkResponseResultExternalOrganizationEntityBulkEntityErrorEntity[];
}

export interface BulkFetchRelationshipsResponse {
  errorCount?: number;
  errorIndexes?: number[];
  results?: BulkResponseResultRelationshipEntityBulkEntityErrorEntity[];
}

export interface BulkIdsRequest {
  entities?: ExternalContactsEntity[];
}

export interface BulkNotesRequest {
  entities?: Note[];
}

export interface BulkNotesResponse {
  errorCount?: number;
  errorIndexes?: number[];
  results?: BulkResponseResultNoteNoteBulkEntityErrorNote[];
}

export interface BulkOrganizationsEnrichRequest {
  entities?: ExternalOrganizationEnrichRequest[];
}

export interface BulkOrganizationsEnrichResponse {
  errorCount?: number;
  errorIndexes?: number[];
  results?: BulkResponseResultExternalOrganizationExternalOrganizationEnrichRequestBulkEntityErrorExternalOrganizationEnrichRequest[];
}

export interface BulkOrganizationsRequest {
  entities?: ExternalOrganization[];
}

export interface BulkOrganizationsResponse {
  errorCount?: number;
  errorIndexes?: number[];
  results?: BulkResponseResultExternalOrganizationExternalOrganizationBulkEntityErrorExternalOrganization[];
}

export interface BulkRelationshipsRequest {
  entities?: Relationship[];
}

export interface BulkRelationshipsResponse {
  errorCount?: number;
  errorIndexes?: number[];
  results?: BulkResponseResultRelationshipRelationshipBulkEntityErrorRelationship[];
}

export interface BulkResponseResultExternalContactContactEnrichRequestBulkEntityErrorContactEnrichRequest {
  entity?: ExternalContact;
  error?: BulkEntityErrorContactEnrichRequest;
  id?: string;
  status?: number;
  success?: boolean;
}

export interface BulkResponseResultExternalContactEntityBulkEntityErrorEntity {
  entity?: ExternalContact;
  error?: BulkEntityErrorEntity;
  id?: string;
  status?: number;
  success?: boolean;
}

export interface BulkResponseResultExternalContactExternalContactBulkEntityErrorExternalContact {
  entity?: ExternalContact;
  error?: BulkEntityErrorExternalContact;
  id?: string;
  status?: number;
  success?: boolean;
}

export interface BulkResponseResultExternalOrganizationEntityBulkEntityErrorEntity {
  entity?: ExternalOrganization;
  error?: BulkEntityErrorEntity;
  id?: string;
  status?: number;
  success?: boolean;
}

export interface BulkResponseResultExternalOrganizationExternalOrganizationBulkEntityErrorExternalOrganization {
  entity?: ExternalOrganization;
  error?: BulkEntityErrorExternalOrganization;
  id?: string;
  status?: number;
  success?: boolean;
}

export interface BulkResponseResultExternalOrganizationExternalOrganizationEnrichRequestBulkEntityErrorExternalOrganizationEnrichRequest {
  entity?: ExternalOrganization;
  error?: BulkEntityErrorExternalOrganizationEnrichRequest;
  id?: string;
  status?: number;
  success?: boolean;
}

export interface BulkResponseResultNoteEntityBulkEntityErrorEntity {
  entity?: Note;
  error?: BulkEntityErrorEntity;
  id?: string;
  status?: number;
  success?: boolean;
}

export interface BulkResponseResultNoteNoteBulkEntityErrorNote {
  entity?: Note;
  error?: BulkEntityErrorNote;
  id?: string;
  status?: number;
  success?: boolean;
}

export interface BulkResponseResultRelationshipEntityBulkEntityErrorEntity {
  entity?: Relationship;
  error?: BulkEntityErrorEntity;
  id?: string;
  status?: number;
  success?: boolean;
}

export interface BulkResponseResultRelationshipRelationshipBulkEntityErrorRelationship {
  entity?: Relationship;
  error?: BulkEntityErrorRelationship;
  id?: string;
  status?: number;
  success?: boolean;
}

export interface BulkResponseResultVoidEntityBulkEntityErrorEntity {
  entity?: Void;
  error?: BulkEntityErrorEntity;
  id?: string;
  status?: number;
  success?: boolean;
}

export interface Chat {
  jabberId?: string;
}

export interface Cluster {
  clusterScan?: ClusterScan;
  dateCreated?: string;
  division?: StarrableDivision;
  graph?: Graph;
  id?: string;
  mergeInfo?: MergeInfo;
  selfUri?: string;
}

export interface ClusterList {
  cursors?: Cursors;
  entities?: Cluster[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface ClusterScan {
  dateCompleted?: string;
  id?: string;
  selfUri?: string;
  statistics?: ClusterScanStatistics;
}

export interface ClusterScanGraphSettings {
  automaticMergingEnabled?: boolean;
}

export interface ClusterScanList {
  cursors?: Cursors;
  entities?: ClusterScan[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface ClusterScanStatistics {
  aggregated?: ClusterStatistics;
  selfUri?: string;
}

export interface ClusterStatistics {
  totalAutomaticMergeFailures?: number;
  totalAutomaticMergeSuccesses?: number;
  totalClusters?: number;
}

export interface ConnectedQueue {
  id?: string;
  selfUri?: string;
}

export interface ConnectedUser {
  id?: string;
  selfUri?: string;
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

export interface ContactAddress {
  address1?: string;
  address2?: string;
  city?: string;
  countryCode?: string;
  postalCode?: string;
  state?: string;
}

export interface ContactAddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface ContactEnrichOptions {
  promote?: boolean;
}

export interface ContactEnrichRequest {
  action: "Merge" | "Upsert" | "Update" | "Insert";
  contact?: ExternalContact;
  division?: WritableStarrableDivision;
  fieldRules?: EnrichFieldRules;
  id?: string;
  matchingIdentifiers: ContactIdentifier[];
  options?: ContactEnrichOptions;
}

export interface ContactIdentifier {
  dateCreated?: string;
  division?: WritableStarrableDivision;
  externalSource?: ExternalSource;
  portfolioId?: string;
  type: "SocialLine" | "SocialFacebook" | "SocialTwitter" | "SocialWhatsapp" | "SocialInstagram" | "SocialWhatsappBsuid" | "AppleOpaqueId" | "Email" | "Phone" | "Cookie" | "ExternalId" | "SocialInstagramHandle";
  value: string;
}

export interface ContactIdentifierListing {
  entities?: ContactIdentifier[];
}

export interface ContactImportField {
  included: boolean;
  name: string;
}

export interface ContactImportJobEntityListing {
  cursors?: Cursors;
  entities?: ContactImportJobResponse[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface ContactImportJobMetadata {
  dryRunFailedCount?: number;
  dryRunReportDownloadUrl?: string;
  dryRunSuccessCount?: number;
  fileName?: string;
  importFailedCount?: number;
  importReportDownloadUrl?: string;
  importSuccessCount?: number;
}

export interface ContactImportJobRequest {
  division?: WritableStarrableDivision;
  settingsId: string;
}

export interface ContactImportJobResponse {
  dateCreated?: string;
  division?: StarrableDivision;
  executionStep?: "Validating" | "Validated" | "Importing";
  id?: string;
  metadata?: ContactImportJobMetadata;
  selfUri?: string;
  settings: AddressableEntityRef;
  status?: "Created" | "Running" | "Completed" | "Failed" | "Cancelled";
  statusDetails?: string;
}

export interface ContactImportJobStatusUpdateRequest {
  jobId: string;
  status: "Continue" | "Cancel" | "Retry";
}

export interface ContactImportJobStatusUpdateResponse {
  jobId?: string;
  status?: "Continue" | "Cancel" | "Retry";
}

export interface ContactImportSettings {
  dateCreated?: string;
  externalSourceId: string;
  id?: string;
  importFields: ContactImportField[];
  matchingCriteria?: string[];
  mergeContacts: boolean;
  name: string;
  selfUri?: string;
}

export interface ContactImportSettingsEntityListing {
  cursors?: Cursors;
  entities?: ContactImportSettings[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface ContactListing {
  entities?: ExternalContact[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  partialResults?: boolean;
  previousUri?: string;
  selfUri?: string;
  total?: number;
}

export interface ContactSearchOperation {
  simpleSearch?: ContactSimpleSearch;
}

export interface ContactSearchRequest {
  divisionIds?: string[];
  expand?: string[];
  operation?: ContactSearchOperation;
  pageNumber?: number;
  pageSize?: number;
}

export interface ContactSimpleSearch {
  ids?: string[];
  query?: string;
  sortOrder?: string[];
}

export interface ContactVertex {
  contact?: ExternalContact;
  vertexId?: string;
}

export interface ContactsExport {
  createdBy?: DomainEntityRef;
  dateCompletion?: string;
  dateCreated?: string;
  divisionIds?: string[];
  downloadUrl?: string;
  id?: string;
  queryConditions?: ContactsExportQueryConditions;
  resultRowCount?: number;
  selfUri?: string;
  status?: "RUNNING" | "SUCCEEDED" | "FAILED";
}

export interface ContactsExportComparisonFieldFilter {
  field: "CreateDate" | "ModifyDate";
  value: string;
}

export interface ContactsExportFieldFilter {
  field: "DivisionId" | "ContactClassification" | "ExternalOrganizationId" | "ExternalSourceId" | "SchemaId" | "SchemaVersion";
  value: string;
}

export interface ContactsExportFieldListFilter {
  field: "DivisionId" | "ContactClassification" | "ExternalOrganizationId" | "ExternalSourceId" | "SchemaId" | "SchemaVersion";
  values: string[];
}

export interface ContactsExportFilter {
  and?: ContactsExportFilter[];
  eq?: ContactsExportFieldFilter;
  gte?: ContactsExportComparisonFieldFilter;
  in?: ContactsExportFieldListFilter;
  lte?: ContactsExportComparisonFieldFilter;
  not?: ContactsExportFilter;
  or?: ContactsExportFilter[];
}

export interface ContactsExportListing {
  entities?: ContactsExport[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface ContactsExportQueryConditions {
  filters?: ContactsExportFilter;
  limit?: number;
}

export interface ContactsPatchChange {
  action: "UpdateIfEmpty" | "UpdateIfExists" | "Update" | "AppendToCollection" | "Remove" | "RemoveFromCollection";
  field: string;
  value?: Record<string, unknown>;
}

export interface ConversationAssociation {
  communicationId: string;
  conversationId: string;
  externalContactId?: string;
  mediaType: "CALL" | "CALLBACK" | "CHAT" | "COBROWSE" | "EMAIL" | "MESSAGE" | "INTERNAL_MESSAGE" | "SCREEN_MONITORING" | "SOCIAL_EXPRESSION" | "VIDEO" | "SCREENSHARE";
}

export interface ConversationChannel {
  messageType?: "Unknown" | "Sms" | "Twitter" | "Facebook" | "Line" | "WhatsApp" | "WebMessaging" | "Open" | "Instagram" | "Apple";
  platform?: string;
  type: string;
}

export interface ConversationUserDisposition {
  code: string;
  notes?: string;
  user: AddressableEntityRef;
}

export interface Coretype {
  current?: boolean;
  dateCreated?: string;
  id?: string;
  itemValidationFields?: string[];
  itemValidationLimits?: ItemValidationLimits;
  name?: string;
  schema?: Schema;
  selfUri?: string;
  validationFields?: string[];
  validationLimits?: ValidationLimits;
  version?: number;
}

export interface CoretypeListing {
  entities?: Coretype[];
  selfUri?: string;
  total?: number;
}

export interface CsvJobRequest {
  division?: WritableStarrableDivision;
  settingsId: string;
  uploadId: string;
}

export interface CsvJobResponse {
  job: AddressableEntityRef;
}

export interface CsvMappingEntry {
  sourceField: string;
  targetField: string;
  valueFormat?: "String" | "Json";
}

export interface CsvSettings {
  externalSettingsId?: string;
  id?: string;
  mappings: CsvMappingEntry[];
  selfUri?: string;
}

export interface CsvUploadDetailsResponse {
  fileName?: string;
  uploadId: string;
  validationResult: ValidationResult;
}

export interface CsvUploadPreviewResponse {
  entries: string[][];
  headers: string[];
  uploadId: string;
}

export interface CsvUploadRequest {
  fileName?: string;
  fileSize: number;
}

export interface CsvUploadResponse {
  uploadHeaders: Header[];
  uploadId: string;
  uploadUrl: string;
}

export interface CursorContactListing {
  cursors?: Cursors;
  entities?: ExternalContact[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface CursorExternalSourceListing {
  cursors?: Cursors;
  entities?: ExternalSource[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface CursorNoteListing {
  cursors?: Cursors;
  entities?: Note[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface CursorOrganizationListing {
  cursors?: Cursors;
  entities?: ExternalOrganization[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface CursorRelationshipListing {
  cursors?: Cursors;
  entities?: Relationship[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface Cursors {
  after?: string;
  before?: string;
}

export interface CustomEventAttribute {
  dataType: string;
  value: string;
}

export interface CustomEventAttributeList {
  dataType: string;
  values: string[];
}

export interface DataSchema {
  appliesTo?: string[];
  createdBy?: DomainEntityRef;
  dateCreated?: string;
  enabled?: boolean;
  id?: string;
  jsonSchema: JsonSchemaDocument;
  name?: string;
  selfUri?: string;
  version: number;
}

export interface DataSchemaListing {
  entities?: DataSchema[];
  selfUri?: string;
  total?: number;
}

export interface Device {
  category: "desktop" | "mobile" | "tablet" | "other";
  fingerprint?: string;
  isMobile: boolean;
  manufacturer?: string;
  osFamily: string;
  osVersion: string;
  screenDensity?: number;
  screenHeight?: number;
  screenWidth?: number;
  type: string;
}

export interface Division {
  id?: string;
  name?: string;
  selfUri?: string;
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

export interface Empty {
}

export interface EnrichFieldRule {
  action?: "AlwaysUseProvided" | "PreferExisting" | "PreferProvided";
  arrayAction?: "Replace" | "Extend" | "Fill";
  field?: string;
}

export interface EnrichFieldRules {
  defaultAction?: "AlwaysUseProvided" | "PreferExisting" | "PreferProvided";
  defaultArrayAction?: "Replace" | "Extend" | "Fill";
  rules?: EnrichFieldRule[];
}

export interface Entity {
  id?: string;
}

export interface ExternalContact {
  address?: ContactAddress;
  appleOpaqueIds?: AppleOpaqueId[];
  canonicalContact?: ContactAddressableEntityRef;
  cellPhone?: PhoneNumber;
  createDate?: string;
  customFields?: Record<string, Record<string, unknown>>;
  division?: WritableStarrableDivision;
  externalDataSources?: ExternalDataSource[];
  externalIds?: ExternalId[];
  externalOrganization?: ExternalOrganization;
  externalSystemUrl?: string;
  facebookId?: FacebookId;
  firstName?: string;
  homePhone?: PhoneNumber;
  id?: string;
  identifiers?: ContactIdentifier[];
  instagramId?: InstagramId;
  lastName?: string;
  lineId?: LineId;
  mergeOperation?: MergeOperation;
  mergeSet?: ContactAddressableEntityRef[];
  mergedFrom?: ContactAddressableEntityRef[];
  mergedTo?: ContactAddressableEntityRef;
  middleName?: string;
  modifyDate?: string;
  otherEmail?: string;
  otherPhone?: PhoneNumber;
  personalEmail?: string;
  salutation?: string;
  schema?: DataSchema;
  selfUri?: string;
  surveyOptOut?: boolean;
  title?: string;
  twitterId?: TwitterId;
  type?: "Ephemeral" | "Identified" | "Curated";
  whatsAppId?: WhatsAppId;
  workEmail?: string;
  workPhone?: PhoneNumber;
}

export interface ExternalContactsEntity {
  id?: string;
}

export interface ExternalContactsPatchRequest {
  changes?: ContactsPatchChange[];
}

export interface ExternalDataSource {
  platform?: "SALESFORCE";
  url?: string;
}

export interface ExternalId {
  externalSource: ExternalSource;
  value: string;
}

export interface ExternalOrganization {
  address?: ContactAddress;
  companyType?: string;
  createDate?: string;
  customFields?: Record<string, Record<string, unknown>>;
  division?: WritableStarrableDivision;
  employeeCount?: number;
  externalDataSources?: ExternalDataSource[];
  externalIds?: ExternalId[];
  externalSystemUrl?: string;
  faxNumber?: PhoneNumber;
  id?: string;
  identifiers?: ExternalOrganizationIdentifier[];
  industry?: string;
  modifyDate?: string;
  name: string;
  phoneNumber?: PhoneNumber;
  revenue?: number;
  schema?: DataSchema;
  selfUri?: string;
  tags?: string[];
  tickers?: Ticker[];
  trustor?: Trustor;
  twitterId?: TwitterId;
  websites?: string[];
}

export interface ExternalOrganizationEnrichRequest {
  action?: "Upsert" | "Update" | "Insert";
  division?: WritableStarrableDivision;
  externalOrganization?: ExternalOrganization;
  fieldRules?: EnrichFieldRules;
  id?: string;
  matchingIdentifiers?: ExternalOrganizationIdentifier[];
}

export interface ExternalOrganizationIdentifier {
  dateCreated?: string;
  division?: WritableStarrableDivision;
  externalSource?: ExternalSource;
  type: "ExternalId";
  value: string;
}

export interface ExternalOrganizationIdentifierClaimRequest {
  identifier: ExternalOrganizationIdentifier;
  operation: "Claim" | "Release";
}

export interface ExternalOrganizationIdentifierListing {
  entities?: ExternalOrganizationIdentifier[];
}

export interface ExternalOrganizationListing {
  entities?: ExternalOrganization[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  partialResults?: boolean;
  previousUri?: string;
  selfUri?: string;
  total?: number;
}

export interface ExternalOrganizationTrustorLink {
  dateCreated?: string;
  division?: WritableStarrableDivision;
  externalOrganizationId?: string;
  externalOrganizationUri?: string;
  trustorOrgId?: string;
}

export interface ExternalSource {
  active?: boolean;
  id?: string;
  linkConfiguration?: LinkConfiguration;
  name: string;
  selfUri?: string;
}

export interface FacebookId {
  displayName?: string;
  ids: FacebookScopedId[];
}

export interface FacebookScopedId {
  scopedId: string;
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

export interface Graph {
  edges?: GraphEdge[];
  vertices?: GraphVertices;
}

export interface GraphEdge {
  from?: string;
  to?: string;
}

export interface GraphSettings {
  automaticMergingEnabled?: boolean;
  dateModified?: string;
  selfUri?: string;
}

export interface GraphVertices {
  contacts?: ContactVertex[];
  identifiers?: IdentifierVertex[];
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

export interface Header {
  name?: string;
  value?: string;
}

export interface IdentifierClaimRequest {
  identifier: ContactIdentifier;
  operation: "Claim" | "Release";
}

export interface IdentifierVertex {
  normalizedType?: "Phone" | "Email" | "ExternalId" | "TwitterId" | "TwitterHandle" | "FacebookId" | "InstagramId" | "InstagramHandle";
  normalizedValue?: string;
  vertexId?: string;
}

export interface Image {
  imageUri?: string;
  resolution?: string;
}

export interface InstagramId {
  displayName?: string;
  handle?: string;
  ids: InstagramScopedId[];
}

export interface InstagramScopedId {
  scopedId: string;
}

export interface ItemValidationLimits {
  maxLength: MaxLength;
  minLength: MinLength;
}

export interface Items {
  pattern?: string;
  type?: string;
}

export interface JourneyApp {
  buildNumber: string;
  name: string;
  namespace: string;
  version: string;
}

export interface JourneyCampaign {
  clickId?: string;
  content?: string;
  medium?: string;
  name?: string;
  network?: string;
  source?: string;
  term?: string;
}

export interface JourneyCaseAssociation {
  associatedCase?: AddressableEntityRef;
  caseReference?: string;
  dateAssociated?: string;
  id: string;
  selfUri?: string;
}

export interface JourneyGeolocation {
  country?: string;
  countryName?: string;
  latitude?: number;
  locality?: string;
  longitude?: number;
  postalCode?: string;
  region?: string;
  regionName?: string;
  source?: string;
  timezone?: string;
}

export interface JourneyPage {
  breadcrumb: string[];
  domain: string;
  fragment?: string;
  hostname: string;
  keywords?: string;
  lang?: string;
  pathname: string;
  queryString?: string;
  title?: string;
  url: string;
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

export interface LatestClusterScan {
  dateCompleted?: string;
  id?: string;
  selfUri?: string;
  settings?: ClusterScanGraphSettings;
  statistics?: ClusterScanStatistics;
}

export interface LineId {
  displayName?: string;
  ids: LineUserId[];
}

export interface LineUserId {
  userId: string;
}

export interface LinkConfiguration {
  uriTemplate: string;
}

export interface Listing {
  entities?: CsvSettings[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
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

export interface MaxLength {
  max: number;
  min: number;
}

export interface MediaSummary {
  contactCenter?: MediaSummaryDetail;
  enterprise?: MediaSummaryDetail;
}

export interface MediaSummaryDetail {
  active?: number;
  acw?: number;
}

export interface MergeContactsRequest {
  contactIds: string[];
  valueOverride?: ExternalContact;
}

export interface MergeError {
  code?: string;
  message?: string;
}

export interface MergeInfo {
  dateMerged?: string;
  error?: MergeError;
  status?: "AutoQueued" | "AutoSucceeded" | "AutoFailed" | "ManualQueued" | "ManualSucceeded" | "ManualFailed" | "NotMerged";
}

export interface MergeOperation {
  resultingContact?: AddressableEntityRef;
  sourceContact?: AddressableEntityRef;
  targetContact?: AddressableEntityRef;
}

export interface MergeRequest {
  sourceContactId: string;
  targetContactId: string;
}

export interface MinLength {
  max: number;
  min: number;
}

export interface NetworkConnectivity {
  bluetoothEnabled: boolean;
  carrier?: string;
  cellularEnabled: boolean;
  wifiEnabled: boolean;
}

export interface Note {
  createDate?: string;
  createdBy: User;
  division?: WritableStarrableDivision;
  entityId?: string;
  entityType?: "contact" | "organization";
  externalDataSources?: ExternalDataSource[];
  id?: string;
  modifyDate?: string;
  noteText?: string;
  selfUri?: string;
}

export interface NoteListing {
  entities?: Note[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  partialResults?: boolean;
  previousUri?: string;
  selfUri?: string;
  total?: number;
}

export interface NotesExport {
  createdBy?: DomainEntityRef;
  dateCompletion?: string;
  dateCreated?: string;
  divisionIds?: string[];
  downloadUrl?: string;
  id?: string;
  queryConditions?: NotesExportQueryConditions;
  resultRowCount?: number;
  selfUri?: string;
  status?: "RUNNING" | "SUCCEEDED" | "FAILED";
}

export interface NotesExportComparisonFieldFilter {
  field: "CreateDate" | "ModifyDate";
  value: string;
}

export interface NotesExportFieldFilter {
  field: "DivisionId" | "EntityType";
  value: string;
}

export interface NotesExportFieldListFilter {
  field: "DivisionId" | "EntityType";
  values: string[];
}

export interface NotesExportFilter {
  and?: NotesExportFilter[];
  eq?: NotesExportFieldFilter;
  gte?: NotesExportComparisonFieldFilter;
  in?: NotesExportFieldListFilter;
  lte?: NotesExportComparisonFieldFilter;
  not?: NotesExportFilter;
  or?: NotesExportFilter[];
}

export interface NotesExportListing {
  entities?: NotesExport[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface NotesExportQueryConditions {
  filters?: NotesExportFilter;
  limit?: number;
}

export interface OAuthLastTokenIssued {
  dateIssued?: string;
}

export interface OrgUser {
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
  organization?: Organization;
  outOfOffice?: OutOfOffice;
  preferredName?: string;
  presence?: UserPresence;
  primaryContactInfo?: Contact[];
  profileSkills?: string[];
  routingStatus?: RoutingStatus;
  skills?: UserRoutingSkill[];
  state?: "active" | "inactive" | "deleted";
  station?: UserStations;
  team?: Team;
  title?: string;
  username?: string;
  version: number;
  workPlanBidRanks?: WorkPlanBidRanks;
}

export interface Organization {
  defaultCountryCode?: string;
  defaultLanguage?: string;
  defaultSiteId?: string;
  domain?: string;
  features?: Record<string, boolean>;
  id?: string;
  name?: string;
  productPlatform?: "GenesysCloud" | "PureCloud" | "PureEngage" | "PureEngageCloud" | "PureConnect" | "PureConnectCloud" | "Unknown";
  selfUri?: string;
  state?: "active" | "inactive" | "deleted";
  supportURI?: string;
  thirdPartyOrgName?: string;
  thirdPartyURI?: string;
  version: number;
  voicemailEnabled?: boolean;
}

export interface OrganizationsExport {
  createdBy?: DomainEntityRef;
  dateCompletion?: string;
  dateCreated?: string;
  divisionIds?: string[];
  downloadUrl?: string;
  id?: string;
  queryConditions?: OrganizationsExportQueryConditions;
  resultRowCount?: number;
  selfUri?: string;
  status?: "RUNNING" | "SUCCEEDED" | "FAILED";
}

export interface OrganizationsExportComparisonFieldFilter {
  field: "CreateDate" | "ModifyDate";
  value: string;
}

export interface OrganizationsExportFieldFilter {
  field: "DivisionId" | "SchemaId" | "SchemaVersion";
  value: string;
}

export interface OrganizationsExportFieldListFilter {
  field: "DivisionId" | "SchemaId" | "SchemaVersion";
  values: string[];
}

export interface OrganizationsExportFilter {
  and?: OrganizationsExportFilter[];
  eq?: OrganizationsExportFieldFilter;
  gte?: OrganizationsExportComparisonFieldFilter;
  in?: OrganizationsExportFieldListFilter;
  lte?: OrganizationsExportComparisonFieldFilter;
  not?: OrganizationsExportFilter;
  or?: OrganizationsExportFilter[];
}

export interface OrganizationsExportListing {
  entities?: OrganizationsExport[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface OrganizationsExportQueryConditions {
  filters?: OrganizationsExportFilter;
  limit?: number;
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

export interface OutcomeAchievement {
  achievedDate: string;
  outcome: AchievedOutcome;
}

export interface PhoneNumber {
  acceptsSMS?: boolean;
  countryCode?: string;
  display?: string;
  e164?: string;
  extension?: number;
  normalizationCountryCode?: string;
  userInput?: string;
}

export interface PresenceDefinition {
  id?: string;
  selfUri?: string;
  systemPresence?: string;
}

export interface Referrer {
  domain: string;
  fragment?: string;
  hostname: string;
  keywords?: string;
  medium: "internal" | "search" | "social" | "email" | "unknown" | "paid";
  name?: string;
  pathname: string;
  queryString?: string;
  url: string;
}

export interface Relationship {
  division?: WritableStarrableDivision;
  externalDataSources?: ExternalDataSource[];
  externalOrganization: ExternalOrganization;
  id?: string;
  relationship: string;
  selfUri?: string;
  user: User;
}

export interface RelationshipListing {
  entities?: Relationship[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  partialResults?: boolean;
  previousUri?: string;
  selfUri?: string;
  total?: number;
}

export interface RelationshipsExport {
  createdBy?: DomainEntityRef;
  dateCompletion?: string;
  dateCreated?: string;
  divisionIds?: string[];
  downloadUrl?: string;
  id?: string;
  queryConditions?: RelationshipsExportQueryConditions;
  resultRowCount?: number;
  selfUri?: string;
  status?: "RUNNING" | "SUCCEEDED" | "FAILED";
}

export interface RelationshipsExportComparisonFieldFilter {
  field: "CreateDate" | "ModifyDate";
  value: string;
}

export interface RelationshipsExportFieldFilter {
  field: "DivisionId" | "UserId";
  value: string;
}

export interface RelationshipsExportFieldListFilter {
  field: "DivisionId" | "UserId";
  values: string[];
}

export interface RelationshipsExportFilter {
  and?: RelationshipsExportFilter[];
  eq?: RelationshipsExportFieldFilter;
  gte?: RelationshipsExportComparisonFieldFilter;
  in?: RelationshipsExportFieldListFilter;
  lte?: RelationshipsExportComparisonFieldFilter;
  not?: RelationshipsExportFilter;
  or?: RelationshipsExportFilter[];
}

export interface RelationshipsExportListing {
  entities?: RelationshipsExport[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface RelationshipsExportQueryConditions {
  filters?: RelationshipsExportFilter;
  limit?: number;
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

export interface ReverseWhitepagesLookupResult {
  contacts?: ExternalContact[];
}

export interface RoutingStatus {
  startTime?: string;
  status?: "OFF_QUEUE" | "IDLE" | "INTERACTING" | "NOT_RESPONDING" | "COMMUNICATING";
  userId?: string;
}

export interface Schema {
  description?: string;
  items?: Items;
  pattern?: string;
  title?: string;
  type?: string[];
}

export interface SchemaQuantityLimits {
  id?: string;
  maxFieldDescriptionCharacters?: number;
  maxFieldNameCharacters?: number;
  maxFieldTitleCharacters?: number;
  maxNumberOfFieldsPerOrg?: number;
  maxNumberOfFieldsPerSchema?: number;
  maxNumberOfSchemasPerOrg?: number;
  maxSchemaDescriptionCharacters?: number;
  maxSchemaNameCharacters?: number;
  minFieldDescriptionCharacters?: number;
  minFieldNameCharacters?: number;
  minFieldTitleCharacters?: number;
  minSchemaDescriptionCharacters?: number;
  minSchemaNameCharacters?: number;
  name?: string;
  selfUri?: string;
}

export interface SdkLibrary {
  name: string;
  version: string;
}

export interface SegmentAssignment {
  dateAssigned: string;
  dateForUnassignment: string;
  externalContact: AddressableEntityRef;
  segment: SegmentAssignmentSegment;
  session?: SegmentAssignmentSession;
}

export interface SegmentAssignmentListing {
  entities?: SegmentAssignment[];
}

export interface SegmentAssignmentSegment {
  id: string;
  selfUri?: string;
}

export interface SegmentAssignmentSession {
  id: string;
  selfUri?: string;
  type: string;
}

export interface SegmentAssignments {
  segments: SegmentForAssignment[];
}

export interface SegmentForAssignment {
  id: string;
}

export interface SegmentForUnassignment {
  id: string;
}

export interface SegmentUnassignments {
  segments: SegmentForUnassignment[];
}

export interface Session {
  app?: JourneyApp;
  attributeLists?: Record<string, CustomEventAttributeList>;
  attributes?: Record<string, CustomEventAttribute>;
  authenticated: boolean;
  awayDate?: string;
  browser?: Browser;
  caseAssociations?: JourneyCaseAssociation[];
  caseEntity?: AddressableEntityRef;
  caseReference?: string;
  caseStatus?: "Unknown" | "Open" | "InProgress" | "Terminated" | "Closed";
  conversation?: AddressableEntityRef;
  conversationChannels?: ConversationChannel[];
  conversationSubject?: string;
  createdDate: string;
  customerId?: string;
  customerIdType?: string;
  device?: Device;
  divisionIds?: string[];
  durationInSeconds?: number;
  endedDate?: string;
  eventCount: number;
  externalContact?: AddressableEntityRef;
  externalId?: string;
  externalUrl?: string;
  geolocation?: JourneyGeolocation;
  id: string;
  idleDate?: string;
  ipAddress?: string;
  ipOrganization?: string;
  lastAcdOutcome?: "Unknown" | "Abandon" | "Answered" | "FlowOut";
  lastConnectedQueue?: ConnectedQueue;
  lastConnectedUser?: ConnectedUser;
  lastEvent: SessionLastEvent;
  lastPage?: JourneyPage;
  lastScreen?: string;
  lastUserDisconnectType?: string;
  lastUserDisposition?: ConversationUserDisposition;
  mktCampaign?: JourneyCampaign;
  networkConnectivity?: NetworkConnectivity;
  originatingDirection?: "Unknown" | "Inbound" | "Outbound";
  outcomeAchievements?: OutcomeAchievement[];
  pageviewCount?: number;
  referrer?: Referrer;
  screenviewCount?: number;
  sdkLibrary?: SdkLibrary;
  searchTerms?: string[];
  segmentAssignments?: SessionSegmentAssignment[];
  selfUri?: string;
  shortId?: string;
  type: string;
  userAgentString?: string;
}

export interface SessionLastEvent {
  createdDate: string;
  eventName: string;
  id: string;
}

export interface SessionListing {
  entities?: Session[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface SessionSegmentAssignment {
  assignedDate: string;
  segment: AssignedSegment;
}

export interface StarrableDivision {
  id?: string;
  name?: string;
  selfUri?: string;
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

export interface Ticker {
  exchange: string;
  symbol: string;
}

export interface TrusteeAuthorization {
  permissions?: string[];
}

export interface Trustor {
  authorization?: TrusteeAuthorization;
  createdBy?: OrgUser;
  dateCreated?: string;
  enabled: boolean;
  id?: string;
  organization?: Organization;
  selfUri?: string;
}

export interface TwitterId {
  id?: string;
  name?: string;
  profileUrl?: string;
  screenName?: string;
  verified?: boolean;
}

export interface UnprocessedSegmentAssignments {
  assign?: SegmentAssignments;
  count: number;
  unassign?: SegmentUnassignments;
}

export interface UpdateSegmentAssignmentRequest {
  assign?: SegmentAssignments;
  unassign?: SegmentUnassignments;
}

export interface UpdateSegmentAssignmentResponse {
  unprocessedItems: UnprocessedSegmentAssignments;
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

export interface ValidationError {
  lineNumber: number;
  message: string;
}

export interface ValidationLimits {
  maxItems?: MaxLength;
  maxLength?: MaxLength;
  maximum?: MaxLength;
  minItems?: MinLength;
  minLength?: MinLength;
  minimum?: MinLength;
}

export interface ValidationResult {
  errors: ValidationError[];
  fileEncodingValid: boolean;
  separatorValid: boolean;
}

export interface Void {
}

export interface WhatsAppBusinessScopedId {
  bsuid: string;
  parent?: boolean;
  portfolioId?: string;
}

export interface WhatsAppId {
  displayName?: string;
  phoneNumber: PhoneNumber;
  username?: string;
  whatsAppBusinessScopedIds?: WhatsAppBusinessScopedId[];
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

export interface WritableStarrableDivision {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface deleteExternalcontactsContactOptions {
  signal?: AbortSignal;
}
export declare function deleteExternalcontactsContact(
  client: GenesysPKCEClient,
  contactId: string,
  options?: deleteExternalcontactsContactOptions
): Promise<Empty>;

export interface deleteExternalcontactsContactNoteOptions {
  signal?: AbortSignal;
}
export declare function deleteExternalcontactsContactNote(
  client: GenesysPKCEClient,
  contactId: string,
  noteId: string,
  options?: deleteExternalcontactsContactNoteOptions
): Promise<Empty>;

export interface deleteExternalcontactsContactsSchemaOptions {
  signal?: AbortSignal;
}
export declare function deleteExternalcontactsContactsSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: deleteExternalcontactsContactsSchemaOptions
): Promise<void>;

export interface deleteExternalcontactsExternalsourceOptions {
  signal?: AbortSignal;
}
export declare function deleteExternalcontactsExternalsource(
  client: GenesysPKCEClient,
  externalSourceId: string,
  options?: deleteExternalcontactsExternalsourceOptions
): Promise<Empty>;

export interface deleteExternalcontactsImportCsvSettingOptions {
  signal?: AbortSignal;
}
export declare function deleteExternalcontactsImportCsvSetting(
  client: GenesysPKCEClient,
  settingsId: string,
  options?: deleteExternalcontactsImportCsvSettingOptions
): Promise<void>;

export interface deleteExternalcontactsImportSettingOptions {
  signal?: AbortSignal;
}
export declare function deleteExternalcontactsImportSetting(
  client: GenesysPKCEClient,
  settingsId: string,
  options?: deleteExternalcontactsImportSettingOptions
): Promise<void>;

export interface deleteExternalcontactsOrganizationOptions {
  signal?: AbortSignal;
}
export declare function deleteExternalcontactsOrganization(
  client: GenesysPKCEClient,
  externalOrganizationId: string,
  options?: deleteExternalcontactsOrganizationOptions
): Promise<Empty>;

export interface deleteExternalcontactsOrganizationNoteOptions {
  signal?: AbortSignal;
}
export declare function deleteExternalcontactsOrganizationNote(
  client: GenesysPKCEClient,
  externalOrganizationId: string,
  noteId: string,
  options?: deleteExternalcontactsOrganizationNoteOptions
): Promise<Empty>;

export interface deleteExternalcontactsOrganizationTrustorOptions {
  signal?: AbortSignal;
}
export declare function deleteExternalcontactsOrganizationTrustor(
  client: GenesysPKCEClient,
  externalOrganizationId: string,
  options?: deleteExternalcontactsOrganizationTrustorOptions
): Promise<void>;

export interface deleteExternalcontactsRelationshipOptions {
  signal?: AbortSignal;
}
export declare function deleteExternalcontactsRelationship(
  client: GenesysPKCEClient,
  relationshipId: string,
  options?: deleteExternalcontactsRelationshipOptions
): Promise<Empty>;

export interface getExternalcontactsContactOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getExternalcontactsContact(
  client: GenesysPKCEClient,
  contactId: string,
  options?: getExternalcontactsContactOptions
): Promise<ExternalContact>;

export interface getExternalcontactsContactIdentifiersOptions {
  signal?: AbortSignal;
}
export declare function getExternalcontactsContactIdentifiers(
  client: GenesysPKCEClient,
  contactId: string,
  options?: getExternalcontactsContactIdentifiersOptions
): Promise<ContactIdentifierListing>;

export interface getExternalcontactsContactJourneySegmentsOptions {
  includeMerged?: boolean;
  limit?: number;
  expand?: string[];
  segmentIds?: string[];
  signal?: AbortSignal;
}
export declare function getExternalcontactsContactJourneySegments(
  client: GenesysPKCEClient,
  contactId: string,
  options?: getExternalcontactsContactJourneySegmentsOptions
): Promise<SegmentAssignmentListing>;

export interface getExternalcontactsContactJourneySessionsOptions {
  pageSize?: string;
  after?: string;
  includeMerged?: boolean;
  signal?: AbortSignal;
}
export declare function getExternalcontactsContactJourneySessions(
  client: GenesysPKCEClient,
  contactId: string,
  options?: getExternalcontactsContactJourneySessionsOptions
): Promise<SessionListing>;

export interface getExternalcontactsContactNoteOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getExternalcontactsContactNote(
  client: GenesysPKCEClient,
  contactId: string,
  noteId: string,
  options?: getExternalcontactsContactNoteOptions
): Promise<Note>;

export interface getExternalcontactsContactNotesOptions {
  pageSize?: number;
  pageNumber?: number;
  sortOrder?: string;
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getExternalcontactsContactNotes(
  client: GenesysPKCEClient,
  contactId: string,
  options?: getExternalcontactsContactNotesOptions
): Promise<NoteListing>;

export declare function getExternalcontactsContactNotesAllPages(
  client: GenesysPKCEClient,
  contactId: string,
  options?: getExternalcontactsContactNotesOptions
): Promise<Note[]>;

export interface getExternalcontactsContactUnresolvedOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getExternalcontactsContactUnresolved(
  client: GenesysPKCEClient,
  contactId: string,
  options?: getExternalcontactsContactUnresolvedOptions
): Promise<ExternalContact>;

export interface getExternalcontactsContactsOptions {
  pageSize?: number;
  pageNumber?: number;
  q?: string;
  sortOrder?: string;
  expand?: string[];
  divisionIds?: string[];
  signal?: AbortSignal;
}
export declare function getExternalcontactsContacts(
  client: GenesysPKCEClient,
  options?: getExternalcontactsContactsOptions
): Promise<ContactListing>;

export declare function getExternalcontactsContactsAllPages(
  client: GenesysPKCEClient,
  options?: getExternalcontactsContactsOptions
): Promise<ExternalContact[]>;

export interface getExternalcontactsContactsExportOptions {
  signal?: AbortSignal;
}
export declare function getExternalcontactsContactsExport(
  client: GenesysPKCEClient,
  exportId: string,
  options?: getExternalcontactsContactsExportOptions
): Promise<ContactsExport>;

export interface getExternalcontactsContactsExportsOptions {
  divisionIds?: string[];
  after?: string;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getExternalcontactsContactsExports(
  client: GenesysPKCEClient,
  options?: getExternalcontactsContactsExportsOptions
): Promise<ContactsExportListing>;

export interface getExternalcontactsContactsSchemaOptions {
  signal?: AbortSignal;
}
export declare function getExternalcontactsContactsSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: getExternalcontactsContactsSchemaOptions
): Promise<DataSchema>;

export interface getExternalcontactsContactsSchemaVersionOptions {
  signal?: AbortSignal;
}
export declare function getExternalcontactsContactsSchemaVersion(
  client: GenesysPKCEClient,
  schemaId: string,
  versionId: string,
  options?: getExternalcontactsContactsSchemaVersionOptions
): Promise<DataSchema>;

export interface getExternalcontactsContactsSchemaVersionsOptions {
  signal?: AbortSignal;
}
export declare function getExternalcontactsContactsSchemaVersions(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: getExternalcontactsContactsSchemaVersionsOptions
): Promise<DataSchemaListing>;

export interface getExternalcontactsContactsSchemasOptions {
  signal?: AbortSignal;
}
export declare function getExternalcontactsContactsSchemas(
  client: GenesysPKCEClient,
  options?: getExternalcontactsContactsSchemasOptions
): Promise<DataSchemaListing>;

export interface getExternalcontactsContactsSchemasCoretypeOptions {
  signal?: AbortSignal;
}
export declare function getExternalcontactsContactsSchemasCoretype(
  client: GenesysPKCEClient,
  coreTypeName: string,
  options?: getExternalcontactsContactsSchemasCoretypeOptions
): Promise<Coretype>;

export interface getExternalcontactsContactsSchemasCoretypesOptions {
  signal?: AbortSignal;
}
export declare function getExternalcontactsContactsSchemasCoretypes(
  client: GenesysPKCEClient,
  options?: getExternalcontactsContactsSchemasCoretypesOptions
): Promise<CoretypeListing>;

export interface getExternalcontactsContactsSchemasLimitsOptions {
  signal?: AbortSignal;
}
export declare function getExternalcontactsContactsSchemasLimits(
  client: GenesysPKCEClient,
  options?: getExternalcontactsContactsSchemasLimitsOptions
): Promise<SchemaQuantityLimits>;

export interface getExternalcontactsExternalsourceOptions {
  signal?: AbortSignal;
}
export declare function getExternalcontactsExternalsource(
  client: GenesysPKCEClient,
  externalSourceId: string,
  options?: getExternalcontactsExternalsourceOptions
): Promise<ExternalSource>;

export interface getExternalcontactsExternalsourcesOptions {
  cursor?: string;
  limit?: number;
  name?: string;
  active?: boolean;
  signal?: AbortSignal;
}
export declare function getExternalcontactsExternalsources(
  client: GenesysPKCEClient,
  options?: getExternalcontactsExternalsourcesOptions
): Promise<CursorExternalSourceListing>;

export interface getExternalcontactsGraphsClusterscanOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getExternalcontactsGraphsClusterscan(
  client: GenesysPKCEClient,
  scanId: string,
  options?: getExternalcontactsGraphsClusterscanOptions
): Promise<ClusterScan>;

export interface getExternalcontactsGraphsClusterscanClusterOptions {
  signal?: AbortSignal;
}
export declare function getExternalcontactsGraphsClusterscanCluster(
  client: GenesysPKCEClient,
  scanId: string,
  clusterId: string,
  options?: getExternalcontactsGraphsClusterscanClusterOptions
): Promise<Cluster>;

export interface getExternalcontactsGraphsClusterscanClustersOptions {
  limit?: number;
  cursor?: string;
  divisionIds?: string[];
  mergeInfoStatus?: string;
  signal?: AbortSignal;
}
export declare function getExternalcontactsGraphsClusterscanClusters(
  client: GenesysPKCEClient,
  scanId: string,
  options?: getExternalcontactsGraphsClusterscanClustersOptions
): Promise<ClusterList>;

export interface getExternalcontactsGraphsClusterscanStatisticsOptions {
  signal?: AbortSignal;
}
export declare function getExternalcontactsGraphsClusterscanStatistics(
  client: GenesysPKCEClient,
  scanId: string,
  options?: getExternalcontactsGraphsClusterscanStatisticsOptions
): Promise<ClusterScanStatistics>;

export interface getExternalcontactsGraphsClusterscansOptions {
  limit?: number;
  cursor?: string;
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getExternalcontactsGraphsClusterscans(
  client: GenesysPKCEClient,
  options?: getExternalcontactsGraphsClusterscansOptions
): Promise<ClusterScanList>;

export interface getExternalcontactsGraphsClusterscansLatestOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getExternalcontactsGraphsClusterscansLatest(
  client: GenesysPKCEClient,
  options?: getExternalcontactsGraphsClusterscansLatestOptions
): Promise<LatestClusterScan>;

export interface getExternalcontactsGraphsClusterscansLatestStatisticsOptions {
  signal?: AbortSignal;
}
export declare function getExternalcontactsGraphsClusterscansLatestStatistics(
  client: GenesysPKCEClient,
  options?: getExternalcontactsGraphsClusterscansLatestStatisticsOptions
): Promise<ClusterScanStatistics>;

export interface getExternalcontactsGraphsSettingsOptions {
  signal?: AbortSignal;
}
export declare function getExternalcontactsGraphsSettings(
  client: GenesysPKCEClient,
  options?: getExternalcontactsGraphsSettingsOptions
): Promise<GraphSettings>;

export interface getExternalcontactsImportCsvSettingOptions {
  signal?: AbortSignal;
}
export declare function getExternalcontactsImportCsvSetting(
  client: GenesysPKCEClient,
  settingsId: string,
  options?: getExternalcontactsImportCsvSettingOptions
): Promise<CsvSettings>;

export interface getExternalcontactsImportCsvSettingsOptions {
  after?: string;
  pageSize?: string;
  externalSettingsId?: string;
  signal?: AbortSignal;
}
export declare function getExternalcontactsImportCsvSettings(
  client: GenesysPKCEClient,
  options?: getExternalcontactsImportCsvSettingsOptions
): Promise<Listing>;

export interface getExternalcontactsImportCsvUploadDetailsOptions {
  signal?: AbortSignal;
}
export declare function getExternalcontactsImportCsvUploadDetails(
  client: GenesysPKCEClient,
  uploadId: string,
  options?: getExternalcontactsImportCsvUploadDetailsOptions
): Promise<CsvUploadDetailsResponse>;

export interface getExternalcontactsImportCsvUploadPreviewOptions {
  signal?: AbortSignal;
}
export declare function getExternalcontactsImportCsvUploadPreview(
  client: GenesysPKCEClient,
  uploadId: string,
  options?: getExternalcontactsImportCsvUploadPreviewOptions
): Promise<CsvUploadPreviewResponse>;

export interface getExternalcontactsImportJobOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getExternalcontactsImportJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getExternalcontactsImportJobOptions
): Promise<ContactImportJobResponse>;

export interface getExternalcontactsImportJobsOptions {
  expand?: string[];
  after?: string;
  pageSize?: string;
  sortOrder?: string;
  jobStatus?: string;
  signal?: AbortSignal;
}
export declare function getExternalcontactsImportJobs(
  client: GenesysPKCEClient,
  options?: getExternalcontactsImportJobsOptions
): Promise<ContactImportJobEntityListing>;

export interface getExternalcontactsImportSettingOptions {
  signal?: AbortSignal;
}
export declare function getExternalcontactsImportSetting(
  client: GenesysPKCEClient,
  settingsId: string,
  options?: getExternalcontactsImportSettingOptions
): Promise<ContactImportSettings>;

export interface getExternalcontactsImportSettingsOptions {
  after?: string;
  pageSize?: string;
  sortOrder?: string;
  name?: string;
  signal?: AbortSignal;
}
export declare function getExternalcontactsImportSettings(
  client: GenesysPKCEClient,
  options?: getExternalcontactsImportSettingsOptions
): Promise<ContactImportSettingsEntityListing>;

export interface getExternalcontactsNotesExportOptions {
  signal?: AbortSignal;
}
export declare function getExternalcontactsNotesExport(
  client: GenesysPKCEClient,
  exportId: string,
  options?: getExternalcontactsNotesExportOptions
): Promise<NotesExport>;

export interface getExternalcontactsNotesExportsOptions {
  divisionIds?: string[];
  after?: string;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getExternalcontactsNotesExports(
  client: GenesysPKCEClient,
  options?: getExternalcontactsNotesExportsOptions
): Promise<NotesExportListing>;

export interface getExternalcontactsOrganizationOptions {
  expand?: string[];
  includeTrustors?: boolean;
  signal?: AbortSignal;
}
export declare function getExternalcontactsOrganization(
  client: GenesysPKCEClient,
  externalOrganizationId: string,
  options?: getExternalcontactsOrganizationOptions
): Promise<ExternalOrganization>;

export interface getExternalcontactsOrganizationContactsOptions {
  pageSize?: number;
  pageNumber?: number;
  q?: string;
  sortOrder?: string;
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getExternalcontactsOrganizationContacts(
  client: GenesysPKCEClient,
  externalOrganizationId: string,
  options?: getExternalcontactsOrganizationContactsOptions
): Promise<ContactListing>;

export declare function getExternalcontactsOrganizationContactsAllPages(
  client: GenesysPKCEClient,
  externalOrganizationId: string,
  options?: getExternalcontactsOrganizationContactsOptions
): Promise<ExternalContact[]>;

export interface getExternalcontactsOrganizationIdentifiersOptions {
  signal?: AbortSignal;
}
export declare function getExternalcontactsOrganizationIdentifiers(
  client: GenesysPKCEClient,
  externalOrganizationId: string,
  options?: getExternalcontactsOrganizationIdentifiersOptions
): Promise<ExternalOrganizationIdentifierListing>;

export interface getExternalcontactsOrganizationNoteOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getExternalcontactsOrganizationNote(
  client: GenesysPKCEClient,
  externalOrganizationId: string,
  noteId: string,
  options?: getExternalcontactsOrganizationNoteOptions
): Promise<Note>;

export interface getExternalcontactsOrganizationNotesOptions {
  pageSize?: number;
  pageNumber?: number;
  sortOrder?: string;
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getExternalcontactsOrganizationNotes(
  client: GenesysPKCEClient,
  externalOrganizationId: string,
  options?: getExternalcontactsOrganizationNotesOptions
): Promise<NoteListing>;

export declare function getExternalcontactsOrganizationNotesAllPages(
  client: GenesysPKCEClient,
  externalOrganizationId: string,
  options?: getExternalcontactsOrganizationNotesOptions
): Promise<Note[]>;

export interface getExternalcontactsOrganizationRelationshipsOptions {
  pageSize?: number;
  pageNumber?: number;
  expand?: string[];
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getExternalcontactsOrganizationRelationships(
  client: GenesysPKCEClient,
  externalOrganizationId: string,
  options?: getExternalcontactsOrganizationRelationshipsOptions
): Promise<RelationshipListing>;

export declare function getExternalcontactsOrganizationRelationshipsAllPages(
  client: GenesysPKCEClient,
  externalOrganizationId: string,
  options?: getExternalcontactsOrganizationRelationshipsOptions
): Promise<Relationship[]>;

export interface getExternalcontactsOrganizationsOptions {
  pageSize?: number;
  pageNumber?: number;
  q?: string;
  trustorId?: string[];
  sortOrder?: string;
  expand?: string[];
  includeTrustors?: boolean;
  divisionIds?: string[];
  signal?: AbortSignal;
}
export declare function getExternalcontactsOrganizations(
  client: GenesysPKCEClient,
  options?: getExternalcontactsOrganizationsOptions
): Promise<ExternalOrganizationListing>;

export declare function getExternalcontactsOrganizationsAllPages(
  client: GenesysPKCEClient,
  options?: getExternalcontactsOrganizationsOptions
): Promise<ExternalOrganization[]>;

export interface getExternalcontactsOrganizationsExportOptions {
  signal?: AbortSignal;
}
export declare function getExternalcontactsOrganizationsExport(
  client: GenesysPKCEClient,
  exportId: string,
  options?: getExternalcontactsOrganizationsExportOptions
): Promise<OrganizationsExport>;

export interface getExternalcontactsOrganizationsExportsOptions {
  divisionIds?: string[];
  after?: string;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getExternalcontactsOrganizationsExports(
  client: GenesysPKCEClient,
  options?: getExternalcontactsOrganizationsExportsOptions
): Promise<OrganizationsExportListing>;

export interface getExternalcontactsOrganizationsSchemaOptions {
  signal?: AbortSignal;
}
export declare function getExternalcontactsOrganizationsSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: getExternalcontactsOrganizationsSchemaOptions
): Promise<DataSchema>;

export interface getExternalcontactsOrganizationsSchemaVersionOptions {
  signal?: AbortSignal;
}
export declare function getExternalcontactsOrganizationsSchemaVersion(
  client: GenesysPKCEClient,
  schemaId: string,
  versionId: string,
  options?: getExternalcontactsOrganizationsSchemaVersionOptions
): Promise<DataSchema>;

export interface getExternalcontactsOrganizationsSchemaVersionsOptions {
  signal?: AbortSignal;
}
export declare function getExternalcontactsOrganizationsSchemaVersions(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: getExternalcontactsOrganizationsSchemaVersionsOptions
): Promise<DataSchemaListing>;

export interface getExternalcontactsOrganizationsSchemasOptions {
  signal?: AbortSignal;
}
export declare function getExternalcontactsOrganizationsSchemas(
  client: GenesysPKCEClient,
  options?: getExternalcontactsOrganizationsSchemasOptions
): Promise<DataSchemaListing>;

export interface getExternalcontactsOrganizationsSchemasCoretypeOptions {
  signal?: AbortSignal;
}
export declare function getExternalcontactsOrganizationsSchemasCoretype(
  client: GenesysPKCEClient,
  coreTypeName: string,
  options?: getExternalcontactsOrganizationsSchemasCoretypeOptions
): Promise<Coretype>;

export interface getExternalcontactsOrganizationsSchemasCoretypesOptions {
  signal?: AbortSignal;
}
export declare function getExternalcontactsOrganizationsSchemasCoretypes(
  client: GenesysPKCEClient,
  options?: getExternalcontactsOrganizationsSchemasCoretypesOptions
): Promise<CoretypeListing>;

export interface getExternalcontactsOrganizationsSchemasLimitsOptions {
  signal?: AbortSignal;
}
export declare function getExternalcontactsOrganizationsSchemasLimits(
  client: GenesysPKCEClient,
  options?: getExternalcontactsOrganizationsSchemasLimitsOptions
): Promise<SchemaQuantityLimits>;

export interface getExternalcontactsRelationshipOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getExternalcontactsRelationship(
  client: GenesysPKCEClient,
  relationshipId: string,
  options?: getExternalcontactsRelationshipOptions
): Promise<Relationship>;

export interface getExternalcontactsRelationshipsExportOptions {
  signal?: AbortSignal;
}
export declare function getExternalcontactsRelationshipsExport(
  client: GenesysPKCEClient,
  exportId: string,
  options?: getExternalcontactsRelationshipsExportOptions
): Promise<RelationshipsExport>;

export interface getExternalcontactsRelationshipsExportsOptions {
  divisionIds?: string[];
  after?: string;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getExternalcontactsRelationshipsExports(
  client: GenesysPKCEClient,
  options?: getExternalcontactsRelationshipsExportsOptions
): Promise<RelationshipsExportListing>;

export interface getExternalcontactsReversewhitepageslookupOptions {
  expand?: string[];
  divisionId?: string;
  signal?: AbortSignal;
}
export declare function getExternalcontactsReversewhitepageslookup(
  client: GenesysPKCEClient,
  lookupVal: string,
  options?: getExternalcontactsReversewhitepageslookupOptions
): Promise<ReverseWhitepagesLookupResult>;

export interface getExternalcontactsScanContactsOptions {
  limit?: number;
  cursor?: string;
  divisionId?: string;
  signal?: AbortSignal;
}
export declare function getExternalcontactsScanContacts(
  client: GenesysPKCEClient,
  options?: getExternalcontactsScanContactsOptions
): Promise<CursorContactListing>;

export interface getExternalcontactsScanContactsDivisionviewsAllOptions {
  limit?: number;
  cursor?: string;
  signal?: AbortSignal;
}
export declare function getExternalcontactsScanContactsDivisionviewsAll(
  client: GenesysPKCEClient,
  options?: getExternalcontactsScanContactsDivisionviewsAllOptions
): Promise<CursorContactListing>;

export interface getExternalcontactsScanNotesOptions {
  limit?: number;
  cursor?: string;
  divisionId?: string;
  signal?: AbortSignal;
}
export declare function getExternalcontactsScanNotes(
  client: GenesysPKCEClient,
  options?: getExternalcontactsScanNotesOptions
): Promise<CursorNoteListing>;

export interface getExternalcontactsScanNotesDivisionviewsAllOptions {
  limit?: number;
  cursor?: string;
  signal?: AbortSignal;
}
export declare function getExternalcontactsScanNotesDivisionviewsAll(
  client: GenesysPKCEClient,
  options?: getExternalcontactsScanNotesDivisionviewsAllOptions
): Promise<CursorNoteListing>;

export interface getExternalcontactsScanOrganizationsOptions {
  limit?: number;
  cursor?: string;
  divisionId?: string;
  signal?: AbortSignal;
}
export declare function getExternalcontactsScanOrganizations(
  client: GenesysPKCEClient,
  options?: getExternalcontactsScanOrganizationsOptions
): Promise<CursorOrganizationListing>;

export interface getExternalcontactsScanOrganizationsDivisionviewsAllOptions {
  limit?: number;
  cursor?: string;
  signal?: AbortSignal;
}
export declare function getExternalcontactsScanOrganizationsDivisionviewsAll(
  client: GenesysPKCEClient,
  options?: getExternalcontactsScanOrganizationsDivisionviewsAllOptions
): Promise<CursorOrganizationListing>;

export interface getExternalcontactsScanRelationshipsOptions {
  limit?: number;
  cursor?: string;
  divisionId?: string;
  signal?: AbortSignal;
}
export declare function getExternalcontactsScanRelationships(
  client: GenesysPKCEClient,
  options?: getExternalcontactsScanRelationshipsOptions
): Promise<CursorRelationshipListing>;

export interface getExternalcontactsScanRelationshipsDivisionviewsAllOptions {
  limit?: number;
  cursor?: string;
  signal?: AbortSignal;
}
export declare function getExternalcontactsScanRelationshipsDivisionviewsAll(
  client: GenesysPKCEClient,
  options?: getExternalcontactsScanRelationshipsDivisionviewsAllOptions
): Promise<CursorRelationshipListing>;

export interface patchExternalcontactsContactOptions {
  signal?: AbortSignal;
}
export declare function patchExternalcontactsContact(
  client: GenesysPKCEClient,
  contactId: string,
  body: ExternalContactsPatchRequest,
  options?: patchExternalcontactsContactOptions
): Promise<ExternalContact>;

export interface patchExternalcontactsContactIdentifiersOptions {
  signal?: AbortSignal;
}
export declare function patchExternalcontactsContactIdentifiers(
  client: GenesysPKCEClient,
  contactId: string,
  body: IdentifierClaimRequest,
  options?: patchExternalcontactsContactIdentifiersOptions
): Promise<ContactIdentifier>;

export interface patchExternalcontactsContactNoteOptions {
  signal?: AbortSignal;
}
export declare function patchExternalcontactsContactNote(
  client: GenesysPKCEClient,
  contactId: string,
  noteId: string,
  body: ExternalContactsPatchRequest,
  options?: patchExternalcontactsContactNoteOptions
): Promise<Note>;

export interface patchExternalcontactsOrganizationOptions {
  signal?: AbortSignal;
}
export declare function patchExternalcontactsOrganization(
  client: GenesysPKCEClient,
  externalOrganizationId: string,
  body: ExternalContactsPatchRequest,
  options?: patchExternalcontactsOrganizationOptions
): Promise<ExternalOrganization>;

export interface patchExternalcontactsOrganizationIdentifiersOptions {
  signal?: AbortSignal;
}
export declare function patchExternalcontactsOrganizationIdentifiers(
  client: GenesysPKCEClient,
  externalOrganizationId: string,
  body: ExternalOrganizationIdentifierClaimRequest,
  options?: patchExternalcontactsOrganizationIdentifiersOptions
): Promise<ExternalOrganizationIdentifier>;

export interface patchExternalcontactsOrganizationNoteOptions {
  signal?: AbortSignal;
}
export declare function patchExternalcontactsOrganizationNote(
  client: GenesysPKCEClient,
  externalOrganizationId: string,
  noteId: string,
  body: ExternalContactsPatchRequest,
  options?: patchExternalcontactsOrganizationNoteOptions
): Promise<Note>;

export interface patchExternalcontactsRelationshipOptions {
  signal?: AbortSignal;
}
export declare function patchExternalcontactsRelationship(
  client: GenesysPKCEClient,
  relationshipId: string,
  body: ExternalContactsPatchRequest,
  options?: patchExternalcontactsRelationshipOptions
): Promise<Relationship>;

export interface postExternalcontactsBulkContactsOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsBulkContacts(
  client: GenesysPKCEClient,
  body: BulkIdsRequest,
  options?: postExternalcontactsBulkContactsOptions
): Promise<BulkFetchContactsResponse>;

export interface postExternalcontactsBulkContactsAddOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsBulkContactsAdd(
  client: GenesysPKCEClient,
  body: BulkContactsRequest,
  options?: postExternalcontactsBulkContactsAddOptions
): Promise<BulkContactsResponse>;

export interface postExternalcontactsBulkContactsDivisionviewsOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsBulkContactsDivisionviews(
  client: GenesysPKCEClient,
  body: BulkIdsRequest,
  options?: postExternalcontactsBulkContactsDivisionviewsOptions
): Promise<BulkFetchContactsResponse>;

export interface postExternalcontactsBulkContactsEnrichOptions {
  dryRun?: boolean;
  signal?: AbortSignal;
}
export declare function postExternalcontactsBulkContactsEnrich(
  client: GenesysPKCEClient,
  body: BulkContactsEnrichRequest,
  options?: postExternalcontactsBulkContactsEnrichOptions
): Promise<BulkContactsEnrichResponse>;

export interface postExternalcontactsBulkContactsRemoveOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsBulkContactsRemove(
  client: GenesysPKCEClient,
  body: BulkIdsRequest,
  options?: postExternalcontactsBulkContactsRemoveOptions
): Promise<BulkDeleteResponse>;

export interface postExternalcontactsBulkContactsUnresolvedOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsBulkContactsUnresolved(
  client: GenesysPKCEClient,
  body: BulkIdsRequest,
  options?: postExternalcontactsBulkContactsUnresolvedOptions
): Promise<BulkFetchContactsResponse>;

export interface postExternalcontactsBulkContactsUpdateOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsBulkContactsUpdate(
  client: GenesysPKCEClient,
  body: BulkContactsRequest,
  options?: postExternalcontactsBulkContactsUpdateOptions
): Promise<BulkContactsResponse>;

export interface postExternalcontactsBulkNotesOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsBulkNotes(
  client: GenesysPKCEClient,
  body: BulkIdsRequest,
  options?: postExternalcontactsBulkNotesOptions
): Promise<BulkFetchNotesResponse>;

export interface postExternalcontactsBulkNotesAddOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsBulkNotesAdd(
  client: GenesysPKCEClient,
  body: BulkNotesRequest,
  options?: postExternalcontactsBulkNotesAddOptions
): Promise<BulkNotesResponse>;

export interface postExternalcontactsBulkNotesRemoveOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsBulkNotesRemove(
  client: GenesysPKCEClient,
  body: BulkIdsRequest,
  options?: postExternalcontactsBulkNotesRemoveOptions
): Promise<BulkDeleteResponse>;

export interface postExternalcontactsBulkNotesUpdateOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsBulkNotesUpdate(
  client: GenesysPKCEClient,
  body: BulkNotesRequest,
  options?: postExternalcontactsBulkNotesUpdateOptions
): Promise<BulkNotesResponse>;

export interface postExternalcontactsBulkOrganizationsOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsBulkOrganizations(
  client: GenesysPKCEClient,
  body: BulkIdsRequest,
  options?: postExternalcontactsBulkOrganizationsOptions
): Promise<BulkFetchOrganizationsResponse>;

export interface postExternalcontactsBulkOrganizationsAddOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsBulkOrganizationsAdd(
  client: GenesysPKCEClient,
  body: BulkOrganizationsRequest,
  options?: postExternalcontactsBulkOrganizationsAddOptions
): Promise<BulkOrganizationsResponse>;

export interface postExternalcontactsBulkOrganizationsDivisionviewsOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsBulkOrganizationsDivisionviews(
  client: GenesysPKCEClient,
  body: BulkIdsRequest,
  options?: postExternalcontactsBulkOrganizationsDivisionviewsOptions
): Promise<BulkFetchOrganizationsResponse>;

export interface postExternalcontactsBulkOrganizationsEnrichOptions {
  dryRun?: boolean;
  signal?: AbortSignal;
}
export declare function postExternalcontactsBulkOrganizationsEnrich(
  client: GenesysPKCEClient,
  body: BulkOrganizationsEnrichRequest,
  options?: postExternalcontactsBulkOrganizationsEnrichOptions
): Promise<BulkOrganizationsEnrichResponse>;

export interface postExternalcontactsBulkOrganizationsRemoveOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsBulkOrganizationsRemove(
  client: GenesysPKCEClient,
  body: BulkIdsRequest,
  options?: postExternalcontactsBulkOrganizationsRemoveOptions
): Promise<BulkDeleteResponse>;

export interface postExternalcontactsBulkOrganizationsUpdateOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsBulkOrganizationsUpdate(
  client: GenesysPKCEClient,
  body: BulkOrganizationsRequest,
  options?: postExternalcontactsBulkOrganizationsUpdateOptions
): Promise<BulkOrganizationsResponse>;

export interface postExternalcontactsBulkRelationshipsOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsBulkRelationships(
  client: GenesysPKCEClient,
  body: BulkIdsRequest,
  options?: postExternalcontactsBulkRelationshipsOptions
): Promise<BulkFetchRelationshipsResponse>;

export interface postExternalcontactsBulkRelationshipsAddOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsBulkRelationshipsAdd(
  client: GenesysPKCEClient,
  body: BulkRelationshipsRequest,
  options?: postExternalcontactsBulkRelationshipsAddOptions
): Promise<BulkRelationshipsResponse>;

export interface postExternalcontactsBulkRelationshipsRemoveOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsBulkRelationshipsRemove(
  client: GenesysPKCEClient,
  body: BulkIdsRequest,
  options?: postExternalcontactsBulkRelationshipsRemoveOptions
): Promise<BulkDeleteResponse>;

export interface postExternalcontactsBulkRelationshipsUpdateOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsBulkRelationshipsUpdate(
  client: GenesysPKCEClient,
  body: BulkRelationshipsRequest,
  options?: postExternalcontactsBulkRelationshipsUpdateOptions
): Promise<BulkRelationshipsResponse>;

export interface postExternalcontactsContactJourneySegmentsOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsContactJourneySegments(
  client: GenesysPKCEClient,
  contactId: string,
  body: UpdateSegmentAssignmentRequest,
  options?: postExternalcontactsContactJourneySegmentsOptions
): Promise<UpdateSegmentAssignmentResponse>;

export interface postExternalcontactsContactNotesOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsContactNotes(
  client: GenesysPKCEClient,
  contactId: string,
  body: Note,
  options?: postExternalcontactsContactNotesOptions
): Promise<Note>;

export interface postExternalcontactsContactPromotionOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsContactPromotion(
  client: GenesysPKCEClient,
  contactId: string,
  options?: postExternalcontactsContactPromotionOptions
): Promise<ExternalContact>;

export interface postExternalcontactsContactsOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsContacts(
  client: GenesysPKCEClient,
  body: ExternalContact,
  options?: postExternalcontactsContactsOptions
): Promise<ExternalContact>;

export interface postExternalcontactsContactsEnrichOptions {
  dryRun?: boolean;
  signal?: AbortSignal;
}
export declare function postExternalcontactsContactsEnrich(
  client: GenesysPKCEClient,
  body: ContactEnrichRequest,
  options?: postExternalcontactsContactsEnrichOptions
): Promise<ExternalContact>;

export interface postExternalcontactsContactsExportsOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsContactsExports(
  client: GenesysPKCEClient,
  body: ContactsExport,
  options?: postExternalcontactsContactsExportsOptions
): Promise<ContactsExport>;

export interface postExternalcontactsContactsMergeOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsContactsMerge(
  client: GenesysPKCEClient,
  body: MergeContactsRequest,
  options?: postExternalcontactsContactsMergeOptions
): Promise<ExternalContact>;

export interface postExternalcontactsContactsSchemasOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsContactsSchemas(
  client: GenesysPKCEClient,
  body: DataSchema,
  options?: postExternalcontactsContactsSchemasOptions
): Promise<DataSchema>;

export interface postExternalcontactsContactsSearchOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsContactsSearch(
  client: GenesysPKCEClient,
  body: ContactSearchRequest,
  options?: postExternalcontactsContactsSearchOptions
): Promise<ContactListing>;

export interface postExternalcontactsExternalsourcesOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsExternalsources(
  client: GenesysPKCEClient,
  body: ExternalSource,
  options?: postExternalcontactsExternalsourcesOptions
): Promise<ExternalSource>;

export interface postExternalcontactsIdentifierlookupOptions {
  expand?: string[];
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postExternalcontactsIdentifierlookup(
  client: GenesysPKCEClient,
  body: ContactIdentifier,
  options?: postExternalcontactsIdentifierlookupOptions
): Promise<ExternalContact>;

export interface postExternalcontactsIdentifierlookupContactsOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function postExternalcontactsIdentifierlookupContacts(
  client: GenesysPKCEClient,
  body: ContactIdentifier,
  options?: postExternalcontactsIdentifierlookupContactsOptions
): Promise<ExternalContact>;

export interface postExternalcontactsIdentifierlookupOrganizationsOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function postExternalcontactsIdentifierlookupOrganizations(
  client: GenesysPKCEClient,
  body: ExternalOrganizationIdentifier,
  options?: postExternalcontactsIdentifierlookupOrganizationsOptions
): Promise<ExternalOrganization>;

export interface postExternalcontactsImportCsvJobsOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsImportCsvJobs(
  client: GenesysPKCEClient,
  body: CsvJobRequest,
  options?: postExternalcontactsImportCsvJobsOptions
): Promise<CsvJobResponse>;

export interface postExternalcontactsImportCsvSettingsOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsImportCsvSettings(
  client: GenesysPKCEClient,
  body: CsvSettings,
  options?: postExternalcontactsImportCsvSettingsOptions
): Promise<CsvSettings>;

export interface postExternalcontactsImportCsvUploadsOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsImportCsvUploads(
  client: GenesysPKCEClient,
  body: CsvUploadRequest,
  options?: postExternalcontactsImportCsvUploadsOptions
): Promise<CsvUploadResponse>;

export interface postExternalcontactsImportJobsOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsImportJobs(
  client: GenesysPKCEClient,
  body: ContactImportJobRequest,
  options?: postExternalcontactsImportJobsOptions
): Promise<ContactImportJobResponse>;

export interface postExternalcontactsImportSettingsOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsImportSettings(
  client: GenesysPKCEClient,
  body: ContactImportSettings,
  options?: postExternalcontactsImportSettingsOptions
): Promise<ContactImportSettings>;

export interface postExternalcontactsMergeContactsOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postExternalcontactsMergeContacts(
  client: GenesysPKCEClient,
  body: MergeRequest,
  options?: postExternalcontactsMergeContactsOptions
): Promise<ExternalContact>;

export interface postExternalcontactsNotesExportsOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsNotesExports(
  client: GenesysPKCEClient,
  body: NotesExport,
  options?: postExternalcontactsNotesExportsOptions
): Promise<NotesExport>;

export interface postExternalcontactsOrganizationNotesOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsOrganizationNotes(
  client: GenesysPKCEClient,
  externalOrganizationId: string,
  body: Note,
  options?: postExternalcontactsOrganizationNotesOptions
): Promise<Note>;

export interface postExternalcontactsOrganizationsOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsOrganizations(
  client: GenesysPKCEClient,
  body: ExternalOrganization,
  options?: postExternalcontactsOrganizationsOptions
): Promise<ExternalOrganization>;

export interface postExternalcontactsOrganizationsEnrichOptions {
  dryRun?: boolean;
  signal?: AbortSignal;
}
export declare function postExternalcontactsOrganizationsEnrich(
  client: GenesysPKCEClient,
  body: ExternalOrganizationEnrichRequest,
  options?: postExternalcontactsOrganizationsEnrichOptions
): Promise<ExternalOrganization>;

export interface postExternalcontactsOrganizationsExportsOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsOrganizationsExports(
  client: GenesysPKCEClient,
  body: OrganizationsExport,
  options?: postExternalcontactsOrganizationsExportsOptions
): Promise<OrganizationsExport>;

export interface postExternalcontactsOrganizationsSchemasOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsOrganizationsSchemas(
  client: GenesysPKCEClient,
  body: DataSchema,
  options?: postExternalcontactsOrganizationsSchemasOptions
): Promise<DataSchema>;

export interface postExternalcontactsRelationshipsOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsRelationships(
  client: GenesysPKCEClient,
  body: Relationship,
  options?: postExternalcontactsRelationshipsOptions
): Promise<Relationship>;

export interface postExternalcontactsRelationshipsExportsOptions {
  signal?: AbortSignal;
}
export declare function postExternalcontactsRelationshipsExports(
  client: GenesysPKCEClient,
  body: RelationshipsExport,
  options?: postExternalcontactsRelationshipsExportsOptions
): Promise<RelationshipsExport>;

export interface putExternalcontactsContactOptions {
  signal?: AbortSignal;
}
export declare function putExternalcontactsContact(
  client: GenesysPKCEClient,
  contactId: string,
  body: ExternalContact,
  options?: putExternalcontactsContactOptions
): Promise<ExternalContact>;

export interface putExternalcontactsContactNoteOptions {
  signal?: AbortSignal;
}
export declare function putExternalcontactsContactNote(
  client: GenesysPKCEClient,
  contactId: string,
  noteId: string,
  body: Note,
  options?: putExternalcontactsContactNoteOptions
): Promise<Note>;

export interface putExternalcontactsContactsSchemaOptions {
  signal?: AbortSignal;
}
export declare function putExternalcontactsContactsSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  body: DataSchema,
  options?: putExternalcontactsContactsSchemaOptions
): Promise<DataSchema>;

export interface putExternalcontactsConversationOptions {
  signal?: AbortSignal;
}
export declare function putExternalcontactsConversation(
  client: GenesysPKCEClient,
  conversationId: string,
  body: ConversationAssociation,
  options?: putExternalcontactsConversationOptions
): Promise<void>;

export interface putExternalcontactsExternalsourceOptions {
  signal?: AbortSignal;
}
export declare function putExternalcontactsExternalsource(
  client: GenesysPKCEClient,
  externalSourceId: string,
  body: ExternalSource,
  options?: putExternalcontactsExternalsourceOptions
): Promise<ExternalSource>;

export interface putExternalcontactsGraphsClusterscanClusterMergeOptions {
  signal?: AbortSignal;
}
export declare function putExternalcontactsGraphsClusterscanClusterMerge(
  client: GenesysPKCEClient,
  scanId: string,
  clusterId: string,
  options?: putExternalcontactsGraphsClusterscanClusterMergeOptions
): Promise<Cluster>;

export interface putExternalcontactsGraphsSettingsOptions {
  signal?: AbortSignal;
}
export declare function putExternalcontactsGraphsSettings(
  client: GenesysPKCEClient,
  body: GraphSettings,
  options?: putExternalcontactsGraphsSettingsOptions
): Promise<GraphSettings>;

export interface putExternalcontactsImportCsvSettingOptions {
  signal?: AbortSignal;
}
export declare function putExternalcontactsImportCsvSetting(
  client: GenesysPKCEClient,
  settingsId: string,
  body: CsvSettings,
  options?: putExternalcontactsImportCsvSettingOptions
): Promise<CsvSettings>;

export interface putExternalcontactsImportJobOptions {
  signal?: AbortSignal;
}
export declare function putExternalcontactsImportJob(
  client: GenesysPKCEClient,
  jobId: string,
  body: ContactImportJobStatusUpdateRequest,
  options?: putExternalcontactsImportJobOptions
): Promise<ContactImportJobStatusUpdateResponse>;

export interface putExternalcontactsImportSettingOptions {
  signal?: AbortSignal;
}
export declare function putExternalcontactsImportSetting(
  client: GenesysPKCEClient,
  settingsId: string,
  body: ContactImportSettings,
  options?: putExternalcontactsImportSettingOptions
): Promise<ContactImportSettings>;

export interface putExternalcontactsOrganizationOptions {
  signal?: AbortSignal;
}
export declare function putExternalcontactsOrganization(
  client: GenesysPKCEClient,
  externalOrganizationId: string,
  body: ExternalOrganization,
  options?: putExternalcontactsOrganizationOptions
): Promise<ExternalOrganization>;

export interface putExternalcontactsOrganizationNoteOptions {
  signal?: AbortSignal;
}
export declare function putExternalcontactsOrganizationNote(
  client: GenesysPKCEClient,
  externalOrganizationId: string,
  noteId: string,
  body: Note,
  options?: putExternalcontactsOrganizationNoteOptions
): Promise<Note>;

export interface putExternalcontactsOrganizationTrustorTrustorIdOptions {
  signal?: AbortSignal;
}
export declare function putExternalcontactsOrganizationTrustorTrustorId(
  client: GenesysPKCEClient,
  externalOrganizationId: string,
  trustorId: string,
  options?: putExternalcontactsOrganizationTrustorTrustorIdOptions
): Promise<ExternalOrganizationTrustorLink>;

export interface putExternalcontactsOrganizationsSchemaOptions {
  signal?: AbortSignal;
}
export declare function putExternalcontactsOrganizationsSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  body: DataSchema,
  options?: putExternalcontactsOrganizationsSchemaOptions
): Promise<DataSchema>;

export interface putExternalcontactsRelationshipOptions {
  signal?: AbortSignal;
}
export declare function putExternalcontactsRelationship(
  client: GenesysPKCEClient,
  relationshipId: string,
  body: Relationship,
  options?: putExternalcontactsRelationshipOptions
): Promise<Relationship>;

