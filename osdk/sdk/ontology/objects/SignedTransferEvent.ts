import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CreditParticipant } from './CreditParticipant.js';
import type { ValueflowProjection } from './ValueflowProjection.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace SignedTransferEvent {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'enAmount'
    | 'endorsementCount'
    | 'entityId'
    | 'eventNonce'
    | 'executionMode'
    | 'governanceStatus'
    | 'receiverDid'
    | 'senderDid'
    | 'signatureTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly participant: $SingleLinkAccessor<CreditParticipant>;
    readonly valueflowProjections: ValueflowProjection.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EnAmount'
     */
    readonly enAmount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EndorsementCount'
     */
    readonly endorsementCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EventNonce'
     */
    readonly eventNonce: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReceiverDid'
     */
    readonly receiverDid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SenderDid'
     */
    readonly senderDid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SignatureTimestamp'
     */
    readonly signatureTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SignedTransferEvent, SignedTransferEvent.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SignedTransferEvent.Props = keyof SignedTransferEvent.Props,
  > = $Osdk.Instance<SignedTransferEvent, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SignedTransferEvent.Props = keyof SignedTransferEvent.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SignedTransferEvent extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SignedTransferEvent';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SignedTransferEvent.ObjectSet;
    props: SignedTransferEvent.Props;
    linksType: SignedTransferEvent.Links;
    strictProps: SignedTransferEvent.StrictProps;
    requiredProps: 'entityId';
    apiName: 'SignedTransferEvent';
    description: 'A cryptographically signed event representing a bilateral EN transfer; both parties sign the same event and (DID, nonce) can be consumed only once.';
    displayName: 'Signed Transfer Event';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      participant: $ObjectMetadata.Link<CreditParticipant, false>;
      valueflowProjections: $ObjectMetadata.Link<ValueflowProjection, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EnAmount'
       */
      enAmount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EndorsementCount'
       */
      endorsementCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EventNonce'
       */
      eventNonce: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReceiverDid'
       */
      receiverDid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SenderDid'
       */
      senderDid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SignatureTimestamp'
       */
      signatureTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SignedTransferEvent';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const SignedTransferEvent = {
  type: 'object',
  apiName: 'SignedTransferEvent',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SignedTransferEvent',
  },
} satisfies SignedTransferEvent & { internalDoNotUseMetadata: { rid: string } } as SignedTransferEvent;
