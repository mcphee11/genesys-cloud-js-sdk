import type { GenesysPKCEClient } from './client.min.js';

export interface DefaultGreetingList {
  createdBy?: string;
  createdDate?: string;
  greetings?: Record<string, Greeting>;
  id?: string;
  modifiedBy?: string;
  modifiedDate?: string;
  name?: string;
  owner?: GreetingOwner;
  ownerType?: "USER" | "ORGANIZATION" | "GROUP";
  selfUri?: string;
}

export interface DomainEntity {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface DomainEntityListing {
  entities?: DomainEntity[];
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

export interface Greeting {
  audioFile?: GreetingAudioFile;
  audioTTS?: string;
  createdBy?: string;
  createdDate?: string;
  id?: string;
  modifiedBy?: string;
  modifiedDate?: string;
  name?: string;
  owner: DomainEntity;
  ownerType: "USER" | "ORGANIZATION" | "GROUP";
  selfUri?: string;
  type: "STATION" | "VOICEMAIL" | "NAME";
}

export interface GreetingAudioFile {
  durationMilliseconds?: number;
  selfUri?: string;
  sizeBytes?: number;
}

export interface GreetingListing {
  entities?: Greeting[];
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

export interface GreetingMediaInfo {
  id?: string;
  mediaFileUri?: string;
  mediaImageUri?: string;
}

export interface GreetingOwner {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface deleteGreetingOptions {
  signal?: AbortSignal;
}
export declare function deleteGreeting(
  client: GenesysPKCEClient,
  greetingId: string,
  options?: deleteGreetingOptions
): Promise<void>;

export interface getGreetingOptions {
  signal?: AbortSignal;
}
export declare function getGreeting(
  client: GenesysPKCEClient,
  greetingId: string,
  options?: getGreetingOptions
): Promise<Greeting>;

export interface getGreetingDownloadsOptions {
  formatId?: string;
  signal?: AbortSignal;
}
export declare function getGreetingDownloads(
  client: GenesysPKCEClient,
  greetingId: string,
  options?: getGreetingDownloadsOptions
): Promise<GreetingMediaInfo>;

export interface getGreetingGroupsDownloadsOptions {
  formatId?: string;
  signal?: AbortSignal;
}
export declare function getGreetingGroupsDownloads(
  client: GenesysPKCEClient,
  greetingId: string,
  options?: getGreetingGroupsDownloadsOptions
): Promise<GreetingMediaInfo>;

export interface getGreetingMediaOptions {
  formatId?: string;
  signal?: AbortSignal;
}
export declare function getGreetingMedia(
  client: GenesysPKCEClient,
  greetingId: string,
  options?: getGreetingMediaOptions
): Promise<GreetingMediaInfo>;

export interface getGreetingUsersDownloadsOptions {
  formatId?: string;
  signal?: AbortSignal;
}
export declare function getGreetingUsersDownloads(
  client: GenesysPKCEClient,
  greetingId: string,
  options?: getGreetingUsersDownloadsOptions
): Promise<GreetingMediaInfo>;

export interface getGreetingsOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getGreetings(
  client: GenesysPKCEClient,
  options?: getGreetingsOptions
): Promise<DomainEntityListing>;

export declare function getGreetingsAllPages(
  client: GenesysPKCEClient,
  options?: getGreetingsOptions
): Promise<DomainEntity[]>;

export interface getGreetingsDefaultsOptions {
  signal?: AbortSignal;
}
export declare function getGreetingsDefaults(
  client: GenesysPKCEClient,
  options?: getGreetingsDefaultsOptions
): Promise<DefaultGreetingList>;

export interface getGroupGreetingsOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getGroupGreetings(
  client: GenesysPKCEClient,
  groupId: string,
  options?: getGroupGreetingsOptions
): Promise<GreetingListing>;

export declare function getGroupGreetingsAllPages(
  client: GenesysPKCEClient,
  groupId: string,
  options?: getGroupGreetingsOptions
): Promise<Greeting[]>;

export interface getGroupGreetingsDefaultsOptions {
  signal?: AbortSignal;
}
export declare function getGroupGreetingsDefaults(
  client: GenesysPKCEClient,
  groupId: string,
  options?: getGroupGreetingsDefaultsOptions
): Promise<DefaultGreetingList>;

export interface getUserGreetingsOptions {
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getUserGreetings(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserGreetingsOptions
): Promise<DomainEntityListing>;

export declare function getUserGreetingsAllPages(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserGreetingsOptions
): Promise<DomainEntity[]>;

export interface getUserGreetingsDefaultsOptions {
  signal?: AbortSignal;
}
export declare function getUserGreetingsDefaults(
  client: GenesysPKCEClient,
  userId: string,
  options?: getUserGreetingsDefaultsOptions
): Promise<DefaultGreetingList>;

export interface postGreetingsOptions {
  signal?: AbortSignal;
}
export declare function postGreetings(
  client: GenesysPKCEClient,
  body: Greeting,
  options?: postGreetingsOptions
): Promise<Greeting>;

export interface postGroupGreetingsOptions {
  signal?: AbortSignal;
}
export declare function postGroupGreetings(
  client: GenesysPKCEClient,
  groupId: string,
  body: Greeting,
  options?: postGroupGreetingsOptions
): Promise<Greeting>;

export interface postUserGreetingsOptions {
  signal?: AbortSignal;
}
export declare function postUserGreetings(
  client: GenesysPKCEClient,
  userId: string,
  body: Greeting,
  options?: postUserGreetingsOptions
): Promise<Greeting>;

export interface putGreetingOptions {
  signal?: AbortSignal;
}
export declare function putGreeting(
  client: GenesysPKCEClient,
  greetingId: string,
  body: Greeting,
  options?: putGreetingOptions
): Promise<Greeting>;

export interface putGreetingsDefaultsOptions {
  signal?: AbortSignal;
}
export declare function putGreetingsDefaults(
  client: GenesysPKCEClient,
  body: DefaultGreetingList,
  options?: putGreetingsDefaultsOptions
): Promise<DefaultGreetingList>;

export interface putGroupGreetingsDefaultsOptions {
  signal?: AbortSignal;
}
export declare function putGroupGreetingsDefaults(
  client: GenesysPKCEClient,
  groupId: string,
  body: DefaultGreetingList,
  options?: putGroupGreetingsDefaultsOptions
): Promise<DefaultGreetingList>;

export interface putUserGreetingsDefaultsOptions {
  signal?: AbortSignal;
}
export declare function putUserGreetingsDefaults(
  client: GenesysPKCEClient,
  userId: string,
  body: DefaultGreetingList,
  options?: putUserGreetingsDefaultsOptions
): Promise<DefaultGreetingList>;

