import type { GenesysPKCEClient } from './client.min.js';

export interface AdditionalLanguagesIntent {
  id?: string;
  utterances?: NluUtterance[];
}

export interface AdditionalLanguagesSynonyms {
  synonyms?: string[];
}

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AgentVideoSettings {
  allowCamera?: boolean;
  allowMicrophone?: boolean;
  allowScreenShare?: boolean;
  background?: "BLUR" | "NONE" | "IMAGE";
  backgroundImage?: BackgroundImageSettings;
}

export interface AuthenticationSettings {
  allowSessionUpgrade?: boolean;
  enabled: boolean;
  integrationId: string;
}

export interface AutoStart {
  enabled?: boolean;
}

export interface BackgroundImageSettings {
  url?: string;
}

export interface Biography {
  biography?: string;
  education?: Education[];
  hobbies?: string[];
  interests?: string[];
  spouse?: string;
}

export interface BotMessengerProfile {
  avatarUrl?: string;
  name?: string;
}

export interface Chat {
  jabberId?: string;
}

export interface CobrowseSettings {
  allowAgentControl?: boolean;
  allowAgentNavigation?: boolean;
  allowDraw?: boolean;
  channels?: string[];
  enabled?: boolean;
  maskSelectors?: string[];
  pauseCriteria?: PauseCriteria[];
  readonlySelectors?: string[];
}

