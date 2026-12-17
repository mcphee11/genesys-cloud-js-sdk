import type { GenesysPKCEClient } from './client.min.js';

export interface AudioState {
  /**
   * Indicates that this communication's audio allows its participant to hear others.
   */
  canHear?: boolean;
  /**
   * Indicates that this communication's audio allows others to hear this participant.
   */
  canSpeak?: boolean;
}

export interface AudioUpdatedEvent {
  /**
   * The updated audioState for the target communication.
   */
  audioState: AudioState;
  /**
   * A unique Id (V4 UUID) identifying this communication
   */
  communicationId: string;
  /**
   * A unique Id (V4 UUID) identifying this conversation
   */
  conversationId: string;
  /**
   * A Date Time representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (V4 UUID) eventId for this event
   */
  eventId: string;
}

/**
 * A maximum of 100 events are allowed per request
 */
export interface BatchConversationEventRequest {
  /**
   * Voice - AudioUpdated events for this batch
   */
  audioUpdatedEvents?: AudioUpdatedEvent[];
  /**
   * Voice - CommunicationAnswered events for this batch
   */
  communicationAnsweredEvents?: CommunicationAnsweredEvent[];
  /**
   * Voice - CommunicationDispositionApplied events for this batch
   */
  communicationDispositionAppliedEvents?: CommunicationDispositionAppliedEvent[];
  /**
   * Voice - CommunicationEnded events for this batch
   */
  communicationEndedEvents?: CommunicationEndedEvent[];
  /**
   * Voice - ConsultTransfer events for this batch
   */
  consultTransferEvents?: ConsultTransferEvent[];
  /**
   * Email - EmailBeginTransmittingEvent events for this batch
   */
  emailBeginTransmittingEvents?: EmailBeginTransmittingEvent[];
  /**
   * Email - EmailCommunicationAnsweredEvent events for this batch
   */
  emailCommunicationAnsweredEvents?: EmailCommunicationAnsweredEvent[];
  /**
   * Email - EmailCommunicationDispositionAppliedEvent events for this batch
   */
  emailCommunicationDispositionAppliedEvents?: EmailCommunicationDispositionAppliedEvent[];
  /**
   * Email - EmailCommunicationEndedEvent events for this batch
   */
  emailCommunicationEndedEvents?: EmailCommunicationEndedEvent[];
  /**
   * Email - EmailCommunicationSentMessageEvent events for this batch
   */
  emailCommunicationSentMessageEvents?: EmailCommunicationSentMessageEvent[];
  /**
   * Email - EmailEndTransferEvent events for this batch
   */
  emailEndTransferEvents?: EmailEndTransferEvent[];
  /**
   * Email - EmailExternalEstablishedEvent events for this batch
   */
  emailExternalEstablishedEvents?: EmailExternalEstablishedEvent[];
  /**
   * Email - EmailFlowEstablishedEvent events for this batch
   */
  emailFlowEstablishedEvents?: EmailFlowEstablishedEvent[];
  /**
   * Email - EmailHoldUpdatedEvent events for this batch
   */
  emailHoldUpdatedEvents?: EmailHoldUpdatedEvent[];
  /**
   * Email - EmailProgressTransferEvent events for this batch
   */
  emailProgressTransferEvents?: EmailProgressTransferEvent[];
  /**
   * Email - EmailRoutingEstablishedEvent events for this batch
   */
  emailRoutingEstablishedEvents?: EmailRoutingEstablishedEvent[];
  /**
   * Email - EmailRoutingTransferEvent events for this batch
   */
  emailRoutingTransferEvents?: EmailRoutingTransferEvent[];
  /**
   * Email - EmailUserEstablishedEvent events for this batch
   */
  emailUserEstablishedEvents?: EmailUserEstablishedEvent[];
  /**
   * Email - EmailUserTransferEvent events for this batch
   */
  emailUserTransferEvents?: EmailUserTransferEvent[];
  /**
   * Voice - EndConsultTransfer events for this batch
   */
  endConsultTransferEvents?: EndConsultTransferEvent[];
  /**
   * Voice - EndTransfer events for this batch
   */
  endTransferEvents?: EndTransferEvent[];
  /**
   * Voice - ExternalEstablished events for this batch
   */
  externalEstablishedEvents?: ExternalEstablishedEvent[];
  /**
   * Voice - HoldUpdated events for this batch
   */
  holdUpdatedEvents?: HoldUpdatedEvent[];
  /**
   * Voice - IvrEstablished events for this batch
   */
  ivrEstablishedEvents?: IvrEstablishedEvent[];
  /**
   * Voice - PhoneEstablished events for this batch
   */
  phoneEstablishedEvents?: PhoneEstablishedEvent[];
  /**
   * Voice - PhoneTransfer events for this batch
   */
  phoneTransferEvents?: PhoneTransferEvent[];
  /**
   * Voice - ProgressConsultTransfer events for this batch
   */
  progressConsultTransferEvents?: ProgressConsultTransferEvent[];
  /**
   * Voice - ProgressTransfer events for this batch
   */
  progressTransferEvents?: ProgressTransferEvent[];
  /**
   * Voice - RoutingEstablished events for this batch
   */
  routingEstablishedEvents?: RoutingEstablishedEvent[];
  /**
   * Voice - RoutingTransfer events for this batch
   */
  routingTransferEvents?: RoutingTransferEvent[];
  /**
   * Voice - UserEstablished events for this batch
   */
  userEstablishedEvents?: UserEstablishedEvent[];
  /**
   * Voice - UserTransfer events for this batch
   */
  userTransferEvents?: UserTransferEvent[];
}

