import type { GenesysPKCEClient } from './client.min.js';

export interface AvailableTranslations {
  builtin?: string[];
  orgSpecific?: string[];
}

export interface Language {
  /**
   * Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateModified?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The language name.
   */
  name: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * Allowed values: active, inactive, deleted
   */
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

/** Options for {@link deleteLanguage}. */
export interface deleteLanguageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * deleteLanguage calls the DELETE /api/v2/languages/{languageId} endpoint. Delete Language (Deprecated)
 * 
 * This endpoint is deprecated. Please see the Routing API (DELETE /api/v2/routing/languages/{languageId})
 * @deprecated
 */
export declare function deleteLanguage(
  client: GenesysPKCEClient,
  languageId: string,
  options?: deleteLanguageOptions
): Promise<void>;

/** Options for {@link getLanguage}. */
export interface getLanguageOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLanguage calls the GET /api/v2/languages/{languageId} endpoint. Get Language (Deprecated)
 * 
 * This endpoint is deprecated. Please see the Routing API (GET /api/v2/routing/languages/{languageId})
 * @deprecated
 */
export declare function getLanguage(
  client: GenesysPKCEClient,
  languageId: string,
  options?: getLanguageOptions
): Promise<Language>;

/** Options for {@link getLanguages}. */
export interface getLanguagesOptions {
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
   * Ascending or descending sort order
   * Allowed values: ascending, descending
   * Default: ASC
   */
  sortOrder?: "ascending" | "descending";
  /**
   * Name
   */
  name?: string;
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLanguages calls the GET /api/v2/languages endpoint. Get the list of supported languages. (Deprecated)
 * 
 * This endpoint is deprecated. Please see the Routing API (GET /api/v2/routing/languages)
 * @deprecated
 */
export declare function getLanguages(
  client: GenesysPKCEClient,
  options?: getLanguagesOptions
): Promise<LanguageEntityListing>;

/**
 * getLanguagesAllPages calls the GET /api/v2/languages endpoint for every page and returns all entities. Get the list of supported languages. (Deprecated)
 * 
 * This endpoint is deprecated. Please see the Routing API (GET /api/v2/routing/languages)
 * @deprecated
 */
export declare function getLanguagesAllPages(
  client: GenesysPKCEClient,
  options?: getLanguagesOptions
): Promise<Language[]>;

/** Options for {@link getLanguagesTranslations}. */
export interface getLanguagesTranslationsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLanguagesTranslations calls the GET /api/v2/languages/translations endpoint. Get all available languages for translation
 */
export declare function getLanguagesTranslations(
  client: GenesysPKCEClient,
  options?: getLanguagesTranslationsOptions
): Promise<AvailableTranslations>;

/** Options for {@link getLanguagesTranslationsBuiltin}. */
export interface getLanguagesTranslationsBuiltinOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLanguagesTranslationsBuiltin calls the GET /api/v2/languages/translations/builtin endpoint. Get the builtin translation for a language
 */
export declare function getLanguagesTranslationsBuiltin(
  client: GenesysPKCEClient,
  language: string,
  options?: getLanguagesTranslationsBuiltinOptions
): Promise<Record<string, Record<string, unknown>>>;

/** Options for {@link getLanguagesTranslationsOrganization}. */
export interface getLanguagesTranslationsOrganizationOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLanguagesTranslationsOrganization calls the GET /api/v2/languages/translations/organization endpoint. Get effective translation for an organization by language
 */
export declare function getLanguagesTranslationsOrganization(
  client: GenesysPKCEClient,
  language: string,
  options?: getLanguagesTranslationsOrganizationOptions
): Promise<Record<string, Record<string, unknown>>>;

/** Options for {@link getLanguagesTranslationsUser}. */
export interface getLanguagesTranslationsUserOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getLanguagesTranslationsUser calls the GET /api/v2/languages/translations/users/{userId} endpoint. Get effective language translation for a user
 */
export declare function getLanguagesTranslationsUser(
  client: GenesysPKCEClient,
  userId: string,
  options?: getLanguagesTranslationsUserOptions
): Promise<Record<string, Record<string, unknown>>>;

/** Options for {@link postLanguages}. */
export interface postLanguagesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postLanguages calls the POST /api/v2/languages endpoint. Create Language (Deprecated)
 * 
 * This endpoint is deprecated. Please see the Routing API. (POST /api/v2/routing/languages
 * @deprecated
 */
export declare function postLanguages(
  client: GenesysPKCEClient,
  body: Language,
  options?: postLanguagesOptions
): Promise<Language>;

