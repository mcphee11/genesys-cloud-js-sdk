import type { GenesysPKCEClient } from './client.min.js';

export interface AchievedOutcome {
  id: string;
  selfUri?: string;
}

export interface ActionEventActionMap {
  displayName: string;
  id: string;
  selfUri?: string;
  version: number;
}

export interface ActionEventRequest {
  actionId: string;
  actionState: string;
  errorCode?: string;
  errorMessage?: string;
  id?: string;
  selfUri?: string;
  sessionId: string;
}

export interface ActionMap {
  action?: ActionMapAction;
  actionMapScheduleGroups?: ActionMapScheduleGroups;
  activation?: Activation;
  createdDate?: string;
  displayName: string;
  endDate?: string;
  id?: string;
  ignoreFrequencyCap?: boolean;
  isActive?: boolean;
  modifiedDate?: string;
  pageUrlConditions?: UrlCondition[];
  selfUri?: string;
  startDate?: string;
  triggerWithEventConditions?: EventCondition[];
  triggerWithSegments?: string[];
  version?: number;
  weight?: number;
}

export interface ActionMapAction {
  actionTemplate?: ActionMapActionTemplate;
  architectFlowFields?: ArchitectFlowFields;
  mediaType?: "webMessagingOffer" | "contentOffer" | "integrationAction" | "architectFlow" | "openAction";
  openActionFields?: OpenActionFields;
  webMessagingOfferFields?: WebMessagingOfferFields;
}

export interface ActionMapActionTemplate {
  id?: string;
  selfUri?: string;
}

export interface ActionMapEstimateOutcomeCriteria {
  maxProbability?: number;
  maxQuantile?: number;
  outcomeId: string;
  probability?: number;
  quantile?: number;
}

export interface ActionMapEstimateRequest {
  outcomeCriteria?: ActionMapEstimateOutcomeCriteria;
  segmentIds?: string[];
}

export interface ActionMapEstimateResult {
  outcomesScoresCount?: number;
  perSegmentCounts?: SegmentEstimateCount[];
  qualifiedSessionCount?: number;
  totalSessionCount?: number;
}