export interface BatchEventResponse {
  /**
   * A list of validation or server errors that occurred for posted events.
   */
  errors?: EventError[];
}

/**
 * A maximum of 100 events are allowed per request
 */
export interface BatchPredictiveRoutingCustomKpiAttributionEventRequest {
  /**
   * PredictiveRoutingCustomKpiAttributionEvent events for this batch
   */
  customKpiAttributionEvents?: PredictiveRoutingCustomKpiAttributionEvent[];
}

/**
 * A maximum of 100 events are allowed per request
 */
export interface BatchUserPresenceEventRequest {
  /**
   * UserPresence events for this batch
   */
  userPresenceEvents?: UserPresenceEvent[];
}

/**
 * A maximum of 100 events are allowed per request
 */
export interface BatchUserRoutingStatusEventRequest {
  /**
   * UserRoutingStatus events for this batch
   */
  userRoutingStatusEvents?: UserRoutingStatusEvent[];
}

export interface CommunicationAnsweredEvent {
  /**
   * A unique Id (V4 UUID) identifying this communication
   */
  communicationId: string;
  /**
   * A unique Id (V4 UUID) identifying this conversation
   */
  conversationId: string;
  /**
   * A Date Time representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (V4 UUID) eventId for this event
   */
  eventId: string;
}

export interface CommunicationDispositionAppliedEvent {
  /**
   * The wrapup-code (V4 UUID) used to disposition this interaction. If this value is not provided the disposition is considered skipped.
   */
  code?: string;
  /**
   * A unique Id (V4 UUID) identifying this communication
   */
  communicationId: string;
  /**
   * A unique Id (V4 UUID) identifying this conversation
   */
  conversationId: string;
  /**
   * A Date Time representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (V4 UUID) eventId for this event
   */
  eventId: string;
  /**
   * Text entered by the agent to describe the interaction or disposition. Ignored if the disposition is considered skipped.
   */
  notes?: string;
  /**
   * The list of tags selected by the agent to describe the interaction or disposition. Ignored if the disposition is considered skipped.
   */
  tags?: string[];
}

export interface CommunicationEndedEvent {
  /**
   * A unique Id (V4 UUID) identifying this communication
   */
  communicationId: string;
  /**
   * A unique Id (V4 UUID) identifying this conversation
   */
  conversationId: string;
  /**
   * The id (V4 UUID) of the conversation that the communication is being moved to when conversations are merged.
   */
  destinationConversationId?: string;
  /**
   * Indicates how this communication was ended.
   * Allowed values: Error, Peer, Self, System, Transfer, TransferACD, TransferConference, TransferConsult, TransferUser
   */
  disconnectType: "Error" | "Peer" | "Self" | "System" | "Transfer" | "TransferACD" | "TransferConference" | "TransferConsult" | "TransferUser";
  /**
   * A Date Time representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (V4 UUID) eventId for this event
   */
  eventId: string;
}

export interface ConsultTransferEvent {
  /**
   * A unique Id (V4 UUID) identifying this conversation
   */
  conversationId: string;
  /**
   * The id (V4 UUID) of the communication that is being transferred to.
   */
  destinationCommunicationId: string;
  /**
   * A Date Time representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (V4 UUID) eventId for this event
   */
  eventId: string;
  /**
   * The id (V4 UUID) of the communication representing the participant that is initiating the transfer.
   */
  initiatingCommunicationId: string;
  /**
   * The id (V4 UUID) of the communication that is being transferred.
   */
  objectCommunicationId: string;
}

export interface EmailBeginTransmittingEvent {
  /**
   * A unique Id (V4 UUID) identifying this communication.
   */
  communicationId: string;
  /**
   * A unique Id (V4 UUID) identifying this conversation
   */
  conversationId: string;
  /**
   * A Date Time representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (V4 UUID) eventId for this event
   */
  eventId: string;
}