export interface CobrowseWebMessagingSession {
  communicationType?: "Call" | "Message" | "Unknown";
  dateOfferEnds?: string;
  id?: string;
  joinCode?: string;
  name?: string;
  selfUri?: string;
  websocketUrl?: string;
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

export interface ConversationAppSettings {
  autoStart?: AutoStart;
  conversationClear?: ConversationClearSettings;
  conversationDisconnect?: ConversationDisconnectSettings;
  enabled?: boolean;
  humanize?: Humanize;
  markdown?: Markdown;
  notifications?: NotificationsSettings;
  sessionDurationSeconds?: number;
  showAgentTypingIndicator?: boolean;
  showUserTypingIndicator?: boolean;
}

export interface ConversationClearSettings {
  enabled?: boolean;
}

export interface ConversationDisconnectSettings {
  enabled?: boolean;
  type?: "Send" | "ReadOnly";
}

export interface CustomI18nLabels {
  language?: string;
  localizedLabels?: LocalizedLabels[];
}

export interface DeploymentIdentityResolutionConfig {
  automerge?: IdentityResolutionAutomergeConfig;
  division?: WritableStarrableDivision;
  externalSource?: IdentityResolutionExternalSource;
  resolveIdentities: boolean;
  selfUri?: string;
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

export interface ExpandableWebDeployment {
  allowAllDomains?: boolean;
  allowedDomains?: string[];
  configuration: WebDeploymentConfigurationVersionResponse;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  flow?: WebDeploymentFlowEntityRef;
  id?: string;
  lastModifiedUser?: AddressableEntityRef;
  name: string;
  pushIntegrations?: PushIntegration[];
  selfUri?: string;
  snippet?: string;
  status?: "Pending" | "Active" | "Inactive" | "Error" | "Deleting";
  supportedContent?: SupportedContentReference;
}

export interface ExpandableWebDeploymentEntityListing {
  entities?: ExpandableWebDeployment[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
  total?: number;
}

export interface FileUploadMode {
  fileTypes?: string[];
  maxFileSizeKB?: number;
}

export interface FileUploadSettings {
  enableAttachments?: boolean;
  modes?: FileUploadMode[];
}

export interface FlowVersion {
  commitVersion?: string;
  compatibleFlowTypes?: string[];
  configurationUri?: string;
  configurationVersion?: string;
  createdBy?: User;
  createdByClient?: DomainEntityRef;
  dateCheckedIn?: number;
  dateCreated?: number;
  datePublished?: string;
  datePublishedEnd?: string;
  dateSaved?: number;
  debug?: boolean;
  generationId?: string;
  id?: string;
  inputSchema?: JsonSchemaDocument;
  name?: string;
  nluInfo?: NluInfo;
  outputSchema?: JsonSchemaDocument;
  publishResultUri?: string;
  secure?: boolean;
  selfUri?: string;
  supportedLanguages?: SupportedLanguage[];
  type?: "PUBLISH" | "CHECKIN" | "SAVE";
  virtualAgentEnabled?: boolean;
}

export interface FormsTrackTrigger {
  captureDataOnFormAbandon: boolean;
  captureDataOnFormSubmit: boolean;
  formName: string;
  selector: string;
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

export interface Humanize {
  bot?: BotMessengerProfile;
  enabled?: boolean;
}

export interface Icon {
  url?: string;
}

export interface IdentityResolutionAutomergeConfig {
  authenticatedWebMessaging?: boolean;
  webTracking?: boolean;
}

export interface IdentityResolutionExternalSource {
  id?: string;
  selfUri?: string;
}

export interface IdleEventTrigger {
  eventName: string;
  idleAfterSeconds?: number;
}

export interface Image {
  imageUri?: string;
  resolution?: string;
}

export interface Intent {
  description?: string;
  name?: string;
}

export interface IntentDefinition {
  additionalLanguages?: Record<string, AdditionalLanguagesIntent>;
  description?: string;
  entityNameReferences?: string[];
  entityTypeBindings?: NamedEntityTypeBinding[];
  id?: string;
  name: string;
  utterances: NluUtterance[];
}

export interface IntentReference {
  id?: string;
  name: string;
}

export interface IpFilter {
  ipAddress?: string;
  name?: string;
}

export interface JourneyAction {
  actionMap: JourneyActionMap;
  id: string;
}

export interface JourneyActionMap {
  id: string;
  version: number;
}

export interface JourneyCustomer {
  id: string;
  idType: string;
}

export interface JourneyCustomerSession {
  id: string;
  type: string;
}

export interface JourneyEventsSettings {
  clickEvents?: SelectorEventTrigger[];
  enabled?: boolean;
  excludedQueryParameters?: string[];
  formsTrackEvents?: FormsTrackTrigger[];
  idleEvents?: IdleEventTrigger[];
  inViewportEvents?: SelectorEventTrigger[];
  pageviewConfig?: "Auto" | "Once" | "Off";
  scrollDepthEvents?: ScrollPercentageEventTrigger[];
  searchQueryParameters?: string[];
  shouldKeepUrlFragment?: boolean;
  trackingSettings?: TrackingSettings;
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

export interface Knowledge {
  enabled?: boolean;
  knowledgeBase?: AddressableEntityRef;
}

export interface LauncherButtonSettings {
  displayType?: "IconAndText" | "Icon" | "Text";
  icon?: Icon;
  visibility?: "On" | "Off" | "OnDemand";
}

export interface LocalizedLabels {
  key?: "MessengerHomeHeaderTitle" | "MessengerHomeHeaderSubTitle" | "PushNotificationTitle" | "PushNotificationBody" | "MessengerLauncherButtonText" | "VideoRecordingConsentDisclaimer" | "VideoRecordingConsentAcceptance";
  value?: string;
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

export interface Markdown {
  enabled?: boolean;
}

export interface MediaSummary {
  contactCenter?: MediaSummaryDetail;
  enterprise?: MediaSummaryDetail;
}

export interface MediaSummaryDetail {
  active?: number;
  acw?: number;
}

export interface MediaType {
  type?: string;
}

export interface MediaTypeAccess {
  inbound?: MediaType[];
  outbound?: MediaType[];
}

export interface MediaTypes {
  allow?: MediaTypeAccess;
}

export interface MessengerApps {
  conversations?: ConversationAppSettings;
  knowledge?: Knowledge;
}

export interface MessengerHomeScreen {
  enabled?: boolean;
  logoUrl?: string;
}

export interface MessengerSettings {
  apps?: MessengerApps;
  enabled?: boolean;
  fileUpload?: FileUploadSettings;
  homeScreen?: MessengerHomeScreen;
  launcherButton?: LauncherButtonSettings;
  richSurveyEnabled?: boolean;
  sessionPersistenceType?: "AcrossSubdomains" | "DomainOrSubdomainOnly";
  styles?: MessengerStyles;
}

export interface MessengerStyles {
  primaryColor?: string;
}

export interface NamedEntityAnnotation {
  name: string;
}

export interface NamedEntityDefinition {
  name: string;
  type: string;
}

export interface NamedEntityTypeBinding {
  entityName: string;
  entityType: string;
}

export interface NamedEntityTypeDefinition {
  description?: string;
  mechanism: NamedEntityTypeMechanism;
  name: string;
}

export interface NamedEntityTypeItem {
  additionalLanguages?: Record<string, AdditionalLanguagesSynonyms>;
  synonyms?: string[];
  value: string;
}

export interface NamedEntityTypeMechanism {
  allowSpecialChars?: boolean;
  examples?: NamedEntityTypeMechanismExample[];
  items: NamedEntityTypeItem[];
  maxLength?: number;
  minLength?: number;
  restricted?: boolean;
  subType?: "Alphanumeric" | "NumberSequence" | "FreeForm";
  type: "AI" | "DynamicDateTime" | "DynamicList" | "List" | "Regex" | "Unknown";
}

export interface NamedEntityTypeMechanismExample {
  resolvedValue: string;
  text: string;
}

export interface NluDomain {
  dateCreated?: string;
  dateModified?: string;
  draftVersion?: NluDomainVersionReference;
  engineVersion?: string;
  id?: string;
  language?: string;
  lastPublishedVersion?: NluDomainVersionReference;
  name: string;
  selfUri?: string;
}

export interface NluDomainVersion {
  dateCreated?: string;
  dateModified?: string;
  datePublished?: string;
  dateTrained?: string;
  description?: string;
  domain?: NluDomain;
  entities?: NamedEntityDefinition[];
  entityTypes?: NamedEntityTypeDefinition[];
  evaluationStatus?: "Unevaluated" | "Evaluating" | "Evaluated" | "Error";
  id?: string;
  intents?: IntentDefinition[];
  language: string;
  languageVersions?: Record<string, string>;
  published?: boolean;
  selfUri?: string;
  trainingStatus?: "Untrained" | "Training" | "Trained" | "Error" | "Unknown";
}

export interface NluDomainVersionReference {
  domain?: NluDomain;
  id?: string;
  intents?: IntentReference[];
  selfUri?: string;
}

export interface NluInfo {
  domain?: AddressableEntityRef;
  engineVersion?: string;
  intents?: Intent[];
  nluData?: NluDomainVersion;
  version?: NluDomainVersion;
}

export interface NluUtterance {
  id?: string;
  segments: NluUtteranceSegment[];
  source?: "Generated" | "User";
}

export interface NluUtteranceSegment {
  entity?: NamedEntityAnnotation;
  text: string;
}

export interface NotificationsSettings {
  enabled?: boolean;
  icon?: Icon;
  notificationContentType?: "IncludeMessagesContent" | "ExcludeMessagesContent";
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

export interface PauseCriteria {
  condition?: "Includes" | "DoesNotInclude" | "StartsWith" | "EndsWith" | "Equals";
  urlFragment?: string;
}

export interface PositionSettings {
  alignment?: "Auto" | "Left" | "Right";
  bottomSpace?: number;
  sideSpace?: number;
}

export interface PresenceDefinition {
  id?: string;
  selfUri?: string;
  systemPresence?: string;
}

export interface PushIntegration {
  id?: string;
  provider?: "APNS" | "FCM";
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

export interface ScrollPercentageEventTrigger {
  eventName: string;
  percentage: number;
}

export interface SelectorEventTrigger {
  eventName: string;
  selector: string;
}

export interface SignedData {
  jwt?: string;
}

export interface SupportCenterCategory {
  id?: string;
  image?: SupportCenterImage;
  selfUri?: string;
}

export interface SupportCenterCompactCategoryModuleTemplate {
  active?: boolean;
}

export interface SupportCenterCustomMessage {
  defaultValue?: string;
  type?: "Welcome" | "Fallback";
}

export interface SupportCenterDetailedCategoryModuleSidebar {
  enabled?: boolean;
}

export interface SupportCenterDetailedCategoryModuleTemplate {
  active?: boolean;
  sidebar?: SupportCenterDetailedCategoryModuleSidebar;
}

export interface SupportCenterFeedbackSettings {
  enabled?: boolean;
}

export interface SupportCenterGlobalStyle {
  backgroundColor?: string;
  fontFamily?: string;
  primaryColor?: string;
  primaryColorDark?: string;
  primaryColorLight?: string;
  textColor?: string;
}

export interface SupportCenterHeroStyle {
  backgroundColor?: string;
  image?: SupportCenterImage;
  textColor?: string;
}

export interface SupportCenterImage {
  source?: SupportCenterImageSource;
}

export interface SupportCenterImageSource {
  defaultUrl?: string;
}

export interface SupportCenterLabelFilter {
  labels?: AddressableEntityRef[];
}

export interface SupportCenterModuleSetting {
  compactCategoryModuleTemplate?: SupportCenterCompactCategoryModuleTemplate;
  detailedCategoryModuleTemplate?: SupportCenterDetailedCategoryModuleTemplate;
  enabled?: boolean;
  type?: "Search" | "Categories" | "FAQ" | "Contact" | "Results" | "Article" | "TopViewedArticles";
}

export interface SupportCenterScreen {
  moduleSettings?: SupportCenterModuleSetting[];
  type?: "Home" | "Category" | "SearchResults" | "Article";
}

export interface SupportCenterSettings {
  customMessages?: SupportCenterCustomMessage[];
  enabled?: boolean;
  enabledCategories?: SupportCenterCategory[];
  feedback?: SupportCenterFeedbackSettings;
  knowledgeBase?: AddressableEntityRef;
  labelFilter?: SupportCenterLabelFilter;
  routerType?: "Hash" | "Browser";
  screens?: SupportCenterScreen[];
  styleSetting?: SupportCenterStyleSetting;
}

export interface SupportCenterStyleSetting {
  globalStyle?: SupportCenterGlobalStyle;
  heroStyle?: SupportCenterHeroStyle;
}

export interface SupportedContentReference {
  id: string;
  mediaTypes?: MediaTypes;
  name?: string;
  selfUri?: string;
}

export interface SupportedLanguage {
  isDefault?: boolean;
  language?: string;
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

export interface TrackingSettings {
  excludedQueryParameters?: string[];
  ipFilters?: IpFilter[];
  searchQueryParameters?: string[];
  shouldKeepUrlFragment?: boolean;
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

export interface UserVideoSettings {
  allowCamera?: boolean;
  allowMicrophone?: boolean;
  allowScreenShare?: boolean;
}

export interface VideoRecordingSettings {
  allowed?: boolean;
  consentMode?: "Optional" | "Required" | "None";
}

export interface VideoSettings {
  agent?: AgentVideoSettings;
  channels?: string[];
  enabled?: boolean;
  recording?: VideoRecordingSettings;
  user?: UserVideoSettings;
}

export interface WebDeployment {
  allowAllDomains?: boolean;
  allowedDomains?: string[];
  configuration: WebDeploymentConfigurationVersionEntityRef;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  flow?: WebDeploymentFlowEntityRef;
  id?: string;
  lastModifiedUser?: AddressableEntityRef;
  name: string;
  pushIntegrations?: PushIntegration[];
  selfUri?: string;
  snippet?: string;
  status?: "Pending" | "Active" | "Inactive" | "Error" | "Deleting";
  supportedContent?: SupportedContentReference;
}

export interface WebDeploymentActiveConfigurationOnDeployment {
  configurationVersion?: WebDeploymentConfigurationVersion;
  deployment?: WebDeployment;
}

export interface WebDeploymentConfigurationVersion {
  authenticationSettings?: AuthenticationSettings;
  cobrowse?: CobrowseSettings;
  createdUser?: AddressableEntityRef;
  customI18nLabels?: CustomI18nLabels[];
  dateCreated?: string;
  dateModified?: string;
  datePublished?: string;
  defaultLanguage?: string;
  description?: string;
  headlessMode?: WebDeploymentHeadlessMode;
  id?: string;
  journeyEvents?: JourneyEventsSettings;
  languages?: string[];
  lastModifiedUser?: AddressableEntityRef;
  messenger?: MessengerSettings;
  name: string;
  position?: PositionSettings;
  publishedUser?: AddressableEntityRef;
  selfUri?: string;
  status?: "Pending" | "Active" | "Inactive" | "Error" | "Deleting";
  supportCenter?: SupportCenterSettings;
  version?: string;
  video?: VideoSettings;
}

export interface WebDeploymentConfigurationVersionEntityListing {
  entities?: WebDeploymentConfigurationVersion[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
  total?: number;
}

export interface WebDeploymentConfigurationVersionEntityRef {
  id: string;
  name?: string;
  selfUri?: string;
  version: string;
}

export interface WebDeploymentConfigurationVersionResponse {
  authenticationSettings?: AuthenticationSettings;
  cobrowse?: CobrowseSettings;
  createdUser?: AddressableEntityRef;
  customI18nLabels?: CustomI18nLabels[];
  dateCreated?: string;
  dateModified?: string;
  datePublished?: string;
  defaultLanguage?: string;
  description?: string;
  headlessMode?: WebDeploymentHeadlessMode;
  id?: string;
  journeyEvents?: JourneyEventsSettings;
  languages?: string[];
  lastModifiedUser?: AddressableEntityRef;
  messenger?: MessengerSettings;
  name: string;
  position?: PositionSettings;
  publishedUser?: AddressableEntityRef;
  selfUri?: string;
  status?: "Pending" | "Active" | "Inactive" | "Error" | "Deleting";
  supportCenter?: SupportCenterSettings;
  version?: string;
  video?: VideoSettings;
}

export interface WebDeploymentFlowEntityRef {
  flowDescription?: string;
  id: string;
  name?: string;
  publishVersion?: FlowVersion;
  selfUri?: string;
}

export interface WebDeploymentHeadlessMode {
  enabled?: boolean;
}

export interface WebDeploymentsAuthorizationResponse {
  jwt?: string;
  refreshToken?: string;
}

export interface WebDeploymentsJourneyContext {
  customer?: JourneyCustomer;
  customerSession?: JourneyCustomerSession;
  journeyAction?: JourneyAction;
}

export interface WebDeploymentsOAuthExchangeRequest {
  deploymentId: string;
  journeyContext?: WebDeploymentsJourneyContext;
  oauth?: WebDeploymentsOAuthRequestParameters;
}

export interface WebDeploymentsOAuthRequestParameters {
  code?: string;
  codeVerifier?: string;
  idToken?: string;
  iss?: string;
  maxAge?: number;
  nonce?: string;
  redirectUri: string;
}

export interface WebDeploymentsRefreshJWTRequest {
  deploymentId: string;
  refreshToken: string;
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

export interface deleteWebdeploymentsConfigurationOptions {
  signal?: AbortSignal;
}
export declare function deleteWebdeploymentsConfiguration(
  client: GenesysPKCEClient,
  configurationId: string,
  options?: deleteWebdeploymentsConfigurationOptions
): Promise<void>;

export interface deleteWebdeploymentsDeploymentOptions {
  signal?: AbortSignal;
}
export declare function deleteWebdeploymentsDeployment(
  client: GenesysPKCEClient,
  deploymentId: string,
  options?: deleteWebdeploymentsDeploymentOptions
): Promise<void>;

export interface deleteWebdeploymentsDeploymentCobrowseSessionIdOptions {
  signal?: AbortSignal;
}
export declare function deleteWebdeploymentsDeploymentCobrowseSessionId(
  client: GenesysPKCEClient,
  deploymentId: string,
  sessionId: string,
  options?: deleteWebdeploymentsDeploymentCobrowseSessionIdOptions
): Promise<Empty>;

export interface deleteWebdeploymentsTokenRevokeOptions {
  xJourneySessionId?: string;
  xJourneySessionType?: string;
  signal?: AbortSignal;
}
export declare function deleteWebdeploymentsTokenRevoke(
  client: GenesysPKCEClient,
  options?: deleteWebdeploymentsTokenRevokeOptions
): Promise<void>;

export interface getWebdeploymentsConfigurationVersionOptions {
  signal?: AbortSignal;
}
export declare function getWebdeploymentsConfigurationVersion(
  client: GenesysPKCEClient,
  configurationId: string,
  versionId: string,
  options?: getWebdeploymentsConfigurationVersionOptions
): Promise<WebDeploymentConfigurationVersion>;

export interface getWebdeploymentsConfigurationVersionsOptions {
  pageSize?: string;
  before?: string;
  after?: string;
  signal?: AbortSignal;
}
export declare function getWebdeploymentsConfigurationVersions(
  client: GenesysPKCEClient,
  configurationId: string,
  options?: getWebdeploymentsConfigurationVersionsOptions
): Promise<WebDeploymentConfigurationVersionEntityListing>;

export interface getWebdeploymentsConfigurationVersionsDraftOptions {
  signal?: AbortSignal;
}
export declare function getWebdeploymentsConfigurationVersionsDraft(
  client: GenesysPKCEClient,
  configurationId: string,
  options?: getWebdeploymentsConfigurationVersionsDraftOptions
): Promise<WebDeploymentConfigurationVersion>;

export interface getWebdeploymentsConfigurationsOptions {
  pageSize?: string;
  before?: string;
  after?: string;
  showOnlyPublished?: boolean;
  signal?: AbortSignal;
}
export declare function getWebdeploymentsConfigurations(
  client: GenesysPKCEClient,
  options?: getWebdeploymentsConfigurationsOptions
): Promise<WebDeploymentConfigurationVersionEntityListing>;

export interface getWebdeploymentsDeploymentOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getWebdeploymentsDeployment(
  client: GenesysPKCEClient,
  deploymentId: string,
  options?: getWebdeploymentsDeploymentOptions
): Promise<WebDeployment>;

export interface getWebdeploymentsDeploymentCobrowseSessionIdOptions {
  signal?: AbortSignal;
}
export declare function getWebdeploymentsDeploymentCobrowseSessionId(
  client: GenesysPKCEClient,
  deploymentId: string,
  sessionId: string,
  options?: getWebdeploymentsDeploymentCobrowseSessionIdOptions
): Promise<CobrowseWebMessagingSession>;

export interface getWebdeploymentsDeploymentConfigurationsOptions {
  type?: string;
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getWebdeploymentsDeploymentConfigurations(
  client: GenesysPKCEClient,
  deploymentId: string,
  options?: getWebdeploymentsDeploymentConfigurationsOptions
): Promise<WebDeploymentActiveConfigurationOnDeployment>;

export interface getWebdeploymentsDeploymentIdentityresolutionOptions {
  signal?: AbortSignal;
}
export declare function getWebdeploymentsDeploymentIdentityresolution(
  client: GenesysPKCEClient,
  deploymentId: string,
  options?: getWebdeploymentsDeploymentIdentityresolutionOptions
): Promise<DeploymentIdentityResolutionConfig>;

export interface getWebdeploymentsDeploymentsOptions {
  pageSize?: string;
  before?: string;
  after?: string;
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getWebdeploymentsDeployments(
  client: GenesysPKCEClient,
  options?: getWebdeploymentsDeploymentsOptions
): Promise<ExpandableWebDeploymentEntityListing>;

export interface postWebdeploymentsConfigurationVersionsDraftPublishOptions {
  signal?: AbortSignal;
}
export declare function postWebdeploymentsConfigurationVersionsDraftPublish(
  client: GenesysPKCEClient,
  configurationId: string,
  options?: postWebdeploymentsConfigurationVersionsDraftPublishOptions
): Promise<WebDeploymentConfigurationVersion>;

export interface postWebdeploymentsConfigurationsOptions {
  signal?: AbortSignal;
}
export declare function postWebdeploymentsConfigurations(
  client: GenesysPKCEClient,
  body: WebDeploymentConfigurationVersion,
  options?: postWebdeploymentsConfigurationsOptions
): Promise<WebDeploymentConfigurationVersion>;

export interface postWebdeploymentsDeploymentsOptions {
  signal?: AbortSignal;
}
export declare function postWebdeploymentsDeployments(
  client: GenesysPKCEClient,
  body: WebDeployment,
  options?: postWebdeploymentsDeploymentsOptions
): Promise<WebDeployment>;

export interface postWebdeploymentsTokenOauthcodegrantjwtexchangeOptions {
  signal?: AbortSignal;
}
export declare function postWebdeploymentsTokenOauthcodegrantjwtexchange(
  client: GenesysPKCEClient,
  body: WebDeploymentsOAuthExchangeRequest,
  options?: postWebdeploymentsTokenOauthcodegrantjwtexchangeOptions
): Promise<WebDeploymentsAuthorizationResponse>;

export interface postWebdeploymentsTokenRefreshOptions {
  signal?: AbortSignal;
}
export declare function postWebdeploymentsTokenRefresh(
  client: GenesysPKCEClient,
  body: WebDeploymentsRefreshJWTRequest,
  options?: postWebdeploymentsTokenRefreshOptions
): Promise<SignedData>;

export interface putWebdeploymentsConfigurationVersionsDraftOptions {
  signal?: AbortSignal;
}
export declare function putWebdeploymentsConfigurationVersionsDraft(
  client: GenesysPKCEClient,
  configurationId: string,
  body: WebDeploymentConfigurationVersion,
  options?: putWebdeploymentsConfigurationVersionsDraftOptions
): Promise<WebDeploymentConfigurationVersion>;

export interface putWebdeploymentsDeploymentOptions {
  signal?: AbortSignal;
}
export declare function putWebdeploymentsDeployment(
  client: GenesysPKCEClient,
  deploymentId: string,
  body: WebDeployment,
  options?: putWebdeploymentsDeploymentOptions
): Promise<WebDeployment>;

export interface putWebdeploymentsDeploymentIdentityresolutionOptions {
  signal?: AbortSignal;
}
export declare function putWebdeploymentsDeploymentIdentityresolution(
  client: GenesysPKCEClient,
  deploymentId: string,
  body: DeploymentIdentityResolutionConfig,
  options?: putWebdeploymentsDeploymentIdentityresolutionOptions
): Promise<DeploymentIdentityResolutionConfig>;

