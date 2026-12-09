import type { GenesysPKCEClient } from './client.min.js';

export interface BillingUsage {
  name: string;
  resources: BillingUsageResource[];
  totalUsage: string;
}

export interface BillingUsageReport {
  endDate: string;
  id?: string;
  name?: string;
  selfUri?: string;
  startDate: string;
  status?: "InProgress" | "Complete";
  usages: BillingUsage[];
}

export interface BillingUsageResource {
  date: string;
  name: string;
}

export interface MeteredAppUsageCreate {
  appId: string;
  confirmation?: string;
  dateOccurred: string;
  id?: string;
  name?: string;
  selfUri?: string;
  usageQuantity: number;
}

export interface NamedEntity {
  id?: string;
  name?: string;
}

export interface SubscriptionOverviewUsage {
  bundleQuantity?: string;
  grouping: string;
  isCancellable?: boolean;
  isThirdParty?: boolean;
  name: string;
  overagePrice?: string;
  partNumber: string;
  prepayPrice?: string;
  prepayQuantity: string;
  unitOfMeasureType: string;
  usageNotes?: string;
  usageQuantity: string;
}

export interface TrusteeBillingOverview {
  billingPeriodEndDate?: string;
  billingPeriodStartDate?: string;
  contractAmendmentDate?: string;
  contractEffectiveDate?: string;
  contractEndDate?: string;
  currency: string;
  enabledProducts: string[];
  id?: string;
  inRampPeriod?: boolean;
  minimumMonthlyAmount?: string;
  name?: string;
  organization: NamedEntity;
  rampPeriodEndDate?: string;
  rampPeriodStartDate?: string;
  selfUri?: string;
  subscriptionType: "ININ" | "MONTH_TO_MONTH" | "FREE_TRIAL_MONTH_TO_MONTH" | "PREPAY_MONTHLY_COMMITMENT" | "PREPAY" | "DEV_ORG_MONTH_TO_MONTH" | "DEV_ORG_PREPAY_MONTHLY_COMMITMENT" | "DEV_ORG_PREPAY";
  usages: SubscriptionOverviewUsage[];
}

export interface getBillingReportsBillableusageOptions {
  signal?: AbortSignal;
}
export declare function getBillingReportsBillableusage(
  client: GenesysPKCEClient,
  startDate: string,
  endDate: string,
  options?: getBillingReportsBillableusageOptions
): Promise<BillingUsageReport>;

export interface getBillingTrusteebillingoverviewTrustorOrgIdOptions {
  billingPeriodIndex?: number;
  signal?: AbortSignal;
}
export declare function getBillingTrusteebillingoverviewTrustorOrgId(
  client: GenesysPKCEClient,
  trustorOrgId: string,
  options?: getBillingTrusteebillingoverviewTrustorOrgIdOptions
): Promise<TrusteeBillingOverview>;

export interface postBillingVendorusageOrganizationOptions {
  signal?: AbortSignal;
}
export declare function postBillingVendorusageOrganization(
  client: GenesysPKCEClient,
  organizationId: string,
  body: MeteredAppUsageCreate,
  options?: postBillingVendorusageOrganizationOptions
): Promise<MeteredAppUsageCreate>;