export interface EmailCommunicationAnsweredEvent {
  /**
   * A unique Id (V4 UUID) identifying this communication
   */
  communicationId: string;
  /**
   * A unique Id (V4 UUID) identifying this conversation
   */
  conversationId: string;
  /**
   * A Date Time representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (V4 UUID) eventId for this event
   */
  eventId: string;
}

export interface EmailCommunicationDispositionAppliedEvent {
  /**
   * The wrapup-code (V4 UUID) used to disposition this interaction. If this value is not provided the disposition is considered skipped.
   */
  code?: string;
  /**
   * A unique Id (V4 UUID) identifying this communication
   */
  communicationId: string;
  /**
   * A unique Id (V4 UUID) identifying this conversation
   */
  conversationId: string;
  /**
   * A Date Time representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (V4 UUID) eventId for this event
   */
  eventId: string;
  /**
   * Text entered by the agent to describe the interaction or disposition. Ignored if the disposition is considered skipped.
   */
  notes?: string;
  /**
   * The list of tags selected by the agent to describe the interaction or disposition. Ignored if the disposition is considered skipped.
   */
  tags?: string[];
}

export interface EmailCommunicationEndedEvent {
  /**
   * A unique Id (V4 UUID) identifying this communication.
   */
  communicationId: string;
  /**
   * A unique Id (V4 UUID) identifying this conversation
   */
  conversationId: string;
  /**
   * Indicates how this communication was ended.
   * Allowed values: Unknown, Self, Peer, System, Error, Spam, Transfer, TransferACD, TransferUser
   */
  disconnectType: "Unknown" | "Self" | "Peer" | "System" | "Error" | "Spam" | "Transfer" | "TransferACD" | "TransferUser";
  /**
   * A Date Time representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (V4 UUID) eventId for this event
   */
  eventId: string;
}

export interface EmailCommunicationSentMessageEvent {
  /**
   * A unique Id (V4 UUID) identifying this communication.
   */
  communicationId: string;
  /**
   * A unique Id (V4 UUID) identifying this conversation
   */
  conversationId: string;
  /**
   * A Date Time representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (V4 UUID) eventId for this event
   */
  eventId: string;
}

export interface EmailEndTransferEvent {
  /**
   * The id (V4 UUID) used to identify the transfer already started by the external platform.
   */
  commandId: string;
  /**
   * A unique Id (V4 UUID) identifying this conversation
   */
  conversationId: string;
  /**
   * A Date Time representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (V4 UUID) eventId for this event
   */
  eventId: string;
  /**
   * Indicates whether the transfer completed successfully, was cancelled, or failed for some reason.
   * Allowed values: Completed, Canceled, Failed
   */
  finalState: "Completed" | "Canceled" | "Failed";
  /**
   * The id (V4 UUID) of the communication that was being transferred.
   */
  objectCommunicationId: string;
}

export interface EmailExternalEstablishedEvent {
  /**
   * A unique Id (V4 UUID) identifying this communication.
   */
  communicationId: string;
  /**
   * A unique Id (V4 UUID) identifying this conversation
   */
  conversationId: string;
  /**
   * A name for the participant if it is available for this conversation.
   */
  displayName?: string;
  /**
   * A Date Time representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (V4 UUID) eventId for this event
   */
  eventId: string;
  /**
   * Indicates that established communication has an initial email. If true, the initial messagesSent value will be initialized to 1.
   */
  includeMessage?: boolean;
  /**
   * Metadata about this communication.
   */
  initialConfiguration: EmailInitialConfiguration;
  /**
   * Metadata about the source of this communication's interaction.
   */
  sourceConfiguration: SourceConfiguration;
}

export interface EmailFlowEstablishedEvent {
  /**
   * A unique Id (V4 UUID) identifying this communication.
   */
  communicationId: string;
  /**
   * A unique Id (V4 UUID) identifying this conversation
   */
  conversationId: string;
  /**
   * A Date Time representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (V4 UUID) eventId for this event
   */
  eventId: string;
  /**
   * Metadata about this communication.
   */
  initialConfiguration: EmailInitialConfiguration;
  /**
   * Metadata about the source of this communication's interaction.
   */
  sourceConfiguration: SourceConfiguration;
}

export interface EmailHoldUpdatedEvent {
  /**
   * A unique Id (V4 UUID) identifying this communication
   */
  communicationId: string;
  /**
   * A unique Id (V4 UUID) identifying this conversation
   */
  conversationId: string;
  /**
   * A Date Time representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (V4 UUID) eventId for this event
   */
  eventId: string;
  /**
   * Indicates whether this communication is held.
   */
  held: boolean;
}

