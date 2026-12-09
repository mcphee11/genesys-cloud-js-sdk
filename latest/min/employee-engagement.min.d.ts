import type { GenesysPKCEClient } from './client.min.js';

export interface Celebration {
  createdBy?: UserReference;
  dateCreated?: string;
  id?: string;
  note?: string;
  recipient?: UserReference;
  selfUri?: string;
  sourceEntity?: SourceEntity;
  title?: string;
  type?: "Recognition" | "ContestComplete";
}

export interface CelebrationStateParam {
  state?: "Displayed";
}

export interface ContestCompleteData {
  anonymization?: "NoAnonymization" | "All" | "AllExceptTop";
  dateEnd?: string;
  metrics?: ContestDataMetrics[];
  prizes?: ContestDataPrizes[];
  winners?: ContestDataWinners[];
}

export interface ContestCompleteDataScore {
  score?: number;
}

export interface ContestDataMetrics {
  id?: string;
  name?: string;
  selfUri?: string;
}

export interface ContestDataPrizes {
  imageId?: string;
  name?: string;
  tier?: number;
}

export interface ContestDataWinners {
  contestScore?: ContestCompleteDataScore;
  tier?: number;
  users?: ContestDataWinnersUsers[];
  winnersCount?: number;
}

export interface ContestDataWinnersUsers {
  id?: string;
  rank?: number;
  selfUri?: string;
}

export interface CreateRecognition {
  contextId?: string;
  contextType?: "Interaction" | "Insights" | "Development" | "Scorecard";
  note?: string;
  recipientId: string;
  title: string;
  type: "ThankYou" | "Congratulations" | "HighPerformance" | "CompanyValues";
}

export interface GetCelebrationListing {
  entities?: Celebration[];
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

export interface Recognition {
  contextId?: string;
  contextType?: "Interaction" | "Insights" | "Development" | "Scorecard";
  createdBy?: UserReference;
  dateAcknowledged?: string;
  dateCreated?: string;
  dateDisplayed?: string;
  id?: string;
  note?: string;
  recipient?: UserReference;
  selfUri?: string;
  title?: string;
  type?: "ThankYou" | "Congratulations" | "HighPerformance" | "CompanyValues";
}

export interface RecognitionBase {
  contextId?: string;
  contextType?: "Interaction" | "Insights" | "Development" | "Scorecard";
  createdBy?: UserReference;
  dateCreated?: string;
  id?: string;
  note?: string;
  recipient?: UserReference;
  selfUri?: string;
  title?: string;
  type?: "ThankYou" | "Congratulations" | "HighPerformance" | "CompanyValues";
}

export interface Recognitions {
  entities?: Recognition[];
  pageCount?: number;
  pageNumber?: number;
  pageSize?: number;
  total?: number;
}

export interface SourceEntity {
  contestCompleteData?: ContestCompleteData;
  id?: string;
  selfUri?: string;
  type?: "ThankYou" | "Congratulations" | "HighPerformance" | "CompanyValues" | "Competition" | "Race" | "Raffle" | "TeamGoal";
}

export interface UserReference {
  id?: string;
  selfUri?: string;
}

export interface deleteEmployeeengagementCelebrationOptions {
  signal?: AbortSignal;
}
export declare function deleteEmployeeengagementCelebration(
  client: GenesysPKCEClient,
  celebrationId: string,
  options?: deleteEmployeeengagementCelebrationOptions
): Promise<void>;

export interface getEmployeeengagementCelebrationsOptions {
  pageNumber?: number;
  pageSize?: number;
  signal?: AbortSignal;
}
export declare function getEmployeeengagementCelebrations(
  client: GenesysPKCEClient,
  options?: getEmployeeengagementCelebrationsOptions
): Promise<GetCelebrationListing>;

export declare function getEmployeeengagementCelebrationsAllPages(
  client: GenesysPKCEClient,
  options?: getEmployeeengagementCelebrationsOptions
): Promise<Celebration[]>;

export interface getEmployeeengagementRecognitionOptions {
  signal?: AbortSignal;
}
export declare function getEmployeeengagementRecognition(
  client: GenesysPKCEClient,
  recognitionId: string,
  options?: getEmployeeengagementRecognitionOptions
): Promise<Recognition>;

export interface getEmployeeengagementRecognitionsOptions {
  direction?: string;
  recipient?: string;
  dateStart?: string;
  dateEnd?: string;
  pageSize?: number;
  pageNumber?: number;
  signal?: AbortSignal;
}
export declare function getEmployeeengagementRecognitions(
  client: GenesysPKCEClient,
  options?: getEmployeeengagementRecognitionsOptions
): Promise<Recognitions>;

export declare function getEmployeeengagementRecognitionsAllPages(
  client: GenesysPKCEClient,
  options?: getEmployeeengagementRecognitionsOptions
): Promise<Recognition[]>;

export interface patchEmployeeengagementCelebrationOptions {
  signal?: AbortSignal;
}
export declare function patchEmployeeengagementCelebration(
  client: GenesysPKCEClient,
  celebrationId: string,
  body: CelebrationStateParam,
  options?: patchEmployeeengagementCelebrationOptions
): Promise<void>;

export interface postEmployeeengagementRecognitionsOptions {
  signal?: AbortSignal;
}
export declare function postEmployeeengagementRecognitions(
  client: GenesysPKCEClient,
  body: CreateRecognition,
  options?: postEmployeeengagementRecognitionsOptions
): Promise<RecognitionBase>;

