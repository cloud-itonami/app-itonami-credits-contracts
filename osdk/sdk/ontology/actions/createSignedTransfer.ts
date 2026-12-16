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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    entityId: {
      displayName: 'EntityId';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    receiverParticipantId: {
      displayName: 'ReceiverParticipantId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    senderParticipantId: {
      displayName: 'SenderParticipantId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    signatureDigest: {
      displayName: 'SignatureDigest';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    signedTimestamp: {
      displayName: 'SignedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    transferAmount: {
      displayName: 'TransferAmount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Creates a cryptographically signed bilateral transfer event between two participants, enforcing the equal debit/credit invariant and zero-net-supply constitutional boundary.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly receiverParticipantId: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly senderParticipantId: ActionParam.PrimitiveType<'string'>;

    readonly signatureDigest?: ActionParam.PrimitiveType<'string'> | null;

    readonly signedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly transferAmount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a cryptographically signed bilateral transfer event between two participants, enforcing the equal debit/credit invariant and zero-net-supply constitutional boundary.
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
 * Creates a cryptographically signed bilateral transfer event between two participants, enforcing the equal debit/credit invariant and zero-net-supply constitutional boundary.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} receiverParticipantId
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} senderParticipantId
 * @param {ActionParam.PrimitiveType<"string">} [signatureDigest]
 * @param {ActionParam.PrimitiveType<"timestamp">} [signedTimestamp]
 * @param {ActionParam.PrimitiveType<"integer">} transferAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createSignedTransfer extends ActionDefinition<createSignedTransfer.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createSignedTransfer';
    description: 'Creates a cryptographically signed bilateral transfer event between two participants, enforcing the equal debit/credit invariant and zero-net-supply constitutional boundary.';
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
