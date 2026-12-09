import type { GenesysPKCEClient } from './client.min.js';

export interface AudioState {
  canHear?: boolean;
  canSpeak?: boolean;
}

export interface AudioUpdatedEvent {
  audioState: AudioState;
  communicationId: string;
  conversationId: string;
  eventDateTime: string;
  eventId: string;
}

export interface BatchConversationEventRequest {
  audioUpdatedEvents?: AudioUpdatedEvent[];
  communicationAnsweredEvents?: CommunicationAnsweredEvent[];
  communicationDispositionAppliedEvents?: CommunicationDispositionAppliedEvent[];
  communicationEndedEvents?: CommunicationEndedEvent[];
  consultTransferEvents?: ConsultTransferEvent[];
  emailBeginTransmittingEvents?: EmailBeginTransmittingEvent[];
  emailCommunicationAnsweredEvents?: EmailCommunicationAnsweredEvent[];
  emailCommunicationDispositionAppliedEvents?: EmailCommunicationDispositionAppliedEvent[];
  emailCommunicationEndedEvents?: EmailCommunicationEndedEvent[];
  emailCommunicationSentMessageEvents?: EmailCommunicationSentMessageEvent[];
  emailEndTransferEvents?: EmailEndTransferEvent[];
  emailExternalEstablishedEvents?: EmailExternalEstablishedEvent[];
  emailFlowEstablishedEvents?: EmailFlowEstablishedEvent[];
  emailHoldUpdatedEvents?: EmailHoldUpdatedEvent[];
  emailProgressTransferEvents?: EmailProgressTransferEvent[];
  emailRoutingEstablishedEvents?: EmailRoutingEstablishedEvent[];
  emailRoutingTransferEvents?: EmailRoutingTransferEvent[];
  emailUserEstablishedEvents?: EmailUserEstablishedEvent[];
  emailUserTransferEvents?: EmailUserTransferEvent[];
  endConsultTransferEvents?: EndConsultTransferEvent[];
  endTransferEvents?: EndTransferEvent[];
  externalEstablishedEvents?: ExternalEstablishedEvent[];
  holdUpdatedEvents?: HoldUpdatedEvent[];
  ivrEstablishedEvents?: IvrEstablishedEvent[];
  phoneEstablishedEvents?: PhoneEstablishedEvent[];
  phoneTransferEvents?: PhoneTransferEvent[];
  progressConsultTransferEvents?: ProgressConsultTransferEvent[];
  progressTransferEvents?: ProgressTransferEvent[];
  routingEstablishedEvents?: RoutingEstablishedEvent[];
  routingTransferEvents?: RoutingTransferEvent[];
  userEstablishedEvents?: UserEstablishedEvent[];
  userTransferEvents?: UserTransferEvent[];
}

export interface BatchEventResponse {
  errors?: EventError[];
}

export interface BatchPredictiveRoutingCustomKpiAttributionEventRequest {
  customKpiAttributionEvents?: PredictiveRoutingCustomKpiAttributionEvent[];
}

export interface BatchUserPresenceEventRequest {
  userPresenceEvents?: UserPresenceEvent[];
}

export interface BatchUserRoutingStatusEventRequest {
  userRoutingStatusEvents?: UserRoutingStatusEvent[];
}

export interface CommunicationAnsweredEvent {
  communicationId: string;
  conversationId: string;
  eventDateTime: string;
  eventId: string;
}

export interface CommunicationDispositionAppliedEvent {
  code?: string;
  communicationId: string;
  conversationId: string;
  eventDateTime: string;
  eventId: string;
  notes?: string;
  tags?: string[];
}

export interface CommunicationEndedEvent {
  communicationId: string;
  conversationId: string;
  destinationConversationId?: string;
  disconnectType: "Error" | "Peer" | "Self" | "System" | "Transfer" | "TransferACD" | "TransferConference" | "TransferConsult" | "TransferUser";
  eventDateTime: string;
  eventId: string;
}

export interface ConsultTransferEvent {
  conversationId: string;
  destinationCommunicationId: string;
  eventDateTime: string;
  eventId: string;
  initiatingCommunicationId: string;
  objectCommunicationId: string;
}

export interface EmailBeginTransmittingEvent {
  communicationId: string;
  conversationId: string;
  eventDateTime: string;
  eventId: string;
}

export interface EmailCommunicationAnsweredEvent {
  communicationId: string;
  conversationId: string;
  eventDateTime: string;
  eventId: string;
}

export interface EmailCommunicationDispositionAppliedEvent {
  code?: string;
  communicationId: string;
  conversationId: string;
  eventDateTime: string;
  eventId: string;
  notes?: string;
  tags?: string[];
}