export interface EmailInitialConfiguration {
  /**
   * Additional metadata about this session which should be recorded by the platform but which will not be indexed or searchable. Primarily for diagnostic value. Any information that needs to be accessible through other components like Analytics should be moved to dedicated fields.
   */
  additionalInfo?: Record<string, string>;
  /**
   * Indicates that this communication's initial state is alerting. If false, the communication started in a connected state.
   */
  alerting?: boolean;
  /**
   * An email addresses that this email is blind carbon copied to.
   */
  bcc?: string[];
  /**
   * An email addresses that this email is carbon copied to.
   */
  cc?: string[];
  /**
   * An email address that this email is from.
   */
  from: string;
  /**
   * Indicates that this communication's initial state is held.
   */
  held?: boolean;
  /**
   * Indicates the direction of this communication with respect to the contact center. `true` means the communication is INBOUND. `false` means the communication is OUTBOUND.
   */
  inbound?: boolean;
  /**
   * The id of the communication (the "peer") that "invited" this communication, if this occurred.
   */
  invitedBy?: string;
  /**
   * UUID identifying the most recent previous email communication ID from the same participant on this email conversation. Will be null if this is a new participant.
   */
  previousEmailId?: string;
  /**
   * The subject for this email.
   */
  subject?: string;
  /**
   * An email address that this email is to.
   */
  to: string;
}

export interface EmailProgressTransferEvent {
  /**
   * The id (V4 UUID) used to identify the transfer already started by the external platform.
   */
  commandId: string;
  /**
   * A unique Id (V4 UUID) identifying this conversation
   */
  conversationId: string;
  /**
   * The id (V4 UUID) of the communication that is being transferred to.
   */
  destinationCommunicationId: string;
  /**
   * A Date Time representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (V4 UUID) eventId for this event
   */
  eventId: string;
  /**
   * The id (V4 UUID) of the communication that is being transferred.
   */
  objectCommunicationId: string;
}

export interface EmailRoutingEstablishedEvent {
  /**
   * A unique Id (V4 UUID) identifying this communication.
   */
  communicationId: string;
  /**
   * A unique Id (V4 UUID) identifying this conversation
   */
  conversationId: string;
  /**
   * A Date Time representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (V4 UUID) eventId for this event
   */
  eventId: string;
  /**
   * Metadata about this communication.
   */
  initialConfiguration: EmailInitialConfiguration;
  /**
   * An optional label that categorizes the conversation. Max-utilization settings can be configured at a per-label level.
   */
  label?: string;
  /**
   * The unique identifier for the language that should be used to determine the destination for the conversation.
   */
  languageId?: string;
  /**
   * The id of the queue that is routing this conversation.
   */
  queueId: string;
  /**
   * The unique identifiers for the skills that should be used to determine the destination for the conversation.
   */
  skillIds?: string[];
  /**
   * Metadata about the source of this communication's interaction.
   */
  sourceConfiguration: SourceConfiguration;
}

export interface EmailRoutingTransferEvent {
  /**
   * The id (V4 UUID) used by the external platform to refer to the transfer in subsequent *Transfer events.
   */
  commandId: string;
  /**
   * A unique Id (V4 UUID) identifying this conversation
   */
  conversationId: string;
  /**
   * The id (V4 UUID) of the desired destination queue that the object communication should be transferred to.
   */
  destinationQueueId: string;
  /**
   * A Date Time representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (V4 UUID) eventId for this event
   */
  eventId: string;
  /**
   * Indicates the desired type of transfer.
   */
  initiatingCommunicationId: string;
  /**
   * The unique identifier (V4 UUID) for the language that should be used to determine the destination for the conversation.
   */
  languageId?: string;
  /**
   * The id (V4 UUID) of the communication that is being transferred.
   */
  objectCommunicationId: string;
  /**
   * The unique identifiers (V4 UUID) for the skills that should be used to determine the destination for the conversation.
   */
  skillIds?: string[];
  /**
   * The id (V4 UUID) of the communication that is being transferred away from. In many cases this will be the same as the `initiatingCommunicationId`.
   */
  targetCommunicationId: string;
  /**
   * Indicates the desired type of transfer.
   * Allowed values: Attended, Unattended
   */
  transferType: "Attended" | "Unattended";
}

export interface EmailUserEstablishedEvent {
  /**
   * Indicates whether or not this user will be required to complete after call work.
   */
  afterCallWorkRequired?: boolean;
  /**
   * A unique Id (V4 UUID) identifying this communication.
   */
  communicationId: string;
  /**
   * A unique Id (V4 UUID) identifying this conversation
   */
  conversationId: string;
  /**
   * A Date Time representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (V4 UUID) eventId for this event
   */
  eventId: string;
  /**
   * Metadata about this communication.
   */
  initialConfiguration: EmailInitialConfiguration;
  /**
   * A unique Id (V4 UUID) identifying the queue that the user is emailing on behalf of. Applies to outbound emails only.
   */
  queueId?: string;
  /**
   * Metadata about the source of this communication's interaction.
   */
  sourceConfiguration: SourceConfiguration;
  /**
   * A unique Id (V4 UUID) identifying the user this communication belongs to.
   */
  userId: string;
}

