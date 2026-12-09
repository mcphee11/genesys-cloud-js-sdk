import type { GenesysPKCEClient } from './client.min.js';

export interface Coretype {
  current?: boolean;
  dateCreated?: string;
  id?: string;
  itemValidationFields?: string[];
  itemValidationLimits?: ItemValidationLimits;
  name?: string;
  schema?: Schema;
  selfUri?: string;
  validationFields?: string[];
  validationLimits?: ValidationLimits;
  version?: number;
}

export interface CoretypeListing {
  entities?: Coretype[];
  selfUri?: string;
  total?: number;
}

export interface ItemValidationLimits {
  maxLength: MaxLength;
  minLength: MinLength;
}

export interface Items {
  pattern?: string;
  type?: string;
}

export interface MaxLength {
  max: number;
  min: number;
}

export interface MinLength {
  max: number;
  min: number;
}

export interface Schema {
  description?: string;
  items?: Items;
  pattern?: string;
  title?: string;
  type?: string[];
}

export interface SchemaQuantityLimits {
  id?: string;
  maxFieldDescriptionCharacters?: number;
  maxFieldNameCharacters?: number;
  maxFieldTitleCharacters?: number;
  maxNumberOfFieldsPerOrg?: number;
  maxNumberOfFieldsPerSchema?: number;
  maxNumberOfSchemasPerOrg?: number;
  maxSchemaDescriptionCharacters?: number;
  maxSchemaNameCharacters?: number;
  minFieldDescriptionCharacters?: number;
  minFieldNameCharacters?: number;
  minFieldTitleCharacters?: number;
  minSchemaDescriptionCharacters?: number;
  minSchemaNameCharacters?: number;
  name?: string;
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

export interface getDataextensionsCoretypeOptions {
  signal?: AbortSignal;
}
export declare function getDataextensionsCoretype(
  client: GenesysPKCEClient,
  coretypeName: string,
  options?: getDataextensionsCoretypeOptions
): Promise<Coretype>;

export interface getDataextensionsCoretypesOptions {
  signal?: AbortSignal;
}
export declare function getDataextensionsCoretypes(
  client: GenesysPKCEClient,
  options?: getDataextensionsCoretypesOptions
): Promise<CoretypeListing>;

export interface getDataextensionsLimitsOptions {
  signal?: AbortSignal;
}
export declare function getDataextensionsLimits(
  client: GenesysPKCEClient,
  options?: getDataextensionsLimitsOptions
): Promise<SchemaQuantityLimits>;

