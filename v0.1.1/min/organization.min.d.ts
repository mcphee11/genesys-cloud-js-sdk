import type { GenesysPKCEClient } from './client.min.js';

export interface ApprovalNamespace {
  /**
   * The namespace of the associated approvers.
   * Allowed values: agent.assistant, agentic.intent.classifier, agentic.virtual.agents, ai.inference, analytics.agents, analytics.alerting, analytics.data.extraction, analytics, analytics.realtime, analytics.reporting.settings, anomaly.detection, architect, audiohook, audiohook.monitor, audit, auth.api, authorization, automation.testing, bots, bots.voice, business.rules, callback, case.management, cobrowse, content.management, conversation, copilot, dataactions, datatables, directory, dsar, email, employee.engagement, event.orchestration, external.contacts, external.events.data.ingestion, gamification, gcv, gdpr, groups, guides, historical.adherence, infrastructureascode, integrations, intent.miner, internal.messaging, journey, knowledge, language.understanding, learning, limit.registry, marketplace, mcp.analytics.aggregates, mcp, media.communications, messaging, micro.frontend, multi.org, notifications, onboarding, organization.notice, outbound, platform.api, predictive.routing, presence, quality, recording, response.management, routing, scim, screen.monitoring, sda, search, secondary.automation.testing, skills, social.media, speech.and.text.analytics, speech.integration, supportability, task.management, telephony.configuration, usage, users, users.rules, video, voice.transcription, web.deployments, web.messaging, webchat, webhooks, workforce.management.adherence, workforce.management.agent.availability, workforce.management.forecast, workforce.management, workforce.management.scheduling.preferences, workforce.management.self.schedule, workforce.management.shift.trading, system
   * @readonly
   */
  namespace?: string;
  /**
   * The current namespace approval status.
   * Allowed values: Approved, Rejected, Rollback, Pending, Open, SecondaryApprovalNamespacesAdded, ReviewerApproved, ReviewerRejected, ReviewerRollback, ImplementingChange, ChangeImplemented, ImplementingRollback, RollbackImplemented
   * @readonly
   */
  status?: string;
  /**
   * The type of namespace approval.
   * Allowed values: Primary, Secondary, System
   * @readonly
   */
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
  /**
   * Allowed values: agent.assistant, agentic.intent.classifier, agentic.virtual.agents, ai.inference, analytics.agents, analytics.alerting, analytics.data.extraction, analytics, analytics.realtime, analytics.reporting.settings, anomaly.detection, architect, audiohook, audiohook.monitor, audit, auth.api, authorization, automation.testing, bots, bots.voice, business.rules, callback, case.management, cobrowse, content.management, conversation, copilot, dataactions, datatables, directory, dsar, email, employee.engagement, event.orchestration, external.contacts, external.events.data.ingestion, gamification, gcv, gdpr, groups, guides, historical.adherence, infrastructureascode, integrations, intent.miner, internal.messaging, journey, knowledge, language.understanding, learning, limit.registry, marketplace, mcp.analytics.aggregates, mcp, media.communications, messaging, micro.frontend, multi.org, notifications, onboarding, organization.notice, outbound, platform.api, predictive.routing, presence, quality, recording, response.management, routing, scim, screen.monitoring, sda, search, secondary.automation.testing, skills, social.media, speech.and.text.analytics, speech.integration, supportability, task.management, telephony.configuration, usage, users, users.rules, video, voice.transcription, web.deployments, web.messaging, webchat, webhooks, workforce.management.adherence, workforce.management.agent.availability, workforce.management.forecast, workforce.management, workforce.management.scheduling.preferences, workforce.management.self.schedule, workforce.management.shift.trading, system
   */
  namespace?: string;
  value?: number;
}

