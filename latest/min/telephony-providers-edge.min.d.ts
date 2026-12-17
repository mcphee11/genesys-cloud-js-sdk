import type { GenesysPKCEClient } from './client.min.js';

export interface AddressableEntityRef {
  id?: string;
  selfUri?: string;
}

export interface AlertablePresences {
  /**
   * The list of alertable system presences.
   */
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

/**
 * Represents the details of a parsed certificate.
 */
export interface CertificateDetails {
  /**
   * The expiration date of the certificate. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  expirationDate?: string;
  /**
   * True if the certificate is expired, false otherwise.
   */
  expired?: boolean;
  /**
   * The issue date of the certificate. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  issueDate?: string;
  /**
   * Information about the issuer of the certificate.  The value of this property is a comma separated key=value format.  Each key is one of the attribute names supported by X.500.
   */
  issuer?: string;
  signatureValid?: boolean;
  /**
   * Information about the subject of the certificate.  The value of this property is a comma separated key=value format.  Each key is one of the attribute names supported by X.500.
   */
  subject?: string;
  valid?: boolean;
}

export interface ConnectedEdge {
  edgeConnectionList?: EdgeConnectionInfo[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Edge interface IP address
   * @readonly
   */
  interfaceIpAddress?: string;
  /**
   * Edge interface name used for the connection
   * @readonly
   */
  interfaceName?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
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

export interface DID {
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
  didPool?: DomainEntityRef;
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
   * A Uri reference to the owner of this DID, which is either a User or an IVR
   */
  owner?: DomainEntityRef;
  /**
   * Allowed values: USER, PHONE, IVR_CONFIG, GROUP
   */
  ownerType?: "USER" | "PHONE" | "IVR_CONFIG" | "GROUP";
  phoneNumber?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Indicates if the resource is active, inactive, or deleted.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * The current version of the resource.
   */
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
  /**
   * The total organization-wide number of entities.
   */
  totalNumberOfEntities?: number;
}

/**
 * Represents an unassigned or assigned DID in a DID Pool.
 */
export interface DIDNumber {
  /**
   * True if this DID is assigned to an entity.  False otherwise.
   */
  assigned?: boolean;
  /**
   * A Uri reference to the DID Pool this DID is a part of.
   */
  didPool?: AddressableEntityRef;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * The number of the DID formatted as E164.
   */
  number?: string;
  /**
   * A Uri reference to the owner of this DID.  The owner's type can be found in ownerType.  If the DID is unassigned, this will be NULL.
   */
  owner?: DomainEntityRef;
  /**
   * The type of the entity that owns this DID.  If the DID is unassigned, this will be NULL.
   * Allowed values: USER, PHONE, IVR_CONFIG, GROUP
   */
  ownerType?: "USER" | "PHONE" | "IVR_CONFIG" | "GROUP";
  /**
   * The URI for this object
   * @readonly
   */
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
   * The division to which this entity belongs.
   */
  division?: Division;
  /**
   * The ending phone number for the range of this DID pool. Must be in E.164 format
   */
  endPhoneNumber: string;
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
   * The provider for this DID pool
   * Allowed values: PURE_CLOUD, PURE_CLOUD_VOICE
   */
  provider?: "PURE_CLOUD" | "PURE_CLOUD_VOICE";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The starting phone number for the range of this DID pool. Must be in E.164 format
   */
  startPhoneNumber: string;
  /**
   * Indicates if the resource is active, inactive, or deleted.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * The current version of the resource.
   */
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
  /**
   * The total organization-wide number of entities.
   */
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

export interface DomainCapabilities {
  /**
   * True if the metric is being calculated automatically for the address family on this interface.
   */
  autoMetric?: boolean;
  /**
   * True if this address family on the interface is using DHCP.
   */
  dhcp?: boolean;
  /**
   * True if this address family on the interface is enabled.
   */
  enabled?: boolean;
  /**
   * The metric being used for the address family on this interface. Lower values will have a higher priority. If autoMetric is true, this value will be the automatically calculated metric. To set this value be sure autoMetric is false. If no value is returned, metric configuration is not supported on this Edge.
   */
  metric?: number;
  /**
   * Set to true to enable this address family on this interface to respond to ping requests.
   */
  pingEnabled?: boolean;
  /**
   * True if metric configuration is supported.
   * @readonly
   */
  supportsMetric?: boolean;
}

/**
 * A certificate authority represents an organization that has issued a digital certificate for making secure connections with an edge device.
 */
export interface DomainCertificateAuthority {
  /**
   * The authorities signed X509 PEM encoded certificate.
   */
  certificate: string;
  /**
   * The details of the parsed certificate(s).
   */
  certificateDetails?: CertificateDetails[];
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
   * The service(s) that the authority can be used to authenticate.
   */
  services: string[];
  /**
   * Indicates if the resource is active, inactive, or deleted.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * The certificate authorities type.  Managed certificate authorities are generated and maintained by Interactive Intelligence.  These are read-only and not modifiable by clients.  Remote authorities are customer managed.
   * Allowed values: MANAGED, REMOTE
   */
  type: "MANAGED" | "REMOTE";
  /**
   * The current version of the resource.
   */
  version?: number;
}

export interface DomainEdgeSoftwareUpdateDto {
  callDrainingWaitTimeSeconds?: number;
  current?: boolean;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  downloadStartTime?: string;
  edgeUri?: string;
  executeOnIdle?: boolean;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  executeStartTime?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  executeStopTime?: string;
  maxDownloadRate?: number;
  /**
   * Allowed values: NONE, INIT, IN_PROGRESS, EXPIRED, EXCEPTION, ABORTED, FAILED, SUCCEEDED, DELETE
   */
  status?: "NONE" | "INIT" | "IN_PROGRESS" | "EXPIRED" | "EXCEPTION" | "ABORTED" | "FAILED" | "SUCCEEDED" | "DELETE";
  /**
   * Version
   */
  version: DomainEdgeSoftwareVersionDto;
}

export interface DomainEdgeSoftwareVersionDto {
  current?: boolean;
  edgeUri?: string;
  edgeVersion?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  latestRelease?: boolean;
  name?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  publishDate?: string;
  /**
   * The URI for this object
   * @readonly
   */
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
  /**
   * The list of IP addresses on this interface.  Priority of dns addresses are based on order in the list.
   */
  addresses?: DomainNetworkAddress[];
  commandResponses?: DomainNetworkCommandResponse[];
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
   * Allowed values: INIT, CREATING, UPDATING, OK, EXCEPTION, DELETING
   */
  currentState?: "INIT" | "CREATING" | "UPDATING" | "OK" | "EXCEPTION" | "DELETING";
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
   * The division to which this entity belongs.
   */
  division?: Division;
  edgeAssignedId?: string;
  edgeUri?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endDate?: string;
  /**
   * External trunk base settings to use for external communication from this interface.
   */
  externalTrunkBaseAssignments?: TrunkBaseAssignment[];
  /**
   * Friendly Name
   */
  friendlyName: string;
  /**
   * Hardware Address
   */
  hardwareAddress: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  ifStatus?: string;
  /**
   * The IPv4 phone trunk base assignment will be inherited from the Edge Group.
   */
  inheritPhoneTrunkBasesIPv4?: boolean;
  /**
   * The IPv6 phone trunk base assignment will be inherited from the Edge Group.
   */
  inheritPhoneTrunkBasesIPv6?: boolean;
  /**
   * The type of this network interface.
   * Allowed values: DIAGNOSTIC, SYSTEM
   * @readonly
   */
  interfaceType?: "DIAGNOSTIC" | "SYSTEM";
  /**
   * IPv4 interface settings.
   */
  ipv4Capabilities?: DomainCapabilities;
  /**
   * IPv6 interface settings.
   */
  ipv6Capabilities?: DomainCapabilities;
  lastModifiedCorrelationId?: string;
  lastModifiedUserId?: string;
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
   * Phone trunk base settings to use for phone communication from this interface.  These settings will be ignored when "inheritPhoneTrunkBases" is true.
   */
  phoneTrunkBaseAssignments?: TrunkBaseAssignment[];
  /**
   * Physical Adapter Id
   */
  physicalAdapterId: string;
  /**
   * IPv4 NENT IP Address
   */
  publicNatAddressIpV4?: string;
  /**
   * IPv6 NENT IP Address
   */
  publicNatAddressIpV6?: string;
  /**
   * The list of routes assigned to this interface.
   */
  routes?: DomainNetworkRoute[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startDate?: string;
  /**
   * Indicates if the resource is active, inactive, or deleted.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  traceEnabled?: boolean;
  /**
   * Site Interconnects using the "Cloud Proxy" method will broker the connection between them with a Cloud Proxy. This method is required for connections between one or more Sites using Cloud Media, but can optionally be used between two premises Sites if Direct or Indirect are not an option.
   */
  useForCloudProxyEdgeCommunication?: boolean;
  /**
   * Site Interconnects using the "Indirect" method will communicate using the Public IP Address specified on the interface. Use this option when a NAT enabled firewall is between the Edge and the far end.
   */
  useForIndirectEdgeCommunication?: boolean;
  /**
   * This interface will be used for all internal edge-to-edge communication using settings from the edgeTrunkBaseAssignment on the Edge Group.
   */
  useForInternalEdgeCommunication?: boolean;
  /**
   * This interface will be used for all communication with the internet.
   * @readonly
   */
  useForWanInterface?: boolean;
  /**
   * The current version of the resource.
   */
  version?: number;
  vlanTagId?: number;
}

export interface DomainNetworkAddress {
  /**
   * An IPv4 or IPv6 IP address. When specifying an address of type "ip", use CIDR format for the subnet mask.
   */
  address?: string;
  /**
   * The address family for this address.
   */
  family?: number;
  /**
   * True if this address will persist on Edge restart.  Addresses assigned by DHCP will be returned as false.
   */
  persistent?: boolean;
  /**
   * The type of address.
   * Allowed values: ip, dns, gateway, tdm
   */
  type?: "ip" | "dns" | "gateway" | "tdm";
}

export interface DomainNetworkCommandResponse {
  acknowledged?: boolean;
  commandName?: string;
  correlationId?: string;
  errorInfo?: ErrorDetails;
}

export interface DomainNetworkRoute {
  /**
   * The address family for this route.
   */
  family?: number;
  /**
   * The metric being used for route. Lower values will have a higher priority.
   */
  metric?: number;
  /**
   * The IPv4 or IPv6 nexthop IP address.
   */
  nexthop?: string;
  /**
   * True if this route will persist on Edge restart.  Routes assigned by DHCP will be returned as false.
   */
  persistent?: boolean;
  /**
   * The IPv4 or IPv6 route prefix in CIDR notation.
   */
  prefix?: string;
}

export interface DomainPhysicalCapabilities {
  team?: boolean;
  vlan?: boolean;
}

export interface DomainPhysicalInterface {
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
   * The division to which this entity belongs.
   */
  division?: Division;
  edgeUri?: string;
  friendlyName?: string;
  hardwareAddress?: string;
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
  physicalCapabilities?: DomainPhysicalCapabilities;
  portLabel?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Indicates if the resource is active, inactive, or deleted.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * The current version of the resource.
   */
  version?: number;
}

export interface Edge {
  apiVersion?: string;
  /**
   * The current state of the Edge's call draining process before it can be safely rebooted or updated.
   * Allowed values: NONE, WAIT, WAIT_TIMEOUT, TERMINATE, COMPLETE
   * @readonly
   */
  callDrainingState?: "NONE" | "WAIT" | "WAIT_TIMEOUT" | "TERMINATE" | "COMPLETE";
  /**
   * The type of certificate used to communicate with edge-proxy.
   * Allowed values: PureCloud, Public, China, NotRequested
   */
  certType?: "PureCloud" | "Public" | "China" | "NotRequested";
  /**
   * The remaining number of conversations the Edge has to drain before it can be safely rebooted or updated. When an Edge is not draining conversations, this will be NULL or 0.
   * @readonly
   */
  conversationCount?: number;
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
  currentVersion?: string;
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
   * The division to which this entity belongs.
   */
  division?: Division;
  /**
   * Allowed values: HARDWARE, LDM, CDM, CHS, INVALID
   */
  edgeDeploymentType?: "HARDWARE" | "LDM" | "CDM" | "CHS" | "INVALID";
  edgeGroup?: EdgeGroup;
  fingerprint?: string;
  fingerprintHint?: string;
  fullSoftwareVersion?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The list of interfaces for the edge. (Deprecated) Replaced by configuring trunks/ip info on the logical interface instead
   */
  interfaces?: EdgeInterface[];
  make?: string;
  managed?: boolean;
  model?: string;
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
   * True if the offline edge configuration endpoint has been called for this edge.
   * @readonly
   */
  offlineConfigCalled?: boolean;
  /**
   * Allowed values: ONLINE, OFFLINE
   */
  onlineStatus?: "ONLINE" | "OFFLINE";
  /**
   * The name provided by the operating system of the Edge.
   * @readonly
   */
  osName?: string;
  /**
   * The pairing Id for a hardware Edge in the format: 00000-00000-00000-00000-00000. This field is only required when creating an Edge with a deployment type of HARDWARE.
   */
  pairingId?: string;
  patch?: string;
  physicalEdge?: boolean;
  /**
   * Edge HTTP proxy configuration for the WAN port. The field can be a hostname, FQDN, IPv4 or IPv6 address. If port is not included, port 80 is assumed.
   */
  proxy?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  serialNumber?: string;
  /**
   * The Site to which the Edge is assigned.
   */
  site?: Site;
  /**
   * Details about an in-progress or recently in-progress Edge software upgrade. This node appears only if a software upgrade was recently initiated for this Edge.
   */
  softwareStatus?: DomainEdgeSoftwareUpdateDto;
  softwareVersion?: string;
  softwareVersionConfiguration?: string;
  softwareVersionPlatform?: string;
  softwareVersionTimestamp?: string;
  stagedVersion?: string;
  /**
   * Indicates if the resource is active, inactive, or deleted.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * The current status of the Edge.
   * Allowed values: NEW, AWAITING_CONNECTION, AWAITING_FINGERPRINT, AWAITING_FINGERPRINT_VERIFICATION, FINGERPRINT_VERIFIED, AWAITING_BOOTSTRAP, ACTIVE, INACTIVE, RMA, UNPAIRING, UNPAIRED, INITIALIZING
   */
  statusCode?: "NEW" | "AWAITING_CONNECTION" | "AWAITING_FINGERPRINT" | "AWAITING_FINGERPRINT_VERIFICATION" | "FINGERPRINT_VERIFIED" | "AWAITING_BOOTSTRAP" | "ACTIVE" | "INACTIVE" | "RMA" | "UNPAIRING" | "UNPAIRED" | "INITIALIZING";
  /**
   * The current version of the resource.
   */
  version?: number;
}

export interface EdgeAutoUpdateConfig {
  /**
   * Date time is represented as an ISO-8601 string without a timezone. For example: yyyy-MM-ddTHH:mm:ss.SSS
   */
  end: string;
  /**
   * The recurrence rule for updating the Edges assigned to the site. The only supported frequencies are daily and weekly. Weekly frequencies require a day list with at least oneday specified. All other configurations are not supported.
   */
  rrule: string;
  /**
   * Date time is represented as an ISO-8601 string without a timezone. For example: yyyy-MM-ddTHH:mm:ss.SSS
   */
  start: string;
  /**
   * The timezone of the window in which any updates to the edges assigned to the site can be applied. The minimum size of the window is 2 hours.
   */
  timeZone: string;
}

export interface EdgeConnectionInfo {
  /**
   * Connection errors
   * @readonly
   */
  connectionErrors?: string[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * IP address of the interface
   * @readonly
   */
  interfaceIpAddress?: string;
  /**
   * Interface used for the connection on the edge
   * @readonly
   */
  interfaceName?: string;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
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
  /**
   * The total organization-wide number of entities.
   */
  totalNumberOfEntities?: number;
}

export interface EdgeGroup {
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
   * The division to which this entity belongs.
   */
  division?: Division;
  /**
   * A trunk base settings assignment of trunkType "EDGE" to use for edge-to-edge communication.
   */
  edgeTrunkBaseAssignment: TrunkBaseAssignment;
  /**
   * Is this edge group hybrid.
   */
  hybrid?: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Is this edge group being managed remotely.
   */
  managed?: boolean;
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
   * Trunk base settings of trunkType "PHONE" to inherit to edge logical interface for phone communication.
   */
  phoneTrunkBases: TrunkBase[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Indicates if the resource is active, inactive, or deleted.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * The current version of the resource.
   */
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
  /**
   * The total organization-wide number of entities.
   */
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
   * The division to which this entity belongs.
   */
  division?: Division;
  /**
   * The files available to upload from the Edge to the cloud.
   */
  files?: EdgeLogsJobFile[];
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
   * Indicates if the resource is active, inactive, or deleted.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * The current version of the resource.
   */
  version?: number;
}

export interface EdgeLogsJobFile {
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
   * The division to which this entity belongs.
   */
  division?: Division;
  /**
   * The download ID to use with the downloads API.
   */
  downloadId?: string;
  /**
   * The path of this file on the Edge.
   */
  edgePath?: string;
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
   * The size of this file in bytes.
   */
  sizeBytes?: number;
  /**
   * Indicates if the resource is active, inactive, or deleted.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  timeCreated?: string;
  /**
   * The time this log file was last modified on the Edge. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  timeModified?: string;
  /**
   * The status of the upload of this file from the Edge to the cloud.  Use /upload to start an upload.
   * Allowed values: UPLOADING, NOT_UPLOADED, UPLOADED, ERROR_ON_UPLOAD
   */
  uploadStatus?: "UPLOADING" | "NOT_UPLOADED" | "UPLOADED" | "ERROR_ON_UPLOAD";
  /**
   * The current version of the resource.
   */
  version?: number;
}

export interface EdgeLogsJobRequest {
  /**
   * A relative directory to the root Edge log folder to query from.
   */
  path?: string;
  /**
   * The pattern to use when searching for logs, which may include the wildcards {*, ?}.  Multiple search patterns may be combined using a pipe '|' as a delimiter.
   */
  query?: string;
  /**
   * Boolean whether or not to recurse into directories.
   */
  recurse?: boolean;
}

export interface EdgeLogsJobResponse {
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
   * The division to which this entity belongs.
   */
  division?: Division;
  /**
   * The created job id.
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
   * Indicates if the resource is active, inactive, or deleted.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * The current version of the resource.
   */
  version?: number;
}

export interface EdgeLogsJobUploadRequest {
  /**
   * A list of file ids to upload.
   */
  fileIds: string[];
}

export interface EdgeMetrics {
  disks?: EdgeMetricsDisk[];
  edge?: DomainEntityRef;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventTime?: string;
  memory?: EdgeMetricsMemory[];
  networks?: EdgeMetricsNetwork[];
  processors?: EdgeMetricsProcessor[];
  subsystems?: EdgeMetricsSubsystem[];
  upTimeMsec?: number;
}

export interface EdgeMetricsDisk {
  /**
   * Available memory in bytes.
   */
  availableBytes?: number;
  /**
   * Disk partition name.
   */
  partitionName?: string;
  /**
   * Total memory in bytes.
   */
  totalBytes?: number;
}

export interface EdgeMetricsMemory {
  /**
   * Available memory in bytes.
   */
  availableBytes?: number;
  /**
   * Total memory in bytes.
   */
  totalBytes?: number;
  /**
   * Type of memory. Virtual or physical.
   */
  type?: string;
}

export interface EdgeMetricsNetwork {
  /**
   * Total bandwidth of the adapter in bits per second.
   */
  bandwidthBitsPerSec?: number;
  /**
   * Identifier for the network adapter.
   */
  ifname?: string;
  /**
   * Number of byes received per second.
   */
  receivedBytesPerSec?: number;
  /**
   * Number of byes sent per second.
   */
  sentBytesPerSec?: number;
  /**
   * Percent utilization of the network adapter.
   */
  utilizationPct?: number;
}

export interface EdgeMetricsProcessor {
  /**
   * Percent time processor was active.
   */
  activeTimePct?: number;
  /**
   * Machine CPU identifier. 'total' will always be included in the array and is the total of all CPU resources.
   */
  cpuId?: string;
  /**
   * Percent time processor was idle.
   */
  idleTimePct?: number;
  /**
   * Percent time processor spent in privileged mode.
   */
  privilegedTimePct?: number;
  /**
   * Percent time processor spent in user mode.
   */
  userTimePct?: number;
}

export interface EdgeMetricsSubsystem {
  /**
   * Delay in milliseconds.
   */
  delayMs?: number;
  /**
   * Subsystem for an Edge device.
   */
  mediaSubsystem?: EdgeMetricsSubsystem;
  /**
   * Name of the Edge process.
   */
  processName?: string;
}

export interface EdgeNetworkDiagnostic {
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
}

export interface EdgeNetworkDiagnosticRequest {
  /**
   * IPv4/6 address or host to be probed for connectivity. No port allowed.
   */
  host: string;
}

export interface EdgeNetworkDiagnosticResponse {
  /**
   * UUID of each executed command on edge
   */
  commandCorrelationId?: string;
  /**
   * Response string of executed command from edge
   */
  diagnostics?: string;
}

export interface EdgeOfflineConfiguration {
  /**
   * The type of Certificate Authority this Edge will use. Defaults to NotRequested if the Edge is already provisioned. PureCloud signed CA is recommended. Public CA signed by a trusted third party. China CA must be used if the Site's Location is in China.
   * Allowed values: PureCloud, Public, China, NotRequested
   */
  certType?: "PureCloud" | "Public" | "China" | "NotRequested";
  /**
   * Network settings for your hardware Edge.
   */
  network: EdgeOfflineConfigurationNetwork;
  /**
   * The pairingId for your hardware Edge in the format: 00000-00000-00000-00000-00000.
   */
  pairingId: string;
  /**
   * Edge HTTP proxy configuration for the WAN port. The field can be a hostname, FQDN, IPv4 or IPv6 address. If port is not included, port 80 is assumed.
   */
  proxy?: string;
  /**
   * The Site that will be associated to the Edge. Required if the Edge is being provisioned.
   */
  site?: DomainEntityRef;
  /**
   * Boolean to know if the verification code will be used to provision the Edge. Only used if the Edge is being provisioned.
   */
  useVerificationCode?: boolean;
}

export interface EdgeOfflineConfigurationInterface {
  /**
   * The list of IP addresses on this interface.  Priority of dns addresses are based on order in the list.
   */
  addresses?: DomainNetworkAddress[];
  /**
   * IPv4 interface settings.
   */
  ipv4Capabilities?: DomainCapabilities;
  /**
   * IPv6 interface settings.
   */
  ipv6Capabilities?: DomainCapabilities;
  /**
   * The list of routes assigned to this interface.
   */
  routes?: DomainNetworkRoute[];
}

export interface EdgeOfflineConfigurationNetwork {
  /**
   * Settings for the Edge WAN interface.
   */
  wan?: EdgeOfflineConfigurationInterface;
}

export interface EdgeOfflineConfigurationResponse {
  /**
   * The URL to download the Edge configuration file. Save the file to a USB key and plug it into the Edge.
   */
  downloadUrl?: string;
}

export interface EdgeRebootParameters {
  /**
   * The number of seconds to wait for call draining to complete before initiating the reboot. A value of 0 will prevent call draining and all calls will disconnect immediately.
   */
  callDrainingWaitTimeSeconds?: number;
}

export interface EdgeServiceStateRequest {
  /**
   * The number of seconds to wait for call draining to complete before initiating the reboot. A value of 0 will prevent call draining and all calls will disconnect immediately.
   */
  callDrainingWaitTimeSeconds?: number;
  /**
   * A boolean that sets the Edge in-service or out-of-service.
   */
  inService: boolean;
}

export interface EdgeTrunkBase {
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
   * The division to which this entity belongs.
   */
  division?: Division;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Allows a customer to set the site to which inbound calls will be routed
   */
  inboundSite?: DomainEntityRef;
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
  properties?: Record<string, Record<string, unknown>>;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Used to determine the media regions for inbound and outbound calls through a trunk. Also determines the dial plan to use for calls that came in on a trunk and have to be sent out on it as well.
   */
  site?: DomainEntityRef;
  /**
   * Indicates if the resource is active, inactive, or deleted.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * The meta-base this trunk is based on.
   */
  trunkMetabase: DomainEntityRef;
  /**
   * The type of this trunk base.
   * Allowed values: EXTERNAL, PHONE, EDGE
   */
  trunkType: "EXTERNAL" | "PHONE" | "EDGE";
  /**
   * The current version of the resource.
   */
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
   * The division to which this entity belongs.
   */
  division?: Division;
  extensionPool?: DomainEntityRef;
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
  number?: string;
  /**
   * A Uri reference to the owner of this extension, which is either a User or an IVR
   */
  owner?: DomainEntityRef;
  /**
   * Allowed values: USER, PHONE, IVR_CONFIG, GROUP
   */
  ownerType?: "USER" | "PHONE" | "IVR_CONFIG" | "GROUP";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Indicates if the resource is active, inactive, or deleted.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * The current version of the resource.
   */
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
  /**
   * The total organization-wide number of entities.
   */
  totalNumberOfEntities?: number;
}

export interface ExtensionPool {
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
   * The division to which this entity belongs.
   */
  division?: WritableDivision;
  /**
   * The ending phone number for the range of this Extension pool. The number must be between 3 and 9 digits in length and the same length as the startNumber.
   */
  endNumber?: string;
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
   * The starting phone number for the range of this Extension pool. The number must be between 3 and 9 digits in length and the same length as the endNumber.
   */
  startNumber?: string;
  /**
   * Indicates if the resource is active, inactive, or deleted.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * The current version of the resource.
   */
  version?: number;
}

export interface ExtensionPoolDivisionView {
  /**
   * The division to which this entity belongs.
   */
  division?: Division;
  /**
   * The extension pool identifier
   */
  id?: string;
  /**
   * The start number of the extension pool.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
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
  /**
   * The total organization-wide number of entities.
   */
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
  /**
   * The total organization-wide number of entities.
   */
  totalNumberOfEntities?: number;
}

export interface Line {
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
  defaultForUser?: DomainEntityRef;
  /**
   * The resource's description.
   */
  description?: string;
  /**
   * The division to which this entity belongs.
   */
  division?: Division;
  /**
   * The edge group associated with the line. (Deprecated)
   */
  edgeGroup?: DomainEntityRef;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The station base/template.
   */
  lineBaseSettings?: DomainEntityRef;
  loggedInUser?: DomainEntityRef;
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
   * The primary edge associated to the line. (Deprecated)
   */
  primaryEdge?: Edge;
  properties?: Record<string, Record<string, unknown>>;
  /**
   * The secondary edge associated to the line. (Deprecated)
   */
  secondaryEdge?: Edge;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  site?: DomainEntityRef;
  /**
   * Indicates if the resource is active, inactive, or deleted.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * The station base/template. (Deprecated - Please use the lineBaseSettings field instead, as it contains the same data)
   */
  template?: DomainEntityRef;
  /**
   * The current version of the resource.
   */
  version?: number;
}

export interface LineBase {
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
   * The division to which this entity belongs.
   */
  division?: Division;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  lineMetaBase?: DomainEntityRef;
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
  properties?: Record<string, Record<string, unknown>>;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Indicates if the resource is active, inactive, or deleted.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * The current version of the resource.
   */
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
  /**
   * The total organization-wide number of entities.
   */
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
  /**
   * The total organization-wide number of entities.
   */
  totalNumberOfEntities?: number;
}

export interface LineStatus {
  /**
   * The line's address of record.
   */
  addressOfRecord?: string;
  /**
   * The addresses used to contact the line.
   */
  contactAddresses?: string[];
  /**
   * The id of this line
   */
  id?: string;
  /**
   * Indicates whether the edge can reach the line.
   */
  reachable?: boolean;
  /**
   * The time the line entered its current reachable state. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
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
  description?: string;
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
   * Indicates if the resource is active, inactive, or deleted.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * Allowed values: EXTERNAL, EXTERNAL_PCV, EXTERNAL_PCV_AWS, EXTERNAL_BYOC_CARRIER, EXTERNAL_BYOC_PBX, STATION_CDM, STATION_CDM_WEBRTC, STATION, TIE, TIE_DIRECT, TIE_INDIRECT, TIE_CLOUD_PROXY, TIE_CLOUD_PROXY_CALLSESSION
   */
  type?: string;
  /**
   * The current version of the resource.
   */
  version?: number;
}

export interface NTPSettings {
  /**
   * List of NTP servers, in priority order
   */
  servers?: string[];
}

export interface Number {
  end?: string;
  start?: string;
}

export interface NumberPlan {
  classification?: string;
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
  digitLength?: DigitLength;
  /**
   * The division to which this entity belongs.
   */
  division?: Division;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  match?: string;
  matchType?: string;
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
  normalizedFormat?: string;
  numbers?: Number[];
  priority?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Indicates if the resource is active, inactive, or deleted.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * The current version of the resource.
   */
  version?: number;
}

export interface OutboundRoute {
  /**
   * The site associated to the outbound route.
   */
  classificationTypes: string[];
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
   * Allowed values: SEQUENTIAL, RANDOM
   */
  distribution?: "SEQUENTIAL" | "RANDOM";
  /**
   * The division to which this entity belongs.
   */
  division?: Division;
  enabled?: boolean;
  /**
   * Trunk base settings of trunkType "EXTERNAL".  This base must also be set on an edge logical interface for correct routing.
   */
  externalTrunkBases?: DomainEntityRef[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Is this outbound route being managed remotely.
   * @readonly
   */
  managed?: boolean;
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
   * The site associated to the outbound route.
   * @readonly
   */
  site?: Site;
  /**
   * Indicates if the resource is active, inactive, or deleted.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * The current version of the resource.
   */
  version?: number;
}

export interface OutboundRouteBase {
  /**
   * The site associated to the outbound route.
   */
  classificationTypes: string[];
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
   * Allowed values: SEQUENTIAL, RANDOM
   */
  distribution?: "SEQUENTIAL" | "RANDOM";
  /**
   * The division to which this entity belongs.
   */
  division?: Division;
  enabled?: boolean;
  /**
   * Trunk base settings of trunkType "EXTERNAL".  This base must also be set on an edge logical interface for correct routing.
   */
  externalTrunkBases?: DomainEntityRef[];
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
   * Indicates if the resource is active, inactive, or deleted.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * The current version of the resource.
   */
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
  /**
   * The total organization-wide number of entities.
   */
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
  /**
   * The total organization-wide number of entities.
   */
  totalNumberOfEntities?: number;
}

export interface Phone {
  capabilities?: PhoneCapabilities;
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
   * The division to which this entity belongs.
   */
  division?: Division;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  lineBaseSettings?: DomainEntityRef;
  /**
   * Lines
   */
  lines: Line[];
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
   * Phone Base Settings
   */
  phoneBaseSettings: PhoneBaseSettings;
  phoneMetaBase?: DomainEntityRef;
  primaryEdge?: Edge;
  properties?: Record<string, Record<string, unknown>>;
  secondaryEdge?: Edge;
  /**
   * The status of the phone and lines from the secondary Edge.
   */
  secondaryStatus?: PhoneStatus;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The site associated to the phone.
   */
  site: DomainEntityRef;
  /**
   * Boolean indicating whether the phone is standAlone.
   * @readonly
   */
  standAlone?: boolean;
  /**
   * Indicates if the resource is active, inactive, or deleted.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * The status of the phone and lines from the primary Edge.
   */
  status?: PhoneStatus;
  /**
   * User Agent Information for this phone. This includes model, firmware version, and manufacturer.
   * @readonly
   */
  userAgentInfo?: UserAgentInfo;
  /**
   * The current version of the resource.
   */
  version?: number;
  /**
   * This is the user associated with a WebRTC type phone.  It is required for all WebRTC phones.
   */
  webRtcUser?: DomainEntityRef;
}

export interface PhoneBase {
  capabilities?: PhoneCapabilities;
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
   * The division to which this entity belongs.
   */
  division?: Division;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The list of linebases associated with the phone base.
   */
  lines: LineBase[];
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
   * A phone metabase is essentially a database for storing phone configuration settings, which simplifies the configuration process.
   */
  phoneMetaBase: DomainEntityRef;
  properties?: Record<string, Record<string, unknown>>;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Indicates if the resource is active, inactive, or deleted.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * The current version of the resource.
   */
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
  /**
   * The total organization-wide number of entities.
   */
  totalNumberOfEntities?: number;
}

export interface PhoneBaseSettings {
  /**
   * The globally unique identifier for this phone base settings
   */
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
  /**
   * The total organization-wide number of entities.
   */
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
  /**
   * The total organization-wide number of entities.
   */
  totalNumberOfEntities?: number;
}

export interface PhoneStatus {
  /**
   * The URI of the edge that provided this status information.
   */
  edge?: DomainEntityRef;
  /**
   * The status of the primary or secondary Edges assigned to the phone lines.
   * Allowed values: IN_SERVICE, MIXED_SERVICE, OUT_OF_SERVICE, NO_EDGES
   */
  edgesStatus?: "IN_SERVICE" | "MIXED_SERVICE" | "OUT_OF_SERVICE" | "NO_EDGES";
  /**
   * Event Creation Time represents an ISO-8601 string. For example: UTC, UTC+01:00, or Europe/London
   */
  eventCreationTime?: string;
  id?: string;
  /**
   * A list of LineStatus information for each of the lines of this phone
   */
  lineStatuses?: LineStatus[];
  /**
   * The Operational Status of this phone
   * Allowed values: OPERATIONAL, DEGRADED, OFFLINE, UNKNOWN
   */
  operationalStatus?: "OPERATIONAL" | "DEGRADED" | "OFFLINE" | "UNKNOWN";
  /**
   * The phone status's edge assignment type.
   * Allowed values: PRIMARY, SECONDARY
   */
  phoneAssignmentToEdgeType?: "PRIMARY" | "SECONDARY";
  /**
   * Provision information for this phone
   */
  provision?: ProvisionInfo;
  /**
   * The URI for this object. Deprecated. Do not use.
   */
  selfUri?: string;
}

export interface PhonesReboot {
  /**
   * The list of phone Ids to reboot.
   */
  phoneIds?: string[];
  /**
   * ID of the site for which to reboot all phones at that site.
   * no.active.edge and phone.cannot.resolve errors are ignored.
   */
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
  /**
   * The error information from the provision process, if any
   */
  errorInfo?: string;
  /**
   * The source of the provisioning
   */
  source?: string;
  /**
   * The time at which this phone was provisioned. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  time?: string;
}

export interface RegionTimeZone {
  /**
   * Canonical identifier for this time zone, if applicable
   */
  canonicalId?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  offset?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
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

export interface Site {
  addresses?: Contact[];
  /**
   * The caller ID value for the site.
   */
  callerId?: string;
  /**
   * The caller name for the site.
   */
  callerName?: string;
  /**
   * Enables premises Edge Force Turn
   */
  cloudProxyForceTurn?: boolean;
  /**
   * Is this site a core site
   */
  coreSite?: boolean;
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
   * The division to which this entity belongs.
   */
  division?: Division;
  /**
   * Recurrance rule, time zone, and start/end settings for automatic edge updates for this site
   */
  edgeAutoUpdateConfig?: EdgeAutoUpdateConfig;
  edges?: Edge[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Location
   */
  location: LocationDefinition;
  managed?: boolean;
  /**
   * Media model for the site
   * Allowed values: Premises, Cloud
   */
  mediaModel?: "Premises" | "Cloud";
  /**
   * The ordered list of AWS regions through which media can stream.
   */
  mediaRegions?: string[];
  mediaRegionsUseLatencyBased?: boolean;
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
   * Network Time Protocol settings for the site
   */
  ntpSettings?: NTPSettings;
  primaryEdges?: Edge[];
  primarySites?: DomainEntityRef[];
  secondaryEdges?: Edge[];
  secondarySites?: DomainEntityRef[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The site connections
   */
  siteConnections?: SiteConnection[];
  /**
   * Indicates if the resource is active, inactive, or deleted.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * The current version of the resource.
   */
  version?: number;
}

export interface SiteConnection {
  /**
   * The core site
   * @readonly
   */
  coreSite?: boolean;
  /**
   * All of the edges to which the site connects
   * @readonly
   */
  edgeList?: ConnectedEdge[];
  /**
   * Indicates if the current site is linked
   */
  enabled?: boolean;
  id?: string;
  managed?: boolean;
  /**
   * Media model for the current site.
   * Allowed values: Premises, Cloud
   * @readonly
   */
  mediaModel?: "Premises" | "Cloud";
  name?: string;
  /**
   * List of site ids names and selfUris for the primary core sites
   * @readonly
   */
  primaryCoreSites?: DomainEntityRef[];
  /**
   * List of site ids names and selfUris for the secondary core sites
   * @readonly
   */
  secondaryCoreSites?: DomainEntityRef[];
  selfUri?: string;
  /**
   * Connection method from site to site (Direct, Indirect, CloudProxy
   * Allowed values: Direct, Indirect, CloudProxy
   */
  type?: "Direct" | "Indirect" | "CloudProxy";
}

export interface SiteConnections {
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
   * List of site connections
   * @readonly
   */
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
  /**
   * The total organization-wide number of entities.
   */
  totalNumberOfEntities?: number;
}

export interface SiteSearchCriteria {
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
  group?: SiteSearchCriteria[];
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
   * Allowed values: EXACT, CONTAINS
   */
  type: "EXACT" | "CONTAINS";
  /**
   * A value for the search to match against
   */
  value?: string;
  /**
   * A list of values for the search to match against
   */
  values?: string[];
}

export interface SiteSearchRequest {
  /**
   * Provides more details about a specified resource
   */
  expand?: string[];
  /**
   * The page of resources you want to retrieve
   */
  pageNumber?: number;
  /**
   * The number of results per page
   */
  pageSize?: number;
  query?: SiteSearchCriteria[];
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

export interface SitesSearchResponse {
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
  results: Site[];
  /**
   * The total number of results found
   */
  total: number;
  /**
   * Resource types the search was performed against
   */
  types: string[];
}

export interface StreetAddress {
  /**
   * State or Province
   */
  A1: string;
  /**
   * City or township
   */
  A3: string;
  /**
   * House Number
   */
  HNO: string;
  /**
   * extra location info like suite 300
   */
  LOC?: string;
  /**
   * Name of the customer
   */
  NAM?: string;
  /**
   * Postal code
   */
  PC: string;
  /**
   * Number and street
   */
  RD: string;
  /**
   * 2 Letter Country code, like US or GB
   */
  country: string;
}

export interface SubscriberResponse {
  /**
   * Suggested valid addresses
   */
  messageReturned?: string[];
  /**
   * http status
   */
  status: string;
}

export interface TelephonySearchCriteria {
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
  group?: TelephonySearchCriteria[];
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

export interface TelephonySearchRequest {
  expand?: string[];
  /**
   * The page of resources you want to retrieve
   */
  pageNumber?: number;
  /**
   * The number of results per page
   */
  pageSize?: number;
  query?: TelephonySearchCriteria[];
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
  /**
   * The connected status of the trunk
   * @readonly
   */
  connectedStatus?: TrunkConnectedStatus;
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
   * The division to which this entity belongs.
   */
  division?: Division;
  /**
   * The Edge using this trunk.
   */
  edge?: DomainEntityRef;
  /**
   * The edge group associated with this trunk.
   */
  edgeGroup?: DomainEntityRef;
  /**
   * True if the Edge used by this trunk is in-service
   */
  enabled?: boolean;
  /**
   * The IP Network Family of the trunk
   * @readonly
   */
  family?: number;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * True if this trunk is in-service.  This comes from the trunk_enabled property of the referenced trunk base.
   * @readonly
   */
  inService?: boolean;
  /**
   * The trunk ipStatus
   * @readonly
   */
  ipStatus?: TrunkMetricsNetworkTypeIp;
  /**
   * The Logical Interface on the Edge to which the trunk is assigned.
   * @readonly
   */
  logicalInterface?: DomainEntityRef;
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
   * Returns Enabled when the trunk base supports the availability interval and it has a value greater than 0.
   * Allowed values: ENABLED, DISABLED, NOT_SUPPORTED
   * @readonly
   */
  optionsEnabledStatus?: "ENABLED" | "DISABLED" | "NOT_SUPPORTED";
  /**
   * The trunk optionsStatus
   * @readonly
   */
  optionsStatus?: TrunkMetricsOptions[];
  /**
   * The list of proxy addresses (ports if provided) for the trunk
   * @readonly
   */
  proxyAddressList?: string[];
  /**
   * Returns Enabled when the trunk base supports the registration interval and it has a value greater than 0.
   * Allowed values: ENABLED, DISABLED, NOT_SUPPORTED
   * @readonly
   */
  registersEnabledStatus?: "ENABLED" | "DISABLED" | "NOT_SUPPORTED";
  /**
   * The trunk registersStatus
   * @readonly
   */
  registersStatus?: TrunkMetricsRegisters[];
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Indicates if the resource is active, inactive, or deleted.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * The trunk base configuration used on this trunk.
   */
  trunkBase?: DomainEntityRef;
  /**
   * The metabase used to create this trunk.
   */
  trunkMetabase?: DomainEntityRef;
  /**
   * The type of this trunk.
   * Allowed values: EXTERNAL, PHONE, EDGE
   */
  trunkType?: "EXTERNAL" | "PHONE" | "EDGE";
  /**
   * The current version of the resource.
   */
  version?: number;
}

export interface TrunkBase {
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
   * The division to which this entity belongs.
   */
  division?: Division;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Allows a customer to set the site to which inbound calls will be routed
   */
  inboundSite?: DomainEntityRef;
  /**
   * Is this trunk being managed remotely. This property is synchronized with the managed property of the Edge Group to which it is assigned.
   */
  managed?: boolean;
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
  properties?: Record<string, Record<string, unknown>>;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Used to determine the media regions for inbound and outbound calls through a trunk. Also determines the dial plan to use for calls that came in on a trunk and have to be sent out on it as well.
   */
  site?: DomainEntityRef;
  /**
   * Indicates if the resource is active, inactive, or deleted.
   * Allowed values: active, inactive, deleted
   * @readonly
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * The meta-base this trunk is based on.
   */
  trunkMetabase: DomainEntityRef;
  /**
   * The type of this trunk base.
   * Allowed values: EXTERNAL, PHONE, EDGE
   */
  trunkType: "EXTERNAL" | "PHONE" | "EDGE";
  /**
   * The current version of the resource.
   */
  version?: number;
}

export interface TrunkBaseAssignment {
  /**
   * The address family to use with the trunk base settings. 2=IPv4, 23=IPv6
   */
  family?: number;
  /**
   * A trunk base settings reference.
   */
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
  /**
   * The total organization-wide number of entities.
   */
  totalNumberOfEntities?: number;
}

export interface TrunkBaseMetrics {
  /**
   * The timestamp of the data publication. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventTime?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The number of inbound calls
   */
  inboundCallCount?: number;
  name?: string;
  /**
   * The number of outbound calls
   */
  outboundCallCount?: number;
  /**
   * The number of QoS mismatch events
   */
  qosMismatchCount?: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * TrunkBase resource identifier
   */
  trunkBase: AddressableEntityRef;
  /**
   * The type of the TrunkBase
   * Allowed values: EXTERNAL, PHONE, EDGE
   */
  trunkType?: "EXTERNAL" | "PHONE" | "EDGE";
}

export interface TrunkBaseMetricsEntityListing {
  entities?: TrunkBaseMetrics[];
  selfUri?: string;
  total?: number;
}

export interface TrunkBasesSearchResponse {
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
  results: TrunkBase[];
  /**
   * The total number of results found
   */
  total: number;
  /**
   * Resource types the search was performed against
   */
  types: string[];
}

export interface TrunkConnectedStatus {
  connected?: boolean;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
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
  /**
   * The total organization-wide number of entities.
   */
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
  results: Trunk[];
  /**
   * The total number of results found
   */
  total: number;
  /**
   * Resource types the search was performed against
   */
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
  /**
   * The total organization-wide number of entities.
   */
  totalNumberOfEntities?: number;
}

export interface TrunkMetrics {
  calls?: TrunkMetricsCalls;
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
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
  /**
   * Assigned IP Address for the interface
   */
  address?: string;
  /**
   * Information about the error.
   */
  errorInfo?: TrunkErrorInfo;
}

export interface TrunkMetricsOptions {
  errorInfo?: TrunkErrorInfo;
  optionState?: boolean;
  /**
   * ISO 8601 format UTC absolute date & time of the last change of the option state.
   */
  optionStateTime?: string;
  /**
   * Server proxy address that this options array element represents.
   */
  proxyAddress?: string;
}

export interface TrunkMetricsQoS {
  /**
   * Total number of QoS mismatches over the course of the last 24-hour period (sliding window).
   */
  mismatchCount: number;
}

export interface TrunkMetricsRegisters {
  errorInfo?: TrunkErrorInfo;
  /**
   * Server proxy address that this registers array element represents.
   */
  proxyAddress?: string;
  /**
   * True if last REGISTER message had positive response; false if error response or no response.
   */
  registerState?: boolean;
  /**
   * ISO 8601 format UTC absolute date & time of the last change of the register state.
   */
  registerStateTime?: string;
}

export interface TrunkRecordingEnabledCount {
  /**
   * The amount of trunks that do not have recording enabled
   */
  disabledCount?: number;
  /**
   * The amount of trunks that have recording enabled
   */
  enabledCount?: number;
}

export interface UserAgentInfo {
  /**
   * The firmware version of the phone.
   */
  firmwareVersion?: string;
  /**
   * The manufacturer of the phone.
   */
  manufacturer?: string;
  /**
   * The model of the phone.
   */
  model?: string;
}

export interface ValidateAddressRequest {
  /**
   * Address schema
   */
  address?: StreetAddress;
}

export interface ValidateAddressResponse {
  /**
   * Subscriber schema
   */
  response?: SubscriberResponse;
  /**
   * Was the passed in address valid
   */
  valid: boolean;
}

export interface VmPairingInfo {
  "auth-token"?: string;
  "edge-id"?: string;
  /**
   * This is to be used to complete the setup process of a locally deployed virtual edge device.
   */
  "meta-data"?: MetaData;
  "org-id"?: string;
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

/** Options for {@link deleteTelephonyProvidersEdge}. */
export interface deleteTelephonyProvidersEdgeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteTelephonyProvidersEdge calls the DELETE /api/v2/telephony/providers/edges/{edgeId} endpoint. Delete a edge.
 */
export declare function deleteTelephonyProvidersEdge(
  client: GenesysPKCEClient,
  edgeId: string,
  options?: deleteTelephonyProvidersEdgeOptions
): Promise<void>;

/** Options for {@link deleteTelephonyProvidersEdgeLogicalinterface}. */
export interface deleteTelephonyProvidersEdgeLogicalinterfaceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteTelephonyProvidersEdgeLogicalinterface calls the DELETE /api/v2/telephony/providers/edges/{edgeId}/logicalinterfaces/{interfaceId} endpoint. Delete an edge logical interface
 */
export declare function deleteTelephonyProvidersEdgeLogicalinterface(
  client: GenesysPKCEClient,
  edgeId: string,
  interfaceId: string,
  options?: deleteTelephonyProvidersEdgeLogicalinterfaceOptions
): Promise<void>;

/** Options for {@link deleteTelephonyProvidersEdgeSoftwareupdate}. */
export interface deleteTelephonyProvidersEdgeSoftwareupdateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteTelephonyProvidersEdgeSoftwareupdate calls the DELETE /api/v2/telephony/providers/edges/{edgeId}/softwareupdate endpoint. Cancels any in-progress update for this edge.
 */
export declare function deleteTelephonyProvidersEdgeSoftwareupdate(
  client: GenesysPKCEClient,
  edgeId: string,
  options?: deleteTelephonyProvidersEdgeSoftwareupdateOptions
): Promise<void>;

/** Options for {@link deleteTelephonyProvidersEdgesAlertablepresences}. */
export interface deleteTelephonyProvidersEdgesAlertablepresencesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteTelephonyProvidersEdgesAlertablepresences calls the DELETE /api/v2/telephony/providers/edges/alertablepresences endpoint. Deletes alertable presences overrides.
 */
export declare function deleteTelephonyProvidersEdgesAlertablepresences(
  client: GenesysPKCEClient,
  options?: deleteTelephonyProvidersEdgesAlertablepresencesOptions
): Promise<void>;

/** Options for {@link deleteTelephonyProvidersEdgesCertificateauthority}. */
export interface deleteTelephonyProvidersEdgesCertificateauthorityOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteTelephonyProvidersEdgesCertificateauthority calls the DELETE /api/v2/telephony/providers/edges/certificateauthorities/{certificateId} endpoint. Delete a certificate authority.
 */
export declare function deleteTelephonyProvidersEdgesCertificateauthority(
  client: GenesysPKCEClient,
  certificateId: string,
  options?: deleteTelephonyProvidersEdgesCertificateauthorityOptions
): Promise<void>;

/** Options for {@link deleteTelephonyProvidersEdgesDidpool}. */
export interface deleteTelephonyProvidersEdgesDidpoolOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteTelephonyProvidersEdgesDidpool calls the DELETE /api/v2/telephony/providers/edges/didpools/{didPoolId} endpoint. Delete a DID Pool by ID.
 */
export declare function deleteTelephonyProvidersEdgesDidpool(
  client: GenesysPKCEClient,
  didPoolId: string,
  options?: deleteTelephonyProvidersEdgesDidpoolOptions
): Promise<void>;

/** Options for {@link deleteTelephonyProvidersEdgesEdgegroup}. */
export interface deleteTelephonyProvidersEdgesEdgegroupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteTelephonyProvidersEdgesEdgegroup calls the DELETE /api/v2/telephony/providers/edges/edgegroups/{edgeGroupId} endpoint. Delete an edge group.
 */
export declare function deleteTelephonyProvidersEdgesEdgegroup(
  client: GenesysPKCEClient,
  edgeGroupId: string,
  options?: deleteTelephonyProvidersEdgesEdgegroupOptions
): Promise<void>;

/** Options for {@link deleteTelephonyProvidersEdgesExtensionpool}. */
export interface deleteTelephonyProvidersEdgesExtensionpoolOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteTelephonyProvidersEdgesExtensionpool calls the DELETE /api/v2/telephony/providers/edges/extensionpools/{extensionPoolId} endpoint. Delete an extension pool by ID
 */
export declare function deleteTelephonyProvidersEdgesExtensionpool(
  client: GenesysPKCEClient,
  extensionPoolId: string,
  options?: deleteTelephonyProvidersEdgesExtensionpoolOptions
): Promise<void>;

/** Options for {@link deleteTelephonyProvidersEdgesPhone}. */
export interface deleteTelephonyProvidersEdgesPhoneOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteTelephonyProvidersEdgesPhone calls the DELETE /api/v2/telephony/providers/edges/phones/{phoneId} endpoint. Delete a Phone by ID
 */
export declare function deleteTelephonyProvidersEdgesPhone(
  client: GenesysPKCEClient,
  phoneId: string,
  options?: deleteTelephonyProvidersEdgesPhoneOptions
): Promise<void>;

/** Options for {@link deleteTelephonyProvidersEdgesPhonebasesetting}. */
export interface deleteTelephonyProvidersEdgesPhonebasesettingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteTelephonyProvidersEdgesPhonebasesetting calls the DELETE /api/v2/telephony/providers/edges/phonebasesettings/{phoneBaseId} endpoint. Delete a Phone Base Settings by ID
 */
export declare function deleteTelephonyProvidersEdgesPhonebasesetting(
  client: GenesysPKCEClient,
  phoneBaseId: string,
  options?: deleteTelephonyProvidersEdgesPhonebasesettingOptions
): Promise<void>;

/** Options for {@link deleteTelephonyProvidersEdgesSite}. */
export interface deleteTelephonyProvidersEdgesSiteOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteTelephonyProvidersEdgesSite calls the DELETE /api/v2/telephony/providers/edges/sites/{siteId} endpoint. Delete a Site by ID
 */
export declare function deleteTelephonyProvidersEdgesSite(
  client: GenesysPKCEClient,
  siteId: string,
  options?: deleteTelephonyProvidersEdgesSiteOptions
): Promise<void>;

/** Options for {@link deleteTelephonyProvidersEdgesSiteOutboundroute}. */
export interface deleteTelephonyProvidersEdgesSiteOutboundrouteOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteTelephonyProvidersEdgesSiteOutboundroute calls the DELETE /api/v2/telephony/providers/edges/sites/{siteId}/outboundroutes/{outboundRouteId} endpoint. Delete Outbound Route
 */
export declare function deleteTelephonyProvidersEdgesSiteOutboundroute(
  client: GenesysPKCEClient,
  siteId: string,
  outboundRouteId: string,
  options?: deleteTelephonyProvidersEdgesSiteOutboundrouteOptions
): Promise<void>;

/** Options for {@link deleteTelephonyProvidersEdgesTrunkbasesetting}. */
export interface deleteTelephonyProvidersEdgesTrunkbasesettingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteTelephonyProvidersEdgesTrunkbasesetting calls the DELETE /api/v2/telephony/providers/edges/trunkbasesettings/{trunkBaseSettingsId} endpoint. Delete a Trunk Base Settings object by ID
 */
export declare function deleteTelephonyProvidersEdgesTrunkbasesetting(
  client: GenesysPKCEClient,
  trunkBaseSettingsId: string,
  options?: deleteTelephonyProvidersEdgesTrunkbasesettingOptions
): Promise<void>;

/** Options for {@link getTelephonyProvidersEdge}. */
export interface getTelephonyProvidersEdgeOptions {
  /**
   * Fields to expand in the response, comma-separated
   * Allowed values: site
   */
  expand?: ("site")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdge calls the GET /api/v2/telephony/providers/edges/{edgeId} endpoint. Get edge.
 */
export declare function getTelephonyProvidersEdge(
  client: GenesysPKCEClient,
  edgeId: string,
  options?: getTelephonyProvidersEdgeOptions
): Promise<Edge>;

/** Options for {@link getTelephonyProvidersEdgeDiagnosticNslookup}. */
export interface getTelephonyProvidersEdgeDiagnosticNslookupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgeDiagnosticNslookup calls the GET /api/v2/telephony/providers/edges/{edgeId}/diagnostic/nslookup endpoint. Get networking-related information from an Edge for a target IP or host.
 */
export declare function getTelephonyProvidersEdgeDiagnosticNslookup(
  client: GenesysPKCEClient,
  edgeId: string,
  options?: getTelephonyProvidersEdgeDiagnosticNslookupOptions
): Promise<EdgeNetworkDiagnosticResponse>;

/** Options for {@link getTelephonyProvidersEdgeDiagnosticPing}. */
export interface getTelephonyProvidersEdgeDiagnosticPingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgeDiagnosticPing calls the GET /api/v2/telephony/providers/edges/{edgeId}/diagnostic/ping endpoint. Get networking-related information from an Edge for a target IP or host.
 */
export declare function getTelephonyProvidersEdgeDiagnosticPing(
  client: GenesysPKCEClient,
  edgeId: string,
  options?: getTelephonyProvidersEdgeDiagnosticPingOptions
): Promise<EdgeNetworkDiagnosticResponse>;

/** Options for {@link getTelephonyProvidersEdgeDiagnosticRoute}. */
export interface getTelephonyProvidersEdgeDiagnosticRouteOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgeDiagnosticRoute calls the GET /api/v2/telephony/providers/edges/{edgeId}/diagnostic/route endpoint. Get networking-related information from an Edge for a target IP or host.
 */
export declare function getTelephonyProvidersEdgeDiagnosticRoute(
  client: GenesysPKCEClient,
  edgeId: string,
  options?: getTelephonyProvidersEdgeDiagnosticRouteOptions
): Promise<EdgeNetworkDiagnosticResponse>;

/** Options for {@link getTelephonyProvidersEdgeDiagnosticTracepath}. */
export interface getTelephonyProvidersEdgeDiagnosticTracepathOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgeDiagnosticTracepath calls the GET /api/v2/telephony/providers/edges/{edgeId}/diagnostic/tracepath endpoint. Get networking-related information from an Edge for a target IP or host.
 */
export declare function getTelephonyProvidersEdgeDiagnosticTracepath(
  client: GenesysPKCEClient,
  edgeId: string,
  options?: getTelephonyProvidersEdgeDiagnosticTracepathOptions
): Promise<EdgeNetworkDiagnosticResponse>;

/** Options for {@link getTelephonyProvidersEdgeLogicalinterface}. */
export interface getTelephonyProvidersEdgeLogicalinterfaceOptions {
  /**
   * Field to expand in the response
   * Allowed values: externalTrunkBaseAssignments, phoneTrunkBaseAssignments
   */
  expand?: ("externalTrunkBaseAssignments" | "phoneTrunkBaseAssignments")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgeLogicalinterface calls the GET /api/v2/telephony/providers/edges/{edgeId}/logicalinterfaces/{interfaceId} endpoint. Get an edge logical interface
 */
export declare function getTelephonyProvidersEdgeLogicalinterface(
  client: GenesysPKCEClient,
  edgeId: string,
  interfaceId: string,
  options?: getTelephonyProvidersEdgeLogicalinterfaceOptions
): Promise<DomainLogicalInterface>;

/** Options for {@link getTelephonyProvidersEdgeLogicalinterfaces}. */
export interface getTelephonyProvidersEdgeLogicalinterfacesOptions {
  /**
   * Field to expand in the response
   * Allowed values: externalTrunkBaseAssignments, phoneTrunkBaseAssignments
   */
  expand?: ("externalTrunkBaseAssignments" | "phoneTrunkBaseAssignments")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgeLogicalinterfaces calls the GET /api/v2/telephony/providers/edges/{edgeId}/logicalinterfaces endpoint. Get edge logical interfaces.
 * 
 * Retrieve a list of all configured logical interfaces from a specific edge.
 */
export declare function getTelephonyProvidersEdgeLogicalinterfaces(
  client: GenesysPKCEClient,
  edgeId: string,
  options?: getTelephonyProvidersEdgeLogicalinterfacesOptions
): Promise<LogicalInterfaceEntityListing>;

/** Options for {@link getTelephonyProvidersEdgeLogsJob}. */
export interface getTelephonyProvidersEdgeLogsJobOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgeLogsJob calls the GET /api/v2/telephony/providers/edges/{edgeId}/logs/jobs/{jobId} endpoint. Get an Edge logs job.
 */
export declare function getTelephonyProvidersEdgeLogsJob(
  client: GenesysPKCEClient,
  edgeId: string,
  jobId: string,
  options?: getTelephonyProvidersEdgeLogsJobOptions
): Promise<EdgeLogsJob>;

/** Options for {@link getTelephonyProvidersEdgeMetrics}. */
export interface getTelephonyProvidersEdgeMetricsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgeMetrics calls the GET /api/v2/telephony/providers/edges/{edgeId}/metrics endpoint. Get the edge metrics.
 */
export declare function getTelephonyProvidersEdgeMetrics(
  client: GenesysPKCEClient,
  edgeId: string,
  options?: getTelephonyProvidersEdgeMetricsOptions
): Promise<EdgeMetrics>;

/** Options for {@link getTelephonyProvidersEdgePhysicalinterface}. */
export interface getTelephonyProvidersEdgePhysicalinterfaceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgePhysicalinterface calls the GET /api/v2/telephony/providers/edges/{edgeId}/physicalinterfaces/{interfaceId} endpoint. Get edge physical interface.
 * 
 * Retrieve a physical interface from a specific edge.
 */
export declare function getTelephonyProvidersEdgePhysicalinterface(
  client: GenesysPKCEClient,
  edgeId: string,
  interfaceId: string,
  options?: getTelephonyProvidersEdgePhysicalinterfaceOptions
): Promise<DomainPhysicalInterface>;

/** Options for {@link getTelephonyProvidersEdgePhysicalinterfaces}. */
export interface getTelephonyProvidersEdgePhysicalinterfacesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgePhysicalinterfaces calls the GET /api/v2/telephony/providers/edges/{edgeId}/physicalinterfaces endpoint. Retrieve a list of all configured physical interfaces from a specific edge.
 */
export declare function getTelephonyProvidersEdgePhysicalinterfaces(
  client: GenesysPKCEClient,
  edgeId: string,
  options?: getTelephonyProvidersEdgePhysicalinterfacesOptions
): Promise<PhysicalInterfaceEntityListing>;

/** Options for {@link getTelephonyProvidersEdgeSetuppackage}. */
export interface getTelephonyProvidersEdgeSetuppackageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgeSetuppackage calls the GET /api/v2/telephony/providers/edges/{edgeId}/setuppackage endpoint. Get the setup package for a locally deployed edge device. This is needed to complete the setup process for the virtual edge.
 */
export declare function getTelephonyProvidersEdgeSetuppackage(
  client: GenesysPKCEClient,
  edgeId: string,
  options?: getTelephonyProvidersEdgeSetuppackageOptions
): Promise<VmPairingInfo>;

/** Options for {@link getTelephonyProvidersEdgeSoftwareupdate}. */
export interface getTelephonyProvidersEdgeSoftwareupdateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgeSoftwareupdate calls the GET /api/v2/telephony/providers/edges/{edgeId}/softwareupdate endpoint. Gets software update status information about any edge.
 */
export declare function getTelephonyProvidersEdgeSoftwareupdate(
  client: GenesysPKCEClient,
  edgeId: string,
  options?: getTelephonyProvidersEdgeSoftwareupdateOptions
): Promise<DomainEdgeSoftwareUpdateDto>;

/** Options for {@link getTelephonyProvidersEdgeSoftwareversions}. */
export interface getTelephonyProvidersEdgeSoftwareversionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgeSoftwareversions calls the GET /api/v2/telephony/providers/edges/{edgeId}/softwareversions endpoint. Gets all the available software versions for this edge.
 */
export declare function getTelephonyProvidersEdgeSoftwareversions(
  client: GenesysPKCEClient,
  edgeId: string,
  options?: getTelephonyProvidersEdgeSoftwareversionsOptions
): Promise<DomainEdgeSoftwareVersionDtoEntityListing>;

/** Options for {@link getTelephonyProvidersEdgeTrunks}. */
export interface getTelephonyProvidersEdgeTrunksOptions {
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
   * Value by which to sort
   * Default: name
   */
  sortBy?: string;
  /**
   * Sort order
   * Default: ASC
   */
  sortOrder?: string;
  /**
   * Filter by Trunk Base Ids
   */
  trunkBaseId?: string;
  /**
   * Filter by a Trunk type
   * Allowed values: EXTERNAL, PHONE, EDGE
   */
  trunkType?: "EXTERNAL" | "PHONE" | "EDGE";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgeTrunks calls the GET /api/v2/telephony/providers/edges/{edgeId}/trunks endpoint. Get the list of available trunks for the given Edge.
 * 
 * Trunks are created by assigning trunk base settings to an Edge or Edge Group.
 */
export declare function getTelephonyProvidersEdgeTrunks(
  client: GenesysPKCEClient,
  edgeId: string,
  options?: getTelephonyProvidersEdgeTrunksOptions
): Promise<TrunkEntityListing>;

/**
 * getTelephonyProvidersEdgeTrunksAllPages calls the GET /api/v2/telephony/providers/edges/{edgeId}/trunks endpoint for every page and returns all entities. Get the list of available trunks for the given Edge.
 * 
 * Trunks are created by assigning trunk base settings to an Edge or Edge Group.
 */
export declare function getTelephonyProvidersEdgeTrunksAllPages(
  client: GenesysPKCEClient,
  edgeId: string,
  options?: getTelephonyProvidersEdgeTrunksOptions
): Promise<Trunk[]>;

/** Options for {@link getTelephonyProvidersEdges}. */
export interface getTelephonyProvidersEdgesOptions {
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
   * Name
   */
  name?: string;
  /**
   * Filter by site.id
   */
  siteId?: string;
  /**
   * Filter by edgeGroup.id
   */
  edgeGroupId?: string;
  /**
   * Sort by
   * Default: name
   */
  sortBy?: string;
  /**
   * Filter by managed
   */
  managed?: boolean;
  /**
   * True to show the cloud media devices in the result.
   * Default: true
   */
  showCloudMedia?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdges calls the GET /api/v2/telephony/providers/edges endpoint. Get the list of edges.
 */
export declare function getTelephonyProvidersEdges(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesOptions
): Promise<EdgeEntityListing>;

/**
 * getTelephonyProvidersEdgesAllPages calls the GET /api/v2/telephony/providers/edges endpoint for every page and returns all entities. Get the list of edges.
 */
export declare function getTelephonyProvidersEdgesAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesOptions
): Promise<Edge[]>;

/** Options for {@link getTelephonyProvidersEdgesAlertablepresences}. */
export interface getTelephonyProvidersEdgesAlertablepresencesOptions {
  /**
   * Allowed values: defaults, overrides
   */
  type?: "defaults" | "overrides";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesAlertablepresences calls the GET /api/v2/telephony/providers/edges/alertablepresences endpoint. Get the list alertable presences. The 'type' query parameter can be used to If there are any overrides, this is the list of overrides; if there are no overrides, it is the default list.
 */
export declare function getTelephonyProvidersEdgesAlertablepresences(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesAlertablepresencesOptions
): Promise<AlertablePresences>;

/** Options for {@link getTelephonyProvidersEdgesCertificateauthorities}. */
export interface getTelephonyProvidersEdgesCertificateauthoritiesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesCertificateauthorities calls the GET /api/v2/telephony/providers/edges/certificateauthorities endpoint. Get the list of certificate authorities.
 */
export declare function getTelephonyProvidersEdgesCertificateauthorities(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesCertificateauthoritiesOptions
): Promise<CertificateAuthorityEntityListing>;

/** Options for {@link getTelephonyProvidersEdgesCertificateauthority}. */
export interface getTelephonyProvidersEdgesCertificateauthorityOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesCertificateauthority calls the GET /api/v2/telephony/providers/edges/certificateauthorities/{certificateId} endpoint. Get a certificate authority.
 */
export declare function getTelephonyProvidersEdgesCertificateauthority(
  client: GenesysPKCEClient,
  certificateId: string,
  options?: getTelephonyProvidersEdgesCertificateauthorityOptions
): Promise<DomainCertificateAuthority>;

/** Options for {@link getTelephonyProvidersEdgesDid}. */
export interface getTelephonyProvidersEdgesDidOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesDid calls the GET /api/v2/telephony/providers/edges/dids/{didId} endpoint. Get a DID by ID.
 */
export declare function getTelephonyProvidersEdgesDid(
  client: GenesysPKCEClient,
  didId: string,
  options?: getTelephonyProvidersEdgesDidOptions
): Promise<DID>;

/** Options for {@link getTelephonyProvidersEdgesDidpool}. */
export interface getTelephonyProvidersEdgesDidpoolOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesDidpool calls the GET /api/v2/telephony/providers/edges/didpools/{didPoolId} endpoint. Get a DID Pool by ID.
 */
export declare function getTelephonyProvidersEdgesDidpool(
  client: GenesysPKCEClient,
  didPoolId: string,
  options?: getTelephonyProvidersEdgesDidpoolOptions
): Promise<DIDPool>;

/** Options for {@link getTelephonyProvidersEdgesDidpools}. */
export interface getTelephonyProvidersEdgesDidpoolsOptions {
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
   * Default: number
   */
  sortBy?: string;
  /**
   * Filter by a specific list of ID's
   */
  id?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesDidpools calls the GET /api/v2/telephony/providers/edges/didpools endpoint. Get a listing of DID Pools
 */
export declare function getTelephonyProvidersEdgesDidpools(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesDidpoolsOptions
): Promise<DIDPoolEntityListing>;

/**
 * getTelephonyProvidersEdgesDidpoolsAllPages calls the GET /api/v2/telephony/providers/edges/didpools endpoint for every page and returns all entities. Get a listing of DID Pools
 */
export declare function getTelephonyProvidersEdgesDidpoolsAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesDidpoolsOptions
): Promise<DIDPool[]>;

/** Options for {@link getTelephonyProvidersEdgesDidpoolsDids}. */
export interface getTelephonyProvidersEdgesDidpoolsDidsOptions {
  /**
   * Filter by a specific list of DID Pools.  If this is not provided, numbers from all DID Pools will be returned.
   */
  id?: string[];
  /**
   * A number to filter the results by.
   */
  numberMatch?: string;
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
   * Sort order
   * Default: ascending
   */
  sortOrder?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesDidpoolsDids calls the GET /api/v2/telephony/providers/edges/didpools/dids endpoint. Get a listing of unassigned and/or assigned numbers in a set of DID Pools.
 */
export declare function getTelephonyProvidersEdgesDidpoolsDids(
  client: GenesysPKCEClient,
  type: "ASSIGNED_AND_UNASSIGNED" | "UNASSIGNED",
  options?: getTelephonyProvidersEdgesDidpoolsDidsOptions
): Promise<DIDNumberEntityListing>;

/**
 * getTelephonyProvidersEdgesDidpoolsDidsAllPages calls the GET /api/v2/telephony/providers/edges/didpools/dids endpoint for every page and returns all entities. Get a listing of unassigned and/or assigned numbers in a set of DID Pools.
 */
export declare function getTelephonyProvidersEdgesDidpoolsDidsAllPages(
  client: GenesysPKCEClient,
  type: "ASSIGNED_AND_UNASSIGNED" | "UNASSIGNED",
  options?: getTelephonyProvidersEdgesDidpoolsDidsOptions
): Promise<DIDNumber[]>;

/** Options for {@link getTelephonyProvidersEdgesDids}. */
export interface getTelephonyProvidersEdgesDidsOptions {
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
   * Default: number
   */
  sortBy?: string;
  /**
   * Sort order
   * Default: ASC
   */
  sortOrder?: string;
  /**
   * Filter by phoneNumber
   */
  phoneNumber?: string;
  /**
   * Filter by the owner of a phone number
   */
  ownerId?: string;
  /**
   * Filter by the DID Pool assignment
   */
  didPoolId?: string;
  /**
   * Filter by a specific list of ID's
   */
  id?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesDids calls the GET /api/v2/telephony/providers/edges/dids endpoint. Get a listing of DIDs
 */
export declare function getTelephonyProvidersEdgesDids(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesDidsOptions
): Promise<DIDEntityListing>;

/**
 * getTelephonyProvidersEdgesDidsAllPages calls the GET /api/v2/telephony/providers/edges/dids endpoint for every page and returns all entities. Get a listing of DIDs
 */
export declare function getTelephonyProvidersEdgesDidsAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesDidsOptions
): Promise<DID[]>;

/** Options for {@link getTelephonyProvidersEdgesEdgegroup}. */
export interface getTelephonyProvidersEdgesEdgegroupOptions {
  /**
   * Fields to expand in the response
   * Allowed values: phoneTrunkBases, edgeTrunkBaseAssignment
   */
  expand?: ("phoneTrunkBases" | "edgeTrunkBaseAssignment")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesEdgegroup calls the GET /api/v2/telephony/providers/edges/edgegroups/{edgeGroupId} endpoint. Get edge group.
 */
export declare function getTelephonyProvidersEdgesEdgegroup(
  client: GenesysPKCEClient,
  edgeGroupId: string,
  options?: getTelephonyProvidersEdgesEdgegroupOptions
): Promise<EdgeGroup>;

/** Options for {@link getTelephonyProvidersEdgesEdgegroupEdgetrunkbase}. */
export interface getTelephonyProvidersEdgesEdgegroupEdgetrunkbaseOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesEdgegroupEdgetrunkbase calls the GET /api/v2/telephony/providers/edges/edgegroups/{edgegroupId}/edgetrunkbases/{edgetrunkbaseId} endpoint. Gets the edge trunk base associated with the edge group
 */
export declare function getTelephonyProvidersEdgesEdgegroupEdgetrunkbase(
  client: GenesysPKCEClient,
  edgegroupId: string,
  edgetrunkbaseId: string,
  options?: getTelephonyProvidersEdgesEdgegroupEdgetrunkbaseOptions
): Promise<EdgeTrunkBase>;

/** Options for {@link getTelephonyProvidersEdgesEdgegroups}. */
export interface getTelephonyProvidersEdgesEdgegroupsOptions {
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
   * Name
   */
  name?: string;
  /**
   * Sort by
   * Default: name
   */
  sortBy?: string;
  /**
   * Filter by managed
   */
  managed?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesEdgegroups calls the GET /api/v2/telephony/providers/edges/edgegroups endpoint. Get the list of edge groups.
 */
export declare function getTelephonyProvidersEdgesEdgegroups(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesEdgegroupsOptions
): Promise<EdgeGroupEntityListing>;

/**
 * getTelephonyProvidersEdgesEdgegroupsAllPages calls the GET /api/v2/telephony/providers/edges/edgegroups endpoint for every page and returns all entities. Get the list of edge groups.
 */
export declare function getTelephonyProvidersEdgesEdgegroupsAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesEdgegroupsOptions
): Promise<EdgeGroup[]>;

/** Options for {@link getTelephonyProvidersEdgesEdgeversionreport}. */
export interface getTelephonyProvidersEdgesEdgeversionreportOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesEdgeversionreport calls the GET /api/v2/telephony/providers/edges/edgeversionreport endpoint. Get the edge version report.
 * 
 * The report will not have consistent data about the edge version(s) until all edges have been reset.
 */
export declare function getTelephonyProvidersEdgesEdgeversionreport(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesEdgeversionreportOptions
): Promise<EdgeVersionReport>;

/** Options for {@link getTelephonyProvidersEdgesExpired}. */
export interface getTelephonyProvidersEdgesExpiredOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesExpired calls the GET /api/v2/telephony/providers/edges/expired endpoint. List of edges more than 4 edge versions behind the latest software.
 */
export declare function getTelephonyProvidersEdgesExpired(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesExpiredOptions
): Promise<ExpiredEdgeListing>;

/** Options for {@link getTelephonyProvidersEdgesExtension}. */
export interface getTelephonyProvidersEdgesExtensionOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesExtension calls the GET /api/v2/telephony/providers/edges/extensions/{extensionId} endpoint. Get an extension by ID.
 */
export declare function getTelephonyProvidersEdgesExtension(
  client: GenesysPKCEClient,
  extensionId: string,
  options?: getTelephonyProvidersEdgesExtensionOptions
): Promise<Extension>;

/** Options for {@link getTelephonyProvidersEdgesExtensionpool}. */
export interface getTelephonyProvidersEdgesExtensionpoolOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesExtensionpool calls the GET /api/v2/telephony/providers/edges/extensionpools/{extensionPoolId} endpoint. Get an extension pool by ID
 */
export declare function getTelephonyProvidersEdgesExtensionpool(
  client: GenesysPKCEClient,
  extensionPoolId: string,
  options?: getTelephonyProvidersEdgesExtensionpoolOptions
): Promise<ExtensionPool>;

/** Options for {@link getTelephonyProvidersEdgesExtensionpools}. */
export interface getTelephonyProvidersEdgesExtensionpoolsOptions {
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
   */
  sortBy?: string;
  /**
   * Deprecated, filtering by number not supported
   */
  number?: string;
  /**
   * List of divisionIds on which to filter.
   */
  divisionId?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesExtensionpools calls the GET /api/v2/telephony/providers/edges/extensionpools endpoint. Get a listing of extension pools
 */
export declare function getTelephonyProvidersEdgesExtensionpools(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesExtensionpoolsOptions
): Promise<ExtensionPoolEntityListing>;

/**
 * getTelephonyProvidersEdgesExtensionpoolsAllPages calls the GET /api/v2/telephony/providers/edges/extensionpools endpoint for every page and returns all entities. Get a listing of extension pools
 */
export declare function getTelephonyProvidersEdgesExtensionpoolsAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesExtensionpoolsOptions
): Promise<ExtensionPool[]>;

/** Options for {@link getTelephonyProvidersEdgesExtensionpoolsDivisionviews}. */
export interface getTelephonyProvidersEdgesExtensionpoolsDivisionviewsOptions {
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
   * Sort by
   * Default: name
   */
  sortBy?: string;
  /**
   * Sort order
   * Default: ASC
   */
  sortOrder?: string;
  /**
   * ID of the Extension Pools to filter by.
   */
  id?: string[];
  /**
   * Name of the Extension Pools to filter by.
   */
  name?: string;
  /**
   * List of divisionIds on which to filter.
   */
  divisionId?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesExtensionpoolsDivisionviews calls the GET /api/v2/telephony/providers/edges/extensionpools/divisionviews endpoint. Get a pageable list of basic extension pool objects filterable by query parameters.
 * 
 * This returns extension pools consisting of name and division. If one or more IDs are specified, the search will fetch extension pools that match the given ID(s) and not use any additional supplied query parameters in the search.
 */
export declare function getTelephonyProvidersEdgesExtensionpoolsDivisionviews(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesExtensionpoolsDivisionviewsOptions
): Promise<ExtensionPoolDivisionViewEntityListing>;

/**
 * getTelephonyProvidersEdgesExtensionpoolsDivisionviewsAllPages calls the GET /api/v2/telephony/providers/edges/extensionpools/divisionviews endpoint for every page and returns all entities. Get a pageable list of basic extension pool objects filterable by query parameters.
 * 
 * This returns extension pools consisting of name and division. If one or more IDs are specified, the search will fetch extension pools that match the given ID(s) and not use any additional supplied query parameters in the search.
 */
export declare function getTelephonyProvidersEdgesExtensionpoolsDivisionviewsAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesExtensionpoolsDivisionviewsOptions
): Promise<ExtensionPoolDivisionView[]>;

/** Options for {@link getTelephonyProvidersEdgesExtensions}. */
export interface getTelephonyProvidersEdgesExtensionsOptions {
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
   * Default: number
   */
  sortBy?: string;
  /**
   * Sort order
   * Default: ASC
   */
  sortOrder?: string;
  /**
   * Filter by number
   */
  number?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesExtensions calls the GET /api/v2/telephony/providers/edges/extensions endpoint. Get a listing of extensions
 */
export declare function getTelephonyProvidersEdgesExtensions(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesExtensionsOptions
): Promise<ExtensionEntityListing>;

/**
 * getTelephonyProvidersEdgesExtensionsAllPages calls the GET /api/v2/telephony/providers/edges/extensions endpoint for every page and returns all entities. Get a listing of extensions
 */
export declare function getTelephonyProvidersEdgesExtensionsAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesExtensionsOptions
): Promise<Extension[]>;

/** Options for {@link getTelephonyProvidersEdgesLine}. */
export interface getTelephonyProvidersEdgesLineOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesLine calls the GET /api/v2/telephony/providers/edges/lines/{lineId} endpoint. Get a Line by ID
 */
export declare function getTelephonyProvidersEdgesLine(
  client: GenesysPKCEClient,
  lineId: string,
  options?: getTelephonyProvidersEdgesLineOptions
): Promise<Line>;

/** Options for {@link getTelephonyProvidersEdgesLinebasesetting}. */
export interface getTelephonyProvidersEdgesLinebasesettingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesLinebasesetting calls the GET /api/v2/telephony/providers/edges/linebasesettings/{lineBaseId} endpoint. Get a line base settings object by ID
 */
export declare function getTelephonyProvidersEdgesLinebasesetting(
  client: GenesysPKCEClient,
  lineBaseId: string,
  options?: getTelephonyProvidersEdgesLinebasesettingOptions
): Promise<LineBase>;

/** Options for {@link getTelephonyProvidersEdgesLinebasesettings}. */
export interface getTelephonyProvidersEdgesLinebasesettingsOptions {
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
   * Value by which to sort
   * Default: name
   */
  sortBy?: string;
  /**
   * Sort order
   * Default: ASC
   */
  sortOrder?: string;
  /**
   * Fields to expand in the response, comma-separated
   * Allowed values: properties
   */
  expand?: ("properties")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesLinebasesettings calls the GET /api/v2/telephony/providers/edges/linebasesettings endpoint. Get a listing of line base settings objects
 */
export declare function getTelephonyProvidersEdgesLinebasesettings(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesLinebasesettingsOptions
): Promise<LineBaseEntityListing>;

/**
 * getTelephonyProvidersEdgesLinebasesettingsAllPages calls the GET /api/v2/telephony/providers/edges/linebasesettings endpoint for every page and returns all entities. Get a listing of line base settings objects
 */
export declare function getTelephonyProvidersEdgesLinebasesettingsAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesLinebasesettingsOptions
): Promise<LineBase[]>;

/** Options for {@link getTelephonyProvidersEdgesLines}. */
export interface getTelephonyProvidersEdgesLinesOptions {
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
   * Name
   */
  name?: string;
  /**
   * Value by which to sort
   * Default: name
   */
  sortBy?: string;
  /**
   * Fields to expand in the response, comma-separated. The edgeGroup value is deprecated.
   * Allowed values: properties, site, edgeGroup, primaryEdge, secondaryEdge, edges, assignedUser
   */
  expand?: ("properties" | "site" | "edgeGroup" | "primaryEdge" | "secondaryEdge" | "edges" | "assignedUser")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesLines calls the GET /api/v2/telephony/providers/edges/lines endpoint. Get a list of Lines
 */
export declare function getTelephonyProvidersEdgesLines(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesLinesOptions
): Promise<LineEntityListing>;

/**
 * getTelephonyProvidersEdgesLinesAllPages calls the GET /api/v2/telephony/providers/edges/lines endpoint for every page and returns all entities. Get a list of Lines
 */
export declare function getTelephonyProvidersEdgesLinesAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesLinesOptions
): Promise<Line[]>;

/** Options for {@link getTelephonyProvidersEdgesLinesTemplate}. */
export interface getTelephonyProvidersEdgesLinesTemplateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesLinesTemplate calls the GET /api/v2/telephony/providers/edges/lines/template endpoint. Get a Line instance template based on a Line Base Settings object. This object can then be modified and saved as a new Line instance
 */
export declare function getTelephonyProvidersEdgesLinesTemplate(
  client: GenesysPKCEClient,
  lineBaseSettingsId: string,
  options?: getTelephonyProvidersEdgesLinesTemplateOptions
): Promise<Line>;

/** Options for {@link getTelephonyProvidersEdgesLogicalinterfaces}. */
export interface getTelephonyProvidersEdgesLogicalinterfacesOptions {
  /**
   * Field to expand in the response
   * Allowed values: externalTrunkBaseAssignments, phoneTrunkBaseAssignments
   */
  expand?: ("externalTrunkBaseAssignments" | "phoneTrunkBaseAssignments")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesLogicalinterfaces calls the GET /api/v2/telephony/providers/edges/logicalinterfaces endpoint. Get edge logical interfaces.
 * 
 * Retrieve the configured logical interfaces for a list edges. Only 100 edges can be requested at a time.
 */
export declare function getTelephonyProvidersEdgesLogicalinterfaces(
  client: GenesysPKCEClient,
  edgeIds: string,
  options?: getTelephonyProvidersEdgesLogicalinterfacesOptions
): Promise<LogicalInterfaceEntityListing>;

/** Options for {@link getTelephonyProvidersEdgesMetrics}. */
export interface getTelephonyProvidersEdgesMetricsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesMetrics calls the GET /api/v2/telephony/providers/edges/metrics endpoint. Get the metrics for a list of edges.
 */
export declare function getTelephonyProvidersEdgesMetrics(
  client: GenesysPKCEClient,
  edgeIds: string,
  options?: getTelephonyProvidersEdgesMetricsOptions
): Promise<EdgeMetrics[]>;

/** Options for {@link getTelephonyProvidersEdgesOutboundroutes}. */
export interface getTelephonyProvidersEdgesOutboundroutesOptions {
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
   * Name
   */
  name?: string;
  /**
   * Filter by site.id
   */
  siteId?: string;
  /**
   * Filter by externalTrunkBases.ids
   */
  externalTrunkBasesIds?: string;
  /**
   * Sort by
   * Default: name
   */
  sortBy?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesOutboundroutes calls the GET /api/v2/telephony/providers/edges/outboundroutes endpoint. Get outbound routes
 */
export declare function getTelephonyProvidersEdgesOutboundroutes(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesOutboundroutesOptions
): Promise<OutboundRouteEntityListing>;

/**
 * getTelephonyProvidersEdgesOutboundroutesAllPages calls the GET /api/v2/telephony/providers/edges/outboundroutes endpoint for every page and returns all entities. Get outbound routes
 */
export declare function getTelephonyProvidersEdgesOutboundroutesAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesOutboundroutesOptions
): Promise<OutboundRoute[]>;

/** Options for {@link getTelephonyProvidersEdgesPhone}. */
export interface getTelephonyProvidersEdgesPhoneOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesPhone calls the GET /api/v2/telephony/providers/edges/phones/{phoneId} endpoint. Get a Phone by ID
 */
export declare function getTelephonyProvidersEdgesPhone(
  client: GenesysPKCEClient,
  phoneId: string,
  options?: getTelephonyProvidersEdgesPhoneOptions
): Promise<Phone>;

/** Options for {@link getTelephonyProvidersEdgesPhonebasesetting}. */
export interface getTelephonyProvidersEdgesPhonebasesettingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesPhonebasesetting calls the GET /api/v2/telephony/providers/edges/phonebasesettings/{phoneBaseId} endpoint. Get a Phone Base Settings object by ID
 */
export declare function getTelephonyProvidersEdgesPhonebasesetting(
  client: GenesysPKCEClient,
  phoneBaseId: string,
  options?: getTelephonyProvidersEdgesPhonebasesettingOptions
): Promise<PhoneBase>;

/** Options for {@link getTelephonyProvidersEdgesPhonebasesettings}. */
export interface getTelephonyProvidersEdgesPhonebasesettingsOptions {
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
   * Value by which to sort
   * Default: name
   */
  sortBy?: string;
  /**
   * Sort order
   * Default: ASC
   */
  sortOrder?: string;
  /**
   * Fields to expand in the response, comma-separated
   * Allowed values: properties, lines
   */
  expand?: ("properties" | "lines")[];
  /**
   * Name
   */
  name?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesPhonebasesettings calls the GET /api/v2/telephony/providers/edges/phonebasesettings endpoint. Get a list of Phone Base Settings objects
 */
export declare function getTelephonyProvidersEdgesPhonebasesettings(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesPhonebasesettingsOptions
): Promise<PhoneBaseEntityListing>;

/**
 * getTelephonyProvidersEdgesPhonebasesettingsAllPages calls the GET /api/v2/telephony/providers/edges/phonebasesettings endpoint for every page and returns all entities. Get a list of Phone Base Settings objects
 */
export declare function getTelephonyProvidersEdgesPhonebasesettingsAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesPhonebasesettingsOptions
): Promise<PhoneBase[]>;

/** Options for {@link getTelephonyProvidersEdgesPhonebasesettingsAvailablemetabases}. */
export interface getTelephonyProvidersEdgesPhonebasesettingsAvailablemetabasesOptions {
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
 * getTelephonyProvidersEdgesPhonebasesettingsAvailablemetabases calls the GET /api/v2/telephony/providers/edges/phonebasesettings/availablemetabases endpoint. Get a list of available makes and models to create a new Phone Base Settings
 */
export declare function getTelephonyProvidersEdgesPhonebasesettingsAvailablemetabases(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesPhonebasesettingsAvailablemetabasesOptions
): Promise<PhoneMetaBaseEntityListing>;

/**
 * getTelephonyProvidersEdgesPhonebasesettingsAvailablemetabasesAllPages calls the GET /api/v2/telephony/providers/edges/phonebasesettings/availablemetabases endpoint for every page and returns all entities. Get a list of available makes and models to create a new Phone Base Settings
 */
export declare function getTelephonyProvidersEdgesPhonebasesettingsAvailablemetabasesAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesPhonebasesettingsAvailablemetabasesOptions
): Promise<Metabase[]>;

/** Options for {@link getTelephonyProvidersEdgesPhonebasesettingsTemplate}. */
export interface getTelephonyProvidersEdgesPhonebasesettingsTemplateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesPhonebasesettingsTemplate calls the GET /api/v2/telephony/providers/edges/phonebasesettings/template endpoint. Get a Phone Base Settings instance template from a given make and model. This object can then be modified and saved as a new Phone Base Settings instance
 */
export declare function getTelephonyProvidersEdgesPhonebasesettingsTemplate(
  client: GenesysPKCEClient,
  phoneMetabaseId: string,
  options?: getTelephonyProvidersEdgesPhonebasesettingsTemplateOptions
): Promise<PhoneBase>;

/** Options for {@link getTelephonyProvidersEdgesPhones}. */
export interface getTelephonyProvidersEdgesPhonesOptions {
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
   * The field to sort by
   * Allowed values: id, name, status.operationalStatus, secondaryStatus.operationalStatus
   * Default: name
   */
  sortBy?: "id" | "name" | "status.operationalStatus" | "secondaryStatus.operationalStatus";
  /**
   * Sort order
   * Default: ASC
   */
  sortOrder?: string;
  /**
   * Filter by site.id
   */
  siteId?: string;
  /**
   * Filter by webRtcUser.id
   */
  webRtcUserId?: string;
  /**
   * Filter by phoneBaseSettings.id
   */
  phoneBaseSettingsId?: string;
  /**
   * Filter by lines.loggedInUser.id
   */
  linesLoggedInUserId?: string;
  /**
   * Filter by lines.defaultForUser.id
   */
  linesDefaultForUserId?: string;
  /**
   * Filter by phone_hardwareId
   */
  phoneHardwareId?: string;
  /**
   * Filter by lines.id
   */
  linesId?: string;
  /**
   * Filter by lines.name
   */
  linesName?: string;
  /**
   * Name of the Phone to filter by, comma-separated
   */
  name?: string;
  /**
   * The primary status to filter by
   */
  statusOperationalStatus?: string;
  /**
   * The secondary status to filter by
   */
  secondaryStatusOperationalStatus?: string;
  /**
   * Fields to expand in the response, comma-separated
   * Allowed values: properties, site, status, status.primaryEdgesStatus, status.secondaryEdgesStatus, phoneBaseSettings, lines
   */
  expand?: ("properties" | "site" | "status" | "status.primaryEdgesStatus" | "status.secondaryEdgesStatus" | "phoneBaseSettings" | "lines")[];
  /**
   * Fields and properties to get, comma-separated
   * Allowed values: webRtcUser, properties.*, lines.loggedInUser, lines.defaultForUser
   */
  fields?: ("webRtcUser" | "properties.*" | "lines.loggedInUser" | "lines.defaultForUser")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesPhones calls the GET /api/v2/telephony/providers/edges/phones endpoint. Get a list of Phone Instances. A maximum of 10,000 results is returned when filtering the results or sorting by a field other than the ID. Sorting by only the ID has no result limit. Each filter supports a wildcard, *, as a value to search for partial values.
 */
export declare function getTelephonyProvidersEdgesPhones(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesPhonesOptions
): Promise<PhoneEntityListing>;

/**
 * getTelephonyProvidersEdgesPhonesAllPages calls the GET /api/v2/telephony/providers/edges/phones endpoint for every page and returns all entities. Get a list of Phone Instances. A maximum of 10,000 results is returned when filtering the results or sorting by a field other than the ID. Sorting by only the ID has no result limit. Each filter supports a wildcard, *, as a value to search for partial values.
 */
export declare function getTelephonyProvidersEdgesPhonesAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesPhonesOptions
): Promise<Phone[]>;

/** Options for {@link getTelephonyProvidersEdgesPhonesTemplate}. */
export interface getTelephonyProvidersEdgesPhonesTemplateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesPhonesTemplate calls the GET /api/v2/telephony/providers/edges/phones/template endpoint. Get a Phone instance template based on a Phone Base Settings object. This object can then be modified and saved as a new Phone instance
 */
export declare function getTelephonyProvidersEdgesPhonesTemplate(
  client: GenesysPKCEClient,
  phoneBaseSettingsId: string,
  options?: getTelephonyProvidersEdgesPhonesTemplateOptions
): Promise<Phone>;

/** Options for {@link getTelephonyProvidersEdgesPhysicalinterfaces}. */
export interface getTelephonyProvidersEdgesPhysicalinterfacesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesPhysicalinterfaces calls the GET /api/v2/telephony/providers/edges/physicalinterfaces endpoint. Get physical interfaces for edges.
 * 
 * Retrieves a list of all configured physical interfaces for a list of edges. Only 100 edges can be requested at a time.
 */
export declare function getTelephonyProvidersEdgesPhysicalinterfaces(
  client: GenesysPKCEClient,
  edgeIds: string,
  options?: getTelephonyProvidersEdgesPhysicalinterfacesOptions
): Promise<PhysicalInterfaceEntityListing>;

/** Options for {@link getTelephonyProvidersEdgesSite}. */
export interface getTelephonyProvidersEdgesSiteOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesSite calls the GET /api/v2/telephony/providers/edges/sites/{siteId} endpoint. Get a Site by ID.
 */
export declare function getTelephonyProvidersEdgesSite(
  client: GenesysPKCEClient,
  siteId: string,
  options?: getTelephonyProvidersEdgesSiteOptions
): Promise<Site>;

/** Options for {@link getTelephonyProvidersEdgesSiteNumberplan}. */
export interface getTelephonyProvidersEdgesSiteNumberplanOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesSiteNumberplan calls the GET /api/v2/telephony/providers/edges/sites/{siteId}/numberplans/{numberPlanId} endpoint. Get a Number Plan by ID.
 */
export declare function getTelephonyProvidersEdgesSiteNumberplan(
  client: GenesysPKCEClient,
  siteId: string,
  numberPlanId: string,
  options?: getTelephonyProvidersEdgesSiteNumberplanOptions
): Promise<NumberPlan>;

/** Options for {@link getTelephonyProvidersEdgesSiteNumberplans}. */
export interface getTelephonyProvidersEdgesSiteNumberplansOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesSiteNumberplans calls the GET /api/v2/telephony/providers/edges/sites/{siteId}/numberplans endpoint. Get the list of Number Plans for this Site. Only fetches the first 200 records.
 */
export declare function getTelephonyProvidersEdgesSiteNumberplans(
  client: GenesysPKCEClient,
  siteId: string,
  options?: getTelephonyProvidersEdgesSiteNumberplansOptions
): Promise<NumberPlan[]>;

/** Options for {@link getTelephonyProvidersEdgesSiteNumberplansClassifications}. */
export interface getTelephonyProvidersEdgesSiteNumberplansClassificationsOptions {
  /**
   * Classification
   */
  classification?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesSiteNumberplansClassifications calls the GET /api/v2/telephony/providers/edges/sites/{siteId}/numberplans/classifications endpoint. Get a list of Classifications for this Site
 */
export declare function getTelephonyProvidersEdgesSiteNumberplansClassifications(
  client: GenesysPKCEClient,
  siteId: string,
  options?: getTelephonyProvidersEdgesSiteNumberplansClassificationsOptions
): Promise<string[]>;

/** Options for {@link getTelephonyProvidersEdgesSiteOutboundroute}. */
export interface getTelephonyProvidersEdgesSiteOutboundrouteOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesSiteOutboundroute calls the GET /api/v2/telephony/providers/edges/sites/{siteId}/outboundroutes/{outboundRouteId} endpoint. Get an outbound route
 */
export declare function getTelephonyProvidersEdgesSiteOutboundroute(
  client: GenesysPKCEClient,
  siteId: string,
  outboundRouteId: string,
  options?: getTelephonyProvidersEdgesSiteOutboundrouteOptions
): Promise<OutboundRouteBase>;

/** Options for {@link getTelephonyProvidersEdgesSiteOutboundroutes}. */
export interface getTelephonyProvidersEdgesSiteOutboundroutesOptions {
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
   * Name
   */
  name?: string;
  /**
   * externalTrunkBases.ids
   */
  externalTrunkBasesIds?: string;
  /**
   * Sort by
   * Default: name
   */
  sortBy?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesSiteOutboundroutes calls the GET /api/v2/telephony/providers/edges/sites/{siteId}/outboundroutes endpoint. Get outbound routes
 */
export declare function getTelephonyProvidersEdgesSiteOutboundroutes(
  client: GenesysPKCEClient,
  siteId: string,
  options?: getTelephonyProvidersEdgesSiteOutboundroutesOptions
): Promise<OutboundRouteBaseEntityListing>;

/**
 * getTelephonyProvidersEdgesSiteOutboundroutesAllPages calls the GET /api/v2/telephony/providers/edges/sites/{siteId}/outboundroutes endpoint for every page and returns all entities. Get outbound routes
 */
export declare function getTelephonyProvidersEdgesSiteOutboundroutesAllPages(
  client: GenesysPKCEClient,
  siteId: string,
  options?: getTelephonyProvidersEdgesSiteOutboundroutesOptions
): Promise<OutboundRouteBase[]>;

/** Options for {@link getTelephonyProvidersEdgesSiteSiteconnections}. */
export interface getTelephonyProvidersEdgesSiteSiteconnectionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesSiteSiteconnections calls the GET /api/v2/telephony/providers/edges/sites/{siteId}/siteconnections endpoint. Get site connections for a site.
 */
export declare function getTelephonyProvidersEdgesSiteSiteconnections(
  client: GenesysPKCEClient,
  siteId: string,
  options?: getTelephonyProvidersEdgesSiteSiteconnectionsOptions
): Promise<SiteConnections>;

/** Options for {@link getTelephonyProvidersEdgesSites}. */
export interface getTelephonyProvidersEdgesSitesOptions {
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
   * Default: name
   */
  sortBy?: string;
  /**
   * Sort order
   * Default: ASC
   */
  sortOrder?: string;
  /**
   * Name
   */
  name?: string;
  /**
   * Location Id
   */
  locationId?: string;
  /**
   * Filter by managed
   */
  managed?: boolean;
  /**
   * Fields to expand in the response, comma-separated
   * Allowed values: edges, location, primarySites, secondarySites
   */
  expand?: ("edges" | "location" | "primarySites" | "secondarySites")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesSites calls the GET /api/v2/telephony/providers/edges/sites endpoint. Get the list of Sites.
 */
export declare function getTelephonyProvidersEdgesSites(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesSitesOptions
): Promise<SiteEntityListing>;

/**
 * getTelephonyProvidersEdgesSitesAllPages calls the GET /api/v2/telephony/providers/edges/sites endpoint for every page and returns all entities. Get the list of Sites.
 */
export declare function getTelephonyProvidersEdgesSitesAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesSitesOptions
): Promise<Site[]>;

/** Options for {@link getTelephonyProvidersEdgesSitesSearch}. */
export interface getTelephonyProvidersEdgesSitesSearchOptions {
  /**
   * expand
   */
  expand?: string[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesSitesSearch calls the GET /api/v2/telephony/providers/edges/sites/search endpoint. Search sites using the q64 value returned from a previous search
 */
export declare function getTelephonyProvidersEdgesSitesSearch(
  client: GenesysPKCEClient,
  q64: string,
  options?: getTelephonyProvidersEdgesSitesSearchOptions
): Promise<SitesSearchResponse>;

/** Options for {@link getTelephonyProvidersEdgesTimezones}. */
export interface getTelephonyProvidersEdgesTimezonesOptions {
  /**
   * Page size
   * Default: 1000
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
 * getTelephonyProvidersEdgesTimezones calls the GET /api/v2/telephony/providers/edges/timezones endpoint. Get a list of Edge-compatible time zones
 */
export declare function getTelephonyProvidersEdgesTimezones(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesTimezonesOptions
): Promise<TimeZoneEntityListing>;

/**
 * getTelephonyProvidersEdgesTimezonesAllPages calls the GET /api/v2/telephony/providers/edges/timezones endpoint for every page and returns all entities. Get a list of Edge-compatible time zones
 */
export declare function getTelephonyProvidersEdgesTimezonesAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesTimezonesOptions
): Promise<RegionTimeZone[]>;

/** Options for {@link getTelephonyProvidersEdgesTrunk}. */
export interface getTelephonyProvidersEdgesTrunkOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesTrunk calls the GET /api/v2/telephony/providers/edges/trunks/{trunkId} endpoint. Get a Trunk by ID
 */
export declare function getTelephonyProvidersEdgesTrunk(
  client: GenesysPKCEClient,
  trunkId: string,
  options?: getTelephonyProvidersEdgesTrunkOptions
): Promise<Trunk>;

/** Options for {@link getTelephonyProvidersEdgesTrunkMetrics}. */
export interface getTelephonyProvidersEdgesTrunkMetricsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesTrunkMetrics calls the GET /api/v2/telephony/providers/edges/trunks/{trunkId}/metrics endpoint. Get the trunk metrics.
 */
export declare function getTelephonyProvidersEdgesTrunkMetrics(
  client: GenesysPKCEClient,
  trunkId: string,
  options?: getTelephonyProvidersEdgesTrunkMetricsOptions
): Promise<TrunkMetrics>;

/** Options for {@link getTelephonyProvidersEdgesTrunkbasesetting}. */
export interface getTelephonyProvidersEdgesTrunkbasesettingOptions {
  /**
   * Set this to true to not receive trunk properties that are meant to be hidden or for internal system usage only.
   */
  ignoreHidden?: boolean;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesTrunkbasesetting calls the GET /api/v2/telephony/providers/edges/trunkbasesettings/{trunkBaseSettingsId} endpoint. Get a Trunk Base Settings object by ID
 * 
 * Managed properties will not be returned unless the user is assigned the internal:trunk:edit permission.
 */
export declare function getTelephonyProvidersEdgesTrunkbasesetting(
  client: GenesysPKCEClient,
  trunkBaseSettingsId: string,
  options?: getTelephonyProvidersEdgesTrunkbasesettingOptions
): Promise<TrunkBase>;

/** Options for {@link getTelephonyProvidersEdgesTrunkbasesettings}. */
export interface getTelephonyProvidersEdgesTrunkbasesettingsOptions {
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
   * Value by which to sort
   * Default: name
   */
  sortBy?: string;
  /**
   * Sort order
   * Default: ASC
   */
  sortOrder?: string;
  /**
   * Filter trunks by recording enabled
   */
  recordingEnabled?: boolean;
  /**
   * Set this to true to not receive trunk properties that are meant to be hidden or for internal system usage only.
   */
  ignoreHidden?: boolean;
  /**
   * Filter by managed
   */
  managed?: boolean;
  /**
   * Fields to expand in the response, comma-separated
   * Allowed values: properties
   */
  expand?: ("properties")[];
  /**
   * Name of the TrunkBase to filter by
   */
  name?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesTrunkbasesettings calls the GET /api/v2/telephony/providers/edges/trunkbasesettings endpoint. Get Trunk Base Settings listing
 * 
 * Managed properties will not be returned unless the user is assigned the internal:trunk:edit permission.
 */
export declare function getTelephonyProvidersEdgesTrunkbasesettings(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesTrunkbasesettingsOptions
): Promise<TrunkBaseEntityListing>;

/**
 * getTelephonyProvidersEdgesTrunkbasesettingsAllPages calls the GET /api/v2/telephony/providers/edges/trunkbasesettings endpoint for every page and returns all entities. Get Trunk Base Settings listing
 * 
 * Managed properties will not be returned unless the user is assigned the internal:trunk:edit permission.
 */
export declare function getTelephonyProvidersEdgesTrunkbasesettingsAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesTrunkbasesettingsOptions
): Promise<TrunkBase[]>;

/** Options for {@link getTelephonyProvidersEdgesTrunkbasesettingsAvailablemetabases}. */
export interface getTelephonyProvidersEdgesTrunkbasesettingsAvailablemetabasesOptions {
  /**
   * Allowed values: EXTERNAL, PHONE, EDGE
   */
  type?: "EXTERNAL" | "PHONE" | "EDGE";
  /**
   * Default: 25
   */
  pageSize?: number;
  /**
   * Default: 1
   */
  pageNumber?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesTrunkbasesettingsAvailablemetabases calls the GET /api/v2/telephony/providers/edges/trunkbasesettings/availablemetabases endpoint. Get a list of available makes and models to create a new Trunk Base Settings
 */
export declare function getTelephonyProvidersEdgesTrunkbasesettingsAvailablemetabases(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesTrunkbasesettingsAvailablemetabasesOptions
): Promise<TrunkMetabaseEntityListing>;

/**
 * getTelephonyProvidersEdgesTrunkbasesettingsAvailablemetabasesAllPages calls the GET /api/v2/telephony/providers/edges/trunkbasesettings/availablemetabases endpoint for every page and returns all entities. Get a list of available makes and models to create a new Trunk Base Settings
 */
export declare function getTelephonyProvidersEdgesTrunkbasesettingsAvailablemetabasesAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesTrunkbasesettingsAvailablemetabasesOptions
): Promise<Metabase[]>;

/** Options for {@link getTelephonyProvidersEdgesTrunkbasesettingsSiteSiteId}. */
export interface getTelephonyProvidersEdgesTrunkbasesettingsSiteSiteIdOptions {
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
   * Value by which to sort
   * Default: name
   */
  sortBy?: string;
  /**
   * Sort order
   * Default: ASC
   */
  sortOrder?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesTrunkbasesettingsSiteSiteId calls the GET /api/v2/telephony/providers/edges/trunkbasesettings/site/{siteId} endpoint. Get Trunk Base Settings listing for site
 * 
 * Managed properties will not be returned unless the user is assigned the internal:trunk:edit permission.
 */
export declare function getTelephonyProvidersEdgesTrunkbasesettingsSiteSiteId(
  client: GenesysPKCEClient,
  siteId: string,
  options?: getTelephonyProvidersEdgesTrunkbasesettingsSiteSiteIdOptions
): Promise<TrunkBaseEntityListing>;

/**
 * getTelephonyProvidersEdgesTrunkbasesettingsSiteSiteIdAllPages calls the GET /api/v2/telephony/providers/edges/trunkbasesettings/site/{siteId} endpoint for every page and returns all entities. Get Trunk Base Settings listing for site
 * 
 * Managed properties will not be returned unless the user is assigned the internal:trunk:edit permission.
 */
export declare function getTelephonyProvidersEdgesTrunkbasesettingsSiteSiteIdAllPages(
  client: GenesysPKCEClient,
  siteId: string,
  options?: getTelephonyProvidersEdgesTrunkbasesettingsSiteSiteIdOptions
): Promise<TrunkBase[]>;

/** Options for {@link getTelephonyProvidersEdgesTrunkbasesettingsTemplate}. */
export interface getTelephonyProvidersEdgesTrunkbasesettingsTemplateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesTrunkbasesettingsTemplate calls the GET /api/v2/telephony/providers/edges/trunkbasesettings/template endpoint. Get a Trunk Base Settings instance template from a given make and model. This object can then be modified and saved as a new Trunk Base Settings instance
 */
export declare function getTelephonyProvidersEdgesTrunkbasesettingsTemplate(
  client: GenesysPKCEClient,
  trunkMetabaseId: string,
  options?: getTelephonyProvidersEdgesTrunkbasesettingsTemplateOptions
): Promise<TrunkBase>;

/** Options for {@link getTelephonyProvidersEdgesTrunks}. */
export interface getTelephonyProvidersEdgesTrunksOptions {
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
   * Value by which to sort
   * Default: name
   */
  sortBy?: string;
  /**
   * Sort order
   * Default: ASC
   */
  sortOrder?: string;
  /**
   * Filter by Edge Ids
   */
  edgeId?: string;
  /**
   * Filter by Trunk Base Ids
   */
  trunkBaseId?: string;
  /**
   * Filter by a Trunk type
   * Allowed values: EXTERNAL, PHONE, EDGE
   */
  trunkType?: "EXTERNAL" | "PHONE" | "EDGE";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesTrunks calls the GET /api/v2/telephony/providers/edges/trunks endpoint. Get the list of available trunks.
 * 
 * Trunks are created by assigning trunk base settings to an Edge or Edge Group.
 */
export declare function getTelephonyProvidersEdgesTrunks(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesTrunksOptions
): Promise<TrunkEntityListing>;

/**
 * getTelephonyProvidersEdgesTrunksAllPages calls the GET /api/v2/telephony/providers/edges/trunks endpoint for every page and returns all entities. Get the list of available trunks.
 * 
 * Trunks are created by assigning trunk base settings to an Edge or Edge Group.
 */
export declare function getTelephonyProvidersEdgesTrunksAllPages(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesTrunksOptions
): Promise<Trunk[]>;

/** Options for {@link getTelephonyProvidersEdgesTrunksMetrics}. */
export interface getTelephonyProvidersEdgesTrunksMetricsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesTrunksMetrics calls the GET /api/v2/telephony/providers/edges/trunks/metrics endpoint. Get the metrics for a list of trunks.
 */
export declare function getTelephonyProvidersEdgesTrunksMetrics(
  client: GenesysPKCEClient,
  trunkIds: string,
  options?: getTelephonyProvidersEdgesTrunksMetricsOptions
): Promise<TrunkMetrics[]>;

/** Options for {@link getTelephonyProvidersEdgesTrunkswithrecording}. */
export interface getTelephonyProvidersEdgesTrunkswithrecordingOptions {
  /**
   * The type of this trunk base.
   * Allowed values: EXTERNAL, PHONE, EDGE
   */
  trunkType?: "EXTERNAL" | "PHONE" | "EDGE";
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyProvidersEdgesTrunkswithrecording calls the GET /api/v2/telephony/providers/edges/trunkswithrecording endpoint. Get Counts of trunks that have recording disabled or enabled
 */
export declare function getTelephonyProvidersEdgesTrunkswithrecording(
  client: GenesysPKCEClient,
  options?: getTelephonyProvidersEdgesTrunkswithrecordingOptions
): Promise<TrunkRecordingEnabledCount>;

/** Options for {@link getTelephonyTrunkbasesettingMetrics}. */
export interface getTelephonyTrunkbasesettingMetricsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyTrunkbasesettingMetrics calls the GET /api/v2/telephony/trunkbasesettings/{trunkBaseId}/metrics endpoint. Get the trunkbase metrics.
 */
export declare function getTelephonyTrunkbasesettingMetrics(
  client: GenesysPKCEClient,
  trunkBaseId: string,
  options?: getTelephonyTrunkbasesettingMetricsOptions
): Promise<TrunkBaseMetrics>;

/** Options for {@link getTelephonyTrunkbasesettingsMetrics}. */
export interface getTelephonyTrunkbasesettingsMetricsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getTelephonyTrunkbasesettingsMetrics calls the GET /api/v2/telephony/trunkbasesettings/metrics endpoint. Get the trunkbase metrics for the specified ids.
 */
export declare function getTelephonyTrunkbasesettingsMetrics(
  client: GenesysPKCEClient,
  ids: string,
  options?: getTelephonyTrunkbasesettingsMetricsOptions
): Promise<TrunkBaseMetricsEntityListing>;

/** Options for {@link patchTelephonyProvidersEdgesSiteSiteconnections}. */
export interface patchTelephonyProvidersEdgesSiteSiteconnectionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchTelephonyProvidersEdgesSiteSiteconnections calls the PATCH /api/v2/telephony/providers/edges/sites/{siteId}/siteconnections endpoint. Disable site connections for a site.
 */
export declare function patchTelephonyProvidersEdgesSiteSiteconnections(
  client: GenesysPKCEClient,
  siteId: string,
  body: DisableSiteConnectionsRequest,
  options?: patchTelephonyProvidersEdgesSiteSiteconnectionsOptions
): Promise<SiteConnections>;

/** Options for {@link postTelephonyProvidersEdgeDiagnosticNslookup}. */
export interface postTelephonyProvidersEdgeDiagnosticNslookupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyProvidersEdgeDiagnosticNslookup calls the POST /api/v2/telephony/providers/edges/{edgeId}/diagnostic/nslookup endpoint. Nslookup request command to collect networking-related information from an Edge for a target IP or host.
 */
export declare function postTelephonyProvidersEdgeDiagnosticNslookup(
  client: GenesysPKCEClient,
  edgeId: string,
  body: EdgeNetworkDiagnosticRequest,
  options?: postTelephonyProvidersEdgeDiagnosticNslookupOptions
): Promise<EdgeNetworkDiagnostic>;

/** Options for {@link postTelephonyProvidersEdgeDiagnosticPing}. */
export interface postTelephonyProvidersEdgeDiagnosticPingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyProvidersEdgeDiagnosticPing calls the POST /api/v2/telephony/providers/edges/{edgeId}/diagnostic/ping endpoint. Ping Request command to collect networking-related information from an Edge for a target IP or host.
 */
export declare function postTelephonyProvidersEdgeDiagnosticPing(
  client: GenesysPKCEClient,
  edgeId: string,
  body: EdgeNetworkDiagnosticRequest,
  options?: postTelephonyProvidersEdgeDiagnosticPingOptions
): Promise<EdgeNetworkDiagnostic>;

/** Options for {@link postTelephonyProvidersEdgeDiagnosticRoute}. */
export interface postTelephonyProvidersEdgeDiagnosticRouteOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyProvidersEdgeDiagnosticRoute calls the POST /api/v2/telephony/providers/edges/{edgeId}/diagnostic/route endpoint. Route request command to collect networking-related information from an Edge for a target IP or host.
 */
export declare function postTelephonyProvidersEdgeDiagnosticRoute(
  client: GenesysPKCEClient,
  edgeId: string,
  body: EdgeNetworkDiagnosticRequest,
  options?: postTelephonyProvidersEdgeDiagnosticRouteOptions
): Promise<EdgeNetworkDiagnostic>;

/** Options for {@link postTelephonyProvidersEdgeDiagnosticTracepath}. */
export interface postTelephonyProvidersEdgeDiagnosticTracepathOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyProvidersEdgeDiagnosticTracepath calls the POST /api/v2/telephony/providers/edges/{edgeId}/diagnostic/tracepath endpoint. Tracepath request command to collect networking-related information from an Edge for a target IP or host.
 */
export declare function postTelephonyProvidersEdgeDiagnosticTracepath(
  client: GenesysPKCEClient,
  edgeId: string,
  body: EdgeNetworkDiagnosticRequest,
  options?: postTelephonyProvidersEdgeDiagnosticTracepathOptions
): Promise<EdgeNetworkDiagnostic>;

/** Options for {@link postTelephonyProvidersEdgeLogicalinterfaces}. */
export interface postTelephonyProvidersEdgeLogicalinterfacesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyProvidersEdgeLogicalinterfaces calls the POST /api/v2/telephony/providers/edges/{edgeId}/logicalinterfaces endpoint. Create an edge logical interface.
 * 
 * Create
 */
export declare function postTelephonyProvidersEdgeLogicalinterfaces(
  client: GenesysPKCEClient,
  edgeId: string,
  body: DomainLogicalInterface,
  options?: postTelephonyProvidersEdgeLogicalinterfacesOptions
): Promise<DomainLogicalInterface>;

/** Options for {@link postTelephonyProvidersEdgeLogsJobUpload}. */
export interface postTelephonyProvidersEdgeLogsJobUploadOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyProvidersEdgeLogsJobUpload calls the POST /api/v2/telephony/providers/edges/{edgeId}/logs/jobs/{jobId}/upload endpoint. Request that the specified fileIds be uploaded from the Edge.
 */
export declare function postTelephonyProvidersEdgeLogsJobUpload(
  client: GenesysPKCEClient,
  edgeId: string,
  jobId: string,
  body: EdgeLogsJobUploadRequest,
  options?: postTelephonyProvidersEdgeLogsJobUploadOptions
): Promise<void>;

/** Options for {@link postTelephonyProvidersEdgeLogsJobs}. */
export interface postTelephonyProvidersEdgeLogsJobsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyProvidersEdgeLogsJobs calls the POST /api/v2/telephony/providers/edges/{edgeId}/logs/jobs endpoint. Create a job to upload a list of Edge logs.
 */
export declare function postTelephonyProvidersEdgeLogsJobs(
  client: GenesysPKCEClient,
  edgeId: string,
  body: EdgeLogsJobRequest,
  options?: postTelephonyProvidersEdgeLogsJobsOptions
): Promise<EdgeLogsJobResponse>;

/** Options for {@link postTelephonyProvidersEdgeOfflineconfiguration}. */
export interface postTelephonyProvidersEdgeOfflineconfigurationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyProvidersEdgeOfflineconfiguration calls the POST /api/v2/telephony/providers/edges/{edgeId}/offlineconfiguration endpoint. Create a file that can be used to configure a hardware Edge's settings.
 */
export declare function postTelephonyProvidersEdgeOfflineconfiguration(
  client: GenesysPKCEClient,
  edgeId: string,
  body: EdgeOfflineConfiguration,
  options?: postTelephonyProvidersEdgeOfflineconfigurationOptions
): Promise<EdgeOfflineConfigurationResponse>;

/** Options for {@link postTelephonyProvidersEdgeReboot}. */
export interface postTelephonyProvidersEdgeRebootOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyProvidersEdgeReboot calls the POST /api/v2/telephony/providers/edges/{edgeId}/reboot endpoint. Reboot an Edge
 */
export declare function postTelephonyProvidersEdgeReboot(
  client: GenesysPKCEClient,
  edgeId: string,
  body: EdgeRebootParameters,
  options?: postTelephonyProvidersEdgeRebootOptions
): Promise<string>;

/** Options for {@link postTelephonyProvidersEdgeSoftwareupdate}. */
export interface postTelephonyProvidersEdgeSoftwareupdateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyProvidersEdgeSoftwareupdate calls the POST /api/v2/telephony/providers/edges/{edgeId}/softwareupdate endpoint. Starts a software update for this edge.
 */
export declare function postTelephonyProvidersEdgeSoftwareupdate(
  client: GenesysPKCEClient,
  edgeId: string,
  body: DomainEdgeSoftwareUpdateDto,
  options?: postTelephonyProvidersEdgeSoftwareupdateOptions
): Promise<DomainEdgeSoftwareUpdateDto>;

/** Options for {@link postTelephonyProvidersEdgeStatuscode}. */
export interface postTelephonyProvidersEdgeStatuscodeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyProvidersEdgeStatuscode calls the POST /api/v2/telephony/providers/edges/{edgeId}/statuscode endpoint. Take an Edge in or out of service
 */
export declare function postTelephonyProvidersEdgeStatuscode(
  client: GenesysPKCEClient,
  edgeId: string,
  body: EdgeServiceStateRequest,
  options?: postTelephonyProvidersEdgeStatuscodeOptions
): Promise<string>;

/** Options for {@link postTelephonyProvidersEdgeUnpair}. */
export interface postTelephonyProvidersEdgeUnpairOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyProvidersEdgeUnpair calls the POST /api/v2/telephony/providers/edges/{edgeId}/unpair endpoint. Unpair an Edge
 */
export declare function postTelephonyProvidersEdgeUnpair(
  client: GenesysPKCEClient,
  edgeId: string,
  options?: postTelephonyProvidersEdgeUnpairOptions
): Promise<string>;

/** Options for {@link postTelephonyProvidersEdges}. */
export interface postTelephonyProvidersEdgesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyProvidersEdges calls the POST /api/v2/telephony/providers/edges endpoint. Create an edge.
 */
export declare function postTelephonyProvidersEdges(
  client: GenesysPKCEClient,
  body: Edge,
  options?: postTelephonyProvidersEdgesOptions
): Promise<Edge>;

/** Options for {@link postTelephonyProvidersEdgesAddressvalidation}. */
export interface postTelephonyProvidersEdgesAddressvalidationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyProvidersEdgesAddressvalidation calls the POST /api/v2/telephony/providers/edges/addressvalidation endpoint. Validates a street address
 */
export declare function postTelephonyProvidersEdgesAddressvalidation(
  client: GenesysPKCEClient,
  body: ValidateAddressRequest,
  options?: postTelephonyProvidersEdgesAddressvalidationOptions
): Promise<ValidateAddressResponse>;

/** Options for {@link postTelephonyProvidersEdgesCertificateauthorities}. */
export interface postTelephonyProvidersEdgesCertificateauthoritiesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyProvidersEdgesCertificateauthorities calls the POST /api/v2/telephony/providers/edges/certificateauthorities endpoint. Create a certificate authority.
 */
export declare function postTelephonyProvidersEdgesCertificateauthorities(
  client: GenesysPKCEClient,
  body: DomainCertificateAuthority,
  options?: postTelephonyProvidersEdgesCertificateauthoritiesOptions
): Promise<DomainCertificateAuthority>;

/** Options for {@link postTelephonyProvidersEdgesDidpools}. */
export interface postTelephonyProvidersEdgesDidpoolsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyProvidersEdgesDidpools calls the POST /api/v2/telephony/providers/edges/didpools endpoint. Create a new DID pool
 */
export declare function postTelephonyProvidersEdgesDidpools(
  client: GenesysPKCEClient,
  body: DIDPool,
  options?: postTelephonyProvidersEdgesDidpoolsOptions
): Promise<DIDPool>;

/** Options for {@link postTelephonyProvidersEdgesEdgegroups}. */
export interface postTelephonyProvidersEdgesEdgegroupsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyProvidersEdgesEdgegroups calls the POST /api/v2/telephony/providers/edges/edgegroups endpoint. Create an edge group.
 */
export declare function postTelephonyProvidersEdgesEdgegroups(
  client: GenesysPKCEClient,
  body: EdgeGroup,
  options?: postTelephonyProvidersEdgesEdgegroupsOptions
): Promise<EdgeGroup>;

/** Options for {@link postTelephonyProvidersEdgesExtensionpools}. */
export interface postTelephonyProvidersEdgesExtensionpoolsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyProvidersEdgesExtensionpools calls the POST /api/v2/telephony/providers/edges/extensionpools endpoint. Create a new extension pool
 */
export declare function postTelephonyProvidersEdgesExtensionpools(
  client: GenesysPKCEClient,
  body: ExtensionPool,
  options?: postTelephonyProvidersEdgesExtensionpoolsOptions
): Promise<ExtensionPool>;

/** Options for {@link postTelephonyProvidersEdgesPhoneReboot}. */
export interface postTelephonyProvidersEdgesPhoneRebootOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyProvidersEdgesPhoneReboot calls the POST /api/v2/telephony/providers/edges/phones/{phoneId}/reboot endpoint. Reboot a Phone
 */
export declare function postTelephonyProvidersEdgesPhoneReboot(
  client: GenesysPKCEClient,
  phoneId: string,
  options?: postTelephonyProvidersEdgesPhoneRebootOptions
): Promise<void>;

/** Options for {@link postTelephonyProvidersEdgesPhonebasesettings}. */
export interface postTelephonyProvidersEdgesPhonebasesettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyProvidersEdgesPhonebasesettings calls the POST /api/v2/telephony/providers/edges/phonebasesettings endpoint. Create a new Phone Base Settings object
 */
export declare function postTelephonyProvidersEdgesPhonebasesettings(
  client: GenesysPKCEClient,
  body: PhoneBase,
  options?: postTelephonyProvidersEdgesPhonebasesettingsOptions
): Promise<PhoneBase>;

/** Options for {@link postTelephonyProvidersEdgesPhones}. */
export interface postTelephonyProvidersEdgesPhonesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyProvidersEdgesPhones calls the POST /api/v2/telephony/providers/edges/phones endpoint. Create a new Phone
 */
export declare function postTelephonyProvidersEdgesPhones(
  client: GenesysPKCEClient,
  body: Phone,
  options?: postTelephonyProvidersEdgesPhonesOptions
): Promise<Phone>;

/** Options for {@link postTelephonyProvidersEdgesPhonesReboot}. */
export interface postTelephonyProvidersEdgesPhonesRebootOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyProvidersEdgesPhonesReboot calls the POST /api/v2/telephony/providers/edges/phones/reboot endpoint. Reboot Multiple Phones
 */
export declare function postTelephonyProvidersEdgesPhonesReboot(
  client: GenesysPKCEClient,
  body: PhonesReboot,
  options?: postTelephonyProvidersEdgesPhonesRebootOptions
): Promise<void>;

/** Options for {@link postTelephonyProvidersEdgesSiteOutboundroutes}. */
export interface postTelephonyProvidersEdgesSiteOutboundroutesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyProvidersEdgesSiteOutboundroutes calls the POST /api/v2/telephony/providers/edges/sites/{siteId}/outboundroutes endpoint. Create outbound route
 */
export declare function postTelephonyProvidersEdgesSiteOutboundroutes(
  client: GenesysPKCEClient,
  siteId: string,
  body: OutboundRouteBase,
  options?: postTelephonyProvidersEdgesSiteOutboundroutesOptions
): Promise<OutboundRouteBase>;

/** Options for {@link postTelephonyProvidersEdgesSites}. */
export interface postTelephonyProvidersEdgesSitesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyProvidersEdgesSites calls the POST /api/v2/telephony/providers/edges/sites endpoint. Create a Site.
 */
export declare function postTelephonyProvidersEdgesSites(
  client: GenesysPKCEClient,
  body: Site,
  options?: postTelephonyProvidersEdgesSitesOptions
): Promise<Site>;

/** Options for {@link postTelephonyProvidersEdgesSitesSearch}. */
export interface postTelephonyProvidersEdgesSitesSearchOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyProvidersEdgesSitesSearch calls the POST /api/v2/telephony/providers/edges/sites/search endpoint. Search sites
 */
export declare function postTelephonyProvidersEdgesSitesSearch(
  client: GenesysPKCEClient,
  body: SiteSearchRequest,
  options?: postTelephonyProvidersEdgesSitesSearchOptions
): Promise<SitesSearchResponse>;

/** Options for {@link postTelephonyProvidersEdgesTrunkbasesettings}. */
export interface postTelephonyProvidersEdgesTrunkbasesettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyProvidersEdgesTrunkbasesettings calls the POST /api/v2/telephony/providers/edges/trunkbasesettings endpoint. Create a Trunk Base Settings object
 */
export declare function postTelephonyProvidersEdgesTrunkbasesettings(
  client: GenesysPKCEClient,
  body: TrunkBase,
  options?: postTelephonyProvidersEdgesTrunkbasesettingsOptions
): Promise<TrunkBase>;

/** Options for {@link postTelephonyProvidersEdgesTrunkbasesettingsSearch}. */
export interface postTelephonyProvidersEdgesTrunkbasesettingsSearchOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyProvidersEdgesTrunkbasesettingsSearch calls the POST /api/v2/telephony/providers/edges/trunkbasesettings/search endpoint. Search Trunk Base Settings
 * 
 * Managed properties will not be returned unless the user is assigned the internal:trunk:edit permission.
 */
export declare function postTelephonyProvidersEdgesTrunkbasesettingsSearch(
  client: GenesysPKCEClient,
  body: TelephonySearchRequest,
  options?: postTelephonyProvidersEdgesTrunkbasesettingsSearchOptions
): Promise<TrunkBasesSearchResponse>;

/** Options for {@link postTelephonyProvidersEdgesTrunksSearch}. */
export interface postTelephonyProvidersEdgesTrunksSearchOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postTelephonyProvidersEdgesTrunksSearch calls the POST /api/v2/telephony/providers/edges/trunks/search endpoint. Search for trunks
 */
export declare function postTelephonyProvidersEdgesTrunksSearch(
  client: GenesysPKCEClient,
  body: TelephonySearchRequest,
  options?: postTelephonyProvidersEdgesTrunksSearchOptions
): Promise<TrunkInstanceSearchResponse>;

/** Options for {@link putTelephonyProvidersEdge}. */
export interface putTelephonyProvidersEdgeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putTelephonyProvidersEdge calls the PUT /api/v2/telephony/providers/edges/{edgeId} endpoint. Update a edge.
 */
export declare function putTelephonyProvidersEdge(
  client: GenesysPKCEClient,
  edgeId: string,
  body: Edge,
  options?: putTelephonyProvidersEdgeOptions
): Promise<Edge>;

/** Options for {@link putTelephonyProvidersEdgeLogicalinterface}. */
export interface putTelephonyProvidersEdgeLogicalinterfaceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putTelephonyProvidersEdgeLogicalinterface calls the PUT /api/v2/telephony/providers/edges/{edgeId}/logicalinterfaces/{interfaceId} endpoint. Update an edge logical interface.
 */
export declare function putTelephonyProvidersEdgeLogicalinterface(
  client: GenesysPKCEClient,
  edgeId: string,
  interfaceId: string,
  body: DomainLogicalInterface,
  options?: putTelephonyProvidersEdgeLogicalinterfaceOptions
): Promise<DomainLogicalInterface>;

/** Options for {@link putTelephonyProvidersEdgesAlertablepresences}. */
export interface putTelephonyProvidersEdgesAlertablepresencesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putTelephonyProvidersEdgesAlertablepresences calls the PUT /api/v2/telephony/providers/edges/alertablepresences endpoint. Creates or updates alertable presences overrides.
 */
export declare function putTelephonyProvidersEdgesAlertablepresences(
  client: GenesysPKCEClient,
  body: AlertablePresences,
  options?: putTelephonyProvidersEdgesAlertablepresencesOptions
): Promise<void>;

/** Options for {@link putTelephonyProvidersEdgesCertificateauthority}. */
export interface putTelephonyProvidersEdgesCertificateauthorityOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putTelephonyProvidersEdgesCertificateauthority calls the PUT /api/v2/telephony/providers/edges/certificateauthorities/{certificateId} endpoint. Update a certificate authority.
 */
export declare function putTelephonyProvidersEdgesCertificateauthority(
  client: GenesysPKCEClient,
  certificateId: string,
  body: DomainCertificateAuthority,
  options?: putTelephonyProvidersEdgesCertificateauthorityOptions
): Promise<DomainCertificateAuthority>;

/** Options for {@link putTelephonyProvidersEdgesDidpool}. */
export interface putTelephonyProvidersEdgesDidpoolOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putTelephonyProvidersEdgesDidpool calls the PUT /api/v2/telephony/providers/edges/didpools/{didPoolId} endpoint. Update a DID Pool by ID.
 */
export declare function putTelephonyProvidersEdgesDidpool(
  client: GenesysPKCEClient,
  didPoolId: string,
  body: DIDPool,
  options?: putTelephonyProvidersEdgesDidpoolOptions
): Promise<DIDPool>;

/** Options for {@link putTelephonyProvidersEdgesEdgegroup}. */
export interface putTelephonyProvidersEdgesEdgegroupOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putTelephonyProvidersEdgesEdgegroup calls the PUT /api/v2/telephony/providers/edges/edgegroups/{edgeGroupId} endpoint. Update an edge group.
 */
export declare function putTelephonyProvidersEdgesEdgegroup(
  client: GenesysPKCEClient,
  edgeGroupId: string,
  body: EdgeGroup,
  options?: putTelephonyProvidersEdgesEdgegroupOptions
): Promise<EdgeGroup>;

/** Options for {@link putTelephonyProvidersEdgesEdgegroupEdgetrunkbase}. */
export interface putTelephonyProvidersEdgesEdgegroupEdgetrunkbaseOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putTelephonyProvidersEdgesEdgegroupEdgetrunkbase calls the PUT /api/v2/telephony/providers/edges/edgegroups/{edgegroupId}/edgetrunkbases/{edgetrunkbaseId} endpoint. Update the edge trunk base associated with the edge group
 */
export declare function putTelephonyProvidersEdgesEdgegroupEdgetrunkbase(
  client: GenesysPKCEClient,
  edgegroupId: string,
  edgetrunkbaseId: string,
  body: EdgeTrunkBase,
  options?: putTelephonyProvidersEdgesEdgegroupEdgetrunkbaseOptions
): Promise<EdgeTrunkBase>;

/** Options for {@link putTelephonyProvidersEdgesExtensionpool}. */
export interface putTelephonyProvidersEdgesExtensionpoolOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putTelephonyProvidersEdgesExtensionpool calls the PUT /api/v2/telephony/providers/edges/extensionpools/{extensionPoolId} endpoint. Update an extension pool by ID
 */
export declare function putTelephonyProvidersEdgesExtensionpool(
  client: GenesysPKCEClient,
  extensionPoolId: string,
  body: ExtensionPool,
  options?: putTelephonyProvidersEdgesExtensionpoolOptions
): Promise<ExtensionPool>;

/** Options for {@link putTelephonyProvidersEdgesPhone}. */
export interface putTelephonyProvidersEdgesPhoneOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putTelephonyProvidersEdgesPhone calls the PUT /api/v2/telephony/providers/edges/phones/{phoneId} endpoint. Update a Phone by ID
 */
export declare function putTelephonyProvidersEdgesPhone(
  client: GenesysPKCEClient,
  phoneId: string,
  body: Phone,
  options?: putTelephonyProvidersEdgesPhoneOptions
): Promise<Phone>;

/** Options for {@link putTelephonyProvidersEdgesPhonebasesetting}. */
export interface putTelephonyProvidersEdgesPhonebasesettingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putTelephonyProvidersEdgesPhonebasesetting calls the PUT /api/v2/telephony/providers/edges/phonebasesettings/{phoneBaseId} endpoint. Update a Phone Base Settings by ID
 */
export declare function putTelephonyProvidersEdgesPhonebasesetting(
  client: GenesysPKCEClient,
  phoneBaseId: string,
  body: PhoneBase,
  options?: putTelephonyProvidersEdgesPhonebasesettingOptions
): Promise<PhoneBase>;

/** Options for {@link putTelephonyProvidersEdgesSite}. */
export interface putTelephonyProvidersEdgesSiteOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putTelephonyProvidersEdgesSite calls the PUT /api/v2/telephony/providers/edges/sites/{siteId} endpoint. Update a Site by ID.
 */
export declare function putTelephonyProvidersEdgesSite(
  client: GenesysPKCEClient,
  siteId: string,
  body: Site,
  options?: putTelephonyProvidersEdgesSiteOptions
): Promise<Site>;

/** Options for {@link putTelephonyProvidersEdgesSiteNumberplans}. */
export interface putTelephonyProvidersEdgesSiteNumberplansOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putTelephonyProvidersEdgesSiteNumberplans calls the PUT /api/v2/telephony/providers/edges/sites/{siteId}/numberplans endpoint. Update the list of Number Plans. A user can update maximum 200 number plans at a time.
 */
export declare function putTelephonyProvidersEdgesSiteNumberplans(
  client: GenesysPKCEClient,
  siteId: string,
  body: NumberPlan[],
  options?: putTelephonyProvidersEdgesSiteNumberplansOptions
): Promise<NumberPlan[]>;

/** Options for {@link putTelephonyProvidersEdgesSiteOutboundroute}. */
export interface putTelephonyProvidersEdgesSiteOutboundrouteOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putTelephonyProvidersEdgesSiteOutboundroute calls the PUT /api/v2/telephony/providers/edges/sites/{siteId}/outboundroutes/{outboundRouteId} endpoint. Update outbound route
 */
export declare function putTelephonyProvidersEdgesSiteOutboundroute(
  client: GenesysPKCEClient,
  siteId: string,
  outboundRouteId: string,
  body: OutboundRouteBase,
  options?: putTelephonyProvidersEdgesSiteOutboundrouteOptions
): Promise<OutboundRouteBase>;

/** Options for {@link putTelephonyProvidersEdgesSiteSiteconnections}. */
export interface putTelephonyProvidersEdgesSiteSiteconnectionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putTelephonyProvidersEdgesSiteSiteconnections calls the PUT /api/v2/telephony/providers/edges/sites/{siteId}/siteconnections endpoint. Update site connections for a site.
 */
export declare function putTelephonyProvidersEdgesSiteSiteconnections(
  client: GenesysPKCEClient,
  siteId: string,
  body: SiteConnections,
  options?: putTelephonyProvidersEdgesSiteSiteconnectionsOptions
): Promise<SiteConnections>;

/** Options for {@link putTelephonyProvidersEdgesTrunkbasesetting}. */
export interface putTelephonyProvidersEdgesTrunkbasesettingOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putTelephonyProvidersEdgesTrunkbasesetting calls the PUT /api/v2/telephony/providers/edges/trunkbasesettings/{trunkBaseSettingsId} endpoint. Update a Trunk Base Settings object by ID
 */
export declare function putTelephonyProvidersEdgesTrunkbasesetting(
  client: GenesysPKCEClient,
  trunkBaseSettingsId: string,
  body: TrunkBase,
  options?: putTelephonyProvidersEdgesTrunkbasesettingOptions
): Promise<TrunkBase>;

