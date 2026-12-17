import type { GenesysPKCEClient } from './client.min.js';

export interface Coretype {
  /**
   * A boolean indicating if the core type's version is the current one in use by the system
   */
  current?: boolean;
  /**
   * The date the core type was created. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  dateCreated?: string;
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * Specific to the "tag" core type, this is an array of strings naming the tag item fields of the core type subject to validation
   */
  itemValidationFields?: string[];
  /**
   * A structure denoting the system-imposed minimum and maximum string length for string-array based core types such as "tag" and "enum".  Forexample, the validationLimits for a schema field using a tag core type specify the min/max values for a minimum string length (minLength) constraint supplied by a schema author on individual tags.  Similarly, the maxLength's min/max specifies maximum string length constraint supplied by a schema author for the same field's tags.
   */
  itemValidationLimits?: ItemValidationLimits;
  name?: string;
  /**
   * The core type's built-in schema
   */
  schema?: Schema;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
  /**
   * An array of strings naming the fields of the core type subject to validation.  Validation constraints are specified by a schema author using the core type.
   */
  validationFields?: string[];
  /**
   * A structure denoting the system-imposed minimum and maximum string length (for text-based core types) or numeric values (for number-based) core types.  For example, the validationLimits for a text-based core type specify the min/max values for a minimum string length (minLength) constraint supplied by a schemaauthor on a text field.  Similarly, the maxLength's min/max specifies maximum string length constraint supplied by a schema author for the same field.
   */
  validationLimits?: ValidationLimits;
  /**
   * A positive integer denoting the core type's version
   */
  version?: number;
}

export interface CoretypeListing {
  entities?: Coretype[];
  selfUri?: string;
  total?: number;
}

export interface ItemValidationLimits {
  /**
   * A structure denoting the system-imposed minimum and maximum string length (for text-based core types) or numeric values (for number-based) core types.  For example, the validationLimits for a text-based core type specify the min/max values for a minimum string length (minLength) constraint supplied by a schemaauthor on a text field.  Similarly, the maxLength's min/max specifies maximum string length constraint supplied by a schema author for the same field.
   */
  maxLength: MaxLength;
  /**
   * A structure denoting the system-imposed minimum string length (for text-based core types) or numeric values (for number-based) core types.  For example, the validationLimits for a text-based core type specify the min/max values for a minimum string length (minLength) constraint supplied by a schemaauthor on a text field.  Similarly, the maxLength's min/max specifies maximum string length constraint supplied by a schema author for the same field.
   */
  minLength: MinLength;
}

export interface Items {
  pattern?: string;
  type?: string;
}

export interface MaxLength {
  /**
   * A non-negative integer for a text-based schema field denoting the maximum largest string the field can contain for a schema instance.
   */
  max: number;
  /**
   * A non-negative integer for a text-based schema field denoting the minimum largest length string the field can contain for a schema instance.
   */
  min: number;
}

export interface MinLength {
  /**
   * A non-negative integer for a text-based schema field denoting the maximum smallest length string the field can contain for a schema instance.
   */
  max: number;
  /**
   * A non-negative integer for a text-based schema field denoting the minimum smallest length a string field can contain for a schema instance.
   */
  min: number;
}

export interface Schema {
  /**
   * A core type's description
   * @readonly
   */
  description?: string;
  /**
   * Denotes the type and pattern of the items in an enum core type
   * @readonly
   */
  items?: Items;
  /**
   * For the "date" and "datetime" core types, denotes the regex prescribing the allowable date/datetime format
   * @readonly
   */
  pattern?: string;
  /**
   * A core type's title
   * @readonly
   */
  title?: string;
  /**
   * An array of fundamental JSON Schema primitive types on which the core type is based
   * @readonly
   */
  type?: string[];
}

export interface SchemaQuantityLimits {
  /**
   * The globally unique identifier for the object.
   * @readonly
   */
  id?: string;
  /**
   * The maximum number of schema field description characters allowed.
   * @readonly
   */
  maxFieldDescriptionCharacters?: number;
  /**
   * The maximum number of schema field name characters allowed.
   * @readonly
   */
  maxFieldNameCharacters?: number;
  /**
   * The maximum number of schema field title characters allowed.
   * @readonly
   */
  maxFieldTitleCharacters?: number;
  /**
   * The maximum number of schema fields allowed per organization across all of their schemas.
   * @readonly
   */
  maxNumberOfFieldsPerOrg?: number;
  /**
   * The maximum number of schema fields allowed per schema.
   * @readonly
   */
  maxNumberOfFieldsPerSchema?: number;
  /**
   * The maximum number of schema allowed per org.
   * @readonly
   */
  maxNumberOfSchemasPerOrg?: number;
  /**
   * The maximum number of schema description characters allowed.
   * @readonly
   */
  maxSchemaDescriptionCharacters?: number;
  /**
   * The maximum number of schema name characters allowed.
   * @readonly
   */
  maxSchemaNameCharacters?: number;
  /**
   * The minimum number of schema field description characters allowed.
   * @readonly
   */
  minFieldDescriptionCharacters?: number;
  /**
   * The minimum number of schema field name characters allowed.
   * @readonly
   */
  minFieldNameCharacters?: number;
  /**
   * The minimum number of schema field title characters allowed.
   * @readonly
   */
  minFieldTitleCharacters?: number;
  /**
   * The minimum number of schema description characters allowed.
   * @readonly
   */
  minSchemaDescriptionCharacters?: number;
  /**
   * The minimum number of schema name characters allowed.
   * @readonly
   */
  minSchemaNameCharacters?: number;
  name?: string;
  /**
   * The URI for this object
   * @readonly
   */
  selfUri?: string;
}

export interface ValidationLimits {
  maxItems?: MaxLength;
  maxLength?: MaxLength;
  maximum?: MaxLength;
  minItems?: MinLength;
  minLength?: MinLength;
  minimum?: MinLength;
}

/** Options for {@link getDataextensionsCoretype}. */
export interface getDataextensionsCoretypeOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getDataextensionsCoretype calls the GET /api/v2/dataextensions/coretypes/{coretypeName} endpoint. Get a specific named core type.
 */
export declare function getDataextensionsCoretype(
  client: GenesysPKCEClient,
  coretypeName: "text" | "longtext" | "url" | "identifier" | "enum" | "date" | "datetime" | "integer" | "number" | "checkbox" | "tag",
  options?: getDataextensionsCoretypeOptions
): Promise<Coretype>;

/** Options for {@link getDataextensionsCoretypes}. */
export interface getDataextensionsCoretypesOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getDataextensionsCoretypes calls the GET /api/v2/dataextensions/coretypes endpoint. Get the core types from which all schemas are built.
 */
export declare function getDataextensionsCoretypes(
  client: GenesysPKCEClient,
  options?: getDataextensionsCoretypesOptions
): Promise<CoretypeListing>;

/** Options for {@link getDataextensionsLimits}. */
export interface getDataextensionsLimitsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * getDataextensionsLimits calls the GET /api/v2/dataextensions/limits endpoint. Get quantitative limits on schemas
 */
export declare function getDataextensionsLimits(
  client: GenesysPKCEClient,
  options?: getDataextensionsLimitsOptions
): Promise<SchemaQuantityLimits>;

