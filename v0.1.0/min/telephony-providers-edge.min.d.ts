import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AlertablePresences {
  alertablePresences: string[];
}

export interface CertificateAuthorityEntityListing {
  entities?: DomainCertificateAuthority[];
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

export interface CertificateDetails {
  expirationDate?: string;
  expired?: boolean;
  issueDate?: string;
  issuer?: string;
  signatureValid?: boolean;
  subject?: string;
  valid?: boolean;
}

export interface ConnectedEdge {
  edgeConnectionList?: EdgeConnectionInfo[];
  id?: string;
  interfaceIpAddress?: string;
  interfaceName?: string;
  name?: string;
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

export interface DID {
  createdBy?: string;
  createdByApp?: string;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  didPool?: DomainEntityRef;
  division?: Division;
  id?: string;
  modifiedBy?: string;
  modifiedByApp?: string;
  name: string;
  owner?: DomainEntityRef;
  ownerType?: "USER" | "PHONE" | "IVR_CONFIG" | "GROUP";
  phoneNumber?: string;
  selfUri?: string;
  state?: "active" | "inactive" | "deleted";
  version?: number;
}

export interface DIDEntityListing {
  entities?: DID[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
  totalNumberOfEntities?: number;
}

export interface DIDNumber {
  assigned?: boolean;
  didPool?: AddressableEntityRef;
  id?: string;
  name?: string;
  number?: string;
  owner?: DomainEntityRef;
  ownerType?: "USER" | "PHONE" | "IVR_CONFIG" | "GROUP";
  selfUri?: string;
}

export interface DIDNumberEntityListing {
  entities?: DIDNumber[];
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

export interface DIDPool {
  comments?: string;
  createdBy?: string;
  createdByApp?: string;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: Division;
  endPhoneNumber: string;
  id?: string;
  modifiedBy?: string;
  modifiedByApp?: string;
  name: string;
  provider?: "PURE_CLOUD" | "PURE_CLOUD_VOICE";
  selfUri?: string;
  startPhoneNumber: string;
  state?: "active" | "inactive" | "deleted";
  version?: number;
}

export interface DIDPoolEntityListing {
  entities?: DIDPool[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
  totalNumberOfEntities?: number;
}

export interface DigitLength {
  end?: string;
  start?: string;
}

export interface DisableSiteConnectionsRequest {
  enabled?: boolean;
}

export interface Division {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface DomainCapabilities {
  autoMetric?: boolean;
  dhcp?: boolean;
  enabled?: boolean;
  metric?: number;
  pingEnabled?: boolean;
  supportsMetric?: boolean;
}

export interface DomainCertificateAuthority {
  certificate: string;
  certificateDetails?: CertificateDetails[];
  createdBy?: string;
  createdByApp?: string;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: Division;
  id?: string;
  modifiedBy?: string;
  modifiedByApp?: string;
  name: string;
  selfUri?: string;
  services: string[];
  state?: "active" | "inactive" | "deleted";
  type: "MANAGED" | "REMOTE";
  version?: number;
}

export interface DomainEdgeSoftwareUpdateDto {
  callDrainingWaitTimeSeconds?: number;
  current?: boolean;
  downloadStartTime?: string;
  edgeUri?: string;
  executeOnIdle?: boolean;
  executeStartTime?: string;
  executeStopTime?: string;
  maxDownloadRate?: number;
  status?: "NONE" | "INIT" | "IN_PROGRESS" | "EXPIRED" | "EXCEPTION" | "ABORTED" | "FAILED" | "SUCCEEDED" | "DELETE";
  version: DomainEdgeSoftwareVersionDto;
}

export interface DomainEdgeSoftwareVersionDto {
  current?: boolean;
  edgeUri?: string;
  edgeVersion?: string;
  id?: string;
  latestRelease?: boolean;
  name?: string;
  publishDate?: string;
  selfUri?: string;
}

export interface DomainEdgeSoftwareVersionDtoEntityListing {
  entities?: DomainEdgeSoftwareVersionDto[];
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

export interface DomainLogicalInterface {
  addresses?: DomainNetworkAddress[];
  commandResponses?: DomainNetworkCommandResponse[];
  createdBy?: string;
  createdByApp?: string;
  currentState?: "INIT" | "CREATING" | "UPDATING" | "OK" | "EXCEPTION" | "DELETING";
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: Division;
  edgeAssignedId?: string;
  edgeUri?: string;
  endDate?: string;
  externalTrunkBaseAssignments?: TrunkBaseAssignment[];
  friendlyName: string;
  hardwareAddress: string;
  id?: string;
  ifStatus?: string;
  inheritPhoneTrunkBasesIPv4?: boolean;
  inheritPhoneTrunkBasesIPv6?: boolean;
  interfaceType?: "DIAGNOSTIC" | "SYSTEM";
  ipv4Capabilities?: DomainCapabilities;
  ipv6Capabilities?: DomainCapabilities;
  lastModifiedCorrelationId?: string;
  lastModifiedUserId?: string;
  modifiedBy?: string;
  modifiedByApp?: string;
  name: string;
  phoneTrunkBaseAssignments?: TrunkBaseAssignment[];
  physicalAdapterId: string;
  publicNatAddressIpV4?: string;
  publicNatAddressIpV6?: string;
  routes?: DomainNetworkRoute[];
  selfUri?: string;
  startDate?: string;
  state?: "active" | "inactive" | "deleted";
  traceEnabled?: boolean;
  useForCloudProxyEdgeCommunication?: boolean;
  useForIndirectEdgeCommunication?: boolean;
  useForInternalEdgeCommunication?: boolean;
  useForWanInterface?: boolean;
  version?: number;
  vlanTagId?: number;
}

export interface DomainNetworkAddress {
  address?: string;
  family?: number;
  persistent?: boolean;
  type?: "ip" | "dns" | "gateway" | "tdm";
}

export interface DomainNetworkCommandResponse {
  acknowledged?: boolean;
  commandName?: string;
  correlationId?: string;
  errorInfo?: ErrorDetails;
}

export interface DomainNetworkRoute {
  family?: number;
  metric?: number;
  nexthop?: string;
  persistent?: boolean;
  prefix?: string;
}

export interface DomainPhysicalCapabilities {
  team?: boolean;
  vlan?: boolean;
}

export interface DomainPhysicalInterface {
  createdBy?: string;
  createdByApp?: string;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: Division;
  edgeUri?: string;
  friendlyName?: string;
  hardwareAddress?: string;
  id?: string;
  modifiedBy?: string;
  modifiedByApp?: string;
  name: string;
  physicalCapabilities?: DomainPhysicalCapabilities;
  portLabel?: string;
  selfUri?: string;
  state?: "active" | "inactive" | "deleted";
  version?: number;
}

export interface Edge {
  apiVersion?: string;
  callDrainingState?: "NONE" | "WAIT" | "WAIT_TIMEOUT" | "TERMINATE" | "COMPLETE";
  certType?: "PureCloud" | "Public" | "China" | "NotRequested";
  conversationCount?: number;
  createdBy?: string;
  createdByApp?: string;
  currentVersion?: string;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: Division;
  edgeDeploymentType?: "HARDWARE" | "LDM" | "CDM" | "CHS" | "INVALID";
  edgeGroup?: EdgeGroup;
  fingerprint?: string;
  fingerprintHint?: string;
  fullSoftwareVersion?: string;
  id?: string;
  interfaces?: EdgeInterface[];
  make?: string;
  managed?: boolean;
  model?: string;
  modifiedBy?: string;
  modifiedByApp?: string;
  name: string;
  offlineConfigCalled?: boolean;
  onlineStatus?: "ONLINE" | "OFFLINE";
  osName?: string;
  pairingId?: string;
  patch?: string;
  physicalEdge?: boolean;
  proxy?: string;
  selfUri?: string;
  serialNumber?: string;
  site?: Site;
  softwareStatus?: DomainEdgeSoftwareUpdateDto;
  softwareVersion?: string;
  softwareVersionConfiguration?: string;
  softwareVersionPlatform?: string;
  softwareVersionTimestamp?: string;
  stagedVersion?: string;
  state?: "active" | "inactive" | "deleted";
  statusCode?: "NEW" | "AWAITING_CONNECTION" | "AWAITING_FINGERPRINT" | "AWAITING_FINGERPRINT_VERIFICATION" | "FINGERPRINT_VERIFIED" | "AWAITING_BOOTSTRAP" | "ACTIVE" | "INACTIVE" | "RMA" | "UNPAIRING" | "UNPAIRED" | "INITIALIZING";
  version?: number;
}

export interface EdgeAutoUpdateConfig {
  end: string;
  rrule: string;
  start: string;
  timeZone: string;
}

export interface EdgeConnectionInfo {
  connectionErrors?: string[];
  id?: string;
  interfaceIpAddress?: string;
  interfaceName?: string;
  name?: string;
  selfUri?: string;
  site?: AddressableEntityRef;
}

export interface EdgeEntityListing {
  entities?: Edge[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
  totalNumberOfEntities?: number;
}

export interface EdgeGroup {
  createdBy?: string;
  createdByApp?: string;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: Division;
  edgeTrunkBaseAssignment: TrunkBaseAssignment;
  hybrid?: boolean;
  id?: string;
  managed?: boolean;
  modifiedBy?: string;
  modifiedByApp?: string;
  name: string;
  phoneTrunkBases: TrunkBase[];
  selfUri?: string;
  state?: "active" | "inactive" | "deleted";
  version?: number;
}

export interface EdgeGroupEntityListing {
  entities?: EdgeGroup[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
  totalNumberOfEntities?: number;
}

export interface EdgeInterface {
  addressFamilyId?: string;
  endpoints?: DomainEntityRef[];
  ifName?: string;
  ipAddress?: string;
  lineTypes?: string[];
  macAddress?: string;
  name?: string;
  type?: string;
}

export interface EdgeLogsJob {
  createdBy?: string;
  createdByApp?: string;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: Division;
  files?: EdgeLogsJobFile[];
  id?: string;
  modifiedBy?: string;
  modifiedByApp?: string;
  name: string;
  selfUri?: string;
  state?: "active" | "inactive" | "deleted";
  version?: number;
}

export interface EdgeLogsJobFile {
  createdBy?: string;
  createdByApp?: string;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: Division;
  downloadId?: string;
  edgePath?: string;
  id?: string;
  modifiedBy?: string;
  modifiedByApp?: string;
  name: string;
  selfUri?: string;
  sizeBytes?: number;
  state?: "active" | "inactive" | "deleted";
  timeCreated?: string;
  timeModified?: string;
  uploadStatus?: "UPLOADING" | "NOT_UPLOADED" | "UPLOADED" | "ERROR_ON_UPLOAD";
  version?: number;
}

export interface EdgeLogsJobRequest {
  path?: string;
  query?: string;
  recurse?: boolean;
}

export interface EdgeLogsJobResponse {
  createdBy?: string;
  createdByApp?: string;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: Division;
  id?: string;
  modifiedBy?: string;
  modifiedByApp?: string;
  name: string;
  selfUri?: string;
  state?: "active" | "inactive" | "deleted";
  version?: number;
}

export interface EdgeLogsJobUploadRequest {
  fileIds: string[];
}

export interface EdgeMetrics {
  disks?: EdgeMetricsDisk[];
  edge?: DomainEntityRef;
  eventTime?: string;
  memory?: EdgeMetricsMemory[];
  networks?: EdgeMetricsNetwork[];
  processors?: EdgeMetricsProcessor[];
  subsystems?: EdgeMetricsSubsystem[];
  upTimeMsec?: number;
}

export interface EdgeMetricsDisk {
  availableBytes?: number;
  partitionName?: string;
  totalBytes?: number;
}

export interface EdgeMetricsMemory {
  availableBytes?: number;
  totalBytes?: number;
  type?: string;
}

export interface EdgeMetricsNetwork {
  bandwidthBitsPerSec?: number;
  ifname?: string;
  receivedBytesPerSec?: number;
  sentBytesPerSec?: number;
  utilizationPct?: number;
}

export interface EdgeMetricsProcessor {
  activeTimePct?: number;
  cpuId?: string;
  idleTimePct?: number;
  privilegedTimePct?: number;
  userTimePct?: number;
}

export interface EdgeMetricsSubsystem {
  delayMs?: number;
  mediaSubsystem?: EdgeMetricsSubsystem;
  processName?: string;
}

export interface EdgeNetworkDiagnostic {
  id?: string;
  selfUri?: string;
}

export interface EdgeNetworkDiagnosticRequest {
  host: string;
}

export interface EdgeNetworkDiagnosticResponse {
  commandCorrelationId?: string;
  diagnostics?: string;
}

export interface EdgeOfflineConfiguration {
  certType?: "PureCloud" | "Public" | "China" | "NotRequested";
  network: EdgeOfflineConfigurationNetwork;
  pairingId: string;
  proxy?: string;
  site?: DomainEntityRef;
  useVerificationCode?: boolean;
}

export interface EdgeOfflineConfigurationInterface {
  addresses?: DomainNetworkAddress[];
  ipv4Capabilities?: DomainCapabilities;
  ipv6Capabilities?: DomainCapabilities;
  routes?: DomainNetworkRoute[];
}

export interface EdgeOfflineConfigurationNetwork {
  wan?: EdgeOfflineConfigurationInterface;
}

export interface EdgeOfflineConfigurationResponse {
  downloadUrl?: string;
}

export interface EdgeRebootParameters {
  callDrainingWaitTimeSeconds?: number;
}

export interface EdgeServiceStateRequest {
  callDrainingWaitTimeSeconds?: number;
  inService: boolean;
}

export interface EdgeTrunkBase {
  createdBy?: string;
  createdByApp?: string;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: Division;
  id?: string;
  inboundSite?: DomainEntityRef;
  modifiedBy?: string;
  modifiedByApp?: string;
  name: string;
  properties?: Record<string, Record<string, unknown>>;
  selfUri?: string;
  site?: DomainEntityRef;
  state?: "active" | "inactive" | "deleted";
  trunkMetabase: DomainEntityRef;
  trunkType: "EXTERNAL" | "PHONE" | "EDGE";
  version?: number;
}

export interface EdgeVersionInformation {
  softwareVersion?: string;
}

export interface EdgeVersionReport {
  newestVersion?: EdgeVersionInformation;
  oldestVersion?: EdgeVersionInformation;
}

export interface ErrorDetails {
  code?: string;
  contextId?: string;
  details?: string;
  message?: string;
  messageParams?: Record<string, string>;
  messageWithParams?: string;
  nested?: ErrorDetails;
  status?: number;
}

export interface ExpiredEdgeListing {
  entities?: DomainEntityRef[];
}

export interface Extension {
  createdBy?: string;
  createdByApp?: string;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: Division;
  extensionPool?: DomainEntityRef;
  id?: string;
  modifiedBy?: string;
  modifiedByApp?: string;
  name: string;
  number?: string;
  owner?: DomainEntityRef;
  ownerType?: "USER" | "PHONE" | "IVR_CONFIG" | "GROUP";
  selfUri?: string;
  state?: "active" | "inactive" | "deleted";
  version?: number;
}

export interface ExtensionEntityListing {
  entities?: Extension[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
  totalNumberOfEntities?: number;
}

export interface ExtensionPool {
  createdBy?: string;
  createdByApp?: string;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: WritableDivision;
  endNumber?: string;
  id?: string;
  modifiedBy?: string;
  modifiedByApp?: string;
  name: string;
  selfUri?: string;
  startNumber?: string;
  state?: "active" | "inactive" | "deleted";
  version?: number;
}

export interface ExtensionPoolDivisionView {
  division?: Division;
  id?: string;
  name: string;
  selfUri?: string;
}

export interface ExtensionPoolDivisionViewEntityListing {
  entities?: ExtensionPoolDivisionView[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
  totalNumberOfEntities?: number;
}

export interface ExtensionPoolEntityListing {
  entities?: ExtensionPool[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
  totalNumberOfEntities?: number;
}

export interface Line {
  createdBy?: string;
  createdByApp?: string;
  dateCreated?: string;
  dateModified?: string;
  defaultForUser?: DomainEntityRef;
  description?: string;
  division?: Division;
  edgeGroup?: DomainEntityRef;
  id?: string;
  lineBaseSettings?: DomainEntityRef;
  loggedInUser?: DomainEntityRef;
  modifiedBy?: string;
  modifiedByApp?: string;
  name: string;
  primaryEdge?: Edge;
  properties?: Record<string, Record<string, unknown>>;
  secondaryEdge?: Edge;
  selfUri?: string;
  site?: DomainEntityRef;
  state?: "active" | "inactive" | "deleted";
  template?: DomainEntityRef;
  version?: number;
}

export interface LineBase {
  createdBy?: string;
  createdByApp?: string;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: Division;
  id?: string;
  lineMetaBase?: DomainEntityRef;
  modifiedBy?: string;
  modifiedByApp?: string;
  name: string;
  properties?: Record<string, Record<string, unknown>>;
  selfUri?: string;
  state?: "active" | "inactive" | "deleted";
  version?: number;
}

export interface LineBaseEntityListing {
  entities?: LineBase[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
  totalNumberOfEntities?: number;
}

export interface LineEntityListing {
  entities?: Line[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
  totalNumberOfEntities?: number;
}

export interface LineStatus {
  addressOfRecord?: string;
  contactAddresses?: string[];
  id?: string;
  reachable?: boolean;
  reachableStateTime?: string;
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

export interface LogicalInterfaceEntityListing {
  entities?: DomainLogicalInterface[];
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

export interface MetaData {
  "pairing-token"?: string;
  "pairing-trust"?: string[];
  "pairing-url"?: string;
}

export interface Metabase {
  createdBy?: string;
  createdByApp?: string;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: Division;
  id?: string;
  modifiedBy?: string;
  modifiedByApp?: string;
  name: string;
  selfUri?: string;
  state?: "active" | "inactive" | "deleted";
  type?: string;
  version?: number;
}

export interface NTPSettings {
  servers?: string[];
}

export interface Number {
  end?: string;
  start?: string;
}

export interface NumberPlan {
  classification?: string;
  createdBy?: string;
  createdByApp?: string;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  digitLength?: DigitLength;
  division?: Division;
  id?: string;
  match?: string;
  matchType?: string;
  modifiedBy?: string;
  modifiedByApp?: string;
  name: string;
  normalizedFormat?: string;
  numbers?: Number[];
  priority?: number;
  selfUri?: string;
  state?: "active" | "inactive" | "deleted";
  version?: number;
}

export interface OutboundRoute {
  classificationTypes: string[];
  createdBy?: string;
  createdByApp?: string;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  distribution?: "SEQUENTIAL" | "RANDOM";
  division?: Division;
  enabled?: boolean;
  externalTrunkBases?: DomainEntityRef[];
  id?: string;
  managed?: boolean;
  modifiedBy?: string;
  modifiedByApp?: string;
  name: string;
  selfUri?: string;
  site?: Site;
  state?: "active" | "inactive" | "deleted";
  version?: number;
}

export interface OutboundRouteBase {
  classificationTypes: string[];
  createdBy?: string;
  createdByApp?: string;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  distribution?: "SEQUENTIAL" | "RANDOM";
  division?: Division;
  enabled?: boolean;
  externalTrunkBases?: DomainEntityRef[];
  id?: string;
  modifiedBy?: string;
  modifiedByApp?: string;
  name: string;
  selfUri?: string;
  state?: "active" | "inactive" | "deleted";
  version?: number;
}

export interface OutboundRouteBaseEntityListing {
  entities?: OutboundRouteBase[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
  totalNumberOfEntities?: number;
}

export interface OutboundRouteEntityListing {
  entities?: OutboundRoute[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
  totalNumberOfEntities?: number;
}

export interface Phone {
  capabilities?: PhoneCapabilities;
  createdBy?: string;
  createdByApp?: string;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: Division;
  id?: string;
  lineBaseSettings?: DomainEntityRef;
  lines: Line[];
  modifiedBy?: string;
  modifiedByApp?: string;
  name: string;
  phoneBaseSettings: PhoneBaseSettings;
  phoneMetaBase?: DomainEntityRef;
  primaryEdge?: Edge;
  properties?: Record<string, Record<string, unknown>>;
  secondaryEdge?: Edge;
  secondaryStatus?: PhoneStatus;
  selfUri?: string;
  site: DomainEntityRef;
  standAlone?: boolean;
  state?: "active" | "inactive" | "deleted";
  status?: PhoneStatus;
  userAgentInfo?: UserAgentInfo;
  version?: number;
  webRtcUser?: DomainEntityRef;
}

export interface PhoneBase {
  capabilities?: PhoneCapabilities;
  createdBy?: string;
  createdByApp?: string;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: Division;
  id?: string;
  lines: LineBase[];
  modifiedBy?: string;
  modifiedByApp?: string;
  name: string;
  phoneMetaBase: DomainEntityRef;
  properties?: Record<string, Record<string, unknown>>;
  selfUri?: string;
  state?: "active" | "inactive" | "deleted";
  version?: number;
}

export interface PhoneBaseEntityListing {
  entities?: PhoneBase[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
  totalNumberOfEntities?: number;
}

export interface PhoneBaseSettings {
  id: string;
  name?: string;
  selfUri?: string;
}

export interface PhoneCapabilities {
  allowReboot?: boolean;
  cdm?: boolean;
  dualRegisters?: boolean;
  hardwareIdType?: string;
  mediaCodecs?: string[];
  noCloudProvisioning?: boolean;
  noRebalance?: boolean;
  provisions?: boolean;
  registers?: boolean;
}

export interface PhoneEntityListing {
  entities?: Phone[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
  totalNumberOfEntities?: number;
}

export interface PhoneMetaBaseEntityListing {
  entities?: Metabase[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
  totalNumberOfEntities?: number;
}

export interface PhoneStatus {
  edge?: DomainEntityRef;
  edgesStatus?: "IN_SERVICE" | "MIXED_SERVICE" | "OUT_OF_SERVICE" | "NO_EDGES";
  eventCreationTime?: string;
  id?: string;
  lineStatuses?: LineStatus[];
  operationalStatus?: "OPERATIONAL" | "DEGRADED" | "OFFLINE" | "UNKNOWN";
  phoneAssignmentToEdgeType?: "PRIMARY" | "SECONDARY";
  provision?: ProvisionInfo;
  selfUri?: string;
}

export interface PhonesReboot {
  phoneIds?: string[];
  siteId?: string;
}

export interface PhysicalInterfaceEntityListing {
  entities?: DomainPhysicalInterface[];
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

export interface ProvisionInfo {
  errorInfo?: string;
  source?: string;
  time?: string;
}

export interface RegionTimeZone {
  canonicalId?: string;
  id?: string;
  name?: string;
  offset?: number;
  selfUri?: string;
}

export interface SearchSort {
  sortBy?: string;
  sortOrder?: "ASC" | "DESC" | "SCORE";
}

export interface Site {
  addresses?: Contact[];
  callerId?: string;
  callerName?: string;
  cloudProxyForceTurn?: boolean;
  coreSite?: boolean;
  createdBy?: string;
  createdByApp?: string;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: Division;
  edgeAutoUpdateConfig?: EdgeAutoUpdateConfig;
  edges?: Edge[];
  id?: string;
  location: LocationDefinition;
  managed?: boolean;
  mediaModel?: "Premises" | "Cloud";
  mediaRegions?: string[];
  mediaRegionsUseLatencyBased?: boolean;
  modifiedBy?: string;
  modifiedByApp?: string;
  name: string;
  ntpSettings?: NTPSettings;
  primaryEdges?: Edge[];
  primarySites?: DomainEntityRef[];
  secondaryEdges?: Edge[];
  secondarySites?: DomainEntityRef[];
  selfUri?: string;
  siteConnections?: SiteConnection[];
  state?: "active" | "inactive" | "deleted";
  version?: number;
}

export interface SiteConnection {
  coreSite?: boolean;
  edgeList?: ConnectedEdge[];
  enabled?: boolean;
  id?: string;
  managed?: boolean;
  mediaModel?: "Premises" | "Cloud";
  name?: string;
  primaryCoreSites?: DomainEntityRef[];
  secondaryCoreSites?: DomainEntityRef[];
  selfUri?: string;
  type?: "Direct" | "Indirect" | "CloudProxy";
}

export interface SiteConnections {
  id?: string;
  name?: string;
  selfUri?: string;
  siteConnections?: SiteConnection[];
}

export interface SiteEntityListing {
  entities?: Site[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
  totalNumberOfEntities?: number;
}

export interface SiteSearchCriteria {
  dateFormat?: string;
  endValue?: string;
  fields?: string[];
  group?: SiteSearchCriteria[];
  operator?: "AND" | "OR" | "NOT";
  startValue?: string;
  type: "EXACT" | "CONTAINS";
  value?: string;
  values?: string[];
}

export interface SiteSearchRequest {
  expand?: string[];
  pageNumber?: number;
  pageSize?: number;
  query?: SiteSearchCriteria[];
  sort?: SearchSort[];
  sortBy?: string;
  sortOrder?: "ASC" | "DESC" | "SCORE";
}

export interface SitesSearchResponse {
  currentPage?: string;
  nextPage?: string;
  pageCount: number;
  pageNumber: number;
  pageSize: number;
  previousPage?: string;
  results: Site[];
  total: number;
  types: string[];
}

export interface StreetAddress {
  A1: string;
  A3: string;
  HNO: string;
  LOC?: string;
  NAM?: string;
  PC: string;
  RD: string;
  country: string;
}

export interface SubscriberResponse {
  messageReturned?: string[];
  status: string;
}

export interface TelephonySearchCriteria {
  dateFormat?: string;
  endValue?: string;
  fields?: string[];
  group?: TelephonySearchCriteria[];
  operator?: "AND" | "OR" | "NOT";
  startValue?: string;
  type: "EXACT" | "STARTS_WITH" | "CONTAINS";
  value?: string;
  values?: string[];
}

export interface TelephonySearchRequest {
  expand?: string[];
  pageNumber?: number;
  pageSize?: number;
  query?: TelephonySearchCriteria[];
  sort?: SearchSort[];
  sortBy?: string;
  sortOrder?: "ASC" | "DESC" | "SCORE";
}

export interface TimeZoneEntityListing {
  entities?: RegionTimeZone[];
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

export interface Trunk {
  connectedStatus?: TrunkConnectedStatus;
  createdBy?: string;
  createdByApp?: string;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: Division;
  edge?: DomainEntityRef;
  edgeGroup?: DomainEntityRef;
  enabled?: boolean;
  family?: number;
  id?: string;
  inService?: boolean;
  ipStatus?: TrunkMetricsNetworkTypeIp;
  logicalInterface?: DomainEntityRef;
  modifiedBy?: string;
  modifiedByApp?: string;
  name: string;
  optionsEnabledStatus?: "ENABLED" | "DISABLED" | "NOT_SUPPORTED";
  optionsStatus?: TrunkMetricsOptions[];
  proxyAddressList?: string[];
  registersEnabledStatus?: "ENABLED" | "DISABLED" | "NOT_SUPPORTED";
  registersStatus?: TrunkMetricsRegisters[];
  selfUri?: string;
  state?: "active" | "inactive" | "deleted";
  trunkBase?: DomainEntityRef;
  trunkMetabase?: DomainEntityRef;
  trunkType?: "EXTERNAL" | "PHONE" | "EDGE";
  version?: number;
}

export interface TrunkBase {
  createdBy?: string;
  createdByApp?: string;
  dateCreated?: string;
  dateModified?: string;
  description?: string;
  division?: Division;
  id?: string;
  inboundSite?: DomainEntityRef;
  managed?: boolean;
  modifiedBy?: string;
  modifiedByApp?: string;
  name: string;
  properties?: Record<string, Record<string, unknown>>;
  selfUri?: string;
  site?: DomainEntityRef;
  state?: "active" | "inactive" | "deleted";
  trunkMetabase: DomainEntityRef;
  trunkType: "EXTERNAL" | "PHONE" | "EDGE";
  version?: number;
}

export interface TrunkBaseAssignment {
  family?: number;
  trunkBase?: TrunkBase;
}

export interface TrunkBaseEntityListing {
  entities?: TrunkBase[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
  totalNumberOfEntities?: number;
}

export interface TrunkBaseMetrics {
  eventTime?: string;
  id?: string;
  inboundCallCount?: number;
  name?: string;
  outboundCallCount?: number;
  qosMismatchCount?: number;
  selfUri?: string;
  trunkBase: AddressableEntityRef;
  trunkType?: "EXTERNAL" | "PHONE" | "EDGE";
}

export interface TrunkBaseMetricsEntityListing {
  entities?: TrunkBaseMetrics[];
  selfUri?: string;
  total?: number;
}

export interface TrunkBasesSearchResponse {
  currentPage?: string;
  nextPage?: string;
  pageCount: number;
  pageNumber: number;
  pageSize: number;
  previousPage?: string;
  results: TrunkBase[];
  total: number;
  types: string[];
}

export interface TrunkConnectedStatus {
  connected?: boolean;
  connectedStateTime?: string;
}

export interface TrunkEntityListing {
  entities?: Trunk[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
  totalNumberOfEntities?: number;
}

export interface TrunkErrorInfo {
  code?: string;
  details?: TrunkErrorInfoDetails;
  text?: string;
}

export interface TrunkErrorInfoDetails {
  code?: string;
  hostname?: string;
  message?: string;
}

export interface TrunkInstanceSearchResponse {
  currentPage?: string;
  nextPage?: string;
  pageCount: number;
  pageNumber: number;
  pageSize: number;
  previousPage?: string;
  results: Trunk[];
  total: number;
  types: string[];
}

export interface TrunkMetabaseEntityListing {
  entities?: Metabase[];
  firstUri?: string;
  lastUri?: string;
  nextUri?: string;
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  previousUri?: string;
  selfUri?: string;
  total?: number;
  totalNumberOfEntities?: number;
}

export interface TrunkMetrics {
  calls?: TrunkMetricsCalls;
  eventTime?: string;
  logicalInterface?: DomainEntityRef;
  qos?: TrunkMetricsQoS;
  trunk?: DomainEntityRef;
}

export interface TrunkMetricsCalls {
  inboundCallCount?: number;
  outboundCallCount?: number;
}

export interface TrunkMetricsNetworkTypeIp {
  address?: string;
  errorInfo?: TrunkErrorInfo;
}

export interface TrunkMetricsOptions {
  errorInfo?: TrunkErrorInfo;
  optionState?: boolean;
  optionStateTime?: string;
  proxyAddress?: string;
}

export interface TrunkMetricsQoS {
  mismatchCount: number;
}

export interface TrunkMetricsRegisters {
  errorInfo?: TrunkErrorInfo;
  proxyAddress?: string;
  registerState?: boolean;
  registerStateTime?: string;
}

export interface TrunkRecordingEnabledCount {
  disabledCount?: number;
  enabledCount?: number;
}

export interface UserAgentInfo {
  firmwareVersion?: string;
  manufacturer?: string;
  model?: string;
}

export interface ValidateAddressRequest {
  address?: StreetAddress;
}

export interface ValidateAddressResponse {
  response?: SubscriberResponse;
  valid: boolean;
}

export interface VmPairingInfo {
  "auth-token"?: string;
  "edge-id"?: string;
  "meta-data"?: MetaData;
  "org-id"?: string;
}

export interface WritableDivision {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface deleteTelephonyProvidersEdgeOptions {
  signal?: AbortSignal;
}
export declare function deleteTelephonyProvidersEdge(
  client: GenesysPKCEClient,
  edgeId: string,
  options?: deleteTelephonyProvidersEdgeOptions
): Promise<void>;

export interface deleteTelephonyProvidersEdgeLogicalinterfaceOptions {
  signal?: AbortSignal;
}
export declare function deleteTelephonyProvidersEdgeLogicalinterface(
  client: GenesysPKCEClient,
  edgeId: string,
  interfaceId: string,
  options?: deleteTelephonyProvidersEdgeLogicalinterfaceOptions
): Promise<void>;

export interface deleteTelephonyProvidersEdgeSoftwareupdateOptions {
  signal?: AbortSignal;
}
export declare function deleteTelephonyProvidersEdgeSoftwareupdate(
  client: GenesysPKCEClient,
  edgeId: string,
  options?: deleteTelephonyProvidersEdgeSoftwareupdateOptions
): Promise<void>;

export interface deleteTelephonyProvidersEdgesAlertablepresencesOptions {
  signal?: AbortSignal;
}
export declare function deleteTelephonyProvidersEdgesAlertablepresences(
  client: GenesysPKCEClient,
  options?: deleteTelephonyProvidersEdgesAlertablepresencesOptions
): Promise<void>;

export interface deleteTelephonyProvidersEdgesCertificateauthorityOptions {
  signal?: AbortSignal;
}
export declare function deleteTelephonyProvidersEdgesCertificateauthority(
  client: GenesysPKCEClient,
  certificateId: string,
  options?: deleteTelephonyProvidersEdgesCertificateauthorityOptions
): Promise<void>;

export interface deleteTelephonyProvidersEdgesDidpoolOptions {
  signal?: AbortSignal;
}
export declare function deleteTelephonyProvidersEdgesDidpool(
  client: GenesysPKCEClient,
  didPoolId: string,
  options?: deleteTelephonyProvidersEdgesDidpoolOptions
): Promise<void>;

export interface deleteTelephonyProvidersEdgesEdgegroupOptions {
  signal?: AbortSignal;
}
export declare function deleteTelephonyProvidersEdgesEdgegroup(
  client: GenesysPKCEClient,
  edgeGroupId: string,
  options?: deleteTelephonyProvidersEdgesEdgegroupOptions
): Promise<void>;

export interface deleteTelephonyProvidersEdgesExtensionpoolOptions {
  signal?: AbortSignal;
}
export declare function deleteTelephonyProvidersEdgesExtensionpool(
  client: GenesysPKCEClient,
  extensionPoolId: string,
  options?: deleteTelephonyProvidersEdgesExtensionpoolOptions
): Promise<void>;

export interface deleteTelephonyProvidersEdgesPhoneOptions {
  signal?: AbortSignal;
}
export declare function deleteTelephonyProvidersEdgesPhone(
  client: GenesysPKCEClient,
  phoneId: string,
  options?: deleteTelephonyProvidersEdgesPhoneOptions
): Promise<void>;

export interface deleteTelephonyProvidersEdgesPhonebasesettingOptions {
  signal?: AbortSignal;
}
export declare function deleteTelephonyProvidersEdgesPhonebasesetting(
  client: GenesysPKCEClient,
  phoneBaseId: string,
  options?: deleteTelephonyProvidersEdgesPhonebasesettingOptions
): Promise<void>;

export interface deleteTelephonyProvidersEdgesSiteOptions {
  signal?: AbortSignal;
}
export declare function deleteTelephonyProvidersEdgesSite(
  client: GenesysPKCEClient,
  siteId: string,
  options?: deleteTelephonyProvidersEdgesSiteOptions
): Promise<void>;

export interface deleteTelephonyProvidersEdgesSiteOutboundrouteOptions {
  signal?: AbortSignal;
}
export declare function deleteTelephonyProvidersEdgesSiteOutboundroute(
  client: GenesysPKCEClient,
  siteId: string,
  outboundRouteId: string,
  options?: deleteTelephonyProvidersEdgesSiteOutboundrouteOptions
): Promise<void>;

export interface deleteTelephonyProvidersEdgesTrunkbasesettingOptions {
  signal?: AbortSignal;
}
export declare function deleteTelephonyProvidersEdgesTrunkbasesetting(
  client: GenesysPKCEClient,
  trunkBaseSettingsId: string,
  options?: deleteTelephonyProvidersEdgesTrunkbasesettingOptions
): Promise<void>;

export interface getTelephonyProvidersEdgeOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdge(
  client: GenesysPKCEClient,
  edgeId: string,
  options?: getTelephonyProvidersEdgeOptions
): Promise<Edge>;

export interface getTelephonyProvidersEdgeDiagnosticNslookupOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgeDiagnosticNslookup(
  client: GenesysPKCEClient,
  edgeId: string,
  options?: getTelephonyProvidersEdgeDiagnosticNslookupOptions
): Promise<EdgeNetworkDiagnosticResponse>;

export interface getTelephonyProvidersEdgeDiagnosticPingOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgeDiagnosticPing(
  client: GenesysPKCEClient,
  edgeId: string,
  options?: getTelephonyProvidersEdgeDiagnosticPingOptions
): Promise<EdgeNetworkDiagnosticResponse>;

export interface getTelephonyProvidersEdgeDiagnosticRouteOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgeDiagnosticRoute(
  client: GenesysPKCEClient,
  edgeId: string,
  options?: getTelephonyProvidersEdgeDiagnosticRouteOptions
): Promise<EdgeNetworkDiagnosticResponse>;

export interface getTelephonyProvidersEdgeDiagnosticTracepathOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgeDiagnosticTracepath(
  client: GenesysPKCEClient,
  edgeId: string,
  options?: getTelephonyProvidersEdgeDiagnosticTracepathOptions
): Promise<EdgeNetworkDiagnosticResponse>;

export interface getTelephonyProvidersEdgeLogicalinterfaceOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgeLogicalinterface(
  client: GenesysPKCEClient,
  edgeId: string,
  interfaceId: string,
  options?: getTelephonyProvidersEdgeLogicalinterfaceOptions
): Promise<DomainLogicalInterface>;

export interface getTelephonyProvidersEdgeLogicalinterfacesOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgeLogicalinterfaces(
  client: GenesysPKCEClient,
  edgeId: string,
  options?: getTelephonyProvidersEdgeLogicalinterfacesOptions
): Promise<LogicalInterfaceEntityListing>;

export interface getTelephonyProvidersEdgeLogsJobOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgeLogsJob(
  client: GenesysPKCEClient,
  edgeId: string,
  jobId: string,
  options?: getTelephonyProvidersEdgeLogsJobOptions
): Promise<EdgeLogsJob>;

export interface getTelephonyProvidersEdgeMetricsOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgeMetrics(
  client: GenesysPKCEClient,
  edgeId: string,
  options?: getTelephonyProvidersEdgeMetricsOptions
): Promise<EdgeMetrics>;

export interface getTelephonyProvidersEdgePhysicalinterfaceOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgePhysicalinterface(
  client: GenesysPKCEClient,
  edgeId: string,
  interfaceId: string,
  options?: getTelephonyProvidersEdgePhysicalinterfaceOptions
): Promise<DomainPhysicalInterface>;

export interface getTelephonyProvidersEdgePhysicalinterfacesOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgePhysicalinterfaces(
  client: GenesysPKCEClient,
  edgeId: string,
  options?: getTelephonyProvidersEdgePhysicalinterfacesOptions
): Promise<PhysicalInterfaceEntityListing>;

export interface getTelephonyProvidersEdgeSetuppackageOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgeSetuppackage(
  client: GenesysPKCEClient,
  edgeId: string,
  options?: getTelephonyProvidersEdgeSetuppackageOptions
): Promise<VmPairingInfo>;

export interface getTelephonyProvidersEdgeSoftwareupdateOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgeSoftwareupdate(
  client: GenesysPKCEClient,
  edgeId: string,
  options?: getTelephonyProvidersEdgeSoftwareupdateOptions
): Promise<DomainEdgeSoftwareUpdateDto>;

export interface getTelephonyProvidersEdgeSoftwareversionsOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgeSoftwareversions(
  client: GenesysPKCEClient,
  edgeId: string,
  options?: getTelephonyProvidersEdgeSoftwareversionsOptions
): Promise<DomainEdgeSoftwareVersionDtoEntityListing>;

export interface getTelephonyProvidersEdgeTrunksOptions {
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: string;
  trunkBaseId?: string;
  trunkType?: string;
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgeTrunks(
  client: GenesysPKCEClient,
  edgeId: string,
  options?: getTelephonyProvidersEdgeTrunksOptions
): Promise<TrunkEntityListing>;

export declare function getTelephonyProvidersEdgeTrunksAllPages(
  client: GenesysPKCEClient,
  edgeId: string,
  options?: getTelephonyProvidersEdgeTrunksOptions
): Promise<Trunk[]>;

export interface getTelephonyProvidersEdgesOptions {
  pageSize?: number;
  pageNumber?: number;
  name?: string;
  siteId?: string;
  edgeGroupId?: string;
  sortBy?: string;
  managed?: boolean;
  showCloudMedia?: boolean;
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdges(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesOptions
): Promise<EdgeEntityListing>;

export declare function getTelephonyProvidersEdgesAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesOptions
): Promise<Edge[]>;

export interface getTelephonyProvidersEdgesAlertablepresencesOptions {
  type?: string;
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesAlertablepresences(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesAlertablepresencesOptions
): Promise<AlertablePresences>;

export interface getTelephonyProvidersEdgesCertificateauthoritiesOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesCertificateauthorities(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesCertificateauthoritiesOptions
): Promise<CertificateAuthorityEntityListing>;

export interface getTelephonyProvidersEdgesCertificateauthorityOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesCertificateauthority(
  client: GenesysPKCEClient,
  certificateId: string,
  options?: getTelephonyProvidersEdgesCertificateauthorityOptions
): Promise<DomainCertificateAuthority>;

export interface getTelephonyProvidersEdgesDidOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesDid(
  client: GenesysPKCEClient,
  didId: string,
  options?: getTelephonyProvidersEdgesDidOptions
): Promise<DID>;

export interface getTelephonyProvidersEdgesDidpoolOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesDidpool(
  client: GenesysPKCEClient,
  didPoolId: string,
  options?: getTelephonyProvidersEdgesDidpoolOptions
): Promise<DIDPool>;

export interface getTelephonyProvidersEdgesDidpoolsOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  id?: string[];
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesDidpools(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesDidpoolsOptions
): Promise<DIDPoolEntityListing>;

export declare function getTelephonyProvidersEdgesDidpoolsAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesDidpoolsOptions
): Promise<DIDPool[]>;

export interface getTelephonyProvidersEdgesDidpoolsDidsOptions {
  id?: string[];
  numberMatch?: string;
  pageSize?: number;
  pageNumber?: number;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesDidpoolsDids(
  client: GenesysPKCEClient,
  type: string,
  options?: getTelephonyProvidersEdgesDidpoolsDidsOptions
): Promise<DIDNumberEntityListing>;

export declare function getTelephonyProvidersEdgesDidpoolsDidsAllPages(
  client: GenesysPKCEClient,
  type: string,
  options?: getTelephonyProvidersEdgesDidpoolsDidsOptions
): Promise<DIDNumber[]>;

export interface getTelephonyProvidersEdgesDidsOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  sortOrder?: string;
  phoneNumber?: string;
  ownerId?: string;
  didPoolId?: string;
  id?: string[];
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesDids(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesDidsOptions
): Promise<DIDEntityListing>;

export declare function getTelephonyProvidersEdgesDidsAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesDidsOptions
): Promise<DID[]>;

export interface getTelephonyProvidersEdgesEdgegroupOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesEdgegroup(
  client: GenesysPKCEClient,
  edgeGroupId: string,
  options?: getTelephonyProvidersEdgesEdgegroupOptions
): Promise<EdgeGroup>;

export interface getTelephonyProvidersEdgesEdgegroupEdgetrunkbaseOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesEdgegroupEdgetrunkbase(
  client: GenesysPKCEClient,
  edgegroupId: string,
  edgetrunkbaseId: string,
  options?: getTelephonyProvidersEdgesEdgegroupEdgetrunkbaseOptions
): Promise<EdgeTrunkBase>;

export interface getTelephonyProvidersEdgesEdgegroupsOptions {
  pageSize?: number;
  pageNumber?: number;
  name?: string;
  sortBy?: string;
  managed?: boolean;
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesEdgegroups(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesEdgegroupsOptions
): Promise<EdgeGroupEntityListing>;

export declare function getTelephonyProvidersEdgesEdgegroupsAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesEdgegroupsOptions
): Promise<EdgeGroup[]>;

export interface getTelephonyProvidersEdgesEdgeversionreportOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesEdgeversionreport(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesEdgeversionreportOptions
): Promise<EdgeVersionReport>;

export interface getTelephonyProvidersEdgesExpiredOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesExpired(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesExpiredOptions
): Promise<ExpiredEdgeListing>;

export interface getTelephonyProvidersEdgesExtensionOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesExtension(
  client: GenesysPKCEClient,
  extensionId: string,
  options?: getTelephonyProvidersEdgesExtensionOptions
): Promise<Extension>;

export interface getTelephonyProvidersEdgesExtensionpoolOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesExtensionpool(
  client: GenesysPKCEClient,
  extensionPoolId: string,
  options?: getTelephonyProvidersEdgesExtensionpoolOptions
): Promise<ExtensionPool>;

export interface getTelephonyProvidersEdgesExtensionpoolsOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  number?: string;
  divisionId?: string[];
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesExtensionpools(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesExtensionpoolsOptions
): Promise<ExtensionPoolEntityListing>;

export declare function getTelephonyProvidersEdgesExtensionpoolsAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesExtensionpoolsOptions
): Promise<ExtensionPool[]>;

export interface getTelephonyProvidersEdgesExtensionpoolsDivisionviewsOptions {
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: string;
  id?: string[];
  name?: string;
  divisionId?: string[];
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesExtensionpoolsDivisionviews(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesExtensionpoolsDivisionviewsOptions
): Promise<ExtensionPoolDivisionViewEntityListing>;

export declare function getTelephonyProvidersEdgesExtensionpoolsDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesExtensionpoolsDivisionviewsOptions
): Promise<ExtensionPoolDivisionView[]>;

export interface getTelephonyProvidersEdgesExtensionsOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  sortOrder?: string;
  number?: string;
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesExtensions(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesExtensionsOptions
): Promise<ExtensionEntityListing>;

export declare function getTelephonyProvidersEdgesExtensionsAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesExtensionsOptions
): Promise<Extension[]>;

export interface getTelephonyProvidersEdgesLineOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesLine(
  client: GenesysPKCEClient,
  lineId: string,
  options?: getTelephonyProvidersEdgesLineOptions
): Promise<Line>;

export interface getTelephonyProvidersEdgesLinebasesettingOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesLinebasesetting(
  client: GenesysPKCEClient,
  lineBaseId: string,
  options?: getTelephonyProvidersEdgesLinebasesettingOptions
): Promise<LineBase>;

export interface getTelephonyProvidersEdgesLinebasesettingsOptions {
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: string;
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesLinebasesettings(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesLinebasesettingsOptions
): Promise<LineBaseEntityListing>;

export declare function getTelephonyProvidersEdgesLinebasesettingsAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesLinebasesettingsOptions
): Promise<LineBase[]>;

export interface getTelephonyProvidersEdgesLinesOptions {
  pageSize?: number;
  pageNumber?: number;
  name?: string;
  sortBy?: string;
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesLines(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesLinesOptions
): Promise<LineEntityListing>;

export declare function getTelephonyProvidersEdgesLinesAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesLinesOptions
): Promise<Line[]>;

export interface getTelephonyProvidersEdgesLinesTemplateOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesLinesTemplate(
  client: GenesysPKCEClient,
  lineBaseSettingsId: string,
  options?: getTelephonyProvidersEdgesLinesTemplateOptions
): Promise<Line>;

export interface getTelephonyProvidersEdgesLogicalinterfacesOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesLogicalinterfaces(
  client: GenesysPKCEClient,
  edgeIds: string,
  options?: getTelephonyProvidersEdgesLogicalinterfacesOptions
): Promise<LogicalInterfaceEntityListing>;

export interface getTelephonyProvidersEdgesMetricsOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesMetrics(
  client: GenesysPKCEClient,
  edgeIds: string,
  options?: getTelephonyProvidersEdgesMetricsOptions
): Promise<EdgeMetrics[]>;

export interface getTelephonyProvidersEdgesOutboundroutesOptions {
  pageSize?: number;
  pageNumber?: number;
  name?: string;
  siteId?: string;
  externalTrunkBasesIds?: string;
  sortBy?: string;
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesOutboundroutes(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesOutboundroutesOptions
): Promise<OutboundRouteEntityListing>;

export declare function getTelephonyProvidersEdgesOutboundroutesAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesOutboundroutesOptions
): Promise<OutboundRoute[]>;

export interface getTelephonyProvidersEdgesPhoneOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesPhone(
  client: GenesysPKCEClient,
  phoneId: string,
  options?: getTelephonyProvidersEdgesPhoneOptions
): Promise<Phone>;

export interface getTelephonyProvidersEdgesPhonebasesettingOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesPhonebasesetting(
  client: GenesysPKCEClient,
  phoneBaseId: string,
  options?: getTelephonyProvidersEdgesPhonebasesettingOptions
): Promise<PhoneBase>;

export interface getTelephonyProvidersEdgesPhonebasesettingsOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  sortOrder?: string;
  expand?: string[];
  name?: string;
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesPhonebasesettings(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesPhonebasesettingsOptions
): Promise<PhoneBaseEntityListing>;

export declare function getTelephonyProvidersEdgesPhonebasesettingsAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesPhonebasesettingsOptions
): Promise<PhoneBase[]>;

export interface getTelephonyProvidersEdgesPhonebasesettingsAvailablemetabasesOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesPhonebasesettingsAvailablemetabases(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesPhonebasesettingsAvailablemetabasesOptions
): Promise<PhoneMetaBaseEntityListing>;

export declare function getTelephonyProvidersEdgesPhonebasesettingsAvailablemetabasesAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesPhonebasesettingsAvailablemetabasesOptions
): Promise<Metabase[]>;

export interface getTelephonyProvidersEdgesPhonebasesettingsTemplateOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesPhonebasesettingsTemplate(
  client: GenesysPKCEClient,
  phoneMetabaseId: string,
  options?: getTelephonyProvidersEdgesPhonebasesettingsTemplateOptions
): Promise<PhoneBase>;

export interface getTelephonyProvidersEdgesPhonesOptions {
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: string;
  siteId?: string;
  webRtcUserId?: string;
  phoneBaseSettingsId?: string;
  linesLoggedInUserId?: string;
  linesDefaultForUserId?: string;
  phoneHardwareId?: string;
  linesId?: string;
  linesName?: string;
  name?: string;
  statusOperationalStatus?: string;
  secondaryStatusOperationalStatus?: string;
  expand?: string[];
  fields?: string[];
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesPhones(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesPhonesOptions
): Promise<PhoneEntityListing>;

export declare function getTelephonyProvidersEdgesPhonesAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesPhonesOptions
): Promise<Phone[]>;

export interface getTelephonyProvidersEdgesPhonesTemplateOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesPhonesTemplate(
  client: GenesysPKCEClient,
  phoneBaseSettingsId: string,
  options?: getTelephonyProvidersEdgesPhonesTemplateOptions
): Promise<Phone>;

export interface getTelephonyProvidersEdgesPhysicalinterfacesOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesPhysicalinterfaces(
  client: GenesysPKCEClient,
  edgeIds: string,
  options?: getTelephonyProvidersEdgesPhysicalinterfacesOptions
): Promise<PhysicalInterfaceEntityListing>;

export interface getTelephonyProvidersEdgesSiteOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesSite(
  client: GenesysPKCEClient,
  siteId: string,
  options?: getTelephonyProvidersEdgesSiteOptions
): Promise<Site>;

export interface getTelephonyProvidersEdgesSiteNumberplanOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesSiteNumberplan(
  client: GenesysPKCEClient,
  siteId: string,
  numberPlanId: string,
  options?: getTelephonyProvidersEdgesSiteNumberplanOptions
): Promise<NumberPlan>;

export interface getTelephonyProvidersEdgesSiteNumberplansOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesSiteNumberplans(
  client: GenesysPKCEClient,
  siteId: string,
  options?: getTelephonyProvidersEdgesSiteNumberplansOptions
): Promise<NumberPlan[]>;

export interface getTelephonyProvidersEdgesSiteNumberplansClassificationsOptions {
  classification?: string;
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesSiteNumberplansClassifications(
  client: GenesysPKCEClient,
  siteId: string,
  options?: getTelephonyProvidersEdgesSiteNumberplansClassificationsOptions
): Promise<string[]>;

export interface getTelephonyProvidersEdgesSiteOutboundrouteOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesSiteOutboundroute(
  client: GenesysPKCEClient,
  siteId: string,
  outboundRouteId: string,
  options?: getTelephonyProvidersEdgesSiteOutboundrouteOptions
): Promise<OutboundRouteBase>;

export interface getTelephonyProvidersEdgesSiteOutboundroutesOptions {
  pageSize?: number;
  pageNumber?: number;
  name?: string;
  externalTrunkBasesIds?: string;
  sortBy?: string;
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesSiteOutboundroutes(
  client: GenesysPKCEClient,
  siteId: string,
  options?: getTelephonyProvidersEdgesSiteOutboundroutesOptions
): Promise<OutboundRouteBaseEntityListing>;

export declare function getTelephonyProvidersEdgesSiteOutboundroutesAllPages(
  client: GenesysPKCEClient,
  siteId: string,
  options?: getTelephonyProvidersEdgesSiteOutboundroutesOptions
): Promise<OutboundRouteBase[]>;

export interface getTelephonyProvidersEdgesSiteSiteconnectionsOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesSiteSiteconnections(
  client: GenesysPKCEClient,
  siteId: string,
  options?: getTelephonyProvidersEdgesSiteSiteconnectionsOptions
): Promise<SiteConnections>;

export interface getTelephonyProvidersEdgesSitesOptions {
  pageSize?: number;
  pageNumber?: number;
  sortBy?: string;
  sortOrder?: string;
  name?: string;
  locationId?: string;
  managed?: boolean;
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesSites(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesSitesOptions
): Promise<SiteEntityListing>;

export declare function getTelephonyProvidersEdgesSitesAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesSitesOptions
): Promise<Site[]>;

export interface getTelephonyProvidersEdgesSitesSearchOptions {
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesSitesSearch(
  client: GenesysPKCEClient,
  q64: string,
  options?: getTelephonyProvidersEdgesSitesSearchOptions
): Promise<SitesSearchResponse>;

export interface getTelephonyProvidersEdgesTimezonesOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesTimezones(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesTimezonesOptions
): Promise<TimeZoneEntityListing>;

export declare function getTelephonyProvidersEdgesTimezonesAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesTimezonesOptions
): Promise<RegionTimeZone[]>;

export interface getTelephonyProvidersEdgesTrunkOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesTrunk(
  client: GenesysPKCEClient,
  trunkId: string,
  options?: getTelephonyProvidersEdgesTrunkOptions
): Promise<Trunk>;

export interface getTelephonyProvidersEdgesTrunkMetricsOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesTrunkMetrics(
  client: GenesysPKCEClient,
  trunkId: string,
  options?: getTelephonyProvidersEdgesTrunkMetricsOptions
): Promise<TrunkMetrics>;

export interface getTelephonyProvidersEdgesTrunkbasesettingOptions {
  ignoreHidden?: boolean;
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesTrunkbasesetting(
  client: GenesysPKCEClient,
  trunkBaseSettingsId: string,
  options?: getTelephonyProvidersEdgesTrunkbasesettingOptions
): Promise<TrunkBase>;

export interface getTelephonyProvidersEdgesTrunkbasesettingsOptions {
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: string;
  recordingEnabled?: boolean;
  ignoreHidden?: boolean;
  managed?: boolean;
  expand?: string[];
  name?: string;
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesTrunkbasesettings(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesTrunkbasesettingsOptions
): Promise<TrunkBaseEntityListing>;

export declare function getTelephonyProvidersEdgesTrunkbasesettingsAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesTrunkbasesettingsOptions
): Promise<TrunkBase[]>;

export interface getTelephonyProvidersEdgesTrunkbasesettingsAvailablemetabasesOptions {
  type?: string;
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesTrunkbasesettingsAvailablemetabases(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesTrunkbasesettingsAvailablemetabasesOptions
): Promise<TrunkMetabaseEntityListing>;

export declare function getTelephonyProvidersEdgesTrunkbasesettingsAvailablemetabasesAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesTrunkbasesettingsAvailablemetabasesOptions
): Promise<Metabase[]>;

export interface getTelephonyProvidersEdgesTrunkbasesettingsSiteSiteIdOptions {
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: string;
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesTrunkbasesettingsSiteSiteId(
  client: GenesysPKCEClient,
  siteId: string,
  options?: getTelephonyProvidersEdgesTrunkbasesettingsSiteSiteIdOptions
): Promise<TrunkBaseEntityListing>;

export declare function getTelephonyProvidersEdgesTrunkbasesettingsSiteSiteIdAllPages(
  client: GenesysPKCEClient,
  siteId: string,
  options?: getTelephonyProvidersEdgesTrunkbasesettingsSiteSiteIdOptions
): Promise<TrunkBase[]>;

export interface getTelephonyProvidersEdgesTrunkbasesettingsTemplateOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesTrunkbasesettingsTemplate(
  client: GenesysPKCEClient,
  trunkMetabaseId: string,
  options?: getTelephonyProvidersEdgesTrunkbasesettingsTemplateOptions
): Promise<TrunkBase>;

export interface getTelephonyProvidersEdgesTrunksOptions {
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: string;
  edgeId?: string;
  trunkBaseId?: string;
  trunkType?: string;
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesTrunks(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesTrunksOptions
): Promise<TrunkEntityListing>;

export declare function getTelephonyProvidersEdgesTrunksAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesTrunksOptions
): Promise<Trunk[]>;

export interface getTelephonyProvidersEdgesTrunksMetricsOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesTrunksMetrics(
  client: GenesysPKCEClient,
  trunkIds: string,
  options?: getTelephonyProvidersEdgesTrunksMetricsOptions
): Promise<TrunkMetrics[]>;

export interface getTelephonyProvidersEdgesTrunkswithrecordingOptions {
  trunkType?: string;
  signal?: AbortSignal;
}
export declare function getTelephonyProvidersEdgesTrunkswithrecording(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesTrunkswithrecordingOptions
): Promise<TrunkRecordingEnabledCount>;

export interface getTelephonyTrunkbasesettingMetricsOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyTrunkbasesettingMetrics(
  client: GenesysPKCEClient,
  trunkBaseId: string,
  options?: getTelephonyTrunkbasesettingMetricsOptions
): Promise<TrunkBaseMetrics>;

export interface getTelephonyTrunkbasesettingsMetricsOptions {
  signal?: AbortSignal;
}
export declare function getTelephonyTrunkbasesettingsMetrics(
  client: GenesysPKCEClient,
  ids: string,
  options?: getTelephonyTrunkbasesettingsMetricsOptions
): Promise<TrunkBaseMetricsEntityListing>;

export interface patchTelephonyProvidersEdgesSiteSiteconnectionsOptions {
  signal?: AbortSignal;
}
export declare function patchTelephonyProvidersEdgesSiteSiteconnections(
  client: GenesysPKCEClient,
  siteId: string,
  body: DisableSiteConnectionsRequest,
  options?: patchTelephonyProvidersEdgesSiteSiteconnectionsOptions
): Promise<SiteConnections>;

export interface postTelephonyProvidersEdgeDiagnosticNslookupOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyProvidersEdgeDiagnosticNslookup(
  client: GenesysPKCEClient,
  edgeId: string,
  body: EdgeNetworkDiagnosticRequest,
  options?: postTelephonyProvidersEdgeDiagnosticNslookupOptions
): Promise<EdgeNetworkDiagnostic>;

export interface postTelephonyProvidersEdgeDiagnosticPingOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyProvidersEdgeDiagnosticPing(
  client: GenesysPKCEClient,
  edgeId: string,
  body: EdgeNetworkDiagnosticRequest,
  options?: postTelephonyProvidersEdgeDiagnosticPingOptions
): Promise<EdgeNetworkDiagnostic>;

export interface postTelephonyProvidersEdgeDiagnosticRouteOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyProvidersEdgeDiagnosticRoute(
  client: GenesysPKCEClient,
  edgeId: string,
  body: EdgeNetworkDiagnosticRequest,
  options?: postTelephonyProvidersEdgeDiagnosticRouteOptions
): Promise<EdgeNetworkDiagnostic>;

export interface postTelephonyProvidersEdgeDiagnosticTracepathOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyProvidersEdgeDiagnosticTracepath(
  client: GenesysPKCEClient,
  edgeId: string,
  body: EdgeNetworkDiagnosticRequest,
  options?: postTelephonyProvidersEdgeDiagnosticTracepathOptions
): Promise<EdgeNetworkDiagnostic>;

export interface postTelephonyProvidersEdgeLogicalinterfacesOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyProvidersEdgeLogicalinterfaces(
  client: GenesysPKCEClient,
  edgeId: string,
  body: DomainLogicalInterface,
  options?: postTelephonyProvidersEdgeLogicalinterfacesOptions
): Promise<DomainLogicalInterface>;

export interface postTelephonyProvidersEdgeLogsJobUploadOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyProvidersEdgeLogsJobUpload(
  client: GenesysPKCEClient,
  edgeId: string,
  jobId: string,
  body: EdgeLogsJobUploadRequest,
  options?: postTelephonyProvidersEdgeLogsJobUploadOptions
): Promise<void>;

export interface postTelephonyProvidersEdgeLogsJobsOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyProvidersEdgeLogsJobs(
  client: GenesysPKCEClient,
  edgeId: string,
  body: EdgeLogsJobRequest,
  options?: postTelephonyProvidersEdgeLogsJobsOptions
): Promise<EdgeLogsJobResponse>;

export interface postTelephonyProvidersEdgeOfflineconfigurationOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyProvidersEdgeOfflineconfiguration(
  client: GenesysPKCEClient,
  edgeId: string,
  body: EdgeOfflineConfiguration,
  options?: postTelephonyProvidersEdgeOfflineconfigurationOptions
): Promise<EdgeOfflineConfigurationResponse>;

export interface postTelephonyProvidersEdgeRebootOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyProvidersEdgeReboot(
  client: GenesysPKCEClient,
  edgeId: string,
  body: EdgeRebootParameters,
  options?: postTelephonyProvidersEdgeRebootOptions
): Promise<string>;

export interface postTelephonyProvidersEdgeSoftwareupdateOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyProvidersEdgeSoftwareupdate(
  client: GenesysPKCEClient,
  edgeId: string,
  body: DomainEdgeSoftwareUpdateDto,
  options?: postTelephonyProvidersEdgeSoftwareupdateOptions
): Promise<DomainEdgeSoftwareUpdateDto>;

export interface postTelephonyProvidersEdgeStatuscodeOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyProvidersEdgeStatuscode(
  client: GenesysPKCEClient,
  edgeId: string,
  body: EdgeServiceStateRequest,
  options?: postTelephonyProvidersEdgeStatuscodeOptions
): Promise<string>;

export interface postTelephonyProvidersEdgeUnpairOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyProvidersEdgeUnpair(
  client: GenesysPKCEClient,
  edgeId: string,
  options?: postTelephonyProvidersEdgeUnpairOptions
): Promise<string>;

export interface postTelephonyProvidersEdgesOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyProvidersEdges(
  client: GenesysPKCEClient,
  body: Edge,
  options?: postTelephonyProvidersEdgesOptions
): Promise<Edge>;

export interface postTelephonyProvidersEdgesAddressvalidationOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyProvidersEdgesAddressvalidation(
  client: GenesysPKCEClient,
  body: ValidateAddressRequest,
  options?: postTelephonyProvidersEdgesAddressvalidationOptions
): Promise<ValidateAddressResponse>;

export interface postTelephonyProvidersEdgesCertificateauthoritiesOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyProvidersEdgesCertificateauthorities(
  client: GenesysPKCEClient,
  body: DomainCertificateAuthority,
  options?: postTelephonyProvidersEdgesCertificateauthoritiesOptions
): Promise<DomainCertificateAuthority>;

export interface postTelephonyProvidersEdgesDidpoolsOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyProvidersEdgesDidpools(
  client: GenesysPKCEClient,
  body: DIDPool,
  options?: postTelephonyProvidersEdgesDidpoolsOptions
): Promise<DIDPool>;

export interface postTelephonyProvidersEdgesEdgegroupsOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyProvidersEdgesEdgegroups(
  client: GenesysPKCEClient,
  body: EdgeGroup,
  options?: postTelephonyProvidersEdgesEdgegroupsOptions
): Promise<EdgeGroup>;

export interface postTelephonyProvidersEdgesExtensionpoolsOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyProvidersEdgesExtensionpools(
  client: GenesysPKCEClient,
  body: ExtensionPool,
  options?: postTelephonyProvidersEdgesExtensionpoolsOptions
): Promise<ExtensionPool>;

export interface postTelephonyProvidersEdgesPhoneRebootOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyProvidersEdgesPhoneReboot(
  client: GenesysPKCEClient,
  phoneId: string,
  options?: postTelephonyProvidersEdgesPhoneRebootOptions
): Promise<void>;

export interface postTelephonyProvidersEdgesPhonebasesettingsOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyProvidersEdgesPhonebasesettings(
  client: GenesysPKCEClient,
  body: PhoneBase,
  options?: postTelephonyProvidersEdgesPhonebasesettingsOptions
): Promise<PhoneBase>;

export interface postTelephonyProvidersEdgesPhonesOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyProvidersEdgesPhones(
  client: GenesysPKCEClient,
  body: Phone,
  options?: postTelephonyProvidersEdgesPhonesOptions
): Promise<Phone>;

export interface postTelephonyProvidersEdgesPhonesRebootOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyProvidersEdgesPhonesReboot(
  client: GenesysPKCEClient,
  body: PhonesReboot,
  options?: postTelephonyProvidersEdgesPhonesRebootOptions
): Promise<void>;

export interface postTelephonyProvidersEdgesSiteOutboundroutesOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyProvidersEdgesSiteOutboundroutes(
  client: GenesysPKCEClient,
  siteId: string,
  body: OutboundRouteBase,
  options?: postTelephonyProvidersEdgesSiteOutboundroutesOptions
): Promise<OutboundRouteBase>;

export interface postTelephonyProvidersEdgesSitesOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyProvidersEdgesSites(
  client: GenesysPKCEClient,
  body: Site,
  options?: postTelephonyProvidersEdgesSitesOptions
): Promise<Site>;

export interface postTelephonyProvidersEdgesSitesSearchOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyProvidersEdgesSitesSearch(
  client: GenesysPKCEClient,
  body: SiteSearchRequest,
  options?: postTelephonyProvidersEdgesSitesSearchOptions
): Promise<SitesSearchResponse>;

export interface postTelephonyProvidersEdgesTrunkbasesettingsOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyProvidersEdgesTrunkbasesettings(
  client: GenesysPKCEClient,
  body: TrunkBase,
  options?: postTelephonyProvidersEdgesTrunkbasesettingsOptions
): Promise<TrunkBase>;

export interface postTelephonyProvidersEdgesTrunkbasesettingsSearchOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyProvidersEdgesTrunkbasesettingsSearch(
  client: GenesysPKCEClient,
  body: TelephonySearchRequest,
  options?: postTelephonyProvidersEdgesTrunkbasesettingsSearchOptions
): Promise<TrunkBasesSearchResponse>;

export interface postTelephonyProvidersEdgesTrunksSearchOptions {
  signal?: AbortSignal;
}
export declare function postTelephonyProvidersEdgesTrunksSearch(
  client: GenesysPKCEClient,
  body: TelephonySearchRequest,
  options?: postTelephonyProvidersEdgesTrunksSearchOptions
): Promise<TrunkInstanceSearchResponse>;

export interface putTelephonyProvidersEdgeOptions {
  signal?: AbortSignal;
}
export declare function putTelephonyProvidersEdge(
  client: GenesysPKCEClient,
  edgeId: string,
  body: Edge,
  options?: putTelephonyProvidersEdgeOptions
): Promise<Edge>;

export interface putTelephonyProvidersEdgeLogicalinterfaceOptions {
  signal?: AbortSignal;
}
export declare function putTelephonyProvidersEdgeLogicalinterface(
  client: GenesysPKCEClient,
  edgeId: string,
  interfaceId: string,
  body: DomainLogicalInterface,
  options?: putTelephonyProvidersEdgeLogicalinterfaceOptions
): Promise<DomainLogicalInterface>;

export interface putTelephonyProvidersEdgesAlertablepresencesOptions {
  signal?: AbortSignal;
}
export declare function putTelephonyProvidersEdgesAlertablepresences(
  client: GenesysPKCEClient,
  body: AlertablePresences,
  options?: putTelephonyProvidersEdgesAlertablepresencesOptions
): Promise<void>;

export interface putTelephonyProvidersEdgesCertificateauthorityOptions {
  signal?: AbortSignal;
}
export declare function putTelephonyProvidersEdgesCertificateauthority(
  client: GenesysPKCEClient,
  certificateId: string,
  body: DomainCertificateAuthority,
  options?: putTelephonyProvidersEdgesCertificateauthorityOptions
): Promise<DomainCertificateAuthority>;

export interface putTelephonyProvidersEdgesDidpoolOptions {
  signal?: AbortSignal;
}
export declare function putTelephonyProvidersEdgesDidpool(
  client: GenesysPKCEClient,
  didPoolId: string,
  body: DIDPool,
  options?: putTelephonyProvidersEdgesDidpoolOptions
): Promise<DIDPool>;

export interface putTelephonyProvidersEdgesEdgegroupOptions {
  signal?: AbortSignal;
}
export declare function putTelephonyProvidersEdgesEdgegroup(
  client: GenesysPKCEClient,
  edgeGroupId: string,
  body: EdgeGroup,
  options?: putTelephonyProvidersEdgesEdgegroupOptions
): Promise<EdgeGroup>;

export interface putTelephonyProvidersEdgesEdgegroupEdgetrunkbaseOptions {
  signal?: AbortSignal;
}
export declare function putTelephonyProvidersEdgesEdgegroupEdgetrunkbase(
  client: GenesysPKCEClient,
  edgegroupId: string,
  edgetrunkbaseId: string,
  body: EdgeTrunkBase,
  options?: putTelephonyProvidersEdgesEdgegroupEdgetrunkbaseOptions
): Promise<EdgeTrunkBase>;

export interface putTelephonyProvidersEdgesExtensionpoolOptions {
  signal?: AbortSignal;
}
export declare function putTelephonyProvidersEdgesExtensionpool(
  client: GenesysPKCEClient,
  extensionPoolId: string,
  body: ExtensionPool,
  options?: putTelephonyProvidersEdgesExtensionpoolOptions
): Promise<ExtensionPool>;

export interface putTelephonyProvidersEdgesPhoneOptions {
  signal?: AbortSignal;
}
export declare function putTelephonyProvidersEdgesPhone(
  client: GenesysPKCEClient,
  phoneId: string,
  body: Phone,
  options?: putTelephonyProvidersEdgesPhoneOptions
): Promise<Phone>;

export interface putTelephonyProvidersEdgesPhonebasesettingOptions {
  signal?: AbortSignal;
}
export declare function putTelephonyProvidersEdgesPhonebasesetting(
  client: GenesysPKCEClient,
  phoneBaseId: string,
  body: PhoneBase,
  options?: putTelephonyProvidersEdgesPhonebasesettingOptions
): Promise<PhoneBase>;

export interface putTelephonyProvidersEdgesSiteOptions {
  signal?: AbortSignal;
}
export declare function putTelephonyProvidersEdgesSite(
  client: GenesysPKCEClient,
  siteId: string,
  body: Site,
  options?: putTelephonyProvidersEdgesSiteOptions
): Promise<Site>;

export interface putTelephonyProvidersEdgesSiteNumberplansOptions {
  signal?: AbortSignal;
}
export declare function putTelephonyProvidersEdgesSiteNumberplans(
  client: GenesysPKCEClient,
  siteId: string,
  body: NumberPlan[],
  options?: putTelephonyProvidersEdgesSiteNumberplansOptions
): Promise<NumberPlan[]>;

export interface putTelephonyProvidersEdgesSiteOutboundrouteOptions {
  signal?: AbortSignal;
}
export declare function putTelephonyProvidersEdgesSiteOutboundroute(
  client: GenesysPKCEClient,
  siteId: string,
  outboundRouteId: string,
  body: OutboundRouteBase,
  options?: putTelephonyProvidersEdgesSiteOutboundrouteOptions
): Promise<OutboundRouteBase>;

export interface putTelephonyProvidersEdgesSiteSiteconnectionsOptions {
  signal?: AbortSignal;
}
export declare function putTelephonyProvidersEdgesSiteSiteconnections(
  client: GenesysPKCEClient,
  siteId: string,
  body: SiteConnections,
  options?: putTelephonyProvidersEdgesSiteSiteconnectionsOptions
): Promise<SiteConnections>;

export interface putTelephonyProvidersEdgesTrunkbasesettingOptions {
  signal?: AbortSignal;
}
export declare function putTelephonyProvidersEdgesTrunkbasesetting(
  client: GenesysPKCEClient,
  trunkBaseSettingsId: string,
  body: TrunkBase,
  options?: putTelephonyProvidersEdgesTrunkbasesettingOptions
): Promise<TrunkBase>;

