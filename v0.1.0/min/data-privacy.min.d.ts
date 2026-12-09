import type { GenesysPKCEClient } from './client.min.js';

export interface MaskingRule {
  dateCreated?: string;
  dateModified?: string;
  definition: string;
  description?: string;
  direction?: "inbound" | "outbound";
  enabled: boolean;
  id?: string;
  integrations?: string[];
  name: string;
  substituteCharacter: string;
  type: "Custom" | "Predefined" | "Default";
}

export interface MaskingRuleListing {
  entities?: MaskingRule[];
}

export interface MaskingRuleValidateRequest {
  definition: string;
  text: string;
}

export interface MaskingRuleValidateResponse {
  maskedText?: string;
  valid?: boolean;
  validationMessage?: string;
}

export interface deleteDataprivacyMaskingruleOptions {
  signal?: AbortSignal;
}
export declare function deleteDataprivacyMaskingrule(
  client: GenesysPKCEClient,
  ruleId: string,
  options?: deleteDataprivacyMaskingruleOptions
): Promise<void>;

export interface getDataprivacyMaskingruleOptions {
  signal?: AbortSignal;
}
export declare function getDataprivacyMaskingrule(
  client: GenesysPKCEClient,
  ruleId: string,
  options?: getDataprivacyMaskingruleOptions
): Promise<MaskingRule>;

export interface getDataprivacyMaskingrulesOptions {
  signal?: AbortSignal;
}
export declare function getDataprivacyMaskingrules(
  client: GenesysPKCEClient,
  options?: getDataprivacyMaskingrulesOptions
): Promise<MaskingRuleListing>;

export interface patchDataprivacyMaskingruleOptions {
  signal?: AbortSignal;
}
export declare function patchDataprivacyMaskingrule(
  client: GenesysPKCEClient,
  ruleId: string,
  body: MaskingRule,
  options?: patchDataprivacyMaskingruleOptions
): Promise<MaskingRule>;

export interface postDataprivacyMaskingrulesOptions {
  signal?: AbortSignal;
}
export declare function postDataprivacyMaskingrules(
  client: GenesysPKCEClient,
  body: MaskingRule,
  options?: postDataprivacyMaskingrulesOptions
): Promise<MaskingRule>;

export interface postDataprivacyMaskingrulesValidateOptions {
  signal?: AbortSignal;
}
export declare function postDataprivacyMaskingrulesValidate(
  client: GenesysPKCEClient,
  body: MaskingRuleValidateRequest,
  options?: postDataprivacyMaskingrulesValidateOptions
): Promise<MaskingRuleValidateResponse>;