export interface EmailCommunicationEndedEvent {
  communicationId: string;
  conversationId: string;
  disconnectType: "Unknown" | "Self" | "Peer" | "System" | "Error" | "Spam" | "Transfer" | "TransferACD" | "TransferUser";
  eventDateTime: string;
  eventId: string;
}

export interface EmailCommunicationSentMessageEvent {
  communicationId: string;
  conversationId: string;
  eventDateTime: string;
  eventId: string;
}

export interface EmailEndTransferEvent {
  commandId: string;
  conversationId: string;
  eventDateTime: string;
  eventId: string;
  finalState: "Completed" | "Canceled" | "Failed";
  objectCommunicationId: string;
}

export interface EmailExternalEstablishedEvent {
  communicationId: string;
  conversationId: string;
  displayName?: string;
  eventDateTime: string;
  eventId: string;
  includeMessage?: boolean;
  initialConfiguration: EmailInitialConfiguration;
  sourceConfiguration: SourceConfiguration;
}

export interface EmailFlowEstablishedEvent {
  communicationId: string;
  conversationId: string;
  eventDateTime: string;
  eventId: string;
  initialConfiguration: EmailInitialConfiguration;
  sourceConfiguration: SourceConfiguration;
}

export interface EmailHoldUpdatedEvent {
  communicationId: string;
  conversationId: string;
  eventDateTime: string;
  eventId: string;
  held: boolean;
}

export interface EmailInitialConfiguration {
  additionalInfo?: Record<string, string>;
  alerting?: boolean;
  bcc?: string[];
  cc?: string[];
  from: string;
  held?: boolean;
  inbound?: boolean;
  invitedBy?: string;
  previousEmailId?: string;
  subject?: string;
  to: string;
}

export interface EmailProgressTransferEvent {
  commandId: string;
  conversationId: string;
  destinationCommunicationId: string;
  eventDateTime: string;
  eventId: string;
  objectCommunicationId: string;
}

export interface EmailRoutingEstablishedEvent {
  communicationId: string;
  conversationId: string;
  eventDateTime: string;
  eventId: string;
  initialConfiguration: EmailInitialConfiguration;
  label?: string;
  languageId?: string;
  queueId: string;
  skillIds?: string[];
  sourceConfiguration: SourceConfiguration;
}

export interface EmailRoutingTransferEvent {
  commandId: string;
  conversationId: string;
  destinationQueueId: string;
  eventDateTime: string;
  eventId: string;
  initiatingCommunicationId: string;
  languageId?: string;
  objectCommunicationId: string;
  skillIds?: string[];
  targetCommunicationId: string;
  transferType: "Attended" | "Unattended";
}

export interface EmailUserEstablishedEvent {
  afterCallWorkRequired?: boolean;
  communicationId: string;
  conversationId: string;
  eventDateTime: string;
  eventId: string;
  initialConfiguration: EmailInitialConfiguration;
  queueId?: string;
  sourceConfiguration: SourceConfiguration;
  userId: string;
}

export interface EmailUserTransferEvent {
  commandId: string;
  conversationId: string;
  destinationUserId: string;
  eventDateTime: string;
  eventId: string;
  initiatingCommunicationId: string;
  objectCommunicationId: string;
  targetCommunicationId: string;
  transferType: "Attended" | "Unattended";
}

export interface EndConsultTransferEvent {
  conversationId: string;
  eventDateTime: string;
  eventId: string;
}

export interface EndTransferEvent {
  commandId: string;
  conversationId: string;
  eventDateTime: string;
  eventId: string;
  finalState: "Completed" | "Canceled" | "Failed";
  objectCommunicationId: string;
}

export interface EventError {
  eventId?: string;
  message?: string;
  retryable?: boolean;
}

export interface ExternalEstablishedEvent {
  ani?: string;
  aniName?: string;
  communicationId: string;
  conversationId: string;
  dnis?: string;
  dnisName?: string;
  eventDateTime: string;
  eventId: string;
  initialConfiguration: InitialConfiguration;
  sourceConfiguration: SourceConfiguration;
}

export interface HoldUpdatedEvent {
  communicationId: string;
  conversationId: string;
  eventDateTime: string;
  eventId: string;
  held: boolean;
}

export interface InitialConfiguration {
  additionalInfo?: Record<string, string>;
  alerting?: boolean;
  audioState?: AudioState;
  inbound?: boolean;
  invitedBy?: string;
  recordingActive?: boolean;
}

export interface IvrEstablishedEvent {
  ani?: string;
  communicationId: string;
  conversationId: string;
  dnis?: string;
  eventDateTime: string;
  eventId: string;
  initialConfiguration: InitialConfiguration;
  ivrName?: string;
  ivrPhoneNumber?: string;
  sourceConfiguration: SourceConfiguration;
}