export interface EmailUserTransferEvent {
  /**
   * The id (V4 UUID) used by the external platform to refer to the transfer in subsequent Transfer events.
   */
  commandId: string;
  /**
   * A unique Id (V4 UUID) identifying this conversation
   */
  conversationId: string;
  /**
   * The id (V4 UUID) of the desired destination user that the object communication should be transferred to.
   */
  destinationUserId: string;
  /**
   * A Date Time representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (V4 UUID) eventId for this event
   */
  eventId: string;
  /**
   * The id (V4 UUID) of the communication representing the participant that is initiating the transfer.
   */
  initiatingCommunicationId: string;
  /**
   * The id (V4 UUID) of the communication that is being transferred.
   */
  objectCommunicationId: string;
  /**
   * The id (V4 UUID) of the communication that is being transferred away from. In many cases this will be the same as the `initiatingCommunicationId`.
   */
  targetCommunicationId: string;
  /**
   * Indicates the desired type of transfer.
   * Allowed values: Attended, Unattended
   */
  transferType: "Attended" | "Unattended";
}

export interface EndConsultTransferEvent {
  /**
   * A unique Id (V4 UUID) identifying this conversation
   */
  conversationId: string;
  /**
   * A Date Time representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (V4 UUID) eventId for this event
   */
  eventId: string;
}

export interface EndTransferEvent {
  /**
   * The id (V4 UUID) used to identify the transfer already started by the external platform.
   */
  commandId: string;
  /**
   * A unique Id (V4 UUID) identifying this conversation
   */
  conversationId: string;
  /**
   * A Date Time representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (V4 UUID) eventId for this event
   */
  eventId: string;
  /**
   * Indicates whether the transfer completed successfully, was cancelled, or failed for some reason.
   * Allowed values: Completed, Canceled, Failed
   */
  finalState: "Completed" | "Canceled" | "Failed";
  /**
   * The id (V4 UUID) of the communication that was being transferred.
   */
  objectCommunicationId: string;
}

export interface EventError {
  /**
   * The eventId (V4 UUID) for the event that encountered an error.
   */
  eventId?: string;
  /**
   * A message describing the error.
   */
  message?: string;
  /**
   * The event for this eventId can be resubmitted if this value is true.
   */
  retryable?: boolean;
}

export interface ExternalEstablishedEvent {
  /**
   * The automatic number identification if it is available for this conversation.
   */
  ani?: string;
  /**
   * The automatic number identification name if it is available for this conversation.
   */
  aniName?: string;
  /**
   * A unique Id (V4 UUID) identifying this communication
   */
  communicationId: string;
  /**
   * A unique Id (V4 UUID) identifying this conversation
   */
  conversationId: string;
  /**
   * The dialed number identification if it is available for this conversation.
   */
  dnis?: string;
  /**
   * The dialed number identification name if it is available for this conversation.
   */
  dnisName?: string;
  /**
   * A Date Time representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (V4 UUID) eventId for this event
   */
  eventId: string;
  /**
   * Metadata about this communication.
   */
  initialConfiguration: InitialConfiguration;
  /**
   * Metadata about the source of this communication's interaction.
   */
  sourceConfiguration: SourceConfiguration;
}

export interface HoldUpdatedEvent {
  /**
   * A unique Id (V4 UUID) identifying this communication
   */
  communicationId: string;
  /**
   * A unique Id (V4 UUID) identifying this conversation
   */
  conversationId: string;
  /**
   * A Date Time representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (V4 UUID) eventId for this event
   */
  eventId: string;
  /**
   * Indicates whether this communication is held.
   */
  held: boolean;
}

export interface InitialConfiguration {
  /**
   * Additional metadata about this session which should be recorded by the platform but which will not be indexed or searchable. Primarily for diagnostic value. Any information that needs to be accessible through other components like Analytics should be moved to dedicated fields.
   */
  additionalInfo?: Record<string, string>;
  /**
   * Indicates that this communication's initial state is alerting. If false, the communication started in a connected state.
   */
  alerting?: boolean;
  /**
   * Indicates the initial audio state for the communication.
   */
  audioState?: AudioState;
  /**
   * Indicates the direction of this communication with respect to the contact center. `true` means the communication is INBOUND. `false` means the communication is OUTBOUND.
   */
  inbound?: boolean;
  /**
   * The id of the communication (the "peer") that "invited" this communication, if this occurred.
   */
  invitedBy?: string;
  /**
   * Indicates whether recording is active for this communication at creation.
   */
  recordingActive?: boolean;
}

