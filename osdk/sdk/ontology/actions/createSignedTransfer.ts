import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createSignedTransfer {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    enAmount: {
      displayName: 'EnAmount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    endorsementCount: {
      displayName: 'EndorsementCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    eventNonce: {
      displayName: 'EventNonce';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    receiverDid: {
      displayName: 'ReceiverDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    senderDid: {
      displayName: 'SenderDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    signatureTimestamp: {
      displayName: 'SignatureTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create a bilateral EN transfer event requiring both sender and receiver signatures; (DID, nonce) is consumed once.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enAmount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly endorsementCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly eventNonce: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly receiverDid: ActionParam.PrimitiveType<'string'>;

    readonly senderDid: ActionParam.PrimitiveType<'string'>;

    readonly signatureTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a bilateral EN transfer event requiring both sender and receiver signatures; (DID, nonce) is consumed once.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createSignedTransfer.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createSignedTransfer.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a bilateral EN transfer event requiring both sender and receiver signatures; (DID, nonce) is consumed once.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} [enAmount]
 * @param {ActionParam.PrimitiveType<"integer">} [endorsementCount]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} eventNonce
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} receiverDid
 * @param {ActionParam.PrimitiveType<"string">} senderDid
 * @param {ActionParam.PrimitiveType<"timestamp">} [signatureTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createSignedTransfer extends ActionDefinition<createSignedTransfer.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createSignedTransfer';
    description: 'Create a bilateral EN transfer event requiring both sender and receiver signatures; (DID, nonce) is consumed once.';
    displayName: 'Create Signed Transfer';
    modifiedEntities: {
      SignedTransferEvent: {
        created: true;
        modified: false;
      };
    };
    parameters: createSignedTransfer.ParamsDefinition;
    rid: 'ri.action.create-signed-transfer';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-signed-transfer';

    signatures: createSignedTransfer.Signatures;
  };
  apiName: 'createSignedTransfer';
  type: 'action';
  unsanitizedApiName: 'create-signed-transfer';
  osdkMetadata: typeof $osdkMetadata;
}

export const createSignedTransfer: createSignedTransfer = {
  apiName: 'createSignedTransfer',
  type: 'action',
  unsanitizedApiName: 'create-signed-transfer',
  osdkMetadata: $osdkMetadata,
};