export interface PhoneEstablishedEvent {
  ani?: string;
  communicationId: string;
  conversationId: string;
  dnis?: string;
  eventDateTime: string;
  eventId: string;
  initialConfiguration: InitialConfiguration;
  phoneNumber?: string;
  sourceConfiguration: SourceConfiguration;
}

export interface PhoneTransferEvent {
  commandId: string;
  conversationId: string;
  destinationPhoneNumber: string;
  eventDateTime: string;
  eventId: string;
  initiatingCommunicationId: string;
  objectCommunicationId: string;
  targetCommunicationId: string;
  transferType: "Attended" | "Unattended";
}

export interface PredictiveRoutingCustomKpiAttributionEvent {
  agentId?: string;
  associatedValue: number;
  conversationId?: string;
  eventDateTime: string;
  eventId: string;
  externalContactId?: string;
  kpiId: string;
}

export interface ProgressConsultTransferEvent {
  conversationId: string;
  destinationCommunicationId: string;
  eventDateTime: string;
  eventId: string;
  initiatingCommunicationId: string;
  objectCommunicationId: string;
}

export interface ProgressTransferEvent {
  commandId: string;
  conversationId: string;
  destinationCommunicationId: string;
  eventDateTime: string;
  eventId: string;
  objectCommunicationId: string;
}

export interface RoutingEstablishedEvent {
  ani?: string;
  communicationId: string;
  conversationId: string;
  dnis?: string;
  eventDateTime: string;
  eventId: string;
  initialConfiguration: InitialConfiguration;
  languageId?: string;
  phoneNumber?: string;
  queueId: string;
  skillIds?: string[];
  sourceConfiguration: SourceConfiguration;
}

export interface RoutingTransferEvent {
  commandId: string;
  conversationId: string;
  destinationQueueId: string;
  eventDateTime: string;
  eventId: string;
  initiatingCommunicationId: string;
  languageId?: string;
  objectCommunicationId: string;
  skillIds?: string[];
  targetCommunicationId: string;
  transferType: "Attended" | "Unattended";
}

export interface SourceConfiguration {
  interactionId: string;
  sourceId: string;
  tagId?: string;
}

export interface UserEstablishedEvent {
  afterCallWorkRequired?: boolean;
  ani?: string;
  communicationId: string;
  conversationId: string;
  dnis?: string;
  eventDateTime: string;
  eventId: string;
  initialConfiguration: InitialConfiguration;
  phoneNumber?: string;
  queueId?: string;
  sourceConfiguration: SourceConfiguration;
  stationId?: string;
  userId: string;
}

export interface UserPresenceEvent {
  eventDateTime: string;
  eventId: string;
  message?: string;
  presenceDefinitionId?: string;
  sourceId: string;
  userId: string;
}

export interface UserRoutingStatusEvent {
  agentId: string;
  eventDateTime: string;
  eventId: string;
  sourceId: string;
  status: "OffQueue" | "Idle" | "Interacting" | "Communicating" | "NotResponding";
}

export interface UserTransferEvent {
  commandId: string;
  conversationId: string;
  destinationUserId: string;
  eventDateTime: string;
  eventId: string;
  initiatingCommunicationId: string;
  objectCommunicationId: string;
  targetCommunicationId: string;
  transferType: "Attended" | "Unattended";
}

export interface postEventsConversationsOptions {
  signal?: AbortSignal;
}
export declare function postEventsConversations(
  client: GenesysPKCEClient,
  body: BatchConversationEventRequest,
  options?: postEventsConversationsOptions
): Promise<BatchEventResponse>;

export interface postEventsRoutingCustomkpiattributionsOptions {
  signal?: AbortSignal;
}
export declare function postEventsRoutingCustomkpiattributions(
  client: GenesysPKCEClient,
  body: BatchPredictiveRoutingCustomKpiAttributionEventRequest,
  options?: postEventsRoutingCustomkpiattributionsOptions
): Promise<BatchEventResponse>;

export interface postEventsUsersPresenceOptions {
  signal?: AbortSignal;
}
export declare function postEventsUsersPresence(
  client: GenesysPKCEClient,
  body: BatchUserPresenceEventRequest,
  options?: postEventsUsersPresenceOptions
): Promise<BatchEventResponse>;

export interface postEventsUsersRoutingstatusOptions {
  signal?: AbortSignal;
}
export declare function postEventsUsersRoutingstatus(
  client: GenesysPKCEClient,
  body: BatchUserRoutingStatusEventRequest,
  options?: postEventsUsersRoutingstatusOptions
): Promise<BatchEventResponse>;

