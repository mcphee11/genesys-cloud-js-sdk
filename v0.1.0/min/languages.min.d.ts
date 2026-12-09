import type { GenesysPKCEClient } from './client.min.js';

export interface AvailableTranslations {
  builtin?: string[];
  orgSpecific?: string[];
}

export interface Language {
  dateModified?: string;
  id?: string;
  name: string;
  selfUri?: string;
  state?: "active" | "inactive" | "deleted";
  version?: string;
}

export interface LanguageEntityListing {
  entities?: Language[];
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

export interface deleteLanguageOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function deleteLanguage(
  client: GenesysPKCEClient,
  languageId: string,
  options?: deleteLanguageOptions
): Promise<void>;

export interface getLanguageOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getLanguage(
  client: GenesysPKCEClient,
  languageId: string,
  options?: getLanguageOptions
): Promise<Language>;

export interface getLanguagesOptions {
  pageSize?: number;
  pageNumber?: number;
  sortOrder?: string;
  name?: string;
  signal?: AbortSignal;
}
/** @deprecated */
export declare function getLanguages(
  client: GenesysPKCEClient,
  options?: getLanguagesOptions
): Promise<LanguageEntityListing>;

/** @deprecated */
export declare function getLanguagesAllPages(
  client: GenesysPKCEClient,
  options?: getLanguagesOptions
): Promise<Language[]>;

export interface getLanguagesTranslationsOptions {
  signal?: AbortSignal;
}
export declare function getLanguagesTranslations(
  client: GenesysPKCEClient,
  options?: getLanguagesTranslationsOptions
): Promise<AvailableTranslations>;

export interface getLanguagesTranslationsBuiltinOptions {
  signal?: AbortSignal;
}
export declare function getLanguagesTranslationsBuiltin(
  client: GenesysPKCEClient,
  language: string,
  options?: getLanguagesTranslationsBuiltinOptions
): Promise<Record<string, Record<string, unknown>>>;

export interface getLanguagesTranslationsOrganizationOptions {
  signal?: AbortSignal;
}
export declare function getLanguagesTranslationsOrganization(
  client: GenesysPKCEClient,
  language: string,
  options?: getLanguagesTranslationsOrganizationOptions
): Promise<Record<string, Record<string, unknown>>>;

export interface getLanguagesTranslationsUserOptions {
  signal?: AbortSignal;
}
export declare function getLanguagesTranslationsUser(
  client: GenesysPKCEClient,
  userId: string,
  options?: getLanguagesTranslationsUserOptions
): Promise<Record<string, Record<string, unknown>>>;

export interface postLanguagesOptions {
  signal?: AbortSignal;
}
/** @deprecated */
export declare function postLanguages(
  client: GenesysPKCEClient,
  body: Language,
  options?: postLanguagesOptions
): Promise<Language>;