export interface ActionMapListing {
  entities?: ActionMap[];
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

export interface ActionMapScheduleGroup {
  id: string;
}

export interface ActionMapScheduleGroups {
  actionMapScheduleGroup: ActionMapScheduleGroup;
  emergencyActionMapScheduleGroup?: ActionMapScheduleGroup;
}

export interface ActionTarget {
  createdDate?: string;
  description?: string;
  id?: string;
  modifiedDate?: string;
  name?: string;
  selfUri?: string;
  serviceLevel?: ServiceLevel;
  shortAbandonThreshold?: number;
  state?: "active" | "inactive" | "deleted";
  supportedMediaTypes?: string[];
  userData?: KeyValue[];
}

export interface ActionTargetListing {
  entities?: ActionTarget[];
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

export interface ActionTemplate {
  contentOffer?: ContentOffer;
  createdDate?: string;
  description?: string;
  id?: string;
  mediaType: "webMessagingOffer" | "contentOffer" | "integrationAction" | "architectFlow" | "openAction";
  modifiedDate?: string;
  name: string;
  selfUri?: string;
  state: "Active" | "Inactive" | "Deleted";
  version?: number;
}

export interface ActionTemplateListing {
  entities?: ActionTemplate[];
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

export interface ActivateExternalEventRequest {
  displayName: string;
  rank: number;
}

export interface ActivateExternalEventResponse {
  activationStatus?: "Activated" | "Deactivated";
  displayName?: string;
  eventName?: string;
  rank?: number;
  schemaId?: string;
}

export interface Activation {
  delayInSeconds?: number;
  type: string;
}

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AppEvent {
  app: JourneyApp;
  attributes: Record<string, CustomEventAttribute>;
  device: Device;
  eventName: string;
  geolocation?: JourneyGeolocation;
  ipAddress?: string;
  ipOrganization?: string;
  mktCampaign?: JourneyCampaign;
  networkConnectivity?: NetworkConnectivity;
  screenName: string;
  sdkLibrary?: SdkLibrary;
  searchQuery?: string;
  traits: Record<string, CustomEventAttribute>;
}

export interface AppEventRequest {
  app: JourneyApp;
  attributes?: Record<string, CustomEventAttribute>;
  createdDate: string;
  customerCookieId: string;
  device: RequestDevice;
  eventName: string;
  externalId?: string;
  networkConnectivity?: NetworkConnectivity;
  referrerUrl?: string;
  screenName: string;
  sdkLibrary?: SdkLibrary;
  searchQuery?: string;
  traits?: Record<string, CustomEventAttribute>;
}

export interface AppEventResponse {
  app: JourneyApp;
  attributes: Record<string, CustomEventAttribute>;
  createdDate: string;
  customerId: string;
  customerIdType: string;
  device: Device;
  eventName: string;
  externalId?: string;
  geolocation?: JourneyGeolocation;
  id: string;
  ipOrganization?: string;
  mktCampaign?: JourneyCampaign;
  networkConnectivity?: NetworkConnectivity;
  screenName: string;
  sdkLibrary?: SdkLibrary;
  searchQuery?: string;
  session: AppEventResponseSession;
  traits: Record<string, CustomEventAttribute>;
}

export interface AppEventResponseSession {
  createdDate: string;
  durationInSeconds: number;
  eventCount: number;
  id: string;
  referrer?: Referrer;
  screenviewCount: number;
  selfUri?: string;
}

export interface ArchitectFlowFields {
  architectFlow?: AddressableEntityRef;
  flowRequestMappings?: RequestMapping[];
}

export interface AssignedSegment {
  id: string;
  selfUri?: string;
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

export interface CallToAction {
  target?: "Blank" | "Self";
  text?: string;
  url: string;
}

export interface CloseButtonStyleProperties {
  color?: string;
  opacity?: number;
}

export interface ConnectedQueue {
  id?: string;
  selfUri?: string;
}

export interface ConnectedUser {
  id?: string;
  selfUri?: string;
}

export interface ContentOffer {
  body?: string;
  callToAction?: CallToAction;
  displayMode: "Modal" | "Overlay" | "Toast";
  headline?: string;
  imageAltText?: string;
  imageUrl?: string;
  layoutMode: "TextOnly" | "ImageOnly" | "LeftText" | "RightText" | "TopText" | "BottomText";
  style?: ContentOfferStylingConfiguration;
  title?: string;
}

export interface ContentOfferStyleProperties {
  backgroundColor?: string;
  color?: string;
  padding?: string;
}

export interface ContentOfferStylingConfiguration {
  body?: TextStyleProperties;
  closeButton?: CloseButtonStyleProperties;
  ctaButton?: CtaButtonStyleProperties;
  headline?: TextStyleProperties;
  offer?: ContentOfferStyleProperties;
  position?: ContentPositionProperties;
  title?: TextStyleProperties;
}

export interface ContentPositionProperties {
  bottom?: string;
  left?: string;
  right?: string;
  top?: string;
}

export interface Context {
  patterns: ContextPattern[];
}

export interface ContextPattern {
  criteria: EntityTypeCriteria[];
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

export interface CreateExternalEventsConfigurationRequest {
  description: string;
  divisionId: string;
  name: string;
  schemaId: string;
  source: string;
}

export interface Criteria {
  key: string;
  operator: "containsAll" | "containsAny" | "notContainsAll" | "notContainsAny" | "equal" | "notEqual" | "greaterThan" | "greaterThanOrEqual" | "lessThan" | "lessThanOrEqual" | "startsWith" | "endsWith";
  shouldIgnoreCase: boolean;
  values: string[];
}

export interface CtaButtonStyleProperties {
  backgroundColor?: string;
  color?: string;
  font?: string;
  fontSize?: string;
  textAlign?: "Left" | "Right" | "Center";
}

export interface CustomEventAttribute {
  dataType: string;
  value: string;
}

export interface CustomEventAttributeList {
  dataType: string;
  values: string[];
}

export interface DataRange {
  dateMax?: string;
  dateMin?: string;
}

export interface DeploymentPing {
  actions?: DeploymentWebAction[];
  pollIntervalMilliseconds?: number;
}

export interface DeploymentWebAction {
  actionMapId: string;
  actionMapVersion: number;
  contentOfferProperties?: ContentOffer;
  customerId?: string;
  customerIdType?: string;
  id: string;
  mediaType: "webMessagingOffer" | "contentOffer" | "integrationAction" | "architectFlow" | "openAction";
  openActionProperties?: OpenActionProperties;
  sessionId: string;
  webMessagingOfferProperties?: WebMessagingOfferProperties;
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

export interface DomainEntityRef {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface EffortScoreBands {
  high?: number;
  low?: number;
  min?: number;
  veryHigh?: number;
  veryLow?: number;
}

export interface EffortScoreChange {
  direction?: "Up" | "Down" | "Flat";
  value?: number;
}

export interface EffortScoreContributors {
  elapsedTime?: number;
  switchTransfers?: number;
  waitTime?: number;
  wastedEffort?: number;
}

export interface EffortScoreFlow {
  count?: number;
  flow?: AddressableEntityRef;
  schemaFlowType?: "InboundShortMessage" | "InboundChat" | "InboundEmail" | "InboundCall" | "OutboundCall" | "SecureCall" | "Voice" | "DigitalBot" | "Bot";
}

export interface EffortScoreResponse {
  bands?: EffortScoreBands;
  change?: EffortScoreChange;
  contributors?: EffortScoreContributors;
  conversationCount?: number;
  customerBandRatio?: number;
  customerCount?: number;
  dateWindowEnd?: string;
  dateWindowStart?: string;
  effortScore?: number;
  topFlowsByConversation?: EffortScoreTopFlows;
  topFlowsByCustomer?: EffortScoreTopFlows;
  trends?: EffortScoreTrends;
}

export interface EffortScoreTopFlows {
  digital?: EffortScoreFlow[];
  digitalBot?: EffortScoreFlow[];
  meta?: EffortScoreTopFlowsMeta;
  voice?: EffortScoreFlow[];
}

export interface EffortScoreTopFlowsMeta {
  limit?: number;
  truncated?: boolean;
}

export interface EffortScoreTrends {
  dates?: string[];
  score?: number[];
}

export interface EntityListing {
  entities?: Record<string, unknown>[];
}

export interface EntityTypeCriteria {
  entityType: "visit";
  key: string;
  operator: "containsAll" | "containsAny" | "notContainsAll" | "notContainsAny" | "equal" | "notEqual" | "greaterThan" | "greaterThanOrEqual" | "lessThan" | "lessThanOrEqual" | "startsWith" | "endsWith";
  shouldIgnoreCase: boolean;
  values: string[];
}

export interface EstimateJobAsyncResponse {
  id?: string;
  selfUri?: string;
}

export interface Event {
  appEvent?: AppEvent;
  correlationId: string;
  createdDate: string;
  customerId?: string;
  customerIdType?: string;
  eventType: string;
  id: string;
  outcomeAchievedEvent?: OutcomeAchievedEvent;
  segmentAssignmentEvent?: SegmentAssignmentEvent;
  session: EventSession;
  webActionEvent?: WebActionEvent;
  webEvent?: WebEvent;
}

export interface EventAction {
  createdDate: string;
  id: string;
  mediaType: "webMessagingOffer" | "contentOffer" | "integrationAction" | "architectFlow" | "openAction";
  prompt: string;
  state: string;
}

export interface EventCondition {
  eventName?: string;
  key: string;
  operator?: "containsAll" | "containsAny" | "notContainsAll" | "notContainsAny" | "equal" | "notEqual" | "greaterThan" | "greaterThanOrEqual" | "lessThan" | "lessThanOrEqual" | "startsWith" | "endsWith";
  sessionType: string;
  streamType: "Web" | "Custom" | "Conversation" | "App";
  values: string[];
}

export interface EventListing {
  entities?: Event[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface EventSession {
  id: string;
  selfUri?: string;
  type: string;
}

export interface ExternalEvent {
  attributes: Record<string, Record<string, unknown>>;
  dateCreated: string;
  id: string;
  identifiers: ExternalEventIdentifiers;
}

export interface ExternalEventChange {
  changeCategory?: "Error" | "Updated" | "New";
  dateDetected?: string;
  errorCode?: string;
  errorDescription?: string;
  eventName?: string;
  schemaId?: string;
  systemStatus?: "New" | "Updated" | "Active" | "Inactive" | "Error";
}

export interface ExternalEventChangesResponse {
  changes?: ExternalEventChange[];
}

export interface ExternalEventExternalId {
  externalSourceId: string;
  value: string;
}

export interface ExternalEventIdentifiers {
  externalIds: ExternalEventExternalId[];
}

export interface ExternalEventSummary {
  activationStatus?: "Activated" | "Deactivated";
  dateCreated?: string;
  dateFirstActivated?: string;
  dateModified?: string;
  displayName?: string;
  eventName?: string;
  rank?: number;
  schemaId?: string;
  systemStatus?: "New" | "Updated" | "Active" | "Inactive" | "Error";
}

export interface ExternalEventsConfiguration {
  dateLastModified: string;
  description: string;
  divisionId: string;
  divisionIdActive: boolean;
  id: string;
  name?: string;
  schemaActive: boolean;
  schemaId: string;
  selfUri?: string;
  source: string;
}

export interface ExternalEventsConfigurationListing {
  entities?: ExternalEventsConfiguration[];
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

export interface ExternalEventsRequest {
  entities: ExternalEvent[];
}

export interface ExternalEventsResponse {
  unprocessedEntities: UnprocessedExternalEvent[];
}

export interface ExternalSegment {
  id: string;
  name: string;
  source: "AdobeExperiencePlatform" | "Custom";
}

export interface FlowPaths {
  category: "All" | "Abandoned" | "AgentEscalation" | "Complete" | "Disconnect" | "Error" | "RecognitionFailure" | "Transfer";
  dateEnd?: string;
  dateStart?: string;
  elements: Record<string, FlowPathsElement>;
}

export interface FlowPathsElement {
  count: number;
  flowMilestone?: AddressableEntityRef;
  flowOutcome?: AddressableEntityRef;
  flowOutcomeValue?: "FAILURE" | "SUCCESS" | "UNKNOWN";
  flows: FlowPathsFlowDetails[];
  parentId?: string;
  type: string;
}

export interface FlowPathsFlowDetails {
  count: number;
  flow: AddressableEntityRef;
  type: "DigitalBot" | "Bot" | "InboundCall" | "SecureCall" | "InboundShortMessage" | "InboundEmail" | "OutboundCall";
  version: string;
}

export interface FlowPathsFlowFilter {
  id: string;
}

export interface FlowPathsQuery {
  category: "All" | "Abandoned" | "AgentEscalation" | "Complete" | "Disconnect" | "Error" | "RecognitionFailure" | "Transfer";
  flows: FlowPathsFlowFilter[];
}

export interface GetExternalEventsResponse {
  entities?: ExternalEventSummary[];
}

export interface GroupByAttribute {
  attribute?: string;
  value?: string;
}

export interface ItemValidationLimits {
  maxLength: MaxLength;
  minLength: MinLength;
}

export interface Items {
  pattern?: string;
  type?: string;
}

export interface Journey {
  patterns: JourneyPattern[];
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

export interface JourneyEventDefinition {
  description: string;
  displayName?: string;
  id?: string;
  jsonSchema: JsonSchemaDocument;
  name: string;
  rank?: number;
  selfUri?: string;
  source: "Native" | "External";
}

export interface JourneyEventDefinitionListing {
  entities?: JourneyEventDefinition[];
  selfUri?: string;
  total?: number;
}

export interface JourneyExternalEventsSchema {
  createdBy?: DomainEntityRef;
  dateCreated?: string;
  enabled?: boolean;
  id?: string;
  jsonSchema?: JourneyJsonSchemaDocument;
  selfUri?: string;
  version?: number;
}

export interface JourneyExternalEventsSchemaListing {
  entities?: JourneyExternalEventsSchema[];
  selfUri?: string;
  total?: number;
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

export interface JourneyJsonSchemaDocument {
  $schema: string;
  description?: string;
  properties?: Record<string, Record<string, unknown>>;
  required?: string[];
  title: string;
}

export interface JourneyJsonSchemaRequest {
  $schema: string;
  description?: string;
  properties: Record<string, Record<string, unknown>>;
  required?: string[];
  title: string;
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

export interface JourneyPattern {
  count: number;
  criteria: Criteria[];
  eventName?: string;
  sessionType: string;
  streamType: "Web" | "Custom" | "Conversation" | "App";
}

export interface JourneySchemaUpdateRequest {
  enabled: boolean;
  jsonSchema: JourneyJsonSchemaRequest;
  version: number;
}

export interface JourneySegment {
  assignmentExpirationDays?: number;
  color: string;
  context: Context;
  createdDate: string;
  description?: string;
  displayName: string;
  externalSegment?: ExternalSegment;
  id: string;
  isActive: boolean;
  journey: Journey;
  modifiedDate: string;
  scope: "Session" | "Customer";
  selfUri?: string;
  shouldDisplayToAgent: boolean;
  version: number;
}

export interface JourneySegmentRequest {
  assignmentExpirationDays?: number;
  color?: string;
  context?: RequestContext;
  description?: string;
  displayName: string;
  externalSegment?: RequestExternalSegment;
  isActive?: boolean;
  journey?: RequestJourney;
  shouldDisplayToAgent?: boolean;
  version?: number;
}

export interface JourneyView {
  charts?: JourneyViewChart[];
  createdBy?: JourneyViewUser;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  duration?: string;
  elements: JourneyViewElement[];
  id?: string;
  interval?: string;
  modifiedBy?: JourneyViewUser;
  name?: string;
  selfUri?: string;
  version?: number;
}

export interface JourneyViewChart {
  displayAttributes?: JourneyViewChartDisplayAttributes;
  groupByAttributes?: JourneyViewChartGroupByAttribute[];
  groupByMax?: number;
  groupByTime?: "Day" | "Week" | "Month" | "Year";
  id?: string;
  metrics: JourneyViewChartMetric[];
  name?: string;
  rank?: number;
  selfUri?: string;
  version?: number;
}

export interface JourneyViewChartDisplayAttributes {
  groupByTitle?: string;
  metricsTitle?: string;
  secondaryMetricsTitle?: string;
  showLegend?: boolean;
  type?: "Column" | "Bar" | "Line";
}

export interface JourneyViewChartGroupByAttribute {
  attribute: string;
  elementId: string;
}

export interface JourneyViewChartMetric {
  aggregate?: "EventCount" | "CustomerCount" | "Minimum" | "Maximum" | "Average" | "Sum";
  attribute?: string;
  displayLabel?: string;
  elementId: string;
  id: string;
  isSecondaryAxis?: boolean;
}

export interface JourneyViewChartMetricResult {
  id?: string;
  values?: JourneyViewChartMetricResultValue[];
}

export interface JourneyViewChartMetricResultValue {
  groupByAttributes?: GroupByAttribute[];
  value?: Number;
}

export interface JourneyViewChartResult {
  id?: string;
  metrics?: JourneyViewChartMetricResult[];
  selfUri?: string;
  version?: number;
}

export interface JourneyViewElement {
  attributes: JourneyViewElementAttributes;
  displayAttributes?: JourneyViewElementDisplayAttributes;
  filter?: JourneyViewElementFilter;
  followedBy?: JourneyViewLink[];
  id: string;
  name: string;
}

export interface JourneyViewElementAttributes {
  id?: string;
  source?: string;
  type: "Event";
}

export interface JourneyViewElementDisplayAttributes {
  col: number;
  x: number;
  y: number;
}

export interface JourneyViewElementFilter {
  numberPredicates?: JourneyViewElementFilterNumberPredicate[];
  predicates?: JourneyViewElementFilterPredicate[];
  type: "And";
}

export interface JourneyViewElementFilterNumberPredicate {
  dimension: string;
  noValue?: boolean;
  operator?: "Matches" | "NotMatches";
  range: JourneyViewElementFilterRange;
}

export interface JourneyViewElementFilterPredicate {
  arrayOperator?: "MatchAny" | "MatchAll" | "MatchOnly";
  dimension: string;
  noValue?: boolean;
  operator?: "Matches" | "NotMatches";
  values: string[];
}

export interface JourneyViewElementFilterRange {
  eq?: JourneyViewElementFilterRangeData;
  gt?: JourneyViewElementFilterRangeData;
  gte?: JourneyViewElementFilterRangeData;
  lt?: JourneyViewElementFilterRangeData;
  lte?: JourneyViewElementFilterRangeData;
  neq?: JourneyViewElementFilterRangeData;
}

export interface JourneyViewElementFilterRangeData {
  duration?: string;
  number?: number;
}

export interface JourneyViewJob {
  dateCompleted: string;
  dateCompletionEstimated: string;
  dateCreated: string;
  estimatedCompletionMargin: number;
  id?: string;
  journeyView: JourneyView;
  selfUri?: string;
  status: "Accepted" | "Executing" | "Complete" | "Failed" | "Cancelled" | "Scheduled";
  userId: string;
}

export interface JourneyViewJobListing {
  entities?: JourneyViewJob[];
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

export interface JourneyViewLink {
  constraintAfter?: JourneyViewLinkTimeConstraint;
  constraintWithin?: JourneyViewLinkTimeConstraint;
  eventCountType?: "All" | "Concurrent" | "Sequential";
  id: string;
  joinAttributes?: string[];
}

export interface JourneyViewLinkTimeConstraint {
  unit?: "Seconds" | "Minutes" | "Hours" | "Days" | "Weeks" | "Months";
  value?: number;
}

export interface JourneyViewListing {
  entities?: JourneyView[];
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

export interface JourneyViewResult {
  charts?: JourneyViewChartResult[];
  elements?: JourneyViewResultElement[];
}

export interface JourneyViewResultElement {
  followedBy?: JourneyViewResultLink[];
  id?: string;
  metrics?: JourneyViewResultMetrics;
  selfUri?: string;
}

export interface JourneyViewResultLink {
  connectionCount?: number;
  id?: string;
  selfUri?: string;
}

export interface JourneyViewResultMetrics {
  activeCount?: number;
  completedCount?: number;
  dropoutCount?: number;
  flowCount?: number;
  participantCount?: number;
}

export interface JourneyViewSchedule {
  dateModified: string;
  frequency: "Daily" | "Weekly" | "Monthly";
  id?: string;
  selfUri?: string;
  user: AddressableEntityRef;
}

export interface JourneyViewScheduleListing {
  entities?: JourneyViewSchedule[];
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

export interface JourneyViewUser {
  emailAddress?: string;
  id?: string;
  selfUri?: string;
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

export interface KeyValue {
  key: string;
  value: string;
}

export interface Label {
  encoded: boolean;
  name: string;
  value: string;
}

export interface MaxLength {
  max: number;
  min: number;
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

export interface Number {
  end?: string;
  start?: string;
}

export interface OpenActionFields {
  configurationFields?: Record<string, Record<string, unknown>>;
  openAction: DomainEntityRef;
}

export interface OpenActionProperties {
  configurationFields?: Record<string, Record<string, unknown>>;
  openActionName?: string;
}

export interface OutcomeAchievedEvent {
  browser?: Browser;
  device?: Device;
  geolocation?: JourneyGeolocation;
  ipAddress?: string;
  ipOrganization?: string;
  mktCampaign?: JourneyCampaign;
  outcome: OutcomeAchievedEventOutcome;
  userAgentString?: string;
  visitCreatedDate?: string;
  visitReferrer?: Referrer;
}

export interface OutcomeAchievedEventOutcome {
  displayName: string;
  id: string;
  selfUri?: string;
  version: number;
}

export interface OutcomeAchievement {
  achievedDate: string;
  outcome: AchievedOutcome;
}

export interface OutcomePredictor {
  id?: string;
  outcome?: OutcomeRef;
  selfUri?: string;
}

export interface OutcomePredictorListing {
  entities?: OutcomePredictor[];
}

export interface OutcomePredictorRequest {
  outcome: OutcomeRefRequest;
}

export interface OutcomeRef {
  id?: string;
  selfUri?: string;
}

export interface OutcomeRefRequest {
  id: string;
}

export interface OutcomeScore {
  outcome?: AddressableEntityRef;
  percentile?: number;
  probability?: number;
  quantile?: number;
  sessionMaxPercentile?: number;
  sessionMaxProbability?: number;
  sessionMaxQuantile?: number;
}

export interface OutcomeScoresResult {
  modifiedDate?: string;
  outcomeScores?: OutcomeScore[];
}

export interface PatchAction {
  actionTemplate?: ActionMapActionTemplate;
  architectFlowFields?: ArchitectFlowFields;
  mediaType: "webMessagingOffer" | "contentOffer" | "integrationAction" | "architectFlow" | "openAction";
  openActionFields?: OpenActionFields;
  webMessagingOfferFields?: PatchWebMessagingOfferFields;
}

export interface PatchActionMap {
  action?: PatchAction;
  actionMapScheduleGroups?: PatchActionMapScheduleGroups;
  activation?: Activation;
  createdDate?: string;
  displayName: string;
  endDate?: string;
  id?: string;
  ignoreFrequencyCap?: boolean;
  isActive?: boolean;
  modifiedDate?: string;
  pageUrlConditions: UrlCondition[];
  selfUri?: string;
  startDate?: string;
  triggerWithEventConditions?: EventCondition[];
  triggerWithSegments: string[];
  version?: number;
  weight?: number;
}

export interface PatchActionMapScheduleGroups {
  actionMapScheduleGroup: ActionMapScheduleGroup;
  emergencyActionMapScheduleGroup?: ActionMapScheduleGroup;
}

export interface PatchActionTemplate {
  contentOffer?: PatchContentOffer;
  description?: string;
  mediaType?: "webMessagingOffer" | "contentOffer" | "integrationAction" | "architectFlow" | "openAction";
  name: string;
  state?: "Active" | "Inactive" | "Deleted";
  version?: number;
}

export interface PatchCallToAction {
  target?: "Blank" | "Self";
  text?: string;
  url?: string;
}

export interface PatchCloseButtonStyleProperties {
  color?: string;
  opacity?: number;
}

export interface PatchContentOffer {
  body?: string;
  callToAction?: PatchCallToAction;
  displayMode?: "Modal" | "Overlay" | "Toast";
  headline?: string;
  imageAltText?: string;
  imageUrl?: string;
  layoutMode?: "TextOnly" | "ImageOnly" | "LeftText" | "RightText" | "TopText" | "BottomText";
  style?: PatchContentOfferStylingConfiguration;
  title?: string;
}

export interface PatchContentOfferStyleProperties {
  backgroundColor?: string;
  color?: string;
  padding?: string;
}

export interface PatchContentOfferStylingConfiguration {
  body?: PatchTextStyleProperties;
  closeButton?: PatchCloseButtonStyleProperties;
  ctaButton?: PatchCtaButtonStyleProperties;
  headline?: PatchTextStyleProperties;
  offer?: PatchContentOfferStyleProperties;
  position?: PatchContentPositionProperties;
  title?: PatchTextStyleProperties;
}

export interface PatchContentPositionProperties {
  bottom?: string;
  left?: string;
  right?: string;
  top?: string;
}

export interface PatchContext {
  patterns?: PatchContextPattern[];
}

export interface PatchContextPattern {
  criteria?: PatchEntityTypeCriteria[];
}

export interface PatchCriteria {
  key?: string;
  operator?: "containsAll" | "containsAny" | "notContainsAll" | "notContainsAny" | "equal" | "notEqual" | "greaterThan" | "greaterThanOrEqual" | "lessThan" | "lessThanOrEqual" | "startsWith" | "endsWith";
  shouldIgnoreCase?: boolean;
  values?: string[];
}

export interface PatchCtaButtonStyleProperties {
  backgroundColor?: string;
  color?: string;
  font?: string;
  fontSize?: string;
  textAlign?: "Left" | "Right" | "Center";
}

export interface PatchEntityTypeCriteria {
  entityType?: "visit";
  key?: string;
  operator?: "containsAll" | "containsAny" | "notContainsAll" | "notContainsAny" | "equal" | "notEqual" | "greaterThan" | "greaterThanOrEqual" | "lessThan" | "lessThanOrEqual" | "startsWith" | "endsWith";
  shouldIgnoreCase?: boolean;
  values?: string[];
}

export interface PatchExternalSegment {
  name?: string;
}

export interface PatchJourney {
  patterns?: PatchJourneyPattern[];
}

export interface PatchJourneyPattern {
  count?: number;
  criteria?: PatchCriteria[];
  eventName?: string;
  sessionType?: string;
  streamType?: "Web" | "Custom" | "Conversation" | "App";
}

export interface PatchSegment {
  assignmentExpirationDays?: number;
  color?: string;
  context?: PatchContext;
  description?: string;
  displayName?: string;
  externalSegment?: PatchExternalSegment;
  isActive?: boolean;
  journey?: PatchJourney;
  shouldDisplayToAgent?: boolean;
  version?: number;
}

export interface PatchTextStyleProperties {
  color?: string;
  font?: string;
  fontSize?: string;
  textAlign?: "Left" | "Right" | "Center";
}

export interface PatchWebMessagingOfferFields {
  architectFlow?: AddressableEntityRef;
  offerText?: string;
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

export interface RequestContext {
  patterns?: RequestContextPattern[];
}

export interface RequestContextPattern {
  criteria: RequestEntityTypeCriteria[];
}

export interface RequestCriteria {
  key: string;
  operator?: "containsAll" | "containsAny" | "notContainsAll" | "notContainsAny" | "equal" | "notEqual" | "greaterThan" | "greaterThanOrEqual" | "lessThan" | "lessThanOrEqual" | "startsWith" | "endsWith";
  shouldIgnoreCase?: boolean;
  values: string[];
}

export interface RequestDevice {
  category: "desktop" | "mobile" | "tablet" | "other";
  fingerprint?: string;
  isMobile?: boolean;
  manufacturer?: string;
  osFamily: string;
  osVersion: string;
  screenDensity?: number;
  screenHeight?: number;
  screenWidth?: number;
  type: string;
}

export interface RequestEntityTypeCriteria {
  entityType: "visit";
  key: string;
  operator?: "containsAll" | "containsAny" | "notContainsAll" | "notContainsAny" | "equal" | "notEqual" | "greaterThan" | "greaterThanOrEqual" | "lessThan" | "lessThanOrEqual" | "startsWith" | "endsWith";
  shouldIgnoreCase?: boolean;
  values: string[];
}

export interface RequestExternalSegment {
  id: string;
  name: string;
  source?: "AdobeExperiencePlatform" | "Custom";
}

export interface RequestJourney {
  patterns?: RequestJourneyPattern[];
}

export interface RequestJourneyPattern {
  count: number;
  criteria: RequestCriteria[];
  eventName?: string;
  sessionType: string;
  streamType: "Web" | "Custom" | "Conversation" | "App";
}

export interface RequestMapping {
  attributeType?: "String" | "Number" | "Integer" | "Boolean";
  mappingType?: "Lookup" | "HardCoded";
  name?: string;
  value?: string;
}

export interface RequestPage {
  keywords?: string;
  lang?: string;
  title: string;
  url: string;
}

export interface ResponsePage {
  domain: string;
  fragment?: string;
  hostname: string;
  keywords?: string;
  lang?: string;
  pathname: string;
  queryString?: string;
  title: string;
  url: string;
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

export interface SegmentAssignmentEvent {
  segment: AddressableEntityRef;
}

export interface SegmentEstimateCount {
  count?: number;
  segmentId?: string;
}

export interface SegmentListing {
  entities?: JourneySegment[];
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

export interface ServiceLevel {
  durationMs?: number;
  percentage?: number;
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

export interface SessionSegmentAssignment {
  assignedDate: string;
  segment: AssignedSegment;
}

export interface TextStyleProperties {
  color?: string;
  font?: string;
  fontSize?: string;
  textAlign?: "Left" | "Right" | "Center";
}

export interface UnprocessedExternalEvent {
  errorMessage: string;
  event: ExternalEvent;
  isRetryable: boolean;
  originalRequestIndex: number;
  statusCode?: number;
}

export interface UpdateExternalEventRequest {
  displayName: string;
  rank: number;
}

export interface UpdateExternalEventResponse {
  activationStatus?: "Activated" | "Deactivated";
  displayName?: string;
  eventName?: string;
  rank?: number;
  schemaId?: string;
}

export interface UpdateExternalEventsConfigurationRequest {
  description?: string;
  name?: string;
}

export interface UrlCondition {
  operator: "containsAll" | "containsAny" | "notContainsAll" | "notContainsAny" | "equal" | "notEqual" | "greaterThan" | "greaterThanOrEqual" | "lessThan" | "lessThanOrEqual" | "startsWith" | "endsWith";
  values: string[];
}

export interface ValidationLimits {
  maxItems?: MaxLength;
  maxLength?: MaxLength;
  maximum?: MaxLength;
  minItems?: MinLength;
  minLength?: MinLength;
  minimum?: MinLength;
}

export interface WebActionEvent {
  action: EventAction;
  actionMap: ActionEventActionMap;
  browser: Browser;
  device: Device;
  errorCode?: string;
  errorMessage?: string;
  geolocation?: JourneyGeolocation;
  ipAddress?: string;
  ipOrganization?: string;
  mktCampaign?: JourneyCampaign;
  timeToDisposition?: number;
  userAgentString: string;
  visitReferrer?: Referrer;
}

export interface WebEvent {
  attributes: Record<string, CustomEventAttribute>;
  authenticated: boolean;
  browser: Browser;
  device: Device;
  eventName: string;
  geolocation?: JourneyGeolocation;
  ipAddress?: string;
  ipOrganization?: string;
  mktCampaign?: JourneyCampaign;
  page: JourneyPage;
  referrer?: Referrer;
  searchQuery?: string;
  totalEventCount: number;
  totalPageviewCount: number;
  traits: Record<string, CustomEventAttribute>;
  userAgentString: string;
}

export interface WebEventBrowser {
  family: string;
  lang?: string;
  version: string;
}

export interface WebEventDevice {
  category: "desktop" | "mobile" | "tablet" | "other";
  isMobile?: boolean;
  manufacturer?: string;
  osFamily: string;
  osVersion: string;
  screenDensity?: number;
  screenHeight?: number;
  screenWidth?: number;
  type: string;
}

export interface WebEventRequest {
  attributes?: Record<string, CustomEventAttribute>;
  browser?: WebEventBrowser;
  createdDate: string;
  customerCookieId: string;
  device?: WebEventDevice;
  eventName: string;
  externalId?: string;
  ipAddress?: string;
  page: RequestPage;
  referrerUrl?: string;
  searchQuery?: string;
  traits?: Record<string, CustomEventAttribute>;
  userAgentString?: string;
}

export interface WebEventResponse {
  attributes: Record<string, CustomEventAttribute>;
  authenticated: boolean;
  browser: WebEventBrowser;
  createdDate: string;
  customerId: string;
  customerIdType: string;
  device: WebEventDevice;
  eventName: string;
  externalId?: string;
  geolocation?: JourneyGeolocation;
  ipOrganization?: string;
  mktCampaign?: JourneyCampaign;
  page: ResponsePage;
  referrer?: Referrer;
  searchQuery?: string;
  session: WebEventResponseSession;
  traits: Record<string, CustomEventAttribute>;
  userAgentString: string;
}

export interface WebEventResponseSession {
  createdDate: string;
  durationInSeconds: number;
  eventCount: number;
  id?: string;
  pageviewCount: number;
  referrer?: Referrer;
  selfUri?: string;
}

export interface WebMessagingOfferFields {
  architectFlow?: AddressableEntityRef;
  offerText?: string;
}

export interface WebMessagingOfferProperties {
  offerText?: string;
}

export interface deleteJourneyActionmapOptions {
  signal?: AbortSignal;
}
export declare function deleteJourneyActionmap(
  client: GenesysPKCEClient,
  actionMapId: string,
  options?: deleteJourneyActionmapOptions
): Promise<void>;

export interface deleteJourneyActiontemplateOptions {
  hardDelete?: boolean;
  signal?: AbortSignal;
}
export declare function deleteJourneyActiontemplate(
  client: GenesysPKCEClient,
  actionTemplateId: string,
  options?: deleteJourneyActiontemplateOptions
): Promise<void>;

export interface deleteJourneyExternaleventsConfigurationOptions {
  signal?: AbortSignal;
}
export declare function deleteJourneyExternaleventsConfiguration(
  client: GenesysPKCEClient,
  configId: string,
  options?: deleteJourneyExternaleventsConfigurationOptions
): Promise<void>;

export interface deleteJourneyExternaleventsSchemaOptions {
  signal?: AbortSignal;
}
export declare function deleteJourneyExternaleventsSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: deleteJourneyExternaleventsSchemaOptions
): Promise<void>;

export interface deleteJourneyOutcomesPredictorOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function deleteJourneyOutcomesPredictor(
  client: GenesysPKCEClient,
  predictorId: string,
  options?: deleteJourneyOutcomesPredictorOptions
): Promise<void>;

export interface deleteJourneySegmentOptions {
  signal?: AbortSignal;
}
export declare function deleteJourneySegment(
  client: GenesysPKCEClient,
  segmentId: string,
  options?: deleteJourneySegmentOptions
): Promise<void>;

export interface deleteJourneyViewOptions {
  signal?: AbortSignal;
}
export declare function deleteJourneyView(
  client: GenesysPKCEClient,
  viewId: string,
  options?: deleteJourneyViewOptions
): Promise<void>;

export interface deleteJourneyViewSchedulesOptions {
  signal?: AbortSignal;
}
export declare function deleteJourneyViewSchedules(
  client: GenesysPKCEClient,
  viewId: string,
  options?: deleteJourneyViewSchedulesOptions
): Promise<JourneyViewSchedule>;

export interface getJourneyActionmapOptions {
  signal?: AbortSignal;
}
export declare function getJourneyActionmap(
  client: GenesysPKCEClient,
  actionMapId: string,
  options?: getJourneyActionmapOptions
): Promise<ActionMap>;

export interface getJourneyActionmapsOptions {
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  filterField?: string;
  filterValue?: string;
  actionMapIds?: string[];
  queryFields?: string[];
  queryValue?: string;
  signal?: AbortSignal;
}
export declare function getJourneyActionmaps(
  client: GenesysPKCEClient,
  options?: getJourneyActionmapsOptions
): Promise<ActionMapListing>;

export declare function getJourneyActionmapsAllPages(
  client: GenesysPKCEClient,
  options?: getJourneyActionmapsOptions
): Promise<ActionMap[]>;

export interface getJourneyActionmapsEstimatesJobOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getJourneyActionmapsEstimatesJob(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getJourneyActionmapsEstimatesJobOptions
): Promise<string>;

export interface getJourneyActionmapsEstimatesJobResultsOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getJourneyActionmapsEstimatesJobResults(
  client: GenesysPKCEClient,
  jobId: string,
  options?: getJourneyActionmapsEstimatesJobResultsOptions
): Promise<ActionMapEstimateResult>;

export interface getJourneyActiontargetOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getJourneyActiontarget(
  client: GenesysPKCEClient,
  actionTargetId: string,
  options?: getJourneyActiontargetOptions
): Promise<ActionTarget>;

export interface getJourneyActiontargetsOptions {
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getJourneyActiontargets(
  client: GenesysPKCEClient,
  options?: getJourneyActiontargetsOptions
): Promise<ActionTargetListing>;

/** @deprecated */
export declare function getJourneyActiontargetsAllPages(
  client: GenesysPKCEClient,
  options?: getJourneyActiontargetsOptions
): Promise<ActionTarget[]>;

export interface getJourneyActiontemplateOptions {
  signal?: AbortSignal;
}
export declare function getJourneyActiontemplate(
  client: GenesysPKCEClient,
  actionTemplateId: string,
  options?: getJourneyActiontemplateOptions
): Promise<ActionTemplate>;

export interface getJourneyActiontemplatesOptions {
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  mediaType?: string;
  state?: string;
  queryFields?: string[];
  queryValue?: string;
  signal?: AbortSignal;
}
export declare function getJourneyActiontemplates(
  client: GenesysPKCEClient,
  options?: getJourneyActiontemplatesOptions
): Promise<ActionTemplateListing>;

export declare function getJourneyActiontemplatesAllPages(
  client: GenesysPKCEClient,
  options?: getJourneyActiontemplatesOptions
): Promise<ActionTemplate[]>;

export interface getJourneyDeploymentCustomerPingOptions {
  dl?: string;
  dt?: string;
  appNamespace?: string;
  sessionId?: string;
  sinceLastBeaconMilliseconds?: number;
  signal?: AbortSignal;
}
export declare function getJourneyDeploymentCustomerPing(
  client: GenesysPKCEClient,
  deploymentId: string,
  customerCookieId: string,
  options?: getJourneyDeploymentCustomerPingOptions
): Promise<DeploymentPing>;

export interface getJourneyExternaleventsConfigurationOptions {
  signal?: AbortSignal;
}
export declare function getJourneyExternaleventsConfiguration(
  client: GenesysPKCEClient,
  configId: string,
  options?: getJourneyExternaleventsConfigurationOptions
): Promise<ExternalEventsConfiguration>;

export interface getJourneyExternaleventsConfigurationsOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getJourneyExternaleventsConfigurations(
  client: GenesysPKCEClient,
  options?: getJourneyExternaleventsConfigurationsOptions
): Promise<ExternalEventsConfigurationListing>;

export declare function getJourneyExternaleventsConfigurationsAllPages(
  client: GenesysPKCEClient,
  options?: getJourneyExternaleventsConfigurationsOptions
): Promise<ExternalEventsConfiguration[]>;

export interface getJourneyExternaleventsSchemaOptions {
  signal?: AbortSignal;
}
export declare function getJourneyExternaleventsSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: getJourneyExternaleventsSchemaOptions
): Promise<JourneyExternalEventsSchema>;

export interface getJourneyExternaleventsSchemaVersionOptions {
  signal?: AbortSignal;
}
export declare function getJourneyExternaleventsSchemaVersion(
  client: GenesysPKCEClient,
  schemaId: string,
  versionId: string,
  options?: getJourneyExternaleventsSchemaVersionOptions
): Promise<JourneyExternalEventsSchema>;

export interface getJourneyExternaleventsSchemaVersionsOptions {
  signal?: AbortSignal;
}
export declare function getJourneyExternaleventsSchemaVersions(
  client: GenesysPKCEClient,
  schemaId: string,
  options?: getJourneyExternaleventsSchemaVersionsOptions
): Promise<JourneyExternalEventsSchemaListing>;

export interface getJourneyExternaleventsSchemasOptions {
  signal?: AbortSignal;
}
export declare function getJourneyExternaleventsSchemas(
  client: GenesysPKCEClient,
  options?: getJourneyExternaleventsSchemasOptions
): Promise<JourneyExternalEventsSchemaListing>;

export interface getJourneyExternaleventsSchemasCoretypeOptions {
  signal?: AbortSignal;
}
export declare function getJourneyExternaleventsSchemasCoretype(
  client: GenesysPKCEClient,
  coreTypeName: string,
  options?: getJourneyExternaleventsSchemasCoretypeOptions
): Promise<Coretype>;

export interface getJourneyExternaleventsSchemasCoretypesOptions {
  signal?: AbortSignal;
}
export declare function getJourneyExternaleventsSchemasCoretypes(
  client: GenesysPKCEClient,
  options?: getJourneyExternaleventsSchemasCoretypesOptions
): Promise<CoretypeListing>;

export interface getJourneyExternaleventsSchemasLimitsOptions {
  signal?: AbortSignal;
}
export declare function getJourneyExternaleventsSchemasLimits(
  client: GenesysPKCEClient,
  options?: getJourneyExternaleventsSchemasLimitsOptions
): Promise<SchemaQuantityLimits>;

export interface getJourneyOutcomesPredictorOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getJourneyOutcomesPredictor(
  client: GenesysPKCEClient,
  predictorId: string,
  options?: getJourneyOutcomesPredictorOptions
): Promise<OutcomePredictor>;

export interface getJourneyOutcomesPredictorsOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getJourneyOutcomesPredictors(
  client: GenesysPKCEClient,
  options?: getJourneyOutcomesPredictorsOptions
): Promise<OutcomePredictorListing>;

export interface getJourneySegmentOptions {
  signal?: AbortSignal;
}
export declare function getJourneySegment(
  client: GenesysPKCEClient,
  segmentId: string,
  options?: getJourneySegmentOptions
): Promise<JourneySegment>;

export interface getJourneySegmentsOptions {
  sortBy?: string;
  pageSize?: number;
  pageNumber?: number;
  isActive?: boolean;
  segmentIds?: string[];
  queryFields?: string[];
  queryValue?: string;
  displayNames?: string[];
  signal?: AbortSignal;
}
export declare function getJourneySegments(
  client: GenesysPKCEClient,
  options?: getJourneySegmentsOptions
): Promise<SegmentListing>;

export declare function getJourneySegmentsAllPages(
  client: GenesysPKCEClient,
  options?: getJourneySegmentsOptions
): Promise<JourneySegment[]>;

export interface getJourneySessionOptions {
  signal?: AbortSignal;
}
export declare function getJourneySession(
  client: GenesysPKCEClient,
  sessionId: string,
  options?: getJourneySessionOptions
): Promise<Session>;

export interface getJourneySessionEventsOptions {
  pageSize?: string;
  after?: string;
  eventType?: string;
  signal?: AbortSignal;
}
export declare function getJourneySessionEvents(
  client: GenesysPKCEClient,
  sessionId: string,
  options?: getJourneySessionEventsOptions
): Promise<EventListing>;

export interface getJourneySessionOutcomescoresOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getJourneySessionOutcomescores(
  client: GenesysPKCEClient,
  sessionId: string,
  options?: getJourneySessionOutcomescoresOptions
): Promise<OutcomeScoresResult>;

export interface getJourneyViewOptions {
  signal?: AbortSignal;
}
export declare function getJourneyView(
  client: GenesysPKCEClient,
  viewId: string,
  options?: getJourneyViewOptions
): Promise<JourneyView>;

export interface getJourneyViewSchedulesOptions {
  signal?: AbortSignal;
}
export declare function getJourneyViewSchedules(
  client: GenesysPKCEClient,
  viewId: string,
  options?: getJourneyViewSchedulesOptions
): Promise<JourneyViewSchedule>;

export interface getJourneyViewVersionOptions {
  signal?: AbortSignal;
}
export declare function getJourneyViewVersion(
  client: GenesysPKCEClient,
  viewId: string,
  versionId: string,
  options?: getJourneyViewVersionOptions
): Promise<JourneyView>;

export interface getJourneyViewVersionChartOptions {
  signal?: AbortSignal;
}
export declare function getJourneyViewVersionChart(
  client: GenesysPKCEClient,
  viewId: string,
  journeyViewVersion: string,
  chartId: string,
  options?: getJourneyViewVersionChartOptions
): Promise<JourneyViewChart>;

export interface getJourneyViewVersionChartVersionOptions {
  signal?: AbortSignal;
}
export declare function getJourneyViewVersionChartVersion(
  client: GenesysPKCEClient,
  viewId: string,
  journeyViewVersion: string,
  chartId: string,
  chartVersion: string,
  options?: getJourneyViewVersionChartVersionOptions
): Promise<JourneyViewChart>;

export interface getJourneyViewVersionJobOptions {
  signal?: AbortSignal;
}
export declare function getJourneyViewVersionJob(
  client: GenesysPKCEClient,
  viewId: string,
  journeyVersionId: string,
  jobId: string,
  options?: getJourneyViewVersionJobOptions
): Promise<JourneyViewJob>;

export interface getJourneyViewVersionJobResultsOptions {
  signal?: AbortSignal;
}
export declare function getJourneyViewVersionJobResults(
  client: GenesysPKCEClient,
  viewId: string,
  journeyViewVersion: string,
  jobId: string,
  options?: getJourneyViewVersionJobResultsOptions
): Promise<JourneyViewResult>;

export interface getJourneyViewVersionJobResultsChartOptions {
  signal?: AbortSignal;
}
export declare function getJourneyViewVersionJobResultsChart(
  client: GenesysPKCEClient,
  viewId: string,
  journeyVersionId: string,
  jobId: string,
  chartId: string,
  options?: getJourneyViewVersionJobResultsChartOptions
): Promise<JourneyViewChartResult>;

export interface getJourneyViewVersionJobsLatestOptions {
  signal?: AbortSignal;
}
export declare function getJourneyViewVersionJobsLatest(
  client: GenesysPKCEClient,
  viewId: string,
  journeyVersionId: string,
  options?: getJourneyViewVersionJobsLatestOptions
): Promise<JourneyViewJob>;

export interface getJourneyViewsOptions {
  pageNumber?: number;
  pageSize?: number;
  nameOrCreatedBy?: string;
  expand?: string;
  id?: string;
  signal?: AbortSignal;
}
export declare function getJourneyViews(
  client: GenesysPKCEClient,
  options?: getJourneyViewsOptions
): Promise<JourneyViewListing>;

export declare function getJourneyViewsAllPages(
  client: GenesysPKCEClient,
  options?: getJourneyViewsOptions
): Promise<JourneyView[]>;

export interface getJourneyViewsDataDetailsOptions {
  signal?: AbortSignal;
}
export declare function getJourneyViewsDataDetails(
  client: GenesysPKCEClient,
  options?: getJourneyViewsDataDetailsOptions
): Promise<DataRange>;

export interface getJourneyViewsEffortScoresOptions {
  days?: number;
  band?: string;
  signal?: AbortSignal;
}
export declare function getJourneyViewsEffortScores(
  client: GenesysPKCEClient,
  options?: getJourneyViewsEffortScoresOptions
): Promise<EffortScoreResponse>;

export interface getJourneyViewsEventdefinitionOptions {
  signal?: AbortSignal;
}
export declare function getJourneyViewsEventdefinition(
  client: GenesysPKCEClient,
  eventDefinitionId: string,
  options?: getJourneyViewsEventdefinitionOptions
): Promise<JourneyEventDefinition>;

export interface getJourneyViewsEventdefinitionsOptions {
  signal?: AbortSignal;
}
export declare function getJourneyViewsEventdefinitions(
  client: GenesysPKCEClient,
  options?: getJourneyViewsEventdefinitionsOptions
): Promise<JourneyEventDefinitionListing>;

export interface getJourneyViewsEventdefinitionsExternalOptions {
  signal?: AbortSignal;
}
export declare function getJourneyViewsEventdefinitionsExternal(
  client: GenesysPKCEClient,
  options?: getJourneyViewsEventdefinitionsExternalOptions
): Promise<GetExternalEventsResponse>;

export interface getJourneyViewsEventdefinitionsExternalChangesOptions {
  signal?: AbortSignal;
}
export declare function getJourneyViewsEventdefinitionsExternalChanges(
  client: GenesysPKCEClient,
  options?: getJourneyViewsEventdefinitionsExternalChangesOptions
): Promise<ExternalEventChangesResponse>;

export interface getJourneyViewsJobsOptions {
  pageNumber?: number;
  pageSize?: number;
  interval?: string;
  statuses?: string;
  signal?: AbortSignal;
}
export declare function getJourneyViewsJobs(
  client: GenesysPKCEClient,
  options?: getJourneyViewsJobsOptions
): Promise<JourneyViewJobListing>;

export declare function getJourneyViewsJobsAllPages(
  client: GenesysPKCEClient,
  options?: getJourneyViewsJobsOptions
): Promise<JourneyViewJob[]>;

export interface getJourneyViewsJobsMeOptions {
  pageNumber?: number;
  pageSize?: number;
  interval?: string;
  statuses?: string;
  signal?: AbortSignal;
}
export declare function getJourneyViewsJobsMe(
  client: GenesysPKCEClient,
  options?: getJourneyViewsJobsMeOptions
): Promise<JourneyViewJobListing>;

export declare function getJourneyViewsJobsMeAllPages(
  client: GenesysPKCEClient,
  options?: getJourneyViewsJobsMeOptions
): Promise<JourneyViewJob[]>;

export interface getJourneyViewsSchedulesOptions {
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getJourneyViewsSchedules(
  client: GenesysPKCEClient,
  options?: getJourneyViewsSchedulesOptions
): Promise<JourneyViewScheduleListing>;

export declare function getJourneyViewsSchedulesAllPages(
  client: GenesysPKCEClient,
  options?: getJourneyViewsSchedulesOptions
): Promise<JourneyViewSchedule[]>;

export interface patchJourneyActionmapOptions {
  signal?: AbortSignal;
}
export declare function patchJourneyActionmap(
  client: GenesysPKCEClient,
  actionMapId: string,
  body: PatchActionMap,
  options?: patchJourneyActionmapOptions
): Promise<ActionMap>;

export interface patchJourneyActiontemplateOptions {
  signal?: AbortSignal;
}
export declare function patchJourneyActiontemplate(
  client: GenesysPKCEClient,
  actionTemplateId: string,
  body: PatchActionTemplate,
  options?: patchJourneyActiontemplateOptions
): Promise<ActionTemplate>;

export interface patchJourneyExternaleventsConfigurationOptions {
  signal?: AbortSignal;
}
export declare function patchJourneyExternaleventsConfiguration(
  client: GenesysPKCEClient,
  configId: string,
  body: UpdateExternalEventsConfigurationRequest,
  options?: patchJourneyExternaleventsConfigurationOptions
): Promise<ExternalEventsConfiguration>;

export interface patchJourneySegmentOptions {
  signal?: AbortSignal;
}
export declare function patchJourneySegment(
  client: GenesysPKCEClient,
  segmentId: string,
  body: PatchSegment,
  options?: patchJourneySegmentOptions
): Promise<JourneySegment>;

export interface patchJourneyViewVersionJobOptions {
  signal?: AbortSignal;
}
export declare function patchJourneyViewVersionJob(
  client: GenesysPKCEClient,
  viewId: string,
  journeyVersionId: string,
  jobId: string,
  body: JourneyViewJob,
  options?: patchJourneyViewVersionJobOptions
): Promise<JourneyViewJob>;

export interface postJourneyActionmapsOptions {
  signal?: AbortSignal;
}
export declare function postJourneyActionmaps(
  client: GenesysPKCEClient,
  body: ActionMap,
  options?: postJourneyActionmapsOptions
): Promise<ActionMap>;

export interface postJourneyActionmapsEstimatesJobsOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postJourneyActionmapsEstimatesJobs(
  client: GenesysPKCEClient,
  body: ActionMapEstimateRequest,
  options?: postJourneyActionmapsEstimatesJobsOptions
): Promise<EstimateJobAsyncResponse>;

export interface postJourneyActiontemplatesOptions {
  signal?: AbortSignal;
}
export declare function postJourneyActiontemplates(
  client: GenesysPKCEClient,
  body: ActionTemplate,
  options?: postJourneyActiontemplatesOptions
): Promise<ActionTemplate>;

export interface postJourneyDeploymentActioneventOptions {
  signal?: AbortSignal;
}
export declare function postJourneyDeploymentActionevent(
  client: GenesysPKCEClient,
  deploymentId: string,
  body: ActionEventRequest,
  options?: postJourneyDeploymentActioneventOptions
): Promise<void>;

export interface postJourneyDeploymentAppeventsOptions {
  signal?: AbortSignal;
}
export declare function postJourneyDeploymentAppevents(
  client: GenesysPKCEClient,
  deploymentId: string,
  body: AppEventRequest,
  options?: postJourneyDeploymentAppeventsOptions
): Promise<AppEventResponse>;

export interface postJourneyDeploymentWebeventsOptions {
  signal?: AbortSignal;
}
export declare function postJourneyDeploymentWebevents(
  client: GenesysPKCEClient,
  deploymentId: string,
  body: WebEventRequest,
  options?: postJourneyDeploymentWebeventsOptions
): Promise<WebEventResponse>;

export interface postJourneyExternaleventsConfigurationEventsOptions {
  signal?: AbortSignal;
}
export declare function postJourneyExternaleventsConfigurationEvents(
  client: GenesysPKCEClient,
  configurationId: string,
  body: ExternalEventsRequest,
  options?: postJourneyExternaleventsConfigurationEventsOptions
): Promise<ExternalEventsResponse>;

export interface postJourneyExternaleventsConfigurationsOptions {
  signal?: AbortSignal;
}
export declare function postJourneyExternaleventsConfigurations(
  client: GenesysPKCEClient,
  body: CreateExternalEventsConfigurationRequest,
  options?: postJourneyExternaleventsConfigurationsOptions
): Promise<ExternalEventsConfiguration>;

export interface postJourneyExternaleventsSchemasOptions {
  signal?: AbortSignal;
}
export declare function postJourneyExternaleventsSchemas(
  client: GenesysPKCEClient,
  body: JourneyJsonSchemaRequest,
  options?: postJourneyExternaleventsSchemasOptions
): Promise<JourneyExternalEventsSchema>;

export interface postJourneyFlowsPathsQueryOptions {
  signal?: AbortSignal;
}
export declare function postJourneyFlowsPathsQuery(
  client: GenesysPKCEClient,
  body: FlowPathsQuery,
  options?: postJourneyFlowsPathsQueryOptions
): Promise<FlowPaths>;

export interface postJourneyOutcomesPredictorsOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postJourneyOutcomesPredictors(
  client: GenesysPKCEClient,
  body: OutcomePredictorRequest,
  options?: postJourneyOutcomesPredictorsOptions
): Promise<OutcomePredictor>;

export interface postJourneySegmentsOptions {
  signal?: AbortSignal;
}
export declare function postJourneySegments(
  client: GenesysPKCEClient,
  body: JourneySegmentRequest,
  options?: postJourneySegmentsOptions
): Promise<JourneySegment>;

export interface postJourneyViewSchedulesOptions {
  signal?: AbortSignal;
}
export declare function postJourneyViewSchedules(
  client: GenesysPKCEClient,
  viewId: string,
  body: JourneyViewSchedule,
  options?: postJourneyViewSchedulesOptions
): Promise<JourneyViewSchedule>;

export interface postJourneyViewVersionJobsOptions {
  signal?: AbortSignal;
}
export declare function postJourneyViewVersionJobs(
  client: GenesysPKCEClient,
  viewId: string,
  journeyVersionId: string,
  options?: postJourneyViewVersionJobsOptions
): Promise<JourneyViewJob>;

export interface postJourneyViewVersionsOptions {
  signal?: AbortSignal;
}
export declare function postJourneyViewVersions(
  client: GenesysPKCEClient,
  viewId: string,
  body: JourneyView,
  options?: postJourneyViewVersionsOptions
): Promise<JourneyView>;

export interface postJourneyViewsOptions {
  signal?: AbortSignal;
}
export declare function postJourneyViews(
  client: GenesysPKCEClient,
  body: JourneyView,
  options?: postJourneyViewsOptions
): Promise<JourneyView>;

export interface postJourneyViewsEncodingsValidateOptions {
  signal?: AbortSignal;
}
export declare function postJourneyViewsEncodingsValidate(
  client: GenesysPKCEClient,
  body: Label[],
  options?: postJourneyViewsEncodingsValidateOptions
): Promise<EntityListing>;

export interface putJourneyExternaleventsSchemaOptions {
  signal?: AbortSignal;
}
export declare function putJourneyExternaleventsSchema(
  client: GenesysPKCEClient,
  schemaId: string,
  body: JourneySchemaUpdateRequest,
  options?: putJourneyExternaleventsSchemaOptions
): Promise<JourneyExternalEventsSchema>;

export interface putJourneyViewSchedulesOptions {
  signal?: AbortSignal;
}
export declare function putJourneyViewSchedules(
  client: GenesysPKCEClient,
  viewId: string,
  body: JourneyViewSchedule,
  options?: putJourneyViewSchedulesOptions
): Promise<JourneyViewSchedule>;

export interface putJourneyViewVersionOptions {
  signal?: AbortSignal;
}
export declare function putJourneyViewVersion(
  client: GenesysPKCEClient,
  viewId: string,
  versionId: string,
  body: JourneyView,
  options?: putJourneyViewVersionOptions
): Promise<JourneyView>;

export interface putJourneyViewsEventdefinitionOptions {
  signal?: AbortSignal;
}
export declare function putJourneyViewsEventdefinition(
  client: GenesysPKCEClient,
  eventDefinitionId: string,
  body: UpdateExternalEventRequest,
  options?: putJourneyViewsEventdefinitionOptions
): Promise<UpdateExternalEventResponse>;

export interface putJourneyViewsEventdefinitionActivateOptions {
  signal?: AbortSignal;
}
export declare function putJourneyViewsEventdefinitionActivate(
  client: GenesysPKCEClient,
  eventDefinitionId: string,
  body: ActivateExternalEventRequest,
  options?: putJourneyViewsEventdefinitionActivateOptions
): Promise<ActivateExternalEventResponse>;

