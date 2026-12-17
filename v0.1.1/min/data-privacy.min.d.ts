import type { GenesysPKCEClient } from './client.min.js';

export interface MaskingRule {
  /**
   * Date when the rule was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateCreated?: string;
  /**
   * Date when the rule was modified. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   * @readonly
   */
  dateModified?: string;
  /**
   * Definition of masking rule (a valid regex or builtin AI based mask name).
   */
  definition: string;
  /**
   * Description about masking rule.
   */
  description?: string;
  /**
   * inbound/outbound
   * Allowed values: inbound, outbound
   */
  direction?: "inbound" | "outbound";
  /**
   * True/False
   */
  enabled: boolean;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Associated integration channels
   */
  integrations?: string[];
  /**
   * Masking rule name.
   */
  name: string;
  /**
   * Replacement character for masked text character.
   */
  substituteCharacter: string;
  /**
   * Masking rule type
   * Allowed values: Custom, Predefined, Default
   */
  type: "Custom" | "Predefined" | "Default";
}

export interface MaskingRuleListing {
  entities?: MaskingRule[];
}

export interface MaskingRuleValidateRequest {
  /**
   * Regex to be applied
   */
  definition: string;
  /**
   * Text to mask.
   */
  text: string;
}

export interface MaskingRuleValidateResponse {
  /**
   * Masked text.
   * @readonly
   */
  maskedText?: string;
  /**
   * is masking rule definition valid?
   * @readonly
   */
  valid?: boolean;
  /**
   * Validation message.
   * @readonly
   */
  validationMessage?: string;
}

/** Options for {@link deleteDataprivacyMaskingrule}. */
export interface deleteDataprivacyMaskingruleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteDataprivacyMaskingrule calls the DELETE /api/v2/dataprivacy/maskingrules/{ruleId} endpoint. Delete a masking rule.
 */
export declare function deleteDataprivacyMaskingrule(
  client: GenesysPKCEClient,
  ruleId: string,
  options?: deleteDataprivacyMaskingruleOptions
): Promise<void>;

/** Options for {@link getDataprivacyMaskingrule}. */
export interface getDataprivacyMaskingruleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getDataprivacyMaskingrule calls the GET /api/v2/dataprivacy/maskingrules/{ruleId} endpoint. Fetch details about a masking rule.
 */
export declare function getDataprivacyMaskingrule(
  client: GenesysPKCEClient,
  ruleId: string,
  options?: getDataprivacyMaskingruleOptions
): Promise<MaskingRule>;

/** Options for {@link getDataprivacyMaskingrules}. */
export interface getDataprivacyMaskingrulesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getDataprivacyMaskingrules calls the GET /api/v2/dataprivacy/maskingrules endpoint. Retrieve the list of masking rules.
 */
export declare function getDataprivacyMaskingrules(
  client: GenesysPKCEClient,
  options?: getDataprivacyMaskingrulesOptions
): Promise<MaskingRuleListing>;

/** Options for {@link patchDataprivacyMaskingrule}. */
export interface patchDataprivacyMaskingruleOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * patchDataprivacyMaskingrule calls the PATCH /api/v2/dataprivacy/maskingrules/{ruleId} endpoint. Update information about a masking rule.
 */
export declare function patchDataprivacyMaskingrule(
  client: GenesysPKCEClient,
  ruleId: string,
  body: MaskingRule,
  options?: patchDataprivacyMaskingruleOptions
): Promise<MaskingRule>;

/** Options for {@link postDataprivacyMaskingrules}. */
export interface postDataprivacyMaskingrulesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postDataprivacyMaskingrules calls the POST /api/v2/dataprivacy/maskingrules endpoint. Create a new masking rule resource.
 */
export declare function postDataprivacyMaskingrules(
  client: GenesysPKCEClient,
  body: MaskingRule,
  options?: postDataprivacyMaskingrulesOptions
): Promise<MaskingRule>;

/** Options for {@link postDataprivacyMaskingrulesValidate}. */
export interface postDataprivacyMaskingrulesValidateOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postDataprivacyMaskingrulesValidate calls the POST /api/v2/dataprivacy/maskingrules/validate endpoint. Validate masking before creating.
 */
export declare function postDataprivacyMaskingrulesValidate(
  client: GenesysPKCEClient,
  body: MaskingRuleValidateRequest,
  options?: postDataprivacyMaskingrulesValidateOptions
): Promise<MaskingRuleValidateResponse>;