export interface IvrEstablishedEvent {
  /**
   * The automatic number identification if it is available for this conversation.
   */
  ani?: string;
  /**
   * A unique Id (V4 UUID) identifying this communication
   */
  communicationId: string;
  /**
   * A unique Id (V4 UUID) identifying this conversation
   */
  conversationId: string;
  /**
   * The dialed number identification if it is available for this conversation.
   */
  dnis?: string;
  /**
   * A Date Time representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (V4 UUID) eventId for this event
   */
  eventId: string;
  /**
   * Metadata about this communication.
   */
  initialConfiguration: InitialConfiguration;
  /**
   * A displayable name for this IVR, if any is known.
   */
  ivrName?: string;
  /**
   * The phone number for this IVR, if any is known
   */
  ivrPhoneNumber?: string;
  /**
   * Metadata about the source of this communication's interaction.
   */
  sourceConfiguration: SourceConfiguration;
}

export interface PhoneEstablishedEvent {
  /**
   * The automatic number identification if it is available for this conversation.
   */
  ani?: string;
  /**
   * A unique Id (V4 UUID) identifying this communication
   */
  communicationId: string;
  /**
   * A unique Id (V4 UUID) identifying this conversation
   */
  conversationId: string;
  /**
   * The dialed number identification if it is available for this conversation.
   */
  dnis?: string;
  /**
   * A Date Time representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (V4 UUID) eventId for this event
   */
  eventId: string;
  /**
   * Metadata about this communication.
   */
  initialConfiguration: InitialConfiguration;
  /**
   * The phone number for this phone.
   */
  phoneNumber?: string;
  /**
   * Metadata about the source of this communication's interaction.
   */
  sourceConfiguration: SourceConfiguration;
}

export interface PhoneTransferEvent {
  /**
   * The id (V4 UUID) used by the external platform to refer to the transfer in subsequent Transfer events.
   */
  commandId: string;
  /**
   * A unique Id (V4 UUID) identifying this conversation
   */
  conversationId: string;
  /**
   * The desired destination phone number that the object communication should be transferred to.
   */
  destinationPhoneNumber: string;
  /**
   * A Date Time representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (V4 UUID) eventId for this event
   */
  eventId: string;
  /**
   * The id (V4 UUID) of the communication representing the participant that is initiating the transfer.
   */
  initiatingCommunicationId: string;
  /**
   * The id (V4 UUID) of the communication that is being transferred.
   */
  objectCommunicationId: string;
  /**
   * The id (V4 UUID) of the communication that is being transferred away from. In many cases this will be the same as the `initiatingCommunicationId`.
   */
  targetCommunicationId: string;
  /**
   * Indicates the desired type of transfer.
   * Allowed values: Attended, Unattended
   */
  transferType: "Attended" | "Unattended";
}

export interface PredictiveRoutingCustomKpiAttributionEvent {
  /**
   * The id of the agent who achieved the KPI attribution that is getting the attribution.
   */
  agentId?: string;
  /**
   * For Sales Conversion, Retention and Churn KPI type, the numeric value expected is "1". For SalesValue KPI type, a numeric value representing the aggregated value of all KPI attributions achieved by an agent during a conversation, we do not allow multiple event uploads for the same conversationId and agentId pair.
   */
  associatedValue: number;
  /**
   * The id of the conversation. This field must be omitted if externalContactId is already populated on the event.
   */
  conversationId?: string;
  /**
   * The date and time at which the attributed business result was achieved, in UTC, formatted as an ISO-8601 string. For example, 2023-01-07T08:30:00.123Z. Use the time the business result actually occurred or was confirmed, not a later ingestion, synchronisation, reporting, or batch-processing time. When conversationId is supplied, this timestamp must fall within the conversation attribution window, or the event is rejected. This means eventDateTime must be no earlier than the conversation start time, and no later than the conversation end time plus the grace period for the conversation's media type (1 hour for voice, message and email).
   */
  eventDateTime: string;
  /**
   * A unique UUID v4 used to identify each attribution event uniquely
   */
  eventId: string;
  /**
   * The id of the External Contact of the customer who was involved in the KPI attribution. If this field is populated, we will retrieve the relevant conversation internally - thus this field is not compatible with conversationId. You must chose to use either externalContactId or conversationId but not both on the same event.
   */
  externalContactId?: string;
  /**
   * The id of the relevant revenue KPI within the Genesys Platform - this id can be retrieved from the Revenue KPI Admin UI.
   */
  kpiId: string;
}

