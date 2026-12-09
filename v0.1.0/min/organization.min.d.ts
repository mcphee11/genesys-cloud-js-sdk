import type { GenesysPKCEClient } from './client.min.js';

export interface ApprovalNamespace {
  namespace?: string;
  status?: string;
  type?: "Primary" | "Secondary" | "System";
}

export interface EmbeddedIntegration {
  domainWhitelist?: string[];
  enableWhitelist?: boolean;
}

export interface FeatureState {
  enabled?: boolean;
}

export interface FreeTrialLimit {
  defaultValue?: number;
  description?: string;
  key?: string;
  resource?: string;
}

export interface FreeTrialLimitDocs {
  namespaces?: FreeTrialNamespace[];
}

export interface FreeTrialNamespace {
  friendlyName?: string;
  limits?: FreeTrialLimit[];
  name?: string;
}

export interface IpAddressAuthentication {
  networkWhitelist?: string[];
}

export interface Limit {
  key?: string;
  namespace?: string;
  value?: number;
}

export interface LimitChangeRequestDetails {
  approvalNamespaces?: ApprovalNamespace[];
  currentValue?: number;
  dateCompleted?: string;
  dateCreated?: string;
  description: string;
  id?: string;
  key: string;
  namespace: string;
  rejectReason?: "AlternativeExists" | "IncreaseNotRequired" | "PlatformMisuse" | "PlatformStability" | "OtherReason";
  requestedValue: number;
  selfUri?: string;
  status?: string;
  statusHistory?: StatusChange[];
  supportCaseUrl: string;
}

export interface LimitChangeRequestsEntityListing {
  entities?: LimitChangeRequestDetails[];
  nextUri?: string;
  previousUri?: string;
  selfUri?: string;
}

export interface LimitDocs {
  configurable?: boolean;
  defaultValue?: number;
  description?: string;
  key?: string;
  resource?: string;
  trackable?: boolean;
}

export interface LimitDocumentation {
  namespaces?: NamespaceDocs[];
  url?: string;
}

export interface LimitsEntityListing {
  entities?: Limit[];
}

export interface NamespaceDocs {
  friendlyName?: string;
  limits?: LimitDocs[];
  name?: string;
}

export interface OrgAuthSettings {
  domainAllowlist?: string[];
  domainAllowlistEnabled?: boolean;
  inactivityTimeoutExclusions?: string[];
  ipAddressAllowlist?: string[];
  multifactorAuthenticationRequired?: boolean;
  passwordRequirements?: PasswordRequirements;
  ssoLoginFirst?: boolean;
  tokenStorageLocation?: "persistent" | "session";
  universalLogout?: boolean;
}

