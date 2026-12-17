import type { GenesysPKCEClient } from './client.min.js';

export interface BillingUsage {
  /**
   * Identifies the billable usage.
   */
  name: string;
  /**
   * The resources for which usage was observed (e.g. license users, devices).
   */
  resources: BillingUsageResource[];
  /**
   * The total amount of usage, expressed as a decimal number in string format.
   */
  totalUsage: string;
}

export interface BillingUsageReport {
  /**
   * The period end date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  endDate: string;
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
   * The period start date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  startDate: string;
  /**
   * Generation status of report
   * Allowed values: InProgress, Complete
   */
  status?: "InProgress" | "Complete";
  /**
   * The usages for the given period.
   */
  usages: BillingUsage[];
}

export interface BillingUsageResource {
  /**
   * The date that the usage was first observed by the billing subsystem. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  date: string;
  /**
   * Identifies the resource (e.g. license user, device).
   */
  name: string;
}

export interface MeteredAppUsageCreate {
  /**
   * The ID of the app.
   */
  appId: string;
  /**
   * A confirmation value assigned to this request for use in debugging or dispute settlement.
   * @readonly
   */
  confirmation?: string;
  /**
   * The date when this usage occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateOccurred: string;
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
   * The quantity of this usage entry.
   */
  usageQuantity: number;
}

export interface NamedEntity {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The name of the object.
   * @readonly
   */
  name?: string;
}

export interface SubscriptionOverviewUsage {
  /**
   * Quantity multiplier for this charge
   */
  bundleQuantity?: string;
  /**
   * UI grouping key
   */
  grouping: string;
  /**
   * Indicates whether the item is cancellable
   */
  isCancellable?: boolean;
  /**
   * A charge from a third party entity
   */
  isThirdParty?: boolean;
  /**
   * Product charge name
   */
  name: string;
  /**
   * Price for usage / overage charge
   */
  overagePrice?: string;
  /**
   * Product part number
   */
  partNumber: string;
  /**
   * Price for prepay charge
   */
  prepayPrice?: string;
  /**
   * Items prepaid for specified period
   */
  prepayQuantity: string;
  /**
   * UI unit of measure
   */
  unitOfMeasureType: string;
  /**
   * Notes about the usage/charge item
   */
  usageNotes?: string;
  /**
   * Usage count for specified period
   */
  usageQuantity: string;
}

export interface TrusteeBillingOverview {
  /**
   * Date-time the billing period ended. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  billingPeriodEndDate?: string;
  /**
   * Date-time the billing period started. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  billingPeriodStartDate?: string;
  /**
   * Date-time the contract was last amended. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  contractAmendmentDate?: string;
  /**
   * Date-time the contract became effective. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  contractEffectiveDate?: string;
  /**
   * Date-time the contract ends. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  contractEndDate?: string;
  /**
   * The currency type.
   */
  currency: string;
  /**
   * The charge short names for products enabled during the specified period.
   */
  enabledProducts: string[];
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  inRampPeriod?: boolean;
  /**
   * Minimum amount that will be charged for the month
   */
  minimumMonthlyAmount?: string;
  name?: string;
  /**
   * Organization
   */
  organization: NamedEntity;
  /**
   * Date-time the ramp period ends. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  rampPeriodEndDate?: string;
  /**
   * Date-time the ramp period starts. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  rampPeriodStartDate?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * The subscription type.
   * Allowed values: ININ, MONTH_TO_MONTH, FREE_TRIAL_MONTH_TO_MONTH, PREPAY_MONTHLY_COMMITMENT, PREPAY, DEV_ORG_MONTH_TO_MONTH, DEV_ORG_PREPAY_MONTHLY_COMMITMENT, DEV_ORG_PREPAY
   */
  subscriptionType: "ININ" | "MONTH_TO_MONTH" | "FREE_TRIAL_MONTH_TO_MONTH" | "PREPAY_MONTHLY_COMMITMENT" | "PREPAY" | "DEV_ORG_MONTH_TO_MONTH" | "DEV_ORG_PREPAY_MONTHLY_COMMITMENT" | "DEV_ORG_PREPAY";
  /**
   * Usages for the specified period.
   */
  usages: SubscriptionOverviewUsage[];
}

/** Options for {@link getBillingReportsBillableusage}. */
export interface getBillingReportsBillableusageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getBillingReportsBillableusage calls the GET /api/v2/billing/reports/billableusage endpoint. Get a report of the billable license usages
 * 
 * Report is of the billable usages (e.g. licenses and devices utilized) for a given period. If response's status is InProgress, wait a few seconds, then try the same request again.
 */
export declare function getBillingReportsBillableusage(
  client: GenesysPKCEClient,
  startDate: string,
  endDate: string,
  options?: getBillingReportsBillableusageOptions
): Promise<BillingUsageReport>;

/** Options for {@link getBillingTrusteebillingoverviewTrustorOrgId}. */
export interface getBillingTrusteebillingoverviewTrustorOrgIdOptions {
  /**
   * 0 for active period (overview data may change until period closes). 1 for prior completed billing period. 2 for two billing cycles prior, and so on.
   * Default: 0
   */
  billingPeriodIndex?: number;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getBillingTrusteebillingoverviewTrustorOrgId calls the GET /api/v2/billing/trusteebillingoverview/{trustorOrgId} endpoint. Get the billing overview for an organization that is managed by a partner.
 * 
 * Tax Disclaimer: Prices returned by this API do not include applicable taxes. It is the responsibility of the customer to pay all taxes that are appropriate in their jurisdiction. See the PureCloud API Documentation in the Developer Center for more information about this API: https://developer.mypurecloud.com/api/rest/v2/
 */
export declare function getBillingTrusteebillingoverviewTrustorOrgId(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  options?: getBillingTrusteebillingoverviewTrustorOrgIdOptions
): Promise<TrusteeBillingOverview>;

/** Options for {@link postBillingVendorusageOrganization}. */
export interface postBillingVendorusageOrganizationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postBillingVendorusageOrganization calls the POST /api/v2/billing/vendorusage/organizations/{organizationId} endpoint. Submit metered app usage data.
 */
export declare function postBillingVendorusageOrganization(
  client: GenesysPKCEClient,
  organizationId: string,
  body: MeteredAppUsageCreate,
  options?: postBillingVendorusageOrganizationOptions
): Promise<MeteredAppUsageCreate>;