export interface ProgressConsultTransferEvent {
  /**
   * A unique Id (V4 UUID) identifying this conversation
   */
  conversationId: string;
  /**
   * The id (V4 UUID) of the communication that is being transferred to.
   */
  destinationCommunicationId: string;
  /**
   * A Date Time representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (V4 UUID) eventId for this event
   */
  eventId: string;
  /**
   * The id (V4 UUID) of the communication representing the participant that is initiating the transfer.
   */
  initiatingCommunicationId: string;
  /**
   * The id (V4 UUID) of the communication that is being transferred.
   */
  objectCommunicationId: string;
}

export interface ProgressTransferEvent {
  /**
   * The id (V4 UUID) used to identify the transfer already started by the external platform.
   */
  commandId: string;
  /**
   * A unique Id (V4 UUID) identifying this conversation
   */
  conversationId: string;
  /**
   * The id (V4 UUID) of the communication that is being transferred to.
   */
  destinationCommunicationId: string;
  /**
   * A Date Time representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (V4 UUID) eventId for this event
   */
  eventId: string;
  /**
   * The id (V4 UUID) of the communication that is being transferred.
   */
  objectCommunicationId: string;
}

export interface RoutingEstablishedEvent {
  /**
   * The automatic number identification if it is available for this conversation.
   */
  ani?: string;
  /**
   * A unique Id (V4 UUID) identifying this communication
   */
  communicationId: string;
  /**
   * A unique Id (V4 UUID) identifying this conversation
   */
  conversationId: string;
  /**
   * The dialed number identification if it is available for this conversation.
   */
  dnis?: string;
  /**
   * A Date Time representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (V4 UUID) eventId for this event
   */
  eventId: string;
  /**
   * Metadata about this communication.
   */
  initialConfiguration: InitialConfiguration;
  /**
   * The unique identifier (V4 UUID) for the language that should be used to determine the destination for the conversation.
   */
  languageId?: string;
  /**
   * Identifies the phone number used to reach this queue if it is different from the information that would be accessed by queueId.
   */
  phoneNumber?: string;
  /**
   * The id (V4 UUID) of the queue that is routing this conversation.
   */
  queueId: string;
  /**
   * The unique identifiers (V4 UUID) for the skills that should be used to determine the destination for the conversation.
   */
  skillIds?: string[];
  /**
   * Metadata about the source of this communication's interaction.
   */
  sourceConfiguration: SourceConfiguration;
}

export interface RoutingTransferEvent {
  /**
   * The id (V4 UUID) used by the external platform to refer to the transfer in subsequent *Transfer events.
   */
  commandId: string;
  /**
   * A unique Id (V4 UUID) identifying this conversation
   */
  conversationId: string;
  /**
   * The id (V4 UUID) of the desired destination queue that the object communication should be transferred to.
   */
  destinationQueueId: string;
  /**
   * A Date Time representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (V4 UUID) eventId for this event
   */
  eventId: string;
  /**
   * Indicates the desired type of transfer.
   */
  initiatingCommunicationId: string;
  /**
   * The unique identifier (V4 UUID) for the language that should be used to determine the destination for the conversation.
   */
  languageId?: string;
  /**
   * The id (V4 UUID) of the communication that is being transferred.
   */
  objectCommunicationId: string;
  /**
   * The unique identifiers (V4 UUID) for the skills that should be used to determine the destination for the conversation.
   */
  skillIds?: string[];
  /**
   * The id (V4 UUID) of the communication that is being transferred away from. In many cases this will be the same as the `initiatingCommunicationId`.
   */
  targetCommunicationId: string;
  /**
   * Indicates the desired type of transfer.
   * Allowed values: Attended, Unattended
   */
  transferType: "Attended" | "Unattended";
}

export interface SourceConfiguration {
  /**
   * The customer's unique external identifier associated with the conversation that comes from the external platform.
   */
  interactionId: string;
  /**
   * Identifies the external platform that is the source of the conversation.
   */
  sourceId: string;
  /**
   * The customer's external identifier or tag associated with the conversation. If set, it will be used to tag the conversation.
   */
  tagId?: string;
}

export interface UserEstablishedEvent {
  /**
   * Indicates whether or not this user will be required to complete after call work.
   */
  afterCallWorkRequired?: boolean;
  /**
   * The automatic number identification if it is available for this conversation.
   */
  ani?: string;
  /**
   * A unique Id (V4 UUID) identifying this communication
   */
  communicationId: string;
  /**
   * A unique Id (V4 UUID) identifying this conversation
   */
  conversationId: string;
  /**
   * The dialed number identification if it is available for this conversation.
   */
  dnis?: string;
  /**
   * A Date Time representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (V4 UUID) eventId for this event
   */
  eventId: string;
  /**
   * Metadata about this communication.
   */
  initialConfiguration: InitialConfiguration;
  /**
   * Identifies the phone number used to reach this user if it is different from the information that would be accessed by userId.
   */
  phoneNumber?: string;
  /**
   * The id (V4 UUID) of the queue that the user is calling on behalf of. Applies to outbound calls only.
   */
  queueId?: string;
  /**
   * Metadata about the source of this communication's interaction.
   */
  sourceConfiguration: SourceConfiguration;
  /**
   * A Station ID (V4 UUID) that identifies the station being used if the user is using a station and the stationId is known.
   */
  stationId?: string;
  /**
   * The userId (V4 UUID) for the user this communication belongs to.
   */
  userId: string;
}