export interface OrgWhitelistSettings {
  domainWhitelist?: string[];
  enableWhitelist?: boolean;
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

export interface OrganizationFeatures {
  chat?: boolean;
  contactCenter?: boolean;
  custserv?: boolean;
  directory?: boolean;
  hipaa?: boolean;
  informalPhotos?: boolean;
  pci?: boolean;
  purecloud?: boolean;
  purecloudVoice?: boolean;
  realtimeCIC?: boolean;
  ucEnabled?: boolean;
  unifiedCommunications?: boolean;
  xmppFederation?: boolean;
}

export interface PagedNamespaceListing {
}

export interface PasswordRequirements {
  expirationDays?: number;
  minimumAgeSeconds?: number;
  minimumDigits?: number;
  minimumLength?: number;
  minimumLetters?: number;
  minimumLower?: number;
  minimumSpecials?: number;
  minimumUpper?: number;
}

export interface StatusChange {
  dateStatusChanged?: string;
  message?: string;
  namespace?: string;
  previousStatus?: string;
  rejectReason?: "AlternativeExists" | "IncreaseNotRequired" | "PlatformMisuse" | "PlatformStability" | "OtherReason";
  status?: string;
}

export interface getOrganizationsAuthenticationSettingsOptions {
  signal?: AbortSignal;
}
export declare function getOrganizationsAuthenticationSettings(
  client: GenesysPKCEClient,
  options?: getOrganizationsAuthenticationSettingsOptions
): Promise<OrgAuthSettings>;

export interface getOrganizationsEmbeddedintegrationOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getOrganizationsEmbeddedintegration(
  client: GenesysPKCEClient,
  options?: getOrganizationsEmbeddedintegrationOptions
): Promise<EmbeddedIntegration>;

export interface getOrganizationsIpaddressauthenticationOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getOrganizationsIpaddressauthentication(
  client: GenesysPKCEClient,
  options?: getOrganizationsIpaddressauthenticationOptions
): Promise<IpAddressAuthentication>;

export interface getOrganizationsLimitsChangerequestOptions {
  signal?: AbortSignal;
}
export declare function getOrganizationsLimitsChangerequest(
  client: GenesysPKCEClient,
  requestId: string,
  options?: getOrganizationsLimitsChangerequestOptions
): Promise<LimitChangeRequestDetails>;

export interface getOrganizationsLimitsChangerequestsOptions {
  after?: number;
  before?: number;
  status?: string;
  pageSize?: number;
  expand?: string[];
  signal?: AbortSignal;
}
export declare function getOrganizationsLimitsChangerequests(
  client: GenesysPKCEClient,
  options?: getOrganizationsLimitsChangerequestsOptions
): Promise<LimitChangeRequestsEntityListing>;

export interface getOrganizationsLimitsDocsOptions {
  signal?: AbortSignal;
}
export declare function getOrganizationsLimitsDocs(
  client: GenesysPKCEClient,
  options?: getOrganizationsLimitsDocsOptions
): Promise<LimitDocumentation>;

export interface getOrganizationsLimitsDocsFreetrialOptions {
  signal?: AbortSignal;
}
export declare function getOrganizationsLimitsDocsFreetrial(
  client: GenesysPKCEClient,
  options?: getOrganizationsLimitsDocsFreetrialOptions
): Promise<FreeTrialLimitDocs>;

export interface getOrganizationsLimitsNamespaceOptions {
  signal?: AbortSignal;
}
export declare function getOrganizationsLimitsNamespace(
  client: GenesysPKCEClient,
  namespaceName: string,
  options?: getOrganizationsLimitsNamespaceOptions
): Promise<LimitsEntityListing>;

export interface getOrganizationsLimitsNamespaceDefaultsOptions {
  signal?: AbortSignal;
}
export declare function getOrganizationsLimitsNamespaceDefaults(
  client: GenesysPKCEClient,
  namespaceName: string,
  options?: getOrganizationsLimitsNamespaceDefaultsOptions
): Promise<LimitsEntityListing>;

export interface getOrganizationsLimitsNamespacesOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getOrganizationsLimitsNamespaces(
  client: GenesysPKCEClient,
  options?: getOrganizationsLimitsNamespacesOptions
): Promise<PagedNamespaceListing>;

export interface getOrganizationsMeOptions {
  signal?: AbortSignal;
}
export declare function getOrganizationsMe(
  client: GenesysPKCEClient,
  options?: getOrganizationsMeOptions
): Promise<Organization>;

export interface getOrganizationsWhitelistOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getOrganizationsWhitelist(
  client: GenesysPKCEClient,
  options?: getOrganizationsWhitelistOptions
): Promise<OrgWhitelistSettings>;

export interface patchOrganizationsAuthenticationSettingsOptions {
  signal?: AbortSignal;
}
export declare function patchOrganizationsAuthenticationSettings(
  client: GenesysPKCEClient,
  body: OrgAuthSettings,
  options?: patchOrganizationsAuthenticationSettingsOptions
): Promise<OrgAuthSettings>;

export interface patchOrganizationsFeatureOptions {
  signal?: AbortSignal;
}
export declare function patchOrganizationsFeature(
  client: GenesysPKCEClient,
  featureName: string,
  body: FeatureState,
  options?: patchOrganizationsFeatureOptions
): Promise<OrganizationFeatures>;

export interface putOrganizationsEmbeddedintegrationOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function putOrganizationsEmbeddedintegration(
  client: GenesysPKCEClient,
  body: EmbeddedIntegration,
  options?: putOrganizationsEmbeddedintegrationOptions
): Promise<EmbeddedIntegration>;

export interface putOrganizationsIpaddressauthenticationOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function putOrganizationsIpaddressauthentication(
  client: GenesysPKCEClient,
  body: IpAddressAuthentication,
  options?: putOrganizationsIpaddressauthenticationOptions
): Promise<IpAddressAuthentication>;

export interface putOrganizationsMeOptions {
  signal?: AbortSignal;
}
export declare function putOrganizationsMe(
  client: GenesysPKCEClient,
  body: Organization,
  options?: putOrganizationsMeOptions
): Promise<Organization>;

export interface putOrganizationsWhitelistOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function putOrganizationsWhitelist(
  client: GenesysPKCEClient,
  body: OrgWhitelistSettings,
  options?: putOrganizationsWhitelistOptions
): Promise<OrgWhitelistSettings>;