export interface LimitChangeRequestDetails {
  /**
   * The approval breakdown for this override request.
   * @readonly
   */
  approvalNamespaces?: ApprovalNamespace[];
  /**
   * Current limit value for a given key
   * @readonly
   */
  currentValue?: number;
  /**
   * The date of the limit change request completion (ChangeImplemented, Rejected, or RollbackImplemented. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCompleted?: string;
  /**
   * The date of the limit change request creation. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Description of the need for the limit change request
   */
  description: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Limit key to be overridden (see https://developer.mypurecloud.com/api/rest/v2/organization/limits.html#available_limits)
   */
  key: string;
  /**
   * Namespace the key belongs to (see https://developer.mypurecloud.com/api/rest/v2/organization/limits.html#available_limits)
   * Allowed values: agent.assistant, agentic.intent.classifier, agentic.virtual.agents, ai.inference, analytics.agents, analytics.alerting, analytics.data.extraction, analytics, analytics.realtime, analytics.reporting.settings, anomaly.detection, architect, audiohook, audiohook.monitor, audit, auth.api, authorization, automation.testing, bots, bots.voice, business.rules, callback, case.management, cobrowse, content.management, conversation, copilot, dataactions, datatables, directory, dsar, email, employee.engagement, event.orchestration, external.contacts, external.events.data.ingestion, gamification, gcv, gdpr, groups, guides, historical.adherence, infrastructureascode, integrations, intent.miner, internal.messaging, journey, knowledge, language.understanding, learning, limit.registry, marketplace, mcp.analytics.aggregates, mcp, media.communications, messaging, micro.frontend, multi.org, notifications, onboarding, organization.notice, outbound, platform.api, predictive.routing, presence, quality, recording, response.management, routing, scim, screen.monitoring, sda, search, secondary.automation.testing, skills, social.media, speech.and.text.analytics, speech.integration, supportability, task.management, telephony.configuration, usage, users, users.rules, video, voice.transcription, web.deployments, web.messaging, webchat, webhooks, workforce.management.adherence, workforce.management.agent.availability, workforce.management.forecast, workforce.management, workforce.management.scheduling.preferences, workforce.management.self.schedule, workforce.management.shift.trading, system
   */
  namespace: string;
  /**
   * The reason for rejecting the limit override request
   * Allowed values: AlternativeExists, IncreaseNotRequired, PlatformMisuse, PlatformStability, OtherReason
   * @readonly
   */
  rejectReason?: "AlternativeExists" | "IncreaseNotRequired" | "PlatformMisuse" | "PlatformStability" | "OtherReason";
  /**
   * Requested limit value for a given key
   */
  requestedValue: number;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Current status of the limit change request
   * Allowed values: Approved, Rejected, Rollback, Pending, Open, SecondaryApprovalNamespacesAdded, ReviewerApproved, ReviewerRejected, ReviewerRollback, ImplementingChange, ChangeImplemented, ImplementingRollback, RollbackImplemented
   * @readonly
   */
  status?: string;
  /**
   * List of statuses that a limit change request has gone through
   * @readonly
   */
  statusHistory?: StatusChange[];
  /**
   * The support case url created by Care
   */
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
  /**
   * The list of domains that will be allowed to embed Genesys Cloud applications.
   */
  domainAllowlist?: string[];
  /**
   * Indicates whether the domain allowlist is enabled.
   */
  domainAllowlistEnabled?: boolean;
  /**
   * The list of exempt apis from inactivity timeout.
   */
  inactivityTimeoutExclusions?: string[];
  /**
   * The list of IP addresses that will be allowed to authenticate with Genesys Cloud.
   */
  ipAddressAllowlist?: string[];
  /**
   * Indicates whether multi-factor authentication is required.
   */
  multifactorAuthenticationRequired?: boolean;
  /**
   * The password requirements for the organization.
   */
  passwordRequirements?: PasswordRequirements;
  /**
   * Indicates whether single sign-on is displayed before Genesys Cloud credentials on the login page.
   */
  ssoLoginFirst?: boolean;
  /**
   * The browser storage location used for authentication tokens.
   * Allowed values: persistent, session
   */
  tokenStorageLocation?: "persistent" | "session";
  /**
   * Indicates whether universal logout is enabled for the organization.
   */
  universalLogout?: boolean;
}

export interface OrgWhitelistSettings {
  domainWhitelist?: string[];
  enableWhitelist?: boolean;
}

export interface Organization {
  /**
   * The default country code for this organization. Example: 'US'
   */
  defaultCountryCode?: string;
  /**
   * The default language for this organization. Example: 'en'
   */
  defaultLanguage?: string;
  defaultSiteId?: string;
  domain?: string;
  /**
   * The state of features available for the organization.
   * @readonly
   */
  features?: Record<string, boolean>;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  name?: string;
  /**
   * Organizations Originating Platform.
   * Allowed values: GenesysCloud, PureCloud, PureEngage, PureEngageCloud, PureConnect, PureConnectCloud, Unknown
   * @readonly
   */
  productPlatform?: "GenesysCloud" | "PureCloud" | "PureEngage" | "PureEngageCloud" | "PureConnect" | "PureConnectCloud" | "Unknown";
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The current state. Examples are active, inactive, deleted.
   * Allowed values: active, inactive, deleted
   */
  state?: "active" | "inactive" | "deleted";
  /**
   * Email address where support tickets are sent to.
   */
  supportURI?: string;
  /**
   * The short name for the organization. This field is globally unique and cannot be changed.
   * @readonly
   */
  thirdPartyOrgName?: string;
  thirdPartyURI?: string;
  /**
   * The current version of the organization.
   */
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
  /**
   * The date of this status change. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateStatusChanged?: string;
  /**
   * A short message describing the status change
   * @readonly
   */
  message?: string;
  /**
   * The namespace for the status change
   * Allowed values: agent.assistant, agentic.intent.classifier, agentic.virtual.agents, ai.inference, analytics.agents, analytics.alerting, analytics.data.extraction, analytics, analytics.realtime, analytics.reporting.settings, anomaly.detection, architect, audiohook, audiohook.monitor, audit, auth.api, authorization, automation.testing, bots, bots.voice, business.rules, callback, case.management, cobrowse, content.management, conversation, copilot, dataactions, datatables, directory, dsar, email, employee.engagement, event.orchestration, external.contacts, external.events.data.ingestion, gamification, gcv, gdpr, groups, guides, historical.adherence, infrastructureascode, integrations, intent.miner, internal.messaging, journey, knowledge, language.understanding, learning, limit.registry, marketplace, mcp.analytics.aggregates, mcp, media.communications, messaging, micro.frontend, multi.org, notifications, onboarding, organization.notice, outbound, platform.api, predictive.routing, presence, quality, recording, response.management, routing, scim, screen.monitoring, sda, search, secondary.automation.testing, skills, social.media, speech.and.text.analytics, speech.integration, supportability, task.management, telephony.configuration, usage, users, users.rules, video, voice.transcription, web.deployments, web.messaging, webchat, webhooks, workforce.management.adherence, workforce.management.agent.availability, workforce.management.forecast, workforce.management, workforce.management.scheduling.preferences, workforce.management.self.schedule, workforce.management.shift.trading, system
   * @readonly
   */
  namespace?: string;
  /**
   * The status the change request transitioned from
   * Allowed values: Approved, Rejected, Rollback, Pending, Open, SecondaryApprovalNamespacesAdded, ReviewerApproved, ReviewerRejected, ReviewerRollback, ImplementingChange, ChangeImplemented, ImplementingRollback, RollbackImplemented
   * @readonly
   */
  previousStatus?: string;
  /**
   * The reason for rejecting the limit override request
   * Allowed values: AlternativeExists, IncreaseNotRequired, PlatformMisuse, PlatformStability, OtherReason
   * @readonly
   */
  rejectReason?: "AlternativeExists" | "IncreaseNotRequired" | "PlatformMisuse" | "PlatformStability" | "OtherReason";
  /**
   * The status the change request transitioned to
   * Allowed values: Approved, Rejected, Rollback, Pending, Open, SecondaryApprovalNamespacesAdded, ReviewerApproved, ReviewerRejected, ReviewerRollback, ImplementingChange, ChangeImplemented, ImplementingRollback, RollbackImplemented
   * @readonly
   */
  status?: string;
}

/** Options for {@link getOrganizationsAuthenticationSettings}. */
export interface getOrganizationsAuthenticationSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOrganizationsAuthenticationSettings calls the GET /api/v2/organizations/authentication/settings endpoint. Gets the organization's settings
 */
export declare function getOrganizationsAuthenticationSettings(
  client: GenesysPKCEClient,
  options?: getOrganizationsAuthenticationSettingsOptions
): Promise<OrgAuthSettings>;

/** Options for {@link getOrganizationsEmbeddedintegration}. */
export interface getOrganizationsEmbeddedintegrationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOrganizationsEmbeddedintegration calls the GET /api/v2/organizations/embeddedintegration endpoint. Get the list of domains that will be allowed to embed PureCloud applications
 * 
 * This route is deprecated, please use /api/v2/organizations/authentication/settings instead
 * @deprecated
 */
export declare function getOrganizationsEmbeddedintegration(
  client: GenesysPKCEClient,
  options?: getOrganizationsEmbeddedintegrationOptions
): Promise<EmbeddedIntegration>;

/** Options for {@link getOrganizationsIpaddressauthentication}. */
export interface getOrganizationsIpaddressauthenticationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOrganizationsIpaddressauthentication calls the GET /api/v2/organizations/ipaddressauthentication endpoint. Get organization IP address whitelist settings
 * 
 * This route is deprecated, please use /api/v2/organizations/authentication/settings instead
 * @deprecated
 */
export declare function getOrganizationsIpaddressauthentication(
  client: GenesysPKCEClient,
  options?: getOrganizationsIpaddressauthenticationOptions
): Promise<IpAddressAuthentication>;

/** Options for {@link getOrganizationsLimitsChangerequest}. */
export interface getOrganizationsLimitsChangerequestOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOrganizationsLimitsChangerequest calls the GET /api/v2/organizations/limits/changerequests/{requestId} endpoint. Get a limit change request
 */
export declare function getOrganizationsLimitsChangerequest(
  client: GenesysPKCEClient,
  requestId: string,
  options?: getOrganizationsLimitsChangerequestOptions
): Promise<LimitChangeRequestDetails>;

/** Options for {@link getOrganizationsLimitsChangerequests}. */
export interface getOrganizationsLimitsChangerequestsOptions {
  /**
   * Timestamp indicating the date to begin after when searching for requests.
   */
  after?: number;
  /**
   * Timestamp indicating the date to end before when searching for requests.
   */
  before?: number;
  /**
   * Status of the request to be filtered by
   * Allowed values: Approved, Rejected, Rollback, Pending, Open, SecondaryApprovalNamespacesAdded, ReviewerApproved, ReviewerRejected, ReviewerRollback, ImplementingChange, ChangeImplemented, ImplementingRollback, RollbackImplemented
   */
  status?: string;
  /**
   * Page Size
   * Default: 25
   */
  pageSize?: number;
  /**
   * Which fields, if any, to expand.
   * Allowed values: statusHistory
   */
  expand?: ("statusHistory")[];
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOrganizationsLimitsChangerequests calls the GET /api/v2/organizations/limits/changerequests endpoint. Get the available limit change requests
 * 
 * Timestamp interval defaults to the last 365 days if both query parameters are omitted. If only one parameter is omitted, the interval will default to a 180 day range in the specified direction.
 */
export declare function getOrganizationsLimitsChangerequests(
  client: GenesysPKCEClient,
  options?: getOrganizationsLimitsChangerequestsOptions
): Promise<LimitChangeRequestsEntityListing>;

/** Options for {@link getOrganizationsLimitsDocs}. */
export interface getOrganizationsLimitsDocsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOrganizationsLimitsDocs calls the GET /api/v2/organizations/limits/docs endpoint. Get limit documentation
 */
export declare function getOrganizationsLimitsDocs(
  client: GenesysPKCEClient,
  options?: getOrganizationsLimitsDocsOptions
): Promise<LimitDocumentation>;

/** Options for {@link getOrganizationsLimitsDocsFreetrial}. */
export interface getOrganizationsLimitsDocsFreetrialOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOrganizationsLimitsDocsFreetrial calls the GET /api/v2/organizations/limits/docs/freetrial endpoint. Get free trial limit documentation
 */
export declare function getOrganizationsLimitsDocsFreetrial(
  client: GenesysPKCEClient,
  options?: getOrganizationsLimitsDocsFreetrialOptions
): Promise<FreeTrialLimitDocs>;

/** Options for {@link getOrganizationsLimitsNamespace}. */
export interface getOrganizationsLimitsNamespaceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOrganizationsLimitsNamespace calls the GET /api/v2/organizations/limits/namespaces/{namespaceName} endpoint. Get the effective limits in a namespace for an organization
 */
export declare function getOrganizationsLimitsNamespace(
  client: GenesysPKCEClient,
  namespaceName: string,
  options?: getOrganizationsLimitsNamespaceOptions
): Promise<LimitsEntityListing>;

/** Options for {@link getOrganizationsLimitsNamespaceDefaults}. */
export interface getOrganizationsLimitsNamespaceDefaultsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOrganizationsLimitsNamespaceDefaults calls the GET /api/v2/organizations/limits/namespaces/{namespaceName}/defaults endpoint. Get the default limits in a namespace for an organization
 */
export declare function getOrganizationsLimitsNamespaceDefaults(
  client: GenesysPKCEClient,
  namespaceName: string,
  options?: getOrganizationsLimitsNamespaceDefaultsOptions
): Promise<LimitsEntityListing>;

/** Options for {@link getOrganizationsLimitsNamespaces}. */
export interface getOrganizationsLimitsNamespacesOptions {
  /**
   * Page size
   * Default: 100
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
 * getOrganizationsLimitsNamespaces calls the GET /api/v2/organizations/limits/namespaces endpoint. Get the available limit namespaces
 */
export declare function getOrganizationsLimitsNamespaces(
  client: GenesysPKCEClient,
  options?: getOrganizationsLimitsNamespacesOptions
): Promise<PagedNamespaceListing>;

/** Options for {@link getOrganizationsMe}. */
export interface getOrganizationsMeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOrganizationsMe calls the GET /api/v2/organizations/me endpoint. Get organization.
 */
export declare function getOrganizationsMe(
  client: GenesysPKCEClient,
  options?: getOrganizationsMeOptions
): Promise<Organization>;

/** Options for {@link getOrganizationsWhitelist}. */
export interface getOrganizationsWhitelistOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getOrganizationsWhitelist calls the GET /api/v2/organizations/whitelist endpoint. This route is deprecated, please use /api/v2/organizations/authentication/settings instead
 * @deprecated
 */
export declare function getOrganizationsWhitelist(
  client: GenesysPKCEClient,
  options?: getOrganizationsWhitelistOptions
): Promise<OrgWhitelistSettings>;

/** Options for {@link patchOrganizationsAuthenticationSettings}. */
export interface patchOrganizationsAuthenticationSettingsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchOrganizationsAuthenticationSettings calls the PATCH /api/v2/organizations/authentication/settings endpoint. Update the organization's settings
 */
export declare function patchOrganizationsAuthenticationSettings(
  client: GenesysPKCEClient,
  body: OrgAuthSettings,
  options?: patchOrganizationsAuthenticationSettingsOptions
): Promise<OrgAuthSettings>;

/** Options for {@link patchOrganizationsFeature}. */
export interface patchOrganizationsFeatureOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchOrganizationsFeature calls the PATCH /api/v2/organizations/features/{featureName} endpoint. Update organization
 */
export declare function patchOrganizationsFeature(
  client: GenesysPKCEClient,
  featureName: string,
  body: FeatureState,
  options?: patchOrganizationsFeatureOptions
): Promise<OrganizationFeatures>;

/** Options for {@link putOrganizationsEmbeddedintegration}. */
export interface putOrganizationsEmbeddedintegrationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOrganizationsEmbeddedintegration calls the PUT /api/v2/organizations/embeddedintegration endpoint. Update the list of domains that will be allowed to embed PureCloud applications
 * 
 * This route is deprecated, please use /api/v2/organizations/authentication/settings instead
 * @deprecated
 */
export declare function putOrganizationsEmbeddedintegration(
  client: GenesysPKCEClient,
  body: EmbeddedIntegration,
  options?: putOrganizationsEmbeddedintegrationOptions
): Promise<EmbeddedIntegration>;

/** Options for {@link putOrganizationsIpaddressauthentication}. */
export interface putOrganizationsIpaddressauthenticationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOrganizationsIpaddressauthentication calls the PUT /api/v2/organizations/ipaddressauthentication endpoint. Update organization IP address whitelist settings
 * 
 * This route is deprecated, please use /api/v2/organizations/authentication/settings instead
 * @deprecated
 */
export declare function putOrganizationsIpaddressauthentication(
  client: GenesysPKCEClient,
  body: IpAddressAuthentication,
  options?: putOrganizationsIpaddressauthenticationOptions
): Promise<IpAddressAuthentication>;

/** Options for {@link putOrganizationsMe}. */
export interface putOrganizationsMeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOrganizationsMe calls the PUT /api/v2/organizations/me endpoint. Update organization.
 */
export declare function putOrganizationsMe(
  client: GenesysPKCEClient,
  body: Organization,
  options?: putOrganizationsMeOptions
): Promise<Organization>;

/** Options for {@link putOrganizationsWhitelist}. */
export interface putOrganizationsWhitelistOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * putOrganizationsWhitelist calls the PUT /api/v2/organizations/whitelist endpoint. This route is deprecated, please use /api/v2/organizations/authentication/settings instead
 * @deprecated
 */
export declare function putOrganizationsWhitelist(
  client: GenesysPKCEClient,
  body: OrgWhitelistSettings,
  options?: putOrganizationsWhitelistOptions
): Promise<OrgWhitelistSettings>;