export interface UserPresenceEvent {
  /**
   * A Date Time representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (V4 UUID) eventId for this event
   */
  eventId: string;
  /**
   * The message associated with the presence
   */
  message?: string;
  /**
   * The id (UUID) of the presence definition that the user presence is associated with
   */
  presenceDefinitionId?: string;
  /**
   * The id (UUID) of the presence source being updated
   */
  sourceId: string;
  /**
   * The User ID of the user associated with this UserPresence
   */
  userId: string;
}

export interface UserRoutingStatusEvent {
  /**
   * Unique identifier of the agent.
   */
  agentId: string;
  /**
   * A timestamp as epoch representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (UUID) eventId for this event
   */
  eventId: string;
  /**
   * The agent's source platform Id.
   */
  sourceId: string;
  /**
   * The agent's current routing status.
   * Allowed values: OffQueue, Idle, Interacting, Communicating, NotResponding
   */
  status: "OffQueue" | "Idle" | "Interacting" | "Communicating" | "NotResponding";
}

export interface UserTransferEvent {
  /**
   * The id (V4 UUID) used by the external platform to refer to the transfer in subsequent Transfer events.
   */
  commandId: string;
  /**
   * A unique Id (V4 UUID) identifying this conversation
   */
  conversationId: string;
  /**
   * The id (V4 UUID) of the desired destination user that the object communication should be transferred to.
   */
  destinationUserId: string;
  /**
   * A Date Time representing the time this event occurred. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
   */
  eventDateTime: string;
  /**
   * A unique (V4 UUID) eventId for this event
   */
  eventId: string;
  /**
   * The id (V4 UUID) of the communication representing the participant that is initiating the transfer.
   */
  initiatingCommunicationId: string;
  /**
   * The id (V4 UUID) of the communication that is being transferred.
   */
  objectCommunicationId: string;
  /**
   * The id (V4 UUID) of the communication that is being transferred away from. In many cases this will be the same as the `initiatingCommunicationId`.
   */
  targetCommunicationId: string;
  /**
   * Indicates the desired type of transfer.
   * Allowed values: Attended, Unattended
   */
  transferType: "Attended" | "Unattended";
}

/** Options for {@link postEventsConversations}. */
export interface postEventsConversationsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postEventsConversations calls the POST /api/v2/events/conversations endpoint. Publish Conversation Batch Events
 */
export declare function postEventsConversations(
  client: GenesysPKCEClient,
  body: BatchConversationEventRequest,
  options?: postEventsConversationsOptions
): Promise<BatchEventResponse>;

/** Options for {@link postEventsRoutingCustomkpiattributions}. */
export interface postEventsRoutingCustomkpiattributionsOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postEventsRoutingCustomkpiattributions calls the POST /api/v2/events/routing/customkpiattributions endpoint. Publish Predictive Routing Custom Kpi Attribution Batch Events
 */
export declare function postEventsRoutingCustomkpiattributions(
  client: GenesysPKCEClient,
  body: BatchPredictiveRoutingCustomKpiAttributionEventRequest,
  options?: postEventsRoutingCustomkpiattributionsOptions
): Promise<BatchEventResponse>;

/** Options for {@link postEventsUsersPresence}. */
export interface postEventsUsersPresenceOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postEventsUsersPresence calls the POST /api/v2/events/users/presence endpoint. Publish User Presence Status Batch Events
 */
export declare function postEventsUsersPresence(
  client: GenesysPKCEClient,
  body: BatchUserPresenceEventRequest,
  options?: postEventsUsersPresenceOptions
): Promise<BatchEventResponse>;

/** Options for {@link postEventsUsersRoutingstatus}. */
export interface postEventsUsersRoutingstatusOptions {
  /** Abort signal to cancel the request. */
  signal?: AbortSignal;
}

/**
 * postEventsUsersRoutingstatus calls the POST /api/v2/events/users/routingstatus endpoint. Publish Agent Routing Status Batch Events
 */
export declare function postEventsUsersRoutingstatus(
  client: GenesysPKCEClient,
  body: BatchUserRoutingStatusEventRequest,
  options?: postEventsUsersRoutingstatusOptions
): Promise<BatchEventResponse>;

